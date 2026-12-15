#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, delimiter, join, resolve } from 'node:path';

const DEFAULT_WIDTH = 1280;
const DEFAULT_HEIGHT = 800;
const MOBILE_WIDTH = 390;
const MOBILE_HEIGHT = 844;
const DEFAULT_WAIT = 2500;
const DEFAULT_TIMEOUT = 45000;
const MIN_EDGE = 240;
const MAX_EDGE = 3840;
const MIN_WAIT = 0;
const MAX_WAIT = 15000;
const MIN_TIMEOUT = 5000;
const MAX_TIMEOUT = 120000;
const MOBILE_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const HELP = `Usage: node scripts/shot.mjs <url> [options]

Captures a public web page with a local Chromium-based browser in headless
mode and prints JSON with the PNG paths. No browser window opens, nothing is
installed or downloaded, and no third-party service is called. The page is
fetched from the network, so only run this for shortlisted sites and treat the
result as working evidence outside the repository.

Defaults to one desktop capture at ${DEFAULT_WIDTH}x${DEFAULT_HEIGHT}, saved in the OS temp folder
under design-atlas-shots/. Only public http and https URLs are accepted;
localhost, private networks and single-label hosts are refused.

Options:
  --out DIR            save screenshots in DIR instead of the temp folder
  --width N            viewport width in px (default ${DEFAULT_WIDTH}, ${MIN_EDGE}-${MAX_EDGE})
  --height N           viewport height in px (default ${DEFAULT_HEIGHT}, ${MIN_EDGE}-${MAX_EDGE}).
                       Use a taller value such as 1800 to see below the fold;
                       captures show one viewport, not the full scroll height
  --mobile             phone capture with a mobile user agent (default ${MOBILE_WIDTH}x${MOBILE_HEIGHT};
                       --width and --height may override the size)
  --both               desktop ${DEFAULT_WIDTH}x${DEFAULT_HEIGHT} plus mobile ${MOBILE_WIDTH}x${MOBILE_HEIGHT}
  --wait MS            virtual time to let the page render (default ${DEFAULT_WAIT}, ${MIN_WAIT}-${MAX_WAIT})
  --timeout MS         maximum time per capture (default ${DEFAULT_TIMEOUT}, ${MIN_TIMEOUT}-${MAX_TIMEOUT})
  --browser PATH       browser binary to use; overrides CHROME_PATH and detection
  --help               show this text

Browser detection checks the CHROME_PATH environment variable, Playwright and
Puppeteer browser caches, then installed Chrome, Chromium, Edge and Brave in
standard locations. Detection runs in that order. Some desktop builds ignore
headless flags and stall; the built-in timeout gives up and reports this, and
--browser can point at another binary.

Output JSON:
  ok, url, captured_at, directory, wait_ms, browser, browser_mode, screenshots
  Each screenshot has name, width, height, file and bytes. Width and height
  are read from the PNG header.

Exit codes: 0 captured, 2 bad arguments or URL, 3 no browser found,
4 capture failed. Errors go to stderr.`;

function die(code, message) {
  process.stderr.write(`${message}\n`);
  process.exit(code);
}

function parseInteger(key, raw, min, max) {
  if (!/^\d+$/.test(String(raw))) die(2, `--${key} needs a whole number, got "${raw}".`);
  const value = Number(raw);
  if (value < min || value > max) die(2, `--${key} must be between ${min} and ${max}, got ${value}.`);
  return value;
}

