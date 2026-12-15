#!/usr/bin/env node
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, delimiter, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
const MAX_FULL_HEIGHT = 20000;
const MAX_WIDTHS = 6;
const NARROW_MAX = 480;
const NETWORK_IDLE_MS = 8000;
const NETWORK_QUIET_MS = 600;
const FOLLOW_IDLE_MS = 4000;
const FONT_WAIT_MS = 3000;
const DEVTOOLS_START_MS = 15000;
const MOBILE_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const HELP = `Usage: node scripts/shot.mjs <url> [options]

Captures a web page with a local Chromium-based browser in headless mode and
prints JSON with the PNG paths. No browser window opens, nothing is installed
or downloaded, and no third-party service is called. Use it for shortlisted
reference sites, and with --local for your own preview, so an agent can look
at rendered UI without driving a visible browser.

Defaults to one desktop capture at ${DEFAULT_WIDTH}x${DEFAULT_HEIGHT}, saved in the OS temp folder
under design-atlas-shots/. Only public http and https URLs are accepted;
localhost, private networks and single-label hosts are refused unless --local
is given, which also allows loopback (localhost, 127.0.0.1, ::1) and file://
URLs. Private network addresses stay blocked.

After the load event, the script waits for network requests to go quiet (up to
${NETWORK_IDLE_MS} ms), then for web fonts, then for --wait-for when given, and
then for --wait. This gives pages that draw after load time to finish before
the capture.

Options:
  --out DIR            save screenshots in DIR instead of the temp folder
  --width N            viewport width in px (default ${DEFAULT_WIDTH}, ${MIN_EDGE}-${MAX_EDGE})
  --height N           viewport height in px (default ${DEFAULT_HEIGHT}, ${MIN_EDGE}-${MAX_EDGE})
  --mobile             phone capture with a mobile user agent (default ${MOBILE_WIDTH}x${MOBILE_HEIGHT};
                       --width and --height may override the size)
  --both               desktop ${DEFAULT_WIDTH}x${DEFAULT_HEIGHT} plus mobile ${MOBILE_WIDTH}x${MOBILE_HEIGHT}
  --widths LIST        comma-separated viewport widths, e.g. 320,390,768,1280 (up
                       to ${MAX_WIDTHS}). Widths up to ${NARROW_MAX} use the phone user agent and
                       height ${MOBILE_HEIGHT}; wider ones use ${DEFAULT_HEIGHT}. --height overrides both
  --local              also allow localhost, 127.0.0.1, ::1 and file:// URLs, for
                       checking your own preview
  --theme light|dark   emulate prefers-color-scheme for the capture
  --reduced-motion     emulate prefers-reduced-motion: reduce so animations settle
  --full               capture the whole scrollable page, not only the viewport.
                       The page is scrolled once first so lazy content can load.
                       Height is capped at ${MAX_FULL_HEIGHT} px
  --wait MS            settle time in real milliseconds after load (default ${DEFAULT_WAIT}, ${MIN_WAIT}-${MAX_WAIT})
  --wait-for SELECTOR  wait until a CSS selector matches in the page before the
                       settle time; useful for apps that render after load
  --timeout MS         maximum time per capture (default ${DEFAULT_TIMEOUT}, ${MIN_TIMEOUT}-${MAX_TIMEOUT})
  --browser PATH       browser binary to use; overrides CHROME_PATH and detection
  --help               show this text

Browser detection checks the CHROME_PATH environment variable, Playwright and
Puppeteer browser caches, then installed Chrome, Chromium, Edge and Brave in
standard locations. Detection runs in that order. Some desktop builds ignore
headless flags and stall; the built-in timeout gives up and reports this, and
--browser can point at another binary.

Output JSON:
  ok, url, captured_at, directory, wait_ms, full_page, wait_for, browser,
  browser_mode, theme, reduced_motion, screenshots
  Each screenshot has name, width, height, file, bytes and full_page. With
  --full it also has page_height and truncated, true when the page exceeds the
  capture limit. Width and height are read from the PNG header. On Node.js 22
  or newer each screenshot also has overflow_x, true when the document is wider
  than the viewport (horizontal scrolling, a reflow failure at narrow widths).

Full-page capture, --wait-for, --theme, --reduced-motion, overflow_x and
network settling need Node.js 22 or newer, which provides the built-in
WebSocket client. Older Node falls back to a viewport capture with virtual
time.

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
    full: false,
    wait: DEFAULT_WAIT,
    waitFor: null,
    timeout: DEFAULT_TIMEOUT,
    browser: null,
    widths: null,
    local: false,
    theme: null,
    'reduced-motion': false,
  };
  const flags = new Set(['help', 'mobile', 'both', 'full', 'local', 'reduced-motion']);
  const valued = new Set(['out', 'width', 'height', 'wait', 'wait-for', 'timeout', 'browser', 'widths', 'theme']);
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
    if (key === 'wait-for') {
      if (!value.trim()) die(2, '--wait-for needs a CSS selector.');
      opts.waitFor = value;
    }
    if (key === 'width') opts.width = parseInteger(key, value, MIN_EDGE, MAX_EDGE);
    if (key === 'height') opts.height = parseInteger(key, value, MIN_EDGE, MAX_EDGE);
    if (key === 'wait') opts.wait = parseInteger(key, value, MIN_WAIT, MAX_WAIT);
    if (key === 'timeout') opts.timeout = parseInteger(key, value, MIN_TIMEOUT, MAX_TIMEOUT);
    if (key === 'theme') {
      if (value !== 'light' && value !== 'dark') die(2, `--theme must be light or dark, got "${value}".`);
      opts.theme = value;
    }
    if (key === 'widths') {
      const list = value.split(',').map((part) => part.trim()).filter(Boolean);
      if (list.length === 0) die(2, '--widths needs at least one width, such as 320,1280.');
      if (list.length > MAX_WIDTHS) die(2, `--widths takes at most ${MAX_WIDTHS} widths, got ${list.length}.`);
      opts.widths = [...new Set(list.map((part) => parseInteger('widths', part, MIN_EDGE, MAX_EDGE)))];
    }
  }
  opts.reducedMotion = opts['reduced-motion'];
  delete opts['reduced-motion'];
  if (opts.help) return opts;
  if (!opts.url) die(2, 'a URL is required. Run --help for usage.');
  if (opts.widths && (opts.both || opts.mobile || opts.width !== null)) {
    die(2, '--widths sets the viewports; do not combine it with --both, --mobile or --width.');
  }
  if (opts.both && (opts.mobile || opts.width !== null || opts.height !== null)) {
    die(2, '--both sets both viewports; do not combine it with --mobile, --width or --height.');
  }
  if (opts.wait >= opts.timeout) {
    die(2, `--wait (${opts.wait} ms) must be less than --timeout (${opts.timeout} ms).`);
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

function isLoopbackHost(hostname) {
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase().replace(/\.$/, '');
  return host === 'localhost' || host.endsWith('.localhost') || host === '::1' || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host);
}

function checkUrl(raw, local) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    if (local && existsSync(resolve(raw))) return pathToFileURL(resolve(raw)).href;
    die(2, `"${raw}" is not a valid URL. Use a full address such as https://example.com.`);
  }
  if (url.protocol === 'file:') {
    if (!local) die(2, 'file:// URLs need --local.');
    if (!existsSync(fileURLToPath(url))) die(2, `file not found: ${fileURLToPath(url)}`);
    return url.href;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    die(2, `only http and https URLs can be captured, got ${url.protocol}`);
  }
  if (url.username || url.password) die(2, 'URLs with credentials are not allowed.');
  if (local && isLoopbackHost(url.hostname)) return url.href;
  if (!isPublicHost(url.hostname)) {
    die(2, local
      ? `refusing ${url.hostname}: --local allows loopback and file:// only. Private network addresses stay blocked.`
      : `refusing ${url.hostname}: only public websites can be captured. Localhost, private networks and single-label hosts are blocked. Pass --local for your own preview on localhost or a file.`);
  }
  return url.href;
}

