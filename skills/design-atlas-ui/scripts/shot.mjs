#!/usr/bin/env node
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, delimiter, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inflateSync } from 'node:zlib';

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
const CLICK_WAIT_MS = 300;
const MAX_CLICKS = 30;
const MAX_CONSOLE_ERRORS = 20;
const MAX_PIXEL_CONTRAST = 20;
const MOTION_SCROLL_MS = 1500;
const MOTION_IDLE_MS = 1000;
const MOTION_SURE_GAP_MS = 34;
const MAX_MOTION_ELEMENTS = 300;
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
URLs. Private network addresses stay blocked, also when a redirect, a frame or
a public name leads to one. JavaScript dialogs are dismissed.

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
  --timeout MS         hard limit per capture, measurements included; a page that
                       hangs ends with an error, or with an error in the
                       measurement that was cut short (default ${DEFAULT_TIMEOUT}, ${MIN_TIMEOUT}-${MAX_TIMEOUT})
  --probe              measure the rendered page after it settles and add a probe
                       object to each screenshot: elements wider than the
                       viewport, console errors, broken images, text under
                       12px, tight line height, long lines, skipped heading
                       levels, click targets under 24x24 px, text covered by
                       other elements, and text contrast
  --facts              record design facts from the rendered page and add a facts
                       object to each screenshot: fonts by share of text, the page
                       background, what fills the first screen, text and
                       background colours (all as sRGB hex,
                       alpha blended with what is behind), gradients, gradient text, corner radii
                       of all boxes and of controls, the largest text,
                       shadows, blur, elements with transition: all, endless
                       animations, the hero (h1, alignment, calls
                       to action, pill above), rows of equal icon cards, emoji
                       icons, icon sets, generator leftovers, metadata, dead links, proof
                       blocks, scroll reveals, image hosts, em dashes and the
                       visible headings, buttons and paragraphs
  --motion             after load, record the position of up to ${MAX_MOTION_ELEMENTS} visible elements on
                       every animation frame for about ${MOTION_SCROLL_MS / 1000} s while scrolling down one
                       viewport and back, then ${MOTION_IDLE_MS / 1000} s more without input, and add a
                       motion object to each screenshot with one-frame jumps
  --click-log          only with --local: after load, click each visible button,
                       summary, role=button element and in-page link (up to
                       ${MAX_CLICKS}), wait ${CLICK_WAIT_MS} ms, and record what changed. Adds clicks
                       to each screenshot. A click that changes nothing is
                       marked dead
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
  than the viewport (horizontal scrolling, a reflow failure at narrow widths),
  and http_status. Two more keys appear only when the picture may not show the
  page: blocked, a reason, when the server answered 400 or above or the page
  looks like a bot check; and overlay {selector, share, text} for a dialog,
  cookie notice or signup panel over at least 15% of the first screen. Nothing
  is dismissed or bypassed. Don't describe a page from a blocked capture, except
  a site's own 404 page when error pages are what you study.

  With --probe each screenshot also has probe, with these keys:
    overflow_elements   up to 10 {selector, right, width} past the right edge
    console_errors      up to ${MAX_CONSOLE_ERRORS} console errors and uncaught exceptions
    broken_images       {src, selector} for images that failed to load
    small_text          {count, samples} for visible text under 12px as
                        rendered, so SVG text counts after viewBox scaling
    tight_line_height   {count, samples} for multi-line p and li under 32px
                        with line height under 1.3 times the font size
    long_lines          {count, samples} for text blocks wider than about 80
                        characters per line
    heading_skips       {from, to, selector} where a heading level jumps by
                        more than one; h1_count counts h1 elements
    small_targets       {count, under_44, samples} for controls under 24x24 px;
                        under_44 counts controls under 44x44 px
    covered_text        {count, samples} for text whose centre is covered by
                        another element, except a label's own control or a
                        transparent link stretched over its card. Visually
                        hidden text is left out of the text checks
    contrast            {measured, unknown, failures_count, failures, pixel}
                        where each failure has selector, ratio, fg, bg, with
                        alpha and opacity blended in; disabled controls are
                        skipped. Text over images, gradients or other elements
                        counts as unknown. For up to ${MAX_PIXEL_CONTRAST} of those, pixel lists
                        {selector, fg, bg_worst, ratio, required, pass} from a
                        screenshot of the text area with the text hidden, at
                        the lowest tenth of the contrast ratios; the page is
                        scrolled to reach them. failures_count includes pixel
                        failures
    placeholder_leaks   {count, samples} for visible text showing [object Object],
                        NaN, undefined, Invalid Date or unfilled {{templates}}
    input_zoom          {count, samples} at widths up to 480px for fields with
                        text under 16px, which makes iOS zoom on focus
    broken_references   up to 10 {selector, attribute, missing_id} where
                        aria-labelledby, aria-describedby, aria-controls,
                        aria-owns, aria-activedescendant or label for points at
                        an id the page does not have
  With --motion each screenshot also has motion: {frames, frame_gap_ms,
  low_confidence, scrolled_px, snaps, unsure}. snaps lists up to 10 {selector,
  dx, dy, elements, at_ms, gap_ms} for an element that moved more than 2px in
  one frame while still (under 0.5px) in the frames before and after, with
  scrolling subtracted; elements counts all that moved together. Movement a
  running CSS or Web Animations animation explains is left out, unless it uses
  steps() or lasts under one frame. unsure has the same shape for moves across
  a frame gap over ${MOTION_SURE_GAP_MS} ms while the page runs requestAnimationFrame, where a
  script-driven tween looks the same as a jump. frame_gap_ms is {median, max}; low_confidence is true when the median is
  over 25 ms, so judge smoothness on a real device.
  With --click-log each screenshot also has clicks, a list of {selector, text,
  dom_changed, navigated, requests, dead, fake_success}. dead is true when
  the click changed nothing, did not navigate and sent no request.
  fake_success is true when it showed text such as saved or thank you
  without sending a request. The page is reloaded after a click navigates.

Full-page capture, --wait-for, --theme, --reduced-motion, --probe, --facts,
--motion, --click-log, overflow_x and network settling need Node.js 22 or
newer, which provides the built-in WebSocket client. Older Node falls back to
a viewport capture with virtual time.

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
    probe: false,
    facts: false,
    'click-log': false,
    motion: false,
  };
  const flags = new Set(['help', 'mobile', 'both', 'full', 'local', 'reduced-motion', 'probe', 'facts', 'click-log', 'motion']);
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
  opts.clickLog = opts['click-log'];
  delete opts['click-log'];
  if (opts.help) return opts;
  if (!opts.url) die(2, 'a URL is required. Run --help for usage.');
  if (opts.clickLog && !opts.local) {
    die(2, '--click-log clicks every button on the page, so it only runs on your own preview. Add --local and point it at localhost or a file.');
  }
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

function isAllowedUrl(href, local) {
  const url = new URL(href);
  if (url.protocol === 'file:') return local;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return true;
  return (local && isLoopbackHost(url.hostname)) || isPublicHost(url.hostname);
}

const refusal = (href, ip) => `refusing ${new URL(href).host}${ip ? ` at ${ip}` : ''}: the page led to a private or local address. A local proxy or DNS filter can also cause this.`;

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
  constructor(socket, deadline) {
    this.socket = socket;
    this.deadline = deadline;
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

  send(method, params = {}, budget = Infinity) {
    const ms = Math.min(budget, this.deadline - Date.now());
    const late = () => new Error(`${method} got no answer from the page before the time limit; it may be busy in a script. Raise --timeout or check the page.`);
    if (ms <= 0) return Promise.reject(late());
    return new Promise((resolve, reject) => {
      const id = this.nextId + 1;
      this.nextId = id;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(late());
      }, ms);
      const settle = (fn) => (value) => {
        clearTimeout(timer);
        fn(value);
      };
      this.pending.set(id, { resolve: settle(resolve), reject: settle(reject) });
      try {
        this.socket.send(JSON.stringify({ id, method, params }));
      } catch (error) {
        this.pending.delete(id);
        settle(reject)(error);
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

let running = null;

function launchBrowser(browser, timeout) {
  return new Promise((resolve, reject) => {
    const profile = mkdtempSync(join(tmpdir(), 'design-atlas-profile-'));
    const args = [
      browser.mode === 'headless' ? '--headless' : '--headless=new',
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
    const proc = spawn(browser.path, args, { stdio: ['ignore', 'ignore', 'pipe'], detached: process.platform !== 'win32' });
    running = { proc, profile };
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
      finish(reject, new Error(`browser did not open its debugging port within ${timeout} ms. Some desktop browser builds stall in headless mode; try --browser with another Chromium-based binary, or raise --timeout.`));
    }, timeout);
    proc.stderr.setEncoding('utf8');
    proc.stderr.on('data', (chunk) => {
      err += chunk;
      const match = err.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) finish(resolve, match[1]);
    });
    proc.on('error', (error) => finish(reject, new Error(`could not start ${browser.path}: ${error.message}`)));
    proc.on('exit', (code, signal) => {
      const detail = err.split('\n').map((line) => line.trim()).filter(Boolean).slice(-2).join(' | ');
      finish(reject, new Error(`browser exited before capture (exit ${code ?? `signal ${signal}`})${detail ? `: ${detail}` : ''}. Try --browser with another Chromium-based binary.`));
    });
  });
}

function killBrowser(proc, signal) {
  try {
    if (process.platform === 'win32') proc.kill(signal);
    else process.kill(-proc.pid, signal);
  } catch {}
}

function removeProfile(profile) {
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {}
}

function stopOnSignal(signal, code) {
  process.on(signal, () => {
    if (running) {
      killBrowser(running.proc, 'SIGKILL');
      removeProfile(running.profile);
    }
    process.exit(code);
  });
}

async function stopBrowser() {
  if (!running) return;
  const { proc, profile } = running;
  if (proc.pid && proc.exitCode === null && proc.signalCode === null) {
    await new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(() => {
        finish();
      }, 2000);
      proc.once('exit', finish);
      killBrowser(proc, 'SIGTERM');
    });
  }
  if (proc.pid) killBrowser(proc, 'SIGKILL');
  removeProfile(profile);
  running = null;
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