function parseArgs(argv) {
  const opts = {
    help: false,
    url: null,
    out: null,
    width: null,
    height: null,
    mobile: false,
    both: false,
    wait: DEFAULT_WAIT,
    timeout: DEFAULT_TIMEOUT,
    browser: null,
  };
  const flags = new Set(['help', 'mobile', 'both']);
  const valued = new Set(['out', 'width', 'height', 'wait', 'timeout', 'browser']);
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) {
      if (arg.startsWith('-') && arg !== '-') die(2, `unexpected argument "${arg}"; options start with --. Run --help.`);
      if (opts.url) die(2, `only one URL can be captured per run, got "${opts.url}" and "${arg}".`);
      opts.url = arg;
      continue;
    }
    const [key, inline] = arg.slice(2).split(/=(.*)/s, 2);
    if (flags.has(key)) {
      if (inline !== undefined) die(2, `--${key} does not take a value.`);
      opts[key] = true;
      continue;
    }
    if (!valued.has(key)) die(2, `unknown option --${key}. Run --help.`);
    let value = inline;
    if (value === undefined) {
      i += 1;
      value = argv[i];
      if (value === undefined) die(2, `--${key} needs a value. Run --help.`);
    }
    if (key === 'out') opts.out = value;
    if (key === 'browser') opts.browser = value;
    if (key === 'width') opts.width = parseInteger(key, value, MIN_EDGE, MAX_EDGE);
    if (key === 'height') opts.height = parseInteger(key, value, MIN_EDGE, MAX_EDGE);
    if (key === 'wait') opts.wait = parseInteger(key, value, MIN_WAIT, MAX_WAIT);
    if (key === 'timeout') opts.timeout = parseInteger(key, value, MIN_TIMEOUT, MAX_TIMEOUT);
  }
  if (opts.help) return opts;
  if (!opts.url) die(2, 'a URL is required. Run --help for usage.');
  if (opts.both && (opts.mobile || opts.width !== null || opts.height !== null)) {
    die(2, '--both sets both viewports; do not combine it with --mobile, --width or --height.');
  }
  return opts;
}

function isPublicHost(hostname) {
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase().replace(/\.$/, '');
  if (!host) return false;
  if (host === 'localhost' || host.endsWith('.localhost')) return false;
  if (/\.(local|internal|home\.arpa|lan)$/.test(host)) return false;
  if (host.includes(':')) {
    if (host === '::' || host === '::1') return false;
    if (/^(fe[89ab][0-9a-f]?:)/.test(host)) return false;
    if (/^f[cd][0-9a-f]{2}:/.test(host)) return false;
    if (/^::ffff:/.test(host)) return false;
    return true;
  }
  const parts = host.split('.');
  if (parts.some((part) => part === '')) return false;
  if (parts.every((part) => /^(0x[0-9a-f]+|\d+)$/i.test(part))) {
    if (parts.length !== 4 || parts.some((part) => !/^\d+$/.test(part))) return false;
    const nums = parts.map(Number);
    if (nums.some((n) => n > 255)) return false;
    const [a, b, c] = nums;
    if (a === 0 || a === 10 || a === 127) return false;
    if (a === 100 && b >= 64 && b <= 127) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && b === 168) return false;
    if (a === 192 && b === 0 && c === 2) return false;
    if (a === 198 && (b === 18 || b === 19)) return false;
    if (a === 198 && b === 51 && c === 100) return false;
    if (a === 203 && b === 0 && c === 113) return false;
    if (a >= 224) return false;
    return true;
  }
  return parts.length >= 2;
}

function checkUrl(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    die(2, `"${raw}" is not a valid URL. Use a full address such as https://example.com.`);
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    die(2, `only http and https URLs can be captured, got ${url.protocol}`);
  }
  if (url.username || url.password) die(2, 'URLs with credentials are not allowed.');
  if (!isPublicHost(url.hostname)) {
    die(2, `refusing ${url.hostname}: only public websites can be captured. Localhost, private networks and single-label hosts are blocked.`);
  }
  return url.href;
}

function readDir(path) {
  try {
    return readdirSync(path);
  } catch {
    return [];
  }
}