function urlSlug(href) {
  const url = new URL(href);
  if (url.protocol === 'file:') {
    return slugHost(basename(fileURLToPath(url)).replace(/\.[a-z0-9]+$/i, '')) || 'file';
  }
  return slugHost(url.hostname);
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

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class Cdp {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 0;
    this.pending = new Map();
    this.listeners = new Map();
    socket.addEventListener('message', (event) => this.receive(event.data));
    socket.addEventListener('close', () => this.closeAll(new Error('the browser debugging connection closed')));
    socket.addEventListener('error', () => this.closeAll(new Error('the browser debugging connection failed')));
  }

  receive(raw) {
    let message;
    try {
      message = JSON.parse(typeof raw === 'string' ? raw : String(raw));
    } catch {
      return;
    }
    if (message.id && this.pending.has(message.id)) {
      const { resolve, reject } = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message || 'browser protocol error'));
      else resolve(message.result);
      return;
    }
    if (message.method) {
      for (const listener of this.listeners.get(message.method) ?? []) listener(message.params ?? {});
    }
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.nextId + 1;
      this.nextId = id;
      this.pending.set(id, { resolve, reject });
      try {
        this.socket.send(JSON.stringify({ id, method, params }));
      } catch (error) {
        this.pending.delete(id);
        reject(error);
      }
    });
  }

  on(method, listener) {
    const list = this.listeners.get(method) ?? [];
    list.push(listener);
    this.listeners.set(method, list);
    return () => {
      this.listeners.set(method, (this.listeners.get(method) ?? []).filter((item) => item !== listener));
    };
  }

  once(method, timeout) {
    return new Promise((resolve, reject) => {
      let off = () => {};
      const timer = setTimeout(() => {
        off();
        reject(new Error(`timed out waiting for ${method}`));
      }, timeout);
      off = this.on(method, (params) => {
        clearTimeout(timer);
        off();
        resolve(params);
      });
    });
  }

  close() {
    try {
      this.socket.close();
    } catch {}
  }

  closeAll(error) {
    for (const { reject } of this.pending.values()) reject(error);
    this.pending.clear();
  }
}