function cssPath(el) {
  if (!(el instanceof Element)) return '';
  const esc = (value) => (window.CSS && CSS.escape ? CSS.escape(value) : String(value).replace(/[^a-zA-Z0-9_-]/g, '\\$&'));
  const parts = [];
  let node = el;
  while (node && node.nodeType === 1 && parts.length < 4) {
    if (node.id && document.querySelectorAll(`#${esc(node.id)}`).length === 1) {
      parts.unshift(`#${esc(node.id)}`);
      break;
    }
    let part = node.localName;
    const classes = [...node.classList].filter((name) => /^[a-zA-Z_-][\w-]*$/.test(name) && name.length < 40).slice(0, 2);
    if (classes.length) part += `.${classes.join('.')}`;
    const parent = node.parentElement;
    if (parent) {
      const same = [...parent.children].filter((child) => child.localName === node.localName);
      if (same.length > 1) part += `:nth-of-type(${same.indexOf(node) + 1})`;
    }
    parts.unshift(part);
    if (node.localName === 'body' || node.localName === 'html') break;
    node = parent;
  }
  return parts.join(' > ');
}

function pageTools() {
  const probe = document.createElement('i');
  probe.style.cssText = 'display:none!important;transition:none!important;animation:none!important';
  const cache = new Map();
  const read = (text) => {
    const m = /^(rgba?|color)\((?:srgb\s)?([^)]*)\)$/.exec(text);
    if (!m || (m[1] === 'color' && !text.startsWith('color(srgb '))) return null;
    const n = m[2].split(/[\s,/]+/).filter(Boolean).map((part) => (part === 'none' ? 0 : parseFloat(part) / (part.endsWith('%') ? 100 : 1)));
    if (n.length < 3 || n.some((v) => !Number.isFinite(v))) return null;
    const scale = m[1] === 'color' ? 255 : 1;
    return [...n.slice(0, 3).map((v) => Math.min(255, Math.max(0, v * scale))), n[3] ?? 1];
  };
  const resolve = (value) => {
    document.documentElement.append(probe);
    probe.style.setProperty('color', 'rgb(1, 2, 3)', 'important');
    probe.style.setProperty('color', value, 'important');
    const text = getComputedStyle(probe).color;
    probe.remove();
    return text;
  };
  const parse = (value) => {
    if (!cache.has(value)) cache.set(value, read(value) ?? read(resolve(`color-mix(in srgb, ${value}, ${value})`)));
    return cache.get(value);
  };
  const over = (top, bottom) => {
    const a = top[3] + bottom[3] * (1 - top[3]);
    if (a === 0) return [0, 0, 0, 0];
    return [0, 1, 2].map((i) => (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / a).concat(a);
  };
  const canvas = read(resolve('Canvas')) ?? [255, 255, 255, 1];
  const composite = (el, start, withOpacity) => {
    let colour = start;
    for (let node = el; node && (withOpacity || colour[3] < 1); node = node.parentElement) {
      const s = getComputedStyle(node);
      colour = over(colour, parse(s.backgroundColor) ?? [0, 0, 0, 0]);
      if (withOpacity) colour = [...colour.slice(0, 3), colour[3] * Number(s.opacity)];
    }
    return over(colour, canvas);
  };
  const opacity = (el) => {
    let value = 1;
    for (let node = el; node; node = node.parentElement) value *= Number(getComputedStyle(node).opacity);
    return value;
  };
  const hex = (c) => `#${c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
  const pen = document.createElement('canvas').getContext('2d');
  const textRects = (el) => [...el.childNodes].filter((node) => node.nodeType === 3 && node.data.trim()).flatMap((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const s = getComputedStyle(el);
    pen.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const ink = pen.measureText(node.data.trim());
    const above = Math.max(0, ink.fontBoundingBoxAscent - ink.actualBoundingBoxAscent);
    const below = Math.max(0, ink.fontBoundingBoxDescent - ink.actualBoundingBoxDescent);
    const flat = s.writingMode === 'horizontal-tb';
    return [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0)
      .map((r) => (flat && above + below < r.height * 0.8 ? new DOMRect(r.left, r.top + above, r.width, r.height - above - below) : r));
  });
  const bring = (el, saved) => {
    for (let node = el.parentElement; node; node = node.parentElement) if (!saved.has(node)) saved.set(node, [node.scrollLeft, node.scrollTop]);
    el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
  };
  const putBack = (saved) => {
    for (const [node, [left, top]] of saved) if (node.scrollLeft !== left || node.scrollTop !== top) node.scrollTo({ left, top, behavior: 'instant' });
  };
  return { parse, over, composite, opacity, hex, textRects, bring, putBack };
}

function pageObstacles(cssPath) {
  const flat = (text) => String(text || '').replace(/\s+/g, ' ').trim();
  const body = flat(document.body?.innerText);
  const WALL = /just a moment|attention required|access (to this page has been |is )?denied|verify(ing)? (that )?you are (a )?human|are you (a )?(human|robot)|checking your browser|unusual traffic|request (was )?blocked|you have been blocked|security (check|verification)/i;
  const title = flat(document.title);
  const heading = flat(document.querySelector('h1, h2, h3')?.innerText);
  const challenge = WALL.test(title) ? title
    : body.length < 800 ? body.match(WALL)?.[0] ?? null
      : body.length < 3000 && heading.length < 80 && WALL.test(heading) ? heading : null;
  const NOTICE = /cookie|consent|gdpr|newsletter|subscribe|sign up|suscr|consentimiento|einwillig|datenschutz|abonne/i;
  const hits = new Map();
  const STEPS = 10;
  for (let i = 0; i < STEPS; i += 1) {
    for (let j = 0; j < STEPS; j += 1) {
      let node = document.elementFromPoint(innerWidth * (i + 0.5) / STEPS, innerHeight * (j + 0.5) / STEPS);
      let top = null;
      for (; node && node !== document.body && node !== document.documentElement; node = node.parentElement ?? node.getRootNode().host ?? null) {
        if (node.matches('dialog[open], [aria-modal="true"], [role="dialog"]') || getComputedStyle(node).position === 'fixed') top = node;
      }
      if (top) hits.set(top, (hits.get(top) ?? 0) + 1);
    }
  }
  let overlay = null;
  for (const [node, count] of hits) {
    const share = count / (STEPS * STEPS);
    const text = flat(node.innerText || node.shadowRoot?.textContent || node.textContent);
    const modal = node.matches('dialog[open], [aria-modal="true"], [role="dialog"]') || node.querySelector('dialog[open], [aria-modal="true"], [role="dialog"]');
    if (share < 0.15 || (!modal && !(NOTICE.test(text) && text.length < 3000)) || (overlay && overlay.share >= share)) continue;
    overlay = { selector: cssPath(node), share, text: text.slice(0, 80) };
  }
  return { challenge, overlay };
}

function pageProbe(cssPath, pageTools, MAX_PIXEL) {
  const started = performance.now();
  const budget = 4000;
  const outOfTime = () => performance.now() - started > budget;
  const SAMPLES = 10;
  const viewW = document.documentElement.clientWidth || window.innerWidth;
  const viewH = window.innerHeight;
  const clip = (text, n = 60) => {
    const flat = String(text || '').replace(/\s+/g, ' ').trim();
    return flat.length > n ? `${flat.slice(0, n - 1)}…` : flat;
  };
  const round = (n) => Math.round(n * 100) / 100;
  const visible = (el, style) => {
    const s = style || getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || s.visibility === 'collapse' || Number(s.opacity) === 0) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  const overflow = [];
  const all = document.body ? document.body.getElementsByTagName('*') : [];
  const scanLimit = Math.min(all.length, 6000);
  const clipsX = (el) => {
    for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
      const ox = getComputedStyle(node).overflowX;
      if (ox !== 'visible') return true;
    }
    return false;
  };
  for (let i = 0; i < scanLimit && overflow.length < SAMPLES; i += 1) {
    const el = all[i];
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.right <= viewW + 1) continue;
    const parent = el.parentElement;
    if (parent && parent !== document.body && parent.getBoundingClientRect().right > viewW + 1) continue;
    const style = getComputedStyle(el);
    if (style.position === 'fixed' || !visible(el, style) || clipsX(el)) continue;
    overflow.push({ selector: cssPath(el), right: Math.round(r.right), width: Math.round(r.width) });
  }

  const brokenImages = [];
  for (const img of document.images) {
    if (brokenImages.length >= 20) break;
    const src = img.currentSrc || img.getAttribute('src') || '';
    if (img.complete && img.naturalWidth === 0 && src) brokenImages.push({ src: clip(src, 200), selector: cssPath(img) });
  }

  const hiddenFromSight = (el) => {
    for (let node = el; node && node !== document.body; node = node.parentElement) {
      const s = getComputedStyle(node);
      const r = node.getBoundingClientRect();
      if ((r.width <= 1 || r.height <= 1) && s.overflow !== 'visible') return true;
      if (/^inset\((50|100)%/.test(s.clipPath)) return true;
      const c = /absolute|fixed/.test(s.position) && /^rect\(([^)]*)\)$/.exec(s.clip);
      const [top, right, bottom, left] = c ? c[1].split(/[\s,]+/).map(parseFloat) : [];
      if (right - left <= 1 || bottom - top <= 1) return true;
    }
    return false;
  };
  const renderedSize = (el, style) => {
    const m = (el.getScreenCTM ? el : el.closest('foreignObject'))?.getScreenCTM?.();
    return parseFloat(style.fontSize) * (m ? Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) : 1);
  };

  const textEls = [];
  const seen = new Set();
  if (document.body) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let scanned = 0;
    while (walker.nextNode() && scanned < 20000 && textEls.length < 1500) {
      scanned += 1;
      const node = walker.currentNode;
      if (!node.data.trim()) continue;
      const el = node.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      if (/^(script|style|noscript|template|option|title)$/.test(el.localName)) continue;
      const style = getComputedStyle(el);
      if (!visible(el, style) || hiddenFromSight(el)) continue;
      textEls.push({ el, style });
    }
  }

  const small = { count: 0, samples: [] };
  for (const { el, style } of textEls) {
    const fs = renderedSize(el, style);
    if (fs < 12) {
      small.count += 1;
      if (small.samples.length < SAMPLES) small.samples.push({ selector: cssPath(el), font_size: round(fs), text: clip(el.textContent) });
    }
  }

  const tight = { count: 0, samples: [] };
  const long = { count: 0, samples: [] };
  const blocks = document.querySelectorAll('p, li, blockquote, dd, figcaption');
  for (let i = 0; i < blocks.length && i < 2000 && !outOfTime(); i += 1) {
    const el = blocks[i];
    const style = getComputedStyle(el);
    if (!visible(el, style)) continue;
    const fs = parseFloat(style.fontSize);
    if (!fs) continue;
    const r = el.getBoundingClientRect();
    const text = el.textContent.trim();
    if (!text) continue;
    if (el.localName === 'p' || el.localName === 'li') {
      const normal = style.lineHeight === 'normal';
      const lh = normal ? fs * 1.2 : parseFloat(style.lineHeight);
      const range = document.createRange();
      range.selectNodeContents(el);
      const tops = [];
      for (const box of range.getClientRects()) if (box.width > 1 && !tops.some((top) => Math.abs(top - box.top) < fs * 0.6)) tops.push(box.top);
      const lines = tops.length;
      if (lh && lines > 1 && fs < 32 && lh / fs < 1.3) {
        tight.count += 1;
        if (tight.samples.length < SAMPLES) tight.samples.push({ selector: cssPath(el), ratio: round(lh / fs), line_height: normal ? 'normal' : round(lh), font_size: round(fs), lines });
      }
    }
    const width = r.width - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
    const chars = Math.round(width / (0.5 * fs));
    if (chars > 80 && text.length > 80 && !/flex|grid/.test(style.display)) {
      long.count += 1;
      if (long.samples.length < SAMPLES) long.samples.push({ selector: cssPath(el), chars_per_line: chars, width: Math.round(width), font_size: round(fs), text: clip(text) });
    }
  }

  const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter((el) => {
    const style = getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
  const skips = [];
  let previous = 0;
  for (const el of headings) {
    const level = Number(el.localName[1]);
    if (previous && level - previous > 1 && skips.length < SAMPLES) skips.push({ from: `h${previous}`, to: `h${level}`, selector: cssPath(el), text: clip(el.textContent) });
    previous = level;
  }
  const h1Count = headings.filter((el) => el.localName === 'h1').length;

  const targets = { count: 0, under_44: 0, samples: [] };
  const controls = document.querySelectorAll('a[href], button, [role="button"], input:not([type="hidden"]), select, textarea, summary');
  for (let i = 0; i < controls.length && i < 3000; i += 1) {
    const el = controls[i];
    const style = getComputedStyle(el);
    if (!visible(el, style)) continue;
    if (el.localName === 'a' && style.display === 'inline' && el.parentElement) {
      const inText = [...el.parentElement.childNodes].some((node) => node.nodeType === 3 && node.data.trim());
      if (inText) continue;
    }
    const own = el.getBoundingClientRect();
    if (own.width <= 1 || own.height <= 1) continue;
    const boxes = [own];
    if (el.matches('input[type="checkbox"], input[type="radio"]')) for (const label of el.labels ?? []) boxes.push(label.getBoundingClientRect());
    const r = { width: Math.max(...boxes.map((b) => b.width)), height: Math.max(...boxes.map((b) => b.height)) };
    if (r.width < 44 || r.height < 44) targets.under_44 += 1;
    if (r.width < 24 || r.height < 24) {
      targets.count += 1;
      if (targets.samples.length < SAMPLES) targets.samples.push({ selector: cssPath(el), width: round(r.width), height: round(r.height), text: clip(el.textContent || el.getAttribute('aria-label') || el.getAttribute('value') || '', 40) });
    }
  }

  const covered = { count: 0, samples: [] };
  const stretched = (hit, x, y) => {
    if (!hit.matches('a, button')) return false;
    const paints = [null, '::before', '::after'].some((part) => {
      const s = getComputedStyle(hit, part);
      return s.content !== 'none' && (s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor));
    });
    if (paints) return false;
    const range = document.createRange();
    range.selectNodeContents(hit);
    return ![...range.getClientRects()].some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
  };
  for (const { el } of textEls) {
    if (outOfTime()) break;
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    if (x < 0 || y < 0 || x >= viewW || y >= viewH) continue;
    const hit = document.elementFromPoint(x, y);
    if (!hit || hit === el || el.contains(hit) || hit.contains(el)) continue;
    if ([...(hit.labels ?? [])].some((label) => label.contains(el))) continue;
    if (stretched(hit, x, y)) continue;
    covered.count += 1;
    if (covered.samples.length < SAMPLES) covered.samples.push({ selector: cssPath(el), covered_by: cssPath(hit), text: clip(el.textContent) });
  }

  const { parse, composite, opacity, hex, textRects, bring, putBack } = pageTools();
  const luminance = (c) => {
    const ch = c.slice(0, 3).map((v) => {
      const x = v / 255;
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  const contrast = { measured: 0, unknown: 0, failures_count: 0, failures: [], unknown_samples: [] };
  const pixelTargets = [];
  const pixelCandidates = [];
  const scrolled = new Map();
  const sheet = new CSSStyleSheet();
  sheet.replaceSync('*, *::before, *::after { pointer-events: auto !important; }');
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  const stackAt = (el) => {
    const r = textRects(el)[0];
    const stack = r ? document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2) : [];
    return stack.includes(el) ? stack.slice(stack.indexOf(el)) : null;
  };
  const backdropIssue = (el) => {
    let stack = stackAt(el);
    if (!stack) {
      bring(el, scrolled);
      stack = stackAt(el);
    }
    if (!stack) return { reason: 'clipped or outside the visible page' };
    for (const node of stack) {
      const own = node.contains(el);
      const s = getComputedStyle(node);
      if (own && /text/.test(s.webkitBackgroundClip || s.backgroundClip)) return { reason: 'text filled with a background' };
      if (s.backgroundImage !== 'none') return { reason: 'background image or gradient', pixel: true };
      const bg = parse(s.backgroundColor);
      if (!bg) return { reason: 'unreadable background colour', pixel: true };
      if (!own && !el.contains(node) && (bg[3] > 0 || node.closest('img, video, canvas, svg, iframe, object, embed'))) return { reason: 'over another element or an image', pixel: true };
      if (own && bg[3] >= 1) return null;
    }
    return null;
  };
  for (const { el, style } of textEls.slice(0, 200)) {
    if (outOfTime()) break;
    if (el.closest(':disabled, [aria-disabled="true"]')) continue;
    const fg = parse(style.webkitTextFillColor || style.color);
    const issue = el.getScreenCTM ? { reason: 'text inside an svg' } : fg ? backdropIssue(el) : { reason: 'unreadable text colour' };
    const fs = parseFloat(style.fontSize);
    const large = fs >= 24 || (fs >= 18.66 && Number(style.fontWeight) >= 700);
    const min = large ? 3 : 4.5;
    if (issue) {
      contrast.unknown += 1;
      if (contrast.unknown_samples.length < 5) contrast.unknown_samples.push({ selector: cssPath(el), ratio: 'unknown', reason: issue.reason });
      if (issue.pixel && fg[3] > 0 && pixelCandidates.length < MAX_PIXEL) {
        pixelTargets.push(el);
        pixelCandidates.push({ selector: cssPath(el), fg: [...fg.slice(0, 3), fg[3] * opacity(el)], required: min });
      }
      continue;
    }
    const bg = composite(el, [0, 0, 0, 0], true);
    const fgSolid = composite(el, fg, true);
    const l1 = luminance(fgSolid);
    const l2 = luminance(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    contrast.measured += 1;
    if (ratio < min) {
      contrast.failures_count += 1;
      if (contrast.failures.length < 20) contrast.failures.push({ selector: cssPath(el), ratio: round(ratio), fg: hex(fgSolid), bg: hex(bg), font_size: round(fs), large, required: min, text: clip(el.textContent, 40) });
    }
  }
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((item) => item !== sheet);
  putBack(scrolled);
  window.__designAtlasPixel = pixelTargets;
  if (!contrast.unknown_samples.length) delete contrast.unknown_samples;

  const leaks = { count: 0, samples: [] };
  const LEAK = /\[object Object\]|\bNaN\b|\bundefined\b|Invalid Date|\{\{[^}]*\}\}/;
  const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node && !outOfTime(); node = walker.nextNode()) {
    const host = node.parentElement;
    if (!host || host.closest('script, style, noscript, code, pre, kbd, samp, textarea')) continue;
    const text = node.textContent;
    const hit = text && text.match(LEAK);
    if (!hit || !visible(host)) continue;
    leaks.count += 1;
    if (leaks.samples.length < SAMPLES) leaks.samples.push({ selector: cssPath(host), match: hit[0], text: clip(text) });
  }

  const inputZoom = { count: 0, samples: [] };
  if (viewW <= 480) {
    for (const el of document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]):not([type=file]):not([type=color]), select, textarea')) {
      const style = getComputedStyle(el);
      if (!visible(el, style)) continue;
      const fs = parseFloat(style.fontSize);
      if (fs >= 16) continue;
      inputZoom.count += 1;
      if (inputZoom.samples.length < SAMPLES) inputZoom.samples.push({ selector: cssPath(el), font_size: round(fs) });
    }
  }

  const ariaRefs = [];
  for (const el of document.querySelectorAll('[aria-labelledby], [aria-describedby], [aria-controls], [aria-owns], [aria-activedescendant], label[for]')) {
    for (const attr of ['aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns', 'aria-activedescendant', 'for']) {
      const value = el.getAttribute(attr);
      if (!value || (attr === 'aria-controls' && el.getAttribute('aria-expanded') === 'false')) continue;
      for (const id of value.split(/\s+/).filter(Boolean)) {
        if (!document.getElementById(id) && ariaRefs.length < SAMPLES) ariaRefs.push({ selector: cssPath(el), attribute: attr, missing_id: id });
      }
    }
  }

  return {
    overflow_elements: overflow,
    broken_images: brokenImages,
    small_text: small,
    tight_line_height: tight,
    long_lines: long,
    heading_skips: skips,
    h1_count: h1Count,
    small_targets: targets,
    covered_text: covered,
    contrast,
    placeholder_leaks: leaks,
    input_zoom: inputZoom,
    broken_references: ariaRefs,
    pixel_candidates: pixelCandidates,
    text_elements_scanned: textEls.length,
    truncated: outOfTime(),
  };
}

function pageFacts(cssPath, pageTools) {
  const started = performance.now();
  const budget = 5000;
  const outOfTime = () => performance.now() - started > budget;
  const viewW = document.documentElement.clientWidth || window.innerWidth;
  const viewH = window.innerHeight;
  const scrollY = window.scrollY || 0;
  const clip = (text, n = 120) => {
    const flat = String(text || '').replace(/\s+/g, ' ').trim();
    return flat.length > n ? `${flat.slice(0, n - 1)}…` : flat;
  };
  const visible = (el, s) => {
    if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const top = (el) => el.getBoundingClientRect().top + scrollY;
  const firstFamily = (stack) => String(stack || '').split(',')[0].replace(/["']/g, '').trim();
  const bump = (map, key, n = 1) => { if (key) map.set(key, (map.get(key) || 0) + n); };
  const ranked = (map, limit = 12) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
  const { parse, composite, hex } = pageTools();
  const clear = (c) => parse(c)?.[3] === 0;
  const pageBackground = () => {
    const root = document.documentElement;
    const body = document.body;
    let page = composite(clear(getComputedStyle(root).backgroundColor) && body ? body : root, [0, 0, 0, 0]);
    if (!body) return hex(page);
    const pageH = Math.max(root.scrollHeight, viewH);
    const textLength = body.innerText.length;
    const covers = (el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (!visible(el, s) || r.left > viewW * 0.02 || r.right < viewW * 0.98) return false;
      const behind = Number(s.zIndex) < 0;
      if (s.position === 'fixed' && behind) return r.top <= 0 && r.bottom >= viewH;
      if (r.height < pageH * 0.9) return false;
      return behind || !/fixed|absolute/.test(s.position) || (textLength > 0 && el.innerText.length >= textLength / 2);
    };
    for (let level = [body]; level.length;) {
      const found = level.filter(covers);
      for (const el of found) if (!clear(getComputedStyle(el).backgroundColor)) page = composite(el, [0, 0, 0, 0]);
      level = found.flatMap((el) => [...el.children]);
    }
    return hex(page);
  };
  const EMOJI = /^(?:\p{Extended_Pictographic}|\p{Emoji_Presentation}|\uFE0F|\u200D|\s)+$/u;
  const SYMBOL = /^[©®™\u2190-\u21FF\u2934\u2935\u2B05-\u2B07\s]+$/u;

  const fontChars = new Map();
  const headingFonts = new Map();
  const textColours = new Map();
  const emojiIcons = [];
  let visibleChars = 0;
  let emDashes = 0;
  let largest = null;
  const seen = new Set();
  if (document.body) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let scanned = 0;
    while (walker.nextNode() && scanned < 30000 && !outOfTime()) {
      scanned += 1;
      const node = walker.currentNode;
      const text = node.data.trim();
      if (!text) continue;
      const el = node.parentElement;
      if (!el || /^(script|style|noscript|template|code|pre|kbd|samp)$/.test(el.localName)) continue;
      const s = getComputedStyle(el);
      if (!visible(el, s)) continue;
      visibleChars += text.length;
      emDashes += (text.match(/\u2014/g) || []).length;
      bump(fontChars, firstFamily(s.fontFamily), text.length);
      const size = parseFloat(s.fontSize);
      if (text.length > 1 && (!largest || size > largest.size)) largest = { size, weight: Number(s.fontWeight), font: firstFamily(s.fontFamily) };
      const ink = parse(s.webkitTextFillColor || s.color);
      if (ink && ink[3] > 0) bump(textColours, hex(composite(el, ink)), text.length);
      if (/^h[1-3]$/.test(el.localName) || el.closest('h1,h2,h3')) bump(headingFonts, firstFamily(s.fontFamily), text.length);
      if (!seen.has(el) && EMOJI.test(text) && !SYMBOL.test(text) && text.length <= 4 && emojiIcons.length < 20) {
        seen.add(el);
        emojiIcons.push({ selector: cssPath(el), text });
      }
    }
  }

  const textOf = (sel, limit, n = 160) => [...document.querySelectorAll(sel)]
    .filter((el) => visible(el, getComputedStyle(el)))
    .slice(0, limit)
    .map((el) => clip(el.innerText || el.textContent, n))
    .filter(Boolean);
  const headings = textOf('h1, h2, h3', 40);
  const h1 = textOf('h1', 3);
  const buttons = textOf('button, a[role="button"], [class*="btn"], [class*="button"], input[type="submit"]', 40, 60);
  const paragraphs = textOf('p, li', 60, 220);

  const bgColours = new Map();
  const gradients = [];
  const gradientText = [];
  const radii = new Map();
  const controlRadii = new Map();
  let boxes = 0;
  let shadows = 0;
  let raised = 0;
  const blurred = (value) => value.split(/,(?![^(]*\))/).some((part) => !/inset/.test(part) && parseFloat(part.replace(/[a-z-]+\([^)]*\)/g, '').trim().split(/\s+/)[2]) > 0);
  let blur = 0;
  let transitionAll = 0;
  let infinite = 0;
  const all = document.body ? document.body.getElementsByTagName('*') : [];
  const limit = Math.min(all.length, 8000);
  for (let i = 0; i < limit && !outOfTime(); i += 1) {
    const el = all[i];
    const s = getComputedStyle(el);
    if (!visible(el, s)) continue;
    const r = el.getBoundingClientRect();
    const area = Math.round(r.width * r.height);
    if (!clear(s.backgroundColor)) bump(bgColours, hex(composite(el, [0, 0, 0, 0])), area);
    if (/gradient\(/.test(s.backgroundImage)) {
      const clipText = /text/.test(s.webkitBackgroundClip || s.backgroundClip || '');
      const entry = { selector: cssPath(el), value: clip(s.backgroundImage, 220), area };
      if (clipText) { if (gradientText.length < 10) gradientText.push(entry); }
      else if (gradients.length < 15) gradients.push(entry);
    }
    const hasBox = !clear(s.backgroundColor) || parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none';
    if (hasBox && r.width >= 40 && r.height >= 24) {
      boxes += 1;
      const rad = parseFloat(s.borderTopLeftRadius) || 0;
      const bucket = rad >= Math.min(r.width, r.height) / 2 - 1 ? 'pill' : rad >= 20 ? '20+' : rad >= 12 ? '12-19' : rad >= 6 ? '6-11' : rad > 0 ? '1-5' : '0';
      bump(radii, bucket);
      if (el.matches('button, input, select, textarea, summary, a, [role="button"]') && r.height <= 80 && r.width < viewW * 0.9) bump(controlRadii, bucket);
      if (s.boxShadow !== 'none') shadows += 1;
      if (s.boxShadow !== 'none' && blurred(s.boxShadow)) raised += 1;
    }
    if (s.backdropFilter && s.backdropFilter !== 'none') blur += 1;
    if (/(^|,\s*)all\b/.test(s.transitionProperty) && parseFloat(s.transitionDuration) > 0) transitionAll += 1;
    if (s.animationIterationCount === 'infinite' && s.animationName !== 'none') infinite += 1;
  }

  const firstScreen = new Map();
  let points = 0;
  for (let y = 0.5; y < 10; y += 1) {
    for (let x = 0.5; x < 16; x += 1) {
      const el = document.elementFromPoint((viewW * x) / 16, (viewH * y) / 10);
      if (!el) continue;
      points += 1;
      bump(firstScreen, /^(img|video|canvas|picture)$/.test(el.localName) ? 'image' : hex(composite(el, [0, 0, 0, 0])));
    }
  }

  const ctaLike = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const filled = !clear(s.backgroundColor) || /gradient/.test(s.backgroundImage) || parseFloat(s.borderTopWidth) > 0;
    return filled && r.height >= 28 && r.width >= 60 && visible(el, s);
  };
  let hero = null;
  const firstH1 = [...document.querySelectorAll('h1')].find((el) => visible(el, getComputedStyle(el)));
  if (firstH1) {
    let section = firstH1;
    while (section.parentElement && section.parentElement !== document.body && section.parentElement.getBoundingClientRect().height < viewH * 1.4) section = section.parentElement;
    const hs = getComputedStyle(firstH1);
    const hr = firstH1.getBoundingClientRect();
    const words = document.createRange();
    words.selectNodeContents(firstH1);
    const ink = words.getBoundingClientRect();
    const oneLine = ink.height < 1.5 * Math.max(...[...words.getClientRects()].map((r) => r.height));
    const centred = /center$/.test(hs.textAlign) || (oneLine && ink.width < viewW * 0.8 && Math.abs(ink.left + ink.width / 2 - viewW / 2) < viewW * 0.05);
    const ctas = [...section.querySelectorAll('a, button')].filter((el) => top(el) > top(firstH1) && top(el) - top(firstH1) < viewH && ctaLike(el));
    const before = [...section.querySelectorAll('span, div, a, p')].filter((el) => {
      const r = el.getBoundingClientRect();
      if (top(el) >= top(firstH1) || top(firstH1) - top(el) > 160 || r.height > 44 || r.width > viewW * 0.6) return false;
      const s = getComputedStyle(el);
      return parseFloat(s.borderTopLeftRadius) >= r.height / 2 - 1 && (!clear(s.backgroundColor) || parseFloat(s.borderTopWidth) > 0) && el.innerText.trim().length > 0;
    });
    hero = {
      h1: clip(firstH1.innerText, 160),
      h1_font_size: parseFloat(hs.fontSize),
      h1_font: firstFamily(hs.fontFamily),
      centred,
      in_first_viewport: top(firstH1) < viewH,
      cta_count: ctas.length,
      ctas: ctas.slice(0, 4).map((el) => clip(el.innerText, 40)),
      pill_above: before.slice(0, 1).map((el) => clip(el.innerText, 60))[0] || null,
    };
  }

  const cardRows = [];
  const parents = new Set();
  for (const icon of document.querySelectorAll('svg, img, i, span')) {
    if (outOfTime() || cardRows.length >= 8) break;
    const card = icon.closest('div, li, article, a');
    const row = card && card.parentElement;
    if (!row || parents.has(row)) continue;
    const kids = [...row.children].filter((k) => visible(k, getComputedStyle(k)));
    if (kids.length < 3 || kids.length > 6) continue;
    parents.add(row);
    const rects = kids.map((k) => k.getBoundingClientRect());
    const sameRow = rects.every((r) => Math.abs(r.top - rects[0].top) < 8);
    const sameSize = rects.every((r) => Math.abs(r.width - rects[0].width) < 6);
    const shaped = kids.every((k) => k.querySelector('h2, h3, h4, strong, [class*="title"]') && k.querySelector('svg, img, [class*="icon"]') && (k.innerText || '').length < 400);
    if (sameRow && sameSize && shaped) cardRows.push({ selector: cssPath(row), count: kids.length, titles: kids.map((k) => clip((k.querySelector('h2, h3, h4, strong, [class*="title"]') || k).innerText, 50)) });
  }

  const html = document.documentElement.outerHTML;
  const iconSets = [];
  for (const [name, re] of [['lucide', /lucide/], ['heroicons', /heroicon/], ['tabler', /tabler-icon|ti ti-/], ['font-awesome', /\bfa-(solid|regular|brands)|\bfas fa-/], ['material', /material-(icons|symbols)/], ['phosphor', /\bph-|phosphor/]]) {
    if (re.test(html)) iconSets.push(name);
  }
  const generator = document.querySelector('meta[name="generator"]')?.content || null;
  const leftovers = [];
  for (const re of [/Edit with Lovable/i, /Made with (Framer|Webflow|v0|Bolt|Lovable)/i, /Built with (v0|Bolt|Lovable)/i, /lorem ipsum/i, /Your (Company|Brand) Name/i]) {
    const m = document.body && document.body.innerText.match(re);
    if (m) leftovers.push(m[0]);
  }

  const metaContent = (sel) => document.querySelector(sel)?.getAttribute('content') || null;
  const iconLink = document.querySelector('link[rel~="icon"]');
  const meta = {
    description: clip(metaContent('meta[name="description"]'), 200) || null,
    og_image: metaContent('meta[property="og:image"]') || metaContent('meta[name="twitter:image"]'),
    favicon: iconLink ? iconLink.getAttribute('href') : null,
  };

  const anchors = [...document.querySelectorAll('a, [role="button"], button')];
  let deadLinks = 0;
  const deadSamples = [];
  for (const a of anchors) {
    if (outOfTime()) break;
    const href = a.localName === 'a' ? (a.getAttribute('href') ?? '') : null;
    const dead = a.localName === 'a' && (href === '' || href === '#' || /^javascript:/i.test(href));
    if (!dead || !visible(a, getComputedStyle(a)) || !(a.innerText || '').trim()) continue;
    deadLinks += 1;
    if (deadSamples.length < 5) deadSamples.push(clip(a.innerText, 40));
  }

  const quoteBlocks = [...document.querySelectorAll('blockquote, figure, [class*="testimonial" i], [class*="review" i], [class*="quote" i]')].filter((el) => !el.querySelector('blockquote, [class*="testimonial" i]') || el.localName === 'blockquote');
  const testimonials = [];
  for (const el of quoteBlocks.slice(0, 30)) {
    if (outOfTime()) break;
    const text = (el.closest('figure, li, article, [class*="testimonial" i], [class*="card" i]') || el).innerText || '';
    if (text.length < 30 || text.length > 900) continue;
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
    const attribution = lines.slice(1).find((l) => l.length < 60) || '';
    testimonials.push({ text: clip(lines[0], 80), attribution: clip(attribution, 60) });
  }
  const stars = (document.body?.innerText.match(/★{5}|⭐{5}|5\.0 ?(stars?|★)/g) || []).length;

  const revealSelectors = '[data-aos], [data-sal], [data-scroll], [data-animate], [data-framer-appear-id], .wow, [class*="aos-" i], [class*="fade-up" i], [class*="fade-in" i], [class*="reveal" i], [class*="animate-on-scroll" i], [class*="motion-safe:animate" i], [class*="animate-fade" i], [class*="animate-slide" i]';
  const reveals = document.querySelectorAll(revealSelectors).length;
  let settledReveals = 0;
  for (const el of document.querySelectorAll('[style*="opacity"]')) {
    const st = el.getAttribute('style') || '';
    if (/opacity:\s*1\b/.test(st) && /transform:\s*(none|translate[XY]?\(0(px)?\)|translateY\(0px\))/.test(st)) settledReveals += 1;
    if (settledReveals > 500) break;
  }
  let hiddenBelow = 0;
  for (const el of document.querySelectorAll('section, h2, h3, p, img, li')) {
    if (outOfTime() || hiddenBelow > 200) break;
    const r = el.getBoundingClientRect();
    if (r.top + scrollY < viewH || r.height === 0) continue;
    const st = getComputedStyle(el);
    if (Number(st.opacity) === 0 && st.transform !== 'none') hiddenBelow += 1;
  }

  const images = [...document.querySelectorAll('img')].map((img) => ({ src: img.currentSrc || img.src || '', alt: img.alt || '' }));
  const hostOf = (src) => { try { return new URL(src, location.href).hostname; } catch { return ''; } };
  const imageHosts = {};
  for (const img of images) { const h = hostOf(img.src); if (h) imageHosts[h] = (imageHosts[h] || 0) + 1; }
  const generatedImages = images.filter((img) => /dall[-_ ]?e|midjourney|stable[-_ ]?diffusion|ai[-_ ]generated|generated[-_ ]image|leonardo\.ai|firefly/i.test(`${img.src} ${img.alt}`)).length;

  let eyebrows = 0;
  const splitHeadings = [];
  for (const h of document.querySelectorAll('h1, h2, h3')) {
    if (outOfTime()) break;
    if (!h.getClientRects().length) continue;
    const prev = h.previousElementSibling || h.parentElement?.previousElementSibling;
    const label = prev && visible(prev, getComputedStyle(prev)) ? prev.textContent.trim() : '';
    if (label && label.length <= 48) {
      let holder = prev;
      for (let next = prev; next; next = [...next.children].find((child) => child.textContent.trim() === label)) holder = next;
      const ps = getComputedStyle(holder);
      if (ps.textTransform === 'uppercase' && parseFloat(ps.fontSize) <= 14 && parseFloat(ps.letterSpacing) >= parseFloat(ps.fontSize) * 0.06) eyebrows += 1;
    }
    const base = getComputedStyle(h).color;
    const odd = [...h.querySelectorAll('span, em, strong, mark, b, i')].find((el) => el.textContent.trim() && getComputedStyle(el).color !== base);
    if (odd && splitHeadings.length < 10) splitHeadings.push(clip(h.textContent, 60));
  }
  let arrowControls = 0;
  const ARROW = /(?<![a-z])arrow|Arrow/;
  for (const el of document.querySelectorAll('a, button')) {
    if (outOfTime()) break;
    if (!el.getClientRects().length) continue;
    const text = el.textContent || '';
    const svgArrow = [...el.querySelectorAll('svg')].map((svg) => `${svg.getAttribute('class') || ''} ${svg.getAttribute('data-icon') || ''} ${svg.getAttribute('aria-label') || ''}`).some((name) => ARROW.test(name) || /chevron-right|move-right|up-right/i.test(name));
    if (/[\u2192\u2197\u279C\u27F6]/.test(text) || svgArrow || [...el.querySelectorAll('[class]')].some((node) => ARROW.test(node.getAttribute('class')))) arrowControls += 1;
  }

  return {
    title: clip(document.title, 120),
    lang: document.documentElement.lang || null,
    page_background: pageBackground(),
    generator,
    visible_chars: visibleChars,
    em_dashes: emDashes,
    fonts: ranked(fontChars).map(([family, chars]) => ({ family, share: visibleChars ? Math.round((chars / visibleChars) * 100) / 100 : 0 })),
    heading_fonts: ranked(headingFonts, 4).map(([family]) => family),
    text_colours: ranked(textColours, 8).map(([colour]) => colour),
    first_screen: ranked(firstScreen, 6).map(([colour, n]) => ({ colour, share: Math.round((n / points) * 100) / 100 })),
    background_colours: ranked(bgColours, 10).map(([colour, area]) => ({ colour, area })),
    gradients,
    gradient_text: gradientText,
    radii: Object.fromEntries(radii),
    control_radii: Object.fromEntries(controlRadii),
    largest_text: largest,
    boxes,
    shadowed_boxes: shadows,
    raised_boxes: raised,
    backdrop_blur: blur,
    transition_all: transitionAll,
    infinite_animations: infinite,
    hero,
    card_rows: cardRows,
    emoji_icons: emojiIcons,
    icon_sets: iconSets,
    leftovers,
    meta,
    dead_links: deadLinks,
    dead_link_samples: deadSamples,
    testimonials,
    five_star_marks: stars,
    scroll_reveals: reveals,
    hidden_below_fold: hiddenBelow,
    settled_reveals: settledReveals,
    image_count: images.length,
    image_hosts: imageHosts,
    generated_images: generatedImages,
    eyebrows,
    split_colour_headings: splitHeadings,
    arrow_controls: arrowControls,
    headings,
    h1,
    buttons,
    paragraphs,
    truncated: outOfTime(),
  };
}

function pageClickCollect(cssPath, max) {
  const found = [];
  const els = document.querySelectorAll('button, [role="button"], a[href^="#"], a:not([href]), summary');
  for (const el of els) {
    if (found.length >= max) break;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.pointerEvents === 'none') continue;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    found.push(el);
  }
  window.__designAtlasClicks = { targets: found };
  return found.map((el) => ({
    selector: cssPath(el),
    text: String(el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 60),
  }));
}

function pageClickStart(index) {
  const state = window.__designAtlasClicks;
  const el = state && state.targets[index];
  if (!el || !el.isConnected) return { ok: false };
  state.mutations = 0;
  state.added = [];
  state.href = location.href;
  if (state.observer) state.observer.disconnect();
  state.observer = new MutationObserver((records) => {
    for (const record of records) {
      state.mutations += 1;
      if (state.added.length > 50) continue;
      if (record.type === 'childList') {
        for (const node of record.addedNodes) state.added.push(String(node.textContent || '').slice(0, 300));
      } else if (record.type === 'characterData') {
        state.added.push(String(record.target.data || '').slice(0, 300));
      } else if (record.type === 'attributes' && record.target.nodeType === 1) {
        const text = record.target.innerText || '';
        if (text.length < 300) state.added.push(text);
      }
    }
  });
  state.observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
  try {
    const at = el.getBoundingClientRect();
    const init = { bubbles: true, cancelable: true, composed: true, view: window, button: 0, clientX: at.left + at.width / 2, clientY: at.top + at.height / 2 };
    const pointer = { ...init, pointerId: 1, pointerType: 'mouse', isPrimary: true };
    el.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, buttons: 1 }));
    el.dispatchEvent(new MouseEvent('mousedown', { ...init, buttons: 1 }));
    el.dispatchEvent(new PointerEvent('pointerup', pointer));
    el.dispatchEvent(new MouseEvent('mouseup', init));
    el.click();
  } catch {}
  return { ok: true };
}

function pageClickEnd() {
  const state = window.__designAtlasClicks;
  if (!state || !state.observer) return { lost: true };
  state.observer.takeRecords().forEach(() => { state.mutations += 1; });
  state.observer.disconnect();
  state.observer = null;
  return { lost: false, mutations: state.mutations, added: state.added.join(' '), href_changed: location.href !== state.href };
}

const pageCall = (fn, ...args) => `(${fn.toString()})(${args.map((arg) => (typeof arg === 'function' ? arg.toString() : JSON.stringify(arg))).join(', ')})`;

async function evaluateValue(cdp, expression, budget) {
  const result = await cdp.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }, budget);
  if (result.exceptionDetails) {
    const detail = result.exceptionDetails.exception?.description || result.exceptionDetails.text || 'error';
    throw new Error(`page script failed: ${String(detail).split('\n')[0]}`);
  }
  return result.result?.value;
}

async function navigate(cdp, url) {
  let off = () => {};
  let timer;
  const loaded = new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new Error(`page load did not finish in time for ${url}. Raise --timeout or check the URL.`)), Math.max(1, cdp.deadline - Date.now()));
    off = cdp.on('Page.loadEventFired', resolve);
  });
  loaded.catch(() => {});
  try {
    const navigation = await cdp.send('Page.navigate', { url });
    if (navigation.errorText) throw new Error(`could not load ${url}: ${navigation.errorText}`);
    await loaded;
  } finally {
    clearTimeout(timer);
    off();
  }
}

async function loadPage(cdp, url) {
  await navigate(cdp, 'about:blank');
  await navigate(cdp, url);
}

async function runClickLog(cdp, url, state, remaining) {
  const clicks = [];
  let targets = await evaluateValue(cdp, pageCall(pageClickCollect, cssPath, MAX_CLICKS), Math.max(1000, remaining()));
  if (!Array.isArray(targets)) return { clicks };
  let skipped = 0;
  let mainNavigations = 0;
  const offs = [
    cdp.on('Page.frameNavigated', (params) => {
      if (params.frame && !params.frame.parentId) mainNavigations += 1;
    }),
    cdp.on('Page.navigatedWithinDocument', () => {
      mainNavigations += 1;
    }),
  ];
  try {
    for (let i = 0; i < targets.length; i += 1) {
      if (remaining() < CLICK_WAIT_MS + 1500) {
        skipped = targets.length - i;
        break;
      }
      const target = targets[i];
      const navBefore = mainNavigations;
      const requestsBefore = state.requests;
      const started = await evaluateValue(cdp, pageCall(pageClickStart, i), 3000).catch(() => null);
      if (!started || !started.ok) {
        clicks.push({ selector: target.selector, text: target.text, error: 'element was gone before the click' });
        continue;
      }
      await sleep(CLICK_WAIT_MS);
      const ended = await evaluateValue(cdp, pageCall(pageClickEnd), 3000).catch(() => ({ lost: true }));
      const requests = state.requests - requestsBefore;
      const navigated = Boolean(ended.lost || ended.href_changed || mainNavigations > navBefore);
      const domChanged = !ended.lost && ended.mutations > 0;
      const entry = {
        selector: target.selector,
        text: target.text,
        dom_changed: domChanged,
        navigated,
        requests,
        dead: !domChanged && !navigated && requests === 0,
        fake_success: domChanged && requests === 0 && /\b(?:sent|saved|success\w*|thank you|done)\b/i.test(ended.added || ''),
      };
      clicks.push(entry);
      if (navigated && i < targets.length - 1) {
        await loadPage(cdp, url);
        state.lastActivity = Date.now();
        await networkQuiet(state, Math.min(2000, Math.max(0, remaining())));
        const again = await evaluateValue(cdp, pageCall(pageClickCollect, cssPath, MAX_CLICKS), Math.max(1000, remaining())).catch(() => null);
        if (!Array.isArray(again)) {
          skipped = targets.length - i - 1;
          break;
        }
        targets = again;
      }
    }
  } finally {
    for (const off of offs) off();
  }
  return { clicks, skipped };
}

function decodePng(buf) {
  if (buf.length < 8 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) throw new Error('not a PNG');
  let offset = 8;
  let width = 0;
  let height = 0;
  let channels = 0;
  const parts = [];
  while (offset + 8 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.toString('latin1', offset + 4, offset + 8);
    const body = buf.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      const depth = body[8];
      const colour = body[9];
      if (depth !== 8 || (colour !== 2 && colour !== 6) || body[12] !== 0) throw new Error('unsupported PNG layout');
      channels = colour === 6 ? 4 : 3;
    } else if (type === 'IDAT') {
      parts.push(body);
    } else if (type === 'IEND') {
      break;
    }
    offset += 12 + length;
  }
  if (!width || !height || !channels) throw new Error('PNG header missing');
  const raw = inflateSync(Buffer.concat(parts));
  const stride = width * channels;
  const data = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    const line = y * (stride + 1) + 1;
    const out = y * stride;
    for (let x = 0; x < stride; x += 1) {
      const value = raw[line + x];
      const left = x >= channels ? data[out + x - channels] : 0;
      const up = y > 0 ? data[out - stride + x] : 0;
      const corner = y > 0 && x >= channels ? data[out - stride + x - channels] : 0;
      let add = 0;
      if (filter === 1) add = left;
      else if (filter === 2) add = up;
      else if (filter === 3) add = (left + up) >> 1;
      else if (filter === 4) {
        const guess = left + up - corner;
        const pa = Math.abs(guess - left);
        const pb = Math.abs(guess - up);
        const pc = Math.abs(guess - corner);
        add = pa <= pb && pa <= pc ? left : pb <= pc ? up : corner;
      } else if (filter !== 0) throw new Error(`bad PNG filter ${filter}`);
      data[out + x] = (value + add) & 255;
    }
  }
  return { width, height, channels, data };
}

function relativeLuminance(rgb) {
  const ch = rgb.map((v) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

function worstBackground(png, rects, fg) {
  const pixels = [];
  for (const rect of rects) {
    for (let y = Math.max(0, Math.floor(rect.y)); y < Math.min(png.height, Math.ceil(rect.y + rect.height)); y += 1) {
      for (let x = Math.max(0, Math.floor(rect.x)); x < Math.min(png.width, Math.ceil(rect.x + rect.width)); x += 1) {
        const i = (y * png.width + x) * png.channels;
        const bg = [png.data[i], png.data[i + 1], png.data[i + 2]];
        const ink = bg.map((v, c) => v + (fg[c] - v) * fg[3]);
        const a = relativeLuminance(bg);
        const b = relativeLuminance(ink);
        pixels.push({ bg, ink, ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) });
      }
    }
  }
  pixels.sort((a, b) => a.ratio - b.ratio);
  return pixels[Math.floor((pixels.length - 1) * 0.1)] ?? null;
}

async function pageHideText(pageTools, index) {
  const el = window.__designAtlasPixel?.[index];
  if (!el || !el.isConnected) return null;
  const { textRects, bring } = pageTools();
  const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const inView = () => textRects(el).map((r) => {
    const left = Math.max(0, r.left);
    const top = Math.max(0, r.top);
    return { x: left, y: top, width: Math.min(innerWidth, r.right) - left, height: Math.min(innerHeight, r.bottom) - top };
  }).filter((r) => r.width >= 1 && r.height >= 1);
  const state = { scrolled: new Map(), styles: [] };
  window.__designAtlasHidden = state;
  const first = inView()[0];
  if (!first || !document.elementsFromPoint(first.x + first.width / 2, first.y + first.height / 2).includes(el)) {
    bring(el, state.scrolled);
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  for (const node of [el, ...el.querySelectorAll('*')]) {
    state.styles.push([node, node.getAttribute('style')]);
    node.style.setProperty('transition', 'none', 'important');
    for (const name of ['-webkit-text-fill-color', 'color', 'caret-color']) node.style.setProperty(name, 'transparent', 'important');
    node.style.setProperty('text-shadow', 'none', 'important');
  }
  await frames();
  const rects = inView();
  if (!rects.length) return null;
  const x = Math.floor(Math.min(...rects.map((r) => r.x)));
  const y = Math.floor(Math.min(...rects.map((r) => r.y)));
  return {
    clip: { x: x + scrollX, y: y + scrollY, width: Math.ceil(Math.max(...rects.map((r) => r.x + r.width))) - x, height: Math.ceil(Math.max(...rects.map((r) => r.y + r.height))) - y, scale: 1 },
    rects: rects.map((r) => ({ ...r, x: r.x - x, y: r.y - y })),
  };
}

function pageShowText(pageTools) {
  const state = window.__designAtlasHidden;
  if (!state) return;
  const put = (node, value) => (value === null ? node.removeAttribute('style') : node.setAttribute('style', value));
  for (const [node, saved] of state.styles) {
    put(node, saved);
    node.style.setProperty('transition', 'none', 'important');
  }
  for (const [node] of state.styles) void getComputedStyle(node).color;
  for (const [node, saved] of state.styles) put(node, saved);
  pageTools().putBack(state.scrolled);
  window.__designAtlasHidden = null;
}

async function measurePixelContrast(cdp, candidates, remaining) {
  const results = [];
  for (let index = 0; index < candidates.length; index += 1) {
    const item = candidates[index];
    if (remaining() < 2000) break;
    try {
      const area = await evaluateValue(cdp, pageCall(pageHideText, pageTools, index), 3000);
      if (!area) continue;
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png', fromSurface: true, clip: area.clip });
      const worst = worstBackground(decodePng(Buffer.from(shot.data, 'base64')), area.rects, item.fg);
      if (!worst) continue;
      results.push({ selector: item.selector, fg: toHex(worst.ink), bg_worst: toHex(worst.bg), ratio: Math.round(worst.ratio * 100) / 100, required: item.required, pass: worst.ratio >= item.required });
    } catch {
      continue;
    } finally {
      await evaluateValue(cdp, pageCall(pageShowText, pageTools), 3000).catch(() => {});
    }
  }
  return results;
}

function pageCountFrames() {
  const request = window.requestAnimationFrame;
  window.__designAtlasFrames = 0;
  window.requestAnimationFrame = (callback) => {
    window.__designAtlasFrames += 1;
    return request.call(window, callback);
  };
}

function pageMotion(cssPath, max, scrollMs, idleMs, sureGap) {
  const viewH = window.innerHeight;
  const viewW = document.documentElement.clientWidth || window.innerWidth;
  const all = document.body ? [...document.body.getElementsByTagName('*')] : [];
  const room = (el) => el.scrollHeight - el.clientHeight;
  const root = document.scrollingElement || document.documentElement;
  const scroller = room(root) > 0 ? root : [document.body, ...all].filter((el) => el && room(el) > 0 && el.clientHeight >= viewH / 2 && el.clientWidth >= viewW / 2 && /auto|scroll/.test(getComputedStyle(el).overflowY))[0] ?? root;
  const tracked = [];
  for (const el of all) {
    if (tracked.length >= max) break;
    if (/^(script|style|noscript|template|link)$/.test(el.localName)) continue;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0 || r.bottom < 0 || r.top > viewH * 2 || r.right < 0 || r.left > viewW) continue;
    let mode = scroller.contains(el) && el !== scroller ? 'flow' : 'fixed';
    for (let node = el; node && node !== scroller; node = node.parentElement) {
      const { position } = getComputedStyle(node);
      if (position === 'fixed') {
        mode = 'fixed';
        break;
      }
      if (position === 'sticky') mode = 'sticky';
    }
    tracked.push({ el, mode });
  }
  const MOVES = new Set(['transform', 'translate', 'rotate', 'scale', 'offset', 'offsetDistance', 'offsetPath']);
  const PAINT = /^(opacity|visibility|color|fill|stroke|filter|boxShadow|textShadow|clipPath|cursor|zIndex|(background|mask|backdrop|outline|caret|accent|textDecoration).*|border.*(Color|Radius))$/;
  const META = new Set(['offset', 'computedOffset', 'easing', 'composite']);
  const flowReach = (el) => (/absolute|fixed/.test(getComputedStyle(el).position) ? el : document.documentElement);
  const described = new WeakMap();
  const describe = (animation) => {
    if (described.has(animation)) return described.get(animation);
    const effect = animation.effect;
    const info = { smooth: null, jump: null };
    if (effect?.target && effect.getKeyframes) {
      const keys = effect.getKeyframes();
      const timing = effect.getComputedTiming();
      const duration = Number(timing.duration) || 0;
      const stepped = [timing.easing, ...keys.map((k) => k.easing)].some((e) => /^steps/.test(e));
      const sudden = duration < 17 || keys.some((k, i) => i > 0 && (k.computedOffset - keys[i - 1].computedOffset) * duration < 17);
      const names = [...new Set(keys.flatMap((k) => Object.keys(k)))].filter((name) => !META.has(name));
      const reach = names.every((name) => PAINT.test(name)) ? null : names.every((name) => MOVES.has(name) || PAINT.test(name)) ? effect.target : flowReach(effect.target);
      info[stepped || sudden ? 'jump' : 'smooth'] = reach;
    }
    described.set(animation, info);
    return info;
  };
  let ran = new Set();
  const events = ['transitionrun', 'transitionend', 'transitioncancel', 'animationstart', 'animationend', 'animationcancel'];
  let last = [];
  let counted = window.__designAtlasFrames ?? 0;
  const note = (event) => {
    const animated = event.target?.getAnimations?.() ?? [];
    for (const animation of animated) if (describe(animation).smooth) ran.add(describe(animation).smooth);
    if (event.type.startsWith('transition') && event.type !== 'transitionrun' && event.elapsedTime >= 0.017) {
      const name = event.propertyName.replace(/^-webkit-/, '').replace(/-([a-z])/g, (m, c) => c.toUpperCase());
      if (MOVES.has(name)) ran.add(event.target);
      else if (!PAINT.test(name)) ran.add(flowReach(event.target));
    }
  };
  for (const name of events) document.addEventListener(name, note, true);
  const startY = scroller.scrollTop;
  const distance = Math.min(viewH, Math.max(0, room(scroller) - startY));
  const scrollTo = (top) => scroller.scrollTo({ top, left: scroller.scrollLeft, behavior: 'instant' });
  const frames = [];
  const record = () => {
    const sy = scroller.scrollTop;
    const sx = scroller.scrollLeft;
    const boxes = tracked.map(({ el, mode }) => {
      const r = el.getBoundingClientRect();
      if (!el.isConnected || (r.width === 0 && r.height === 0)) return null;
      return mode === 'fixed' ? [r.left, r.top] : [r.left + sx, r.top + sy];
    });
    const running = document.getAnimations().filter((a) => a.playState !== 'paused').map(describe);
    const now = running.map((info) => info.smooth).filter(Boolean);
    const calls = window.__designAtlasFrames ?? 0;
    frames.push({ at: performance.now(), sy, boxes, moving: new Set([...ran, ...now, ...last]), jumping: running.map((info) => info.jump).filter(Boolean), scripted: calls - counted > 1 });
    counted = calls;
    last = now;
    ran = new Set();
  };
  return new Promise((resolve) => {
    const begin = performance.now();
    const tick = () => {
      const t = performance.now() - begin;
      const half = scrollMs * 0.4;
      const y = t < half ? t / half : t < half * 2 ? 2 - t / half : 0;
      const top = startY + Math.round(y * distance);
      if (scroller.scrollTop !== top) scrollTo(top);
      record();
      if (t < scrollMs + idleMs) requestAnimationFrame(tick);
      else finish();
    };
    const finish = () => {
      for (const name of events) document.removeEventListener(name, note, true);
      const move = (i, k) => {
        const a = frames[i - 1].boxes[k];
        const b = frames[i].boxes[k];
        return a && b ? [b[0] - a[0], b[1] - a[1]] : null;
      };
      const size = (d) => (d ? Math.hypot(d[0], d[1]) : Infinity);
      const still = (i) => frames[i].sy === frames[i - 1].sy;
      const sure = [];
      const unsure = [];
      const groups = new Map();
      const seen = new Set();
      for (let i = 2; i < frames.length - 1; i += 1) {
        const gap = frames[i].at - frames[i - 1].at;
        const moving = [...frames[i].moving, ...frames[i - 1].moving];
        const jumping = [...frames[i].jumping, ...frames[i - 1].jumping];
        const known = gap <= sureGap || ![i - 1, i, i + 1].some((n) => frames[n].scripted);
        for (let k = 0; k < tracked.length; k += 1) {
          if (seen.has(k)) continue;
          const { el, mode } = tracked[k];
          if (mode === 'sticky' && !(still(i - 1) && still(i) && still(i + 1))) continue;
          const d = move(i, k);
          if (!d || size(d) <= 2 || size(move(i - 1, k)) >= 0.5 || size(move(i + 1, k)) >= 0.5) continue;
          const declared = jumping.some((target) => target.contains(el));
          if (moving.some((target) => target.contains(el) && !(declared && target === document.documentElement))) continue;
          seen.add(k);
          const dx = Math.round(d[0] * 10) / 10;
          const dy = Math.round(d[1] * 10) / 10;
          const key = `${i} ${dx} ${dy}`;
          if (groups.has(key)) {
            groups.get(key).elements += 1;
            continue;
          }
          const entry = { selector: cssPath(el), dx, dy, elements: 1, at_ms: Math.round(frames[i].at - begin), gap_ms: Math.round(gap) };
          groups.set(key, entry);
          (declared || known ? sure : unsure).push(entry);
        }
      }
      const gaps = frames.slice(1).map((f, i) => f.at - frames[i].at).sort((a, b) => a - b);
      const median = gaps[Math.floor(gaps.length / 2)] ?? 0;
      resolve({
        frames: frames.length,
        frame_gap_ms: { median: Math.round(median), max: Math.round(gaps.at(-1) ?? 0) },
        low_confidence: gaps.length < 30 || median > 25,
        scrolled_px: distance,
        snaps: sure.slice(0, 10),
        unsure: unsure.slice(0, 10),
      });
    };
    requestAnimationFrame(tick);
  });
}

async function captureCdp(cdp, mainFrame, desktopUa, view, url, opts, dir, now) {
  const start = Date.now();
  const remaining = () => opts.timeout - (Date.now() - start);
  cdp.deadline = start + opts.timeout;
  const timeoutMessage = () => `capture timed out after ${opts.timeout} ms. Some desktop browser builds stall in headless mode; try --browser with another Chromium-based binary, raise --timeout, or lower --wait.`;
  const check = () => {
    if (state.refused) throw new Error(state.refused);
    if (remaining() <= 0) throw new Error(timeoutMessage());
  };
  const state = { pending: new Set(), lastActivity: Date.now(), requests: 0, refused: null };
  const consoleErrors = [];
  const noteError = (text) => {
    const line = String(text || '').split('\n')[0].trim().slice(0, 300);
    if (line && consoleErrors.length < MAX_CONSOLE_ERRORS && !consoleErrors.includes(line)) consoleErrors.push(line);
  };
  const offs = [
    cdp.on('Network.requestWillBeSent', (params) => {
      if (params.requestId) state.pending.add(params.requestId);
      state.requests += 1;
      state.lastActivity = Date.now();
    }),
    cdp.on('Fetch.requestPaused', ({ requestId, request, frameId }) => {
      const allowed = isAllowedUrl(request.url, opts.local);
      if (!allowed && frameId === mainFrame) state.refused = refusal(request.url);
      cdp.send(allowed ? 'Fetch.continueRequest' : 'Fetch.failRequest', allowed ? { requestId } : { requestId, errorReason: 'BlockedByClient' }).catch(() => {});
    }),
    cdp.on('Network.responseReceived', ({ type, response, frameId }) => {
      if (type === 'Document' && frameId === mainFrame && response?.status) state.status = response.status;
      const ip = response?.remoteIPAddress;
      if (type !== 'Document' || !ip || !/^https?:/.test(response.url) || /^198\.1[89]\./.test(ip)) return;
      if (isPublicHost(ip) || (opts.local && isLoopbackHost(new URL(response.url).hostname) && isLoopbackHost(ip))) return;
      state.refused = refusal(response.url, ip);
    }),
    cdp.on('Page.javascriptDialogOpening', ({ type }) => {
      cdp.send('Page.handleJavaScriptDialog', { accept: type === 'beforeunload' }).catch(() => {});
    }),
    cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type !== 'error' && params.type !== 'assert') return;
      noteError((params.args ?? []).map((arg) => (arg.value !== undefined ? String(arg.value) : arg.description ?? '')).join(' '));
    }),
    cdp.on('Runtime.exceptionThrown', (params) => {
      const details = params.exceptionDetails ?? {};
      noteError(`Uncaught ${details.exception?.description ?? details.text ?? 'exception'}`);
    }),
    cdp.on('Log.entryAdded', (params) => {
      const entry = params.entry ?? {};
      if (entry.level === 'error') noteError(`${entry.text ?? ''}${entry.url ? ` (${entry.url})` : ''}`);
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
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: Boolean(view.mobile), maxTouchPoints: view.mobile ? 5 : 1 });
    await cdp.send('Emulation.setUserAgentOverride', { userAgent: view.mobile ? MOBILE_UA : desktopUa });
    const features = [];
    if (opts.theme) features.push({ name: 'prefers-color-scheme', value: opts.theme });
    if (opts.reducedMotion) features.push({ name: 'prefers-reduced-motion', value: 'reduce' });
    if (features.length) await cdp.send('Emulation.setEmulatedMedia', { features });
    check();
    if (opts.motion) await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: pageCall(pageCountFrames) });
    await navigate(cdp, 'about:blank');
    state.pending.clear();
    consoleErrors.length = 0;
    try {
      await navigate(cdp, url);
    } catch (error) {
      throw state.refused ? new Error(state.refused) : error;
    }
    check();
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
    check();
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
    if (state.status) result.http_status = state.status;
    const seen = await evaluateValue(cdp, pageCall(pageObstacles, cssPath), Math.min(3000, remaining())).catch(() => null);
    if (state.status >= 400) result.blocked = `the server answered ${state.status}`;
    else if (seen?.challenge) result.blocked = `looks like a bot check or block page: ${seen.challenge}`;
    if (seen?.overlay) result.overlay = seen.overlay;
    if (clip) {
      result.page_height = pageHeight;
      result.truncated = truncated;
    }
    if (opts.facts) {
      try {
        result.facts = await evaluateValue(cdp, pageCall(pageFacts, cssPath, pageTools), remaining());
      } catch (error) {
        result.facts = { error: error.message };
      }
    }
    if (opts.probe) {
      let measured;
      try {
        measured = await evaluateValue(cdp, pageCall(pageProbe, cssPath, pageTools, MAX_PIXEL_CONTRAST), remaining());
      } catch (error) {
        measured = { error: error.message };
      }
      const { overflow_elements: overflowElements = [], pixel_candidates: pixelCandidates = [], ...rest } = measured ?? {};
      if (rest.contrast) {
        rest.contrast.pixel = pixelCandidates.length ? await measurePixelContrast(cdp, pixelCandidates, remaining) : [];
        rest.contrast.failures_count += rest.contrast.pixel.filter((item) => !item.pass).length;
      }
      result.probe = {
        overflow_elements: overflowElements,
        console_errors: consoleErrors.slice(),
        ...rest,
      };
    }
    if (opts.motion) {
      try {
        result.motion = await evaluateValue(cdp, pageCall(pageMotion, cssPath, MAX_MOTION_ELEMENTS, MOTION_SCROLL_MS, MOTION_IDLE_MS, MOTION_SURE_GAP_MS), remaining());
      } catch (error) {
        result.motion = { error: error.message };
      }
    }
    if (opts.clickLog) {
      try {
        const { clicks, skipped } = await runClickLog(cdp, url, state, remaining);
        result.clicks = clicks;
        if (skipped) result.clicks_skipped = skipped;
      } catch (error) {
        result.clicks = [];
        result.clicks_error = error.message;
      }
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
if (opts.clickLog && new URL(url).protocol !== 'file:' && !isLoopbackHost(new URL(url).hostname)) {
  die(2, '--click-log only runs on your own preview: localhost, 127.0.0.1, ::1 or a file. It refuses public websites.');
}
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
if (!hasCdp && (opts.full || opts.waitFor || opts.theme || opts.reducedMotion || opts.probe || opts.facts || opts.motion || opts.clickLog)) {
  const flag = opts.full ? '--full' : opts.waitFor ? '--wait-for' : opts.theme ? '--theme' : opts.reducedMotion ? '--reduced-motion' : opts.probe ? '--probe' : opts.facts ? '--facts' : opts.motion ? '--motion' : '--click-log';
  die(4, `${flag} needs Node.js 22 or newer, which provides the built-in WebSocket client. Update Node or capture without ${flag}.`);
}
stopOnSignal('SIGINT', 130);
stopOnSignal('SIGTERM', 143);
let failure = null;
const screenshots = [];
try {
  if (hasCdp) {
    const startBudget = Math.min(DEVTOOLS_START_MS, opts.timeout);
    const wsUrl = await launchBrowser(browser, startBudget);
    const pageWsUrl = await pageSocketUrl(wsUrl, startBudget);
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
    const cdp = new Cdp(socket, Date.now() + startBudget);
    await cdp.send('Page.enable');
    await cdp.send('Network.enable');
    await cdp.send('Fetch.enable', { patterns: [{ urlPattern: '*', resourceType: 'Document' }] });
    const { frameTree } = await cdp.send('Page.getFrameTree');
    await cdp.send('Runtime.enable');
    if (opts.probe) await cdp.send('Log.enable').catch(() => {});
    const uaResult = await cdp.send('Runtime.evaluate', { expression: 'navigator.userAgent', returnByValue: true });
    const desktopUa = String(uaResult.result?.value ?? '');
    for (const view of views) {
      screenshots.push(await captureCdp(cdp, frameTree.frame.id, desktopUa, view, url, opts, directory, now));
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
  await stopBrowser();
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
}, null, 2)}\n`, () => process.exit(0));