function versionOf(name) {
  const match = name.match(/-(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function playwrightPaths() {
  const root = process.env.PLAYWRIGHT_BROWSERS_PATH && process.env.PLAYWRIGHT_BROWSERS_PATH !== '0'
    ? process.env.PLAYWRIGHT_BROWSERS_PATH
    : process.platform === 'darwin'
      ? join(homedir(), 'Library', 'Caches', 'ms-playwright')
      : process.platform === 'win32'
        ? join(process.env.LOCALAPPDATA ?? homedir(), 'ms-playwright')
        : join(homedir(), '.cache', 'ms-playwright');
  const names = readDir(root);
  const shells = names.filter((n) => n.startsWith('chromium_headless_shell-')).sort((a, b) => versionOf(b) - versionOf(a));
  const chromium = names.filter((n) => n.startsWith('chromium-')).sort((a, b) => versionOf(b) - versionOf(a));
  const out = [];
  for (const name of shells) {
    const base = join(root, name);
    if (process.platform === 'darwin') {
      for (const arch of ['arm64', 'x64']) out.push(join(base, `chrome-headless-shell-mac-${arch}`, 'chrome-headless-shell'));
    } else if (process.platform === 'win32') {
      for (const arch of ['win64', 'win']) out.push(join(base, `chrome-headless-shell-${arch}`, 'chrome-headless-shell.exe'));
    } else {
      for (const dir of ['chrome-headless-shell-linux64', 'chrome-linux']) {
        for (const bin of ['chrome-headless-shell', 'headless_shell']) out.push(join(base, dir, bin));
      }
    }
  }
  for (const name of chromium) {
    const base = join(root, name);
    if (process.platform === 'darwin') {
      for (const arch of ['arm64', 'x64']) {
        out.push(join(base, `chrome-mac-${arch}`, 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'));
        out.push(join(base, `chrome-mac-${arch}`, 'Chromium.app', 'Contents', 'MacOS', 'Chromium'));
      }
    } else if (process.platform === 'win32') {
      for (const arch of ['win64', 'win']) out.push(join(base, `chrome-${arch}`, 'chrome.exe'));
    } else {
      for (const dir of ['chrome-linux64', 'chrome-linux']) out.push(join(base, dir, 'chrome'));
    }
  }
  return out;
}

function puppeteerPaths() {
  const root = process.env.PUPPETEER_CACHE_DIR
    ? resolve(process.env.PUPPETEER_CACHE_DIR)
    : process.platform === 'win32'
      ? join(process.env.LOCALAPPDATA ?? homedir(), 'puppeteer', 'chrome')
      : join(homedir(), '.cache', 'puppeteer', 'chrome');
  const out = [];
  for (const name of readDir(root).sort((a, b) => versionOf(b) - versionOf(a))) {
    const base = join(root, name);
    if (process.platform === 'darwin') {
      for (const arch of ['arm64', 'x64']) out.push(join(base, `chrome-mac-${arch}`, 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'));
      out.push(join(base, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'));
    } else if (process.platform === 'win32') {
      for (const arch of ['win64', 'win']) out.push(join(base, `chrome-${arch}`, 'chrome.exe'));
    } else {
      for (const dir of ['chrome-linux64', 'chrome-linux']) out.push(join(base, dir, 'chrome'));
    }
  }
  return out;
}

function installedPaths() {
  const out = [];
  if (process.platform === 'darwin') {
    for (const dir of ['/Applications', join(homedir(), 'Applications')]) {
      out.push(
        join(dir, 'Google Chrome.app', 'Contents', 'MacOS', 'Google Chrome'),
        join(dir, 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        join(dir, 'Microsoft Edge.app', 'Contents', 'MacOS', 'Microsoft Edge'),
        join(dir, 'Brave Browser.app', 'Contents', 'MacOS', 'Brave Browser'),
      );
    }
    return out;
  }
  if (process.platform === 'win32') {
    const roots = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean);
    for (const root of roots) {
      out.push(
        join(root, 'Google', 'Chrome', 'Application', 'chrome.exe'),
        join(root, 'Chromium', 'Application', 'chrome.exe'),
        join(root, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
        join(root, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
      );
    }
    return out;
  }
  const names = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'microsoft-edge-stable', 'brave-browser'];
  const dirs = ['/usr/bin', '/usr/local/bin', '/snap/bin', '/var/lib/flatpak/exports/bin', ...(process.env.PATH ?? '').split(delimiter)];
  for (const dir of new Set(dirs.filter(Boolean))) {
    for (const name of names) out.push(join(dir, name));
  }
  return out;
}

function browserMode(path) {
  return /headless[-_]shell/i.test(basename(path)) ? 'headless' : 'headless=new';
}

function findBrowser(opts) {
  const explicit = opts.browser ?? process.env.CHROME_PATH ?? null;
  if (explicit) {
    const path = resolve(explicit);
    if (!existsSync(path)) die(3, `browser binary not found: ${path}. Check --browser or CHROME_PATH.`);
    return { path, mode: browserMode(path) };
  }
  const candidates = [...playwrightPaths(), ...puppeteerPaths(), ...installedPaths()];
  const seen = new Set();
  for (const path of candidates) {
    if (seen.has(path)) continue;
    seen.add(path);
    if (existsSync(path)) return { path, mode: browserMode(path) };
  }
  die(3, 'no local Chromium-based browser was found. Install Chrome, Chromium, Edge or Brave, or pass --browser PATH (CHROME_PATH also works). This script does not download a browser.');
}

function slugHost(hostname) {
  const clean = hostname.replace(/^\[|\]$/g, '').replace(/^www\./, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return clean || 'site';
}

function stamp(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}-${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}`;
}

function uniqueFile(dir, base) {
  let file = join(dir, `${base}.png`);
  let n = 2;
  while (existsSync(file)) {
    file = join(dir, `${base}-${n}.png`);
    n += 1;
  }
  return file;
}

function pngSize(buf) {
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIGNATURE) || buf.subarray(12, 16).toString('ascii') !== 'IHDR') {
    throw new Error('the browser wrote a file that is not a PNG');
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function capture(browser, view, url, opts, dir, now) {
  const profile = mkdtempSync(join(tmpdir(), 'design-atlas-profile-'));
  const host = slugHost(new URL(url).hostname);
  const file = uniqueFile(dir, `${host}-${view.name}-${view.width}x${view.height}-${stamp(now)}`);
  const args = [
    browser.mode === 'headless' ? '--headless' : '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-sync',
    '--disable-translate',
    '--mute-audio',
    `--user-data-dir=${profile}`,
    `--window-size=${view.width},${view.height}`,
    '--force-device-scale-factor=1',
  ];
  if (opts.wait > 0) args.push(`--virtual-time-budget=${opts.wait}`);
  if (view.mobile) args.push(`--user-agent=${MOBILE_UA}`);
  args.push(`--screenshot=${file}`, url);
  try {
    const res = spawnSync(browser.path, args, { encoding: 'utf8', timeout: opts.timeout, maxBuffer: 8 * 1024 * 1024 });
    if (res.error) {
      if (res.error.code === 'ETIMEDOUT') {
        throw new Error(`capture timed out after ${opts.timeout} ms. Some desktop browser builds stall in headless mode; try --browser with another Chromium-based binary, or raise --timeout.`);
      }
      throw new Error(`could not start ${browser.path}: ${res.error.message}`);
    }
    if (!existsSync(file) || statSync(file).size === 0) {
      const detail = (res.stderr ?? '').split('\n').map((line) => line.trim()).filter(Boolean).slice(-2).join(' | ');
      throw new Error(`no screenshot was written (exit ${res.status ?? `signal ${res.signal}`})${detail ? `: ${detail}` : ''}. Try --browser with another Chromium-based binary.`);
    }
    const buf = readFileSync(file);
    let size;
    try {
      size = pngSize(buf);
    } catch (error) {
      rmSync(file, { force: true });
      throw error;
    }
    return { name: view.name, width: size.width, height: size.height, file, bytes: buf.length };
  } finally {
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {}
  }
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  process.stdout.write(`${HELP}\n`);
  process.exit(0);
}
const url = checkUrl(opts.url);
const views = opts.both
  ? [
      { name: 'desktop', width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT, mobile: false },
      { name: 'mobile', width: MOBILE_WIDTH, height: MOBILE_HEIGHT, mobile: true },
    ]
  : [
      opts.mobile
        ? { name: 'mobile', width: opts.width ?? MOBILE_WIDTH, height: opts.height ?? MOBILE_HEIGHT, mobile: true }
        : { name: 'desktop', width: opts.width ?? DEFAULT_WIDTH, height: opts.height ?? DEFAULT_HEIGHT, mobile: false },
    ];
const directory = opts.out ? resolve(opts.out) : join(tmpdir(), 'design-atlas-shots');
try {
  mkdirSync(directory, { recursive: true });
  if (!statSync(directory).isDirectory()) die(2, `${directory} is not a directory.`);
} catch (error) {
  if (error.code === 'EEXIST') die(2, `${directory} exists and is not a directory.`);
  die(2, `could not create ${directory}: ${error.message}`);
}
const browser = findBrowser(opts);
const now = new Date();
const screenshots = [];
for (const view of views) {
  try {
    screenshots.push(capture(browser, view, url, opts, directory, now));
  } catch (error) {
    die(4, error.message);
  }
}
process.stdout.write(`${JSON.stringify({
  ok: true,
  url,
  captured_at: now.toISOString(),
  directory,
  wait_ms: opts.wait,
  browser: browser.path,
  browser_mode: browser.mode,
  screenshots,
}, null, 2)}\n`);