function launchBrowser(browser, timeout) {
  return new Promise((resolve, reject) => {
    const profile = mkdtempSync(join(tmpdir(), 'design-atlas-profile-'));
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
      '--remote-debugging-port=0',
      `--window-size=${DEFAULT_WIDTH},${DEFAULT_HEIGHT}`,
      'about:blank',
    ];
    const proc = spawn(browser.path, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    let settled = false;
    let timer;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(value);
    };
    timer = setTimeout(() => {
      try {
        proc.kill();
      } catch {}
      finish(reject, new Error(`browser did not open its debugging port within ${timeout} ms. Some desktop browser builds stall in headless mode; try --browser with another Chromium-based binary, or raise --timeout.`));
    }, timeout);
    proc.stderr.setEncoding('utf8');
    proc.stderr.on('data', (chunk) => {
      err += chunk;
      const match = err.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) finish(resolve, { proc, profile, wsUrl: match[1] });
    });
    proc.on('error', (error) => finish(reject, new Error(`could not start ${browser.path}: ${error.message}`)));
    proc.on('exit', (code, signal) => {
      const detail = err.split('\n').map((line) => line.trim()).filter(Boolean).slice(-2).join(' | ');
      finish(reject, new Error(`browser exited before capture (exit ${code ?? `signal ${signal}`})${detail ? `: ${detail}` : ''}. Try --browser with another Chromium-based binary.`));
    });
  });
}

async function stopBrowser(launched) {
  if (!launched) return;
  const { proc, profile } = launched;
  if (proc.exitCode === null && proc.signalCode === null) {
    await new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(() => {
        try {
          proc.kill('SIGKILL');
        } catch {}
        finish();
      }, 2000);
      proc.once('exit', finish);
      try {
        proc.kill();
      } catch {
        finish();
      }
    });
  }
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
}

async function pageSocketUrl(browserWsUrl, timeout) {
  const port = new URL(browserWsUrl).port;
  const deadline = Date.now() + timeout;
  let lastError = null;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === 'page' && target.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch (error) {
      lastError = error;
    }
    await sleep(100);
  }
  throw new Error(`could not reach the browser debugging port${lastError ? `: ${lastError.message}` : ''}`);
}

async function networkQuiet(state, budget) {
  const start = Date.now();
  while (Date.now() - start < budget) {
    if (state.pending.size === 0 && Date.now() - state.lastActivity >= NETWORK_QUIET_MS) return;
    await sleep(100);
  }
}

async function scrollThroughPage(cdp, viewHeight, remaining, check) {
  const totalResult = await cdp.send('Runtime.evaluate', {
    expression: 'Math.max(document.documentElement ? document.documentElement.scrollHeight : 0, document.body ? document.body.scrollHeight : 0)',
    returnByValue: true,
  });
  const total = Number(totalResult.result?.value) || 0;
  if (total <= viewHeight) return;
  const steps = Math.min(60, Math.ceil(total / viewHeight));
  const step = Math.ceil(total / steps);
  for (let y = step; y < total; y += step) {
    check();
    await cdp.send('Runtime.evaluate', { expression: `window.scrollTo({ top: ${y}, left: 0, behavior: 'instant' })` });
    await sleep(150);
  }
  check();
  await cdp.send('Runtime.evaluate', { expression: "window.scrollTo({ top: 0, left: 0, behavior: 'instant' })" });
  await sleep(200);
}

async function captureCdp(cdp, desktopUa, view, url, opts, dir, now) {
  const start = Date.now();
  const remaining = () => opts.timeout - (Date.now() - start);
  const timeoutMessage = () => `capture timed out after ${opts.timeout} ms. Some desktop browser builds stall in headless mode; try --browser with another Chromium-based binary, raise --timeout, or lower --wait.`;
  const check = () => {
    if (remaining() <= 0) throw new Error(timeoutMessage());
  };
  const state = { pending: new Set(), lastActivity: Date.now() };
  const offs = [
    cdp.on('Network.requestWillBeSent', (params) => {
      if (params.requestId) state.pending.add(params.requestId);
      state.lastActivity = Date.now();
    }),
    cdp.on('Network.loadingFinished', (params) => {
      if (params.requestId) state.pending.delete(params.requestId);
      state.lastActivity = Date.now();
    }),
    cdp.on('Network.loadingFailed', (params) => {
      if (params.requestId) state.pending.delete(params.requestId);
      state.lastActivity = Date.now();
    }),
  ];
  try {
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: view.width,
      height: view.height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Emulation.setUserAgentOverride', { userAgent: view.mobile ? MOBILE_UA : desktopUa });
    const features = [];
    if (opts.theme) features.push({ name: 'prefers-color-scheme', value: opts.theme });
    if (opts.reducedMotion) features.push({ name: 'prefers-reduced-motion', value: 'reduce' });
    if (features.length) await cdp.send('Emulation.setEmulatedMedia', { features });
    check();
    const loaded = cdp.once('Page.loadEventFired', Math.max(1, remaining()));
    const navigation = await cdp.send('Page.navigate', { url });
    if (navigation.errorText) throw new Error(`could not load ${url}: ${navigation.errorText}`);
    try {
      await loaded;
    } catch {
      throw new Error(`page load did not finish within ${opts.timeout} ms. Raise --timeout or check the URL.`);
    }
    state.lastActivity = Date.now();
    await networkQuiet(state, Math.min(NETWORK_IDLE_MS, Math.max(0, remaining())));
    check();
    await Promise.race([
      cdp.send('Runtime.evaluate', {
        expression: 'document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true',
        awaitPromise: true,
        returnByValue: true,
      }).catch(() => null),
      sleep(Math.min(FONT_WAIT_MS, Math.max(0, remaining()))),
    ]);
    if (opts.waitFor) {
      const waitForMessage = `--wait-for "${opts.waitFor}" did not match within ${opts.timeout} ms. Check the selector or raise --timeout.`;
      for (;;) {
        if (remaining() <= 0) throw new Error(waitForMessage);
        const found = await cdp.send('Runtime.evaluate', {
          expression: `Boolean(document.querySelector(${JSON.stringify(opts.waitFor)}))`,
          returnByValue: true,
        });
        if (found.exceptionDetails) throw new Error(`--wait-for "${opts.waitFor}" is not a valid CSS selector.`);
        if (found.result?.value === true) break;
        await sleep(100);
      }
    }
    if (opts.full) {
      await scrollThroughPage(cdp, view.height, remaining, check);
      state.lastActivity = Date.now();
      await networkQuiet(state, Math.min(FOLLOW_IDLE_MS, Math.max(0, remaining())));
    }
    check();
    if (opts.wait > remaining()) throw new Error(timeoutMessage());
    await sleep(opts.wait);
    check();
    let clip = null;
    let pageHeight = null;
    let truncated = false;
    if (opts.full) {
      const metrics = await cdp.send('Page.getLayoutMetrics');
      const size = metrics.cssContentSize ?? metrics.contentSize ?? {};
      const pageWidth = Math.max(view.width, Math.ceil(Number(size.width) || view.width));
      pageHeight = Math.max(view.height, Math.ceil(Number(size.height) || view.height));
      const width = Math.min(pageWidth, MAX_EDGE);
      const height = Math.min(pageHeight, MAX_FULL_HEIGHT);
      truncated = pageWidth > width || pageHeight > height;
      clip = { x: 0, y: 0, width, height, scale: 1 };
    }
    const params = { format: 'png', fromSurface: true };
    if (clip) {
      params.captureBeyondViewport = true;
      params.clip = clip;
    }
    const probe = await cdp.send('Runtime.evaluate', {
      expression: 'document.documentElement ? document.documentElement.scrollWidth - window.innerWidth : 0',
      returnByValue: true,
    }).catch(() => null);
    const overflowPx = Number(probe?.result?.value) || 0;
    const shot = await cdp.send('Page.captureScreenshot', params);
    const buf = Buffer.from(shot.data, 'base64');
    const size = pngSize(buf);
    const suffix = [opts.theme, opts.reducedMotion ? 'reduced' : null].filter(Boolean).join('-');
    const file = uniqueFile(dir, `${urlSlug(url)}-${view.name}${suffix ? `-${suffix}` : ''}-${size.width}x${size.height}-${stamp(now)}`);
    writeFileSync(file, buf);
    const result = {
      name: view.name,
      width: size.width,
      height: size.height,
      file,
      bytes: buf.length,
      full_page: Boolean(opts.full),
      overflow_x: overflowPx > 0,
    };
    if (overflowPx > 0) result.overflow_px = overflowPx;
    if (clip) {
      result.page_height = pageHeight;
      result.truncated = truncated;
    }
    return result;
  } finally {
    for (const off of offs) off();
  }
}

function captureCli(browser, view, url, opts, dir, now) {
  const profile = mkdtempSync(join(tmpdir(), 'design-atlas-profile-'));
  const host = urlSlug(url);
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
    return { name: view.name, width: size.width, height: size.height, file, bytes: buf.length, full_page: false };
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
const url = checkUrl(opts.url, opts.local);
const views = opts.widths
  ? opts.widths.map((width) => ({
      name: `w${width}`,
      width,
      height: opts.height ?? (width <= NARROW_MAX ? MOBILE_HEIGHT : DEFAULT_HEIGHT),
      mobile: width <= NARROW_MAX,
    }))
  : opts.both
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
const hasCdp = typeof WebSocket === 'function';
if (!hasCdp && (opts.full || opts.waitFor || opts.theme || opts.reducedMotion)) {
  const flag = opts.full ? '--full' : opts.waitFor ? '--wait-for' : opts.theme ? '--theme' : '--reduced-motion';
  die(4, `${flag} needs Node.js 22 or newer, which provides the built-in WebSocket client. Update Node or capture without ${flag}.`);
}
let launched = null;
let failure = null;
const screenshots = [];
try {
  if (hasCdp) {
    const startBudget = Math.min(DEVTOOLS_START_MS, opts.timeout);
    launched = await launchBrowser(browser, startBudget);
    const pageWsUrl = await pageSocketUrl(launched.wsUrl, startBudget);
    const socket = new WebSocket(pageWsUrl);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('the browser debugging connection timed out')), startBudget);
      socket.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      }, { once: true });
      socket.addEventListener('error', () => {
        clearTimeout(timer);
        reject(new Error('could not connect to the browser debugging socket'));
      }, { once: true });
    });
    const cdp = new Cdp(socket);
    await cdp.send('Page.enable');
    await cdp.send('Network.enable');
    await cdp.send('Runtime.enable');
    const uaResult = await cdp.send('Runtime.evaluate', { expression: 'navigator.userAgent', returnByValue: true });
    const desktopUa = String(uaResult.result?.value ?? '');
    for (const view of views) {
      screenshots.push(await captureCdp(cdp, desktopUa, view, url, opts, directory, now));
    }
    cdp.close();
  } else {
    for (const view of views) {
      screenshots.push(captureCli(browser, view, url, opts, directory, now));
    }
  }
} catch (error) {
  failure = error;
} finally {
  if (launched) await stopBrowser(launched);
}
if (failure) die(4, failure.message);
process.stdout.write(`${JSON.stringify({
  ok: true,
  url,
  captured_at: now.toISOString(),
  directory,
  wait_ms: opts.wait,
  full_page: Boolean(opts.full),
  wait_for: opts.waitFor,
  browser: browser.path,
  browser_mode: browser.mode,
  theme: opts.theme,
  reduced_motion: opts.reducedMotion,
  screenshots,
}, null, 2)}\n`);
