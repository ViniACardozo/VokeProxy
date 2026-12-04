const __bundle_url = require("node:url").pathToFileURL(__filename).href;
const __bundle_dir = require("node:path").dirname(__filename);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/voke_config.mjs
function ensureAdminPassword() {
  if (process.env.VOKE_ADMIN_PASSWORD) return process.env.VOKE_ADMIN_PASSWORD;
  const f = import_node_path.default.join(DATA_DIR, "admin_secret.txt");
  try {
    return import_node_fs.default.readFileSync(f, "utf8").trim();
  } catch {
    const p = "vk-admin-" + import_node_crypto.default.randomUUID().slice(0, 13);
    import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
    import_node_fs.default.writeFileSync(f, p);
    return p;
  }
}
function log(msg) {
  console.log(`[${(/* @__PURE__ */ new Date()).toISOString().slice(11, 19)}] ${msg}`);
}
var import_node_crypto, import_node_fs, import_node_path, import_meta, HERE, ROOT, UPSTREAM, DATA_DIR, ADMIN_HTML, ADMIN_HTML_FALLBACK, PUBLIC_HTML, PORT, MIN_ALIVE;
var init_voke_config = __esm({
  "src/voke_config.mjs"() {
    import_node_crypto = __toESM(require("node:crypto"), 1);
    import_node_fs = __toESM(require("node:fs"), 1);
    import_node_path = __toESM(require("node:path"), 1);
    import_meta = {};
    HERE = typeof __bundle_dir !== "undefined" ? __bundle_dir : import_node_path.default.dirname(decodeURI(new URL(import_meta.url).pathname).replace(/^\/([A-Za-z]:)/, "$1"));
    ROOT = (() => {
      for (const c of [HERE, import_node_path.default.dirname(HERE)]) {
        if (import_node_fs.default.existsSync(import_node_path.default.join(c, "admin", "dashboard.html")) || import_node_fs.default.existsSync(import_node_path.default.join(c, "public", "index.html"))) return c;
      }
      return HERE;
    })();
    UPSTREAM = (process.env.VOKE_UPSTREAM_URL || "https://www.vokeapi.com").replace(/\/$/, "");
    DATA_DIR = process.env.VOKE_DATA_DIR || import_node_path.default.join(ROOT, "data");
    ADMIN_HTML = process.env.VOKE_ADMIN_HTML || import_node_path.default.join(ROOT, "admin", "dashboard.html");
    ADMIN_HTML_FALLBACK = import_node_path.default.join(ROOT, "src", "admin", "dashboard.html");
    PUBLIC_HTML = process.env.VOKE_PUBLIC_HTML || import_node_path.default.join(ROOT, "public", "index.html");
    PORT = parseInt(process.env.VOKE_PORT || process.env.PORT || "8899", 10);
    MIN_ALIVE = parseInt(process.env.VOKE_MIN_ALIVE || "3", 10);
    __name(ensureAdminPassword, "ensureAdminPassword");
    __name(log, "log");
  }
});

// src/voke_paths.mjs
var import_node_path2, STORE;
var init_voke_paths = __esm({
  "src/voke_paths.mjs"() {
    import_node_path2 = __toESM(require("node:path"), 1);
    init_voke_config();
    STORE = process.env.VOKE_KEYS_FILE || import_node_path2.default.join(DATA_DIR, "farm_keys.json");
  }
});

// src/voke_farm.mjs
var voke_farm_exports = {};
__export(voke_farm_exports, {
  loadStore: () => loadStore,
  log: () => log2,
  parseExpiry: () => parseExpiry,
  provision: () => provision,
  provisionFromCredentials: () => provisionFromCredentials,
  provisionOne: () => provisionOne,
  refreshAll: () => refreshAll,
  refreshKey: () => refreshKey,
  saveStore: () => saveStore
});
function log2(msg) {
  console.log(`[${(/* @__PURE__ */ new Date()).toISOString().slice(11, 19)}] ${msg}`);
}
function loadStore() {
  try {
    return JSON.parse(import_node_fs2.default.readFileSync(STORE, "utf8"));
  } catch {
    return [];
  }
}
function saveStore(keys) {
  import_node_fs2.default.mkdirSync(import_node_path3.default.dirname(STORE), { recursive: true });
  import_node_fs2.default.writeFileSync(STORE, JSON.stringify(keys, null, 2));
}
function parseExpiry(iso) {
  if (!iso) return null;
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t / 1e3 : null;
}
async function jfetch(url, opts = {}) {
  const res = await fetch(url, { ...opts, signal: opts.signal || AbortSignal.timeout(3e4) });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  return { status: res.status, body };
}
var CF_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36";
var cfState = { browser: null, context: null, page: null, cookies: "", at: 0, busy: null, queue: Promise.resolve() };
async function cfClose() {
  try {
    if (cfState.browser) await cfState.browser.close();
  } catch {
  }
  cfState.browser = null;
  cfState.context = null;
  cfState.page = null;
  cfState.cookies = "";
  cfState.at = 0;
}
var xvfbStarted = false;
async function ensureDisplay() {
  if (process.platform === "win32") return;
  if (process.env.DISPLAY || xvfbStarted) return;
  xvfbStarted = true;
  try {
    const { spawn } = require("node:child_process");
    const proc = spawn("Xvfb", [":99", "-screen", "0", "1280x800x24", "-nolisten", "tcp"], { stdio: "ignore", detached: true });
    proc.unref();
    process.env.DISPLAY = ":99";
    await new Promise((r) => setTimeout(r, 1000));
  } catch (e) {
    log2(`xvfb falhou: ${e.message}`);
  }
}
function systemChromiumPath() {
  if (process.env.VOKE_CHROMIUM_PATH) return process.env.VOKE_CHROMIUM_PATH;
  if (process.platform !== "win32") return null;
  const fs = require("node:fs");
  const candidates = [
    process.env["PROGRAMFILES(X86)"] + "\\Microsoft\\Edge\\Application\\msedge.exe",
    process.env.PROGRAMFILES + "\\Microsoft\\Edge\\Application\\msedge.exe",
    process.env.PROGRAMFILES + "\\Google\\Chrome\\Application\\chrome.exe",
    process.env["PROGRAMFILES(X86)"] + "\\Google\\Chrome\\Application\\chrome.exe",
    process.env.LOCALAPPDATA + "\\Google\\Chrome\\Application\\chrome.exe"
  ];
  for (const c of candidates) {
    try {
      if (c && fs.existsSync(c)) return c;
    } catch {
    }
  }
  return null;
}
async function cfSolve() {
  await ensureDisplay();
  const { chromium: pw } = require("playwright-core");
  let executablePath = systemChromiumPath();
  if (!executablePath) {
    const mod = require("@sparticuz/chromium");
    const sparticuz = mod.default || mod;
    executablePath = await sparticuz.executablePath();
  }
  const browser = await pw.launch({
    executablePath,
    headless: process.env.VOKE_HEADLESS_BROWSER === "1",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-blink-features=AutomationControlled", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
  });
  const context = await browser.newContext({ userAgent: CF_UA, viewport: { width: 1280, height: 800 }, locale: "pt-BR" });
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
  });
  cfState.browser = browser;
  cfState.context = context;
  const page = await context.newPage();
  let cookies = [];
  let title = "";
  try {
    await page.goto(`${VOKE}/api/v1/models`, { waitUntil: "commit", timeout: 2e4 });
  } catch {
  }
  for (let i = 0; i < 40; i++) {
    cookies = await context.cookies(VOKE).catch(() => []);
    if (cookies.some((c) => c.name === "cf_clearance")) break;
    const cfFrames = page.frames().filter((f) => f.url().includes("challenges.cloudflare.com"));
    const bodyText = await page.evaluate(() => (document.body ? document.body.innerText.slice(0, 60) : "")).catch(() => "");
    if (bodyText && !/just a moment|um momento|verifica/i.test(bodyText)) break;
    await page.mouse.click(640, 420).catch(() => {
    });
    if (cfFrames.length) {
      await cfFrames[0].locator("input[type=checkbox], .ctp-checkbox-label, body").first().click({ force: true }).catch(() => {
      });
      log2(`turnstile: ${cfFrames.length} frame(s)`);
    }
    if (i === 12) await page.reload({ waitUntil: "domcontentloaded" }).catch(() => {
    });
    await page.waitForTimeout(1500);
  }
  await page.waitForTimeout(4e3);
  title = await page.title().catch(() => "");
  const probeStatus = await page.evaluate(async () => {
    try {
      return (await fetch("/api/v1/models", { credentials: "include" })).status;
    } catch {
      return 0;
    }
  }).catch(() => -1);
  cfState.page = page;
  cfState.cookies = cookies.map((c) => `${c.name}=${c.value}`).join("; ");
  cfState.at = Date.now();
  log2(`cloudflare: title="${title}" probe=${probeStatus} cookies=${cookies.length} clearance=${cookies.some((c) => c.name === "cf_clearance")}`);
}
async function cfEnsure() {
  if (cfState.page && !cfState.page.isClosed() && cfState.cookies && Date.now() - cfState.at < 12 * 60 * 1e3) return;
  if (cfState.busy) return cfState.busy;
  cfState.busy = (async () => {
    try {
      await cfClose();
      await cfSolve();
    } finally {
      cfState.busy = null;
    }
  })();
  return cfState.busy;
}
async function cfFetch(url, opts = {}, retried = false) {
  if (/^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])/i.test(url)) {
    const headers = { ...(opts.headers || {}) };
    return fetch(url, { ...opts, headers, signal: opts.signal || AbortSignal.timeout(24e4) });
  }
  let browserOk = true;
  try {
    await cfEnsure();
  } catch (e) {
    browserOk = false;
    log2(`browser indisponivel (${String(e.message || e).slice(0, 120)}); usando fetch direto`);
  }
  if (!browserOk) {
    const headers = { "User-Agent": UA, ...(opts.headers || {}) };
    try {
      return await fetch(url, { ...opts, headers, signal: opts.signal || AbortSignal.timeout(24e4) });
    } catch (e) {
      if (retried) throw e;
      cfState.at = 0;
      return cfFetch(url, opts, true);
    }
  }
  const run = async () => {
    const headers = { ...(opts.headers || {}) };
    delete headers["User-Agent"];
    delete headers.Cookie;
    const method = opts.method || "GET";
    const body = opts.body == null ? void 0 : String(opts.body);
    const res = await cfState.page.evaluate(async ({ url: u, method: m, headers: h, body: b }) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 24e4);
      try {
        const r = await fetch(u, { method: m, headers: h, body: b, credentials: "include", signal: ctrl.signal });
        const ct = r.headers.get("content-type") || "";
        const text = await r.text();
        return { status: r.status, ct, text };
      } finally {
        clearTimeout(timer);
      }
    }, { url, method, headers, body });
    return new Response(res.text, { status: res.status, headers: { "content-type": res.ct || "application/json" } });
  };
  const p = cfState.queue.then(run, run);
  cfState.queue = p.catch(() => {
  });
  let r;
  try {
    r = await p;
  } catch (e) {
    if (retried) throw e;
    cfState.at = 0;
    await cfClose().catch(() => {
    });
    await cfEnsure();
    return cfFetch(url, opts, true);
  }
  if (!retried && r.status === 403 && (r.headers.get("content-type") || "").includes("text/html")) {
    await r.text().catch(() => {
    });
    cfState.at = 0;
    await cfEnsure();
    return cfFetch(url, opts, true);
  }
  return r;
}
async function cfjfetch(url, opts = {}) {
  const r = await cfFetch(url, opts);
  const text = await r.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  return { status: r.status, body };
}
function imapQuote(value) {
  return '"' + String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
}
function imapDecodeQuotedPrintable(text) {
  return text.replace(/=\r?\n/g, "").replace(/=([0-9A-Fa-f]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}
function imapDecodeBase64(text) {
  return Buffer.from(text.replace(/\s+/g, ""), "base64").toString("utf8");
}
function imapHeaders(block) {
  const out = {};
  for (const line of block.replace(/\r?\n[ \t]+/g, " ").split(/\r?\n/)) {
    const m = line.match(/^([!-9;-~]+):\s*(.*)$/);
    if (m) out[m[1].toLowerCase()] = m[2].trim();
  }
  return out;
}
function imapCollectText(buf, depth = 0) {
  const raw = buf.toString("latin1");
  const sep = raw.indexOf("\r\n\r\n");
  const head = sep === -1 ? "" : raw.slice(0, sep);
  const body = sep === -1 ? raw : raw.slice(sep + 4);
  const headers = imapHeaders(head);
  const rawCtype = headers["content-type"] || "text/plain";
  const ctype = rawCtype.toLowerCase();
  if (depth < 6 && ctype.includes("multipart/")) {
    const bm = rawCtype.match(/boundary\s*=\s*"?([^";]+)"?/i);
    if (bm) {
      let text = "";
      for (const part of body.split("--" + bm[1])) {
        if (!part.trim() || part.startsWith("--")) continue;
        text += imapCollectText(Buffer.from(part, "latin1"), depth + 1);
      }
      return text;
    }
  }
  if (!(ctype.startsWith("text/") || head === "")) return "";
  const enc = (headers["content-transfer-encoding"] || "").toLowerCase();
  if (enc.includes("base64")) return imapDecodeBase64(body);
  if (enc.includes("quoted-printable")) return imapDecodeQuotedPrintable(body);
  return body;
}
function imapFindSignupUrl(text) {
  const matches = text.match(/https?:\/\/[^\s"'<>]+/g) || [];
  for (const rawUrl of matches) {
    const url = rawUrl.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/[),.;]+$/, "");
    if (/[?&]type=(?:3D)?signup\b/i.test(url) || /type%3Dsignup/i.test(url)) return url;
  }
  return null;
}
function imapSignupLink(messageBuf) {
  const found = imapFindSignupUrl(imapCollectText(messageBuf));
  if (found) return found;
  const raw = messageBuf.toString("latin1");
  return imapFindSignupUrl(imapDecodeQuotedPrintable(raw)) || imapFindSignupUrl(raw);
}
class ImapSession {
  constructor(socket) {
    this.socket = socket;
    this.buffer = Buffer.alloc(0);
    this.tagSeq = 0;
    this.waiter = null;
    socket.on("data", (chunk) => {
      this.buffer = Buffer.concat([this.buffer, chunk]);
      if (this.waiter) {
        const wake = this.waiter;
        this.waiter = null;
        wake();
      }
    });
    socket.on("error", () => {
    });
    socket.on("close", () => {
      if (this.waiter) {
        const wake = this.waiter;
        this.waiter = null;
        wake();
      }
    });
  }
  static async connect(host, port = 993) {
    const socket = require("node:tls").connect({ host, port, servername: host });
    await new Promise((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
    });
    const session = new ImapSession(socket);
    await session.readResponse(null, 15e3);
    return session;
  }
  waitMore() {
    return new Promise((resolve) => {
      this.waiter = resolve;
    });
  }
  async readResponse(tag, timeoutMs = 3e4) {
    const deadline = Date.now() + timeoutMs;
    let pos = 0;
    const parts = [];
    const literals = [];
    for (; ; ) {
      let idx = this.buffer.indexOf("\r\n", pos);
      while (idx === -1) {
        if (Date.now() > deadline) throw new Error("imap timeout");
        await this.waitMore();
        idx = this.buffer.indexOf("\r\n", pos);
      }
      const line = this.buffer.slice(pos, idx).toString("latin1");
      parts.push(this.buffer.slice(pos, idx + 2));
      pos = idx + 2;
      const marker = line.match(/\{(\d+)\}$/);
      if (marker) {
        const size = parseInt(marker[1], 10);
        while (this.buffer.length < pos + size) {
          if (Date.now() > deadline) throw new Error("imap literal timeout");
          await this.waitMore();
        }
        literals.push(this.buffer.slice(pos, pos + size));
        parts.push(this.buffer.slice(pos, pos + size));
        pos += size;
      }
      if (tag && new RegExp("^" + tag + " (OK|NO|BAD)", "i").test(line)) break;
      if (tag === null && line.startsWith("* ")) break;
    }
    this.buffer = this.buffer.slice(pos);
    return { raw: Buffer.concat(parts), literals };
  }
  async command(text, timeoutMs = 3e4) {
    const tag = "A" + ++this.tagSeq;
    this.socket.write(tag + " " + text + "\r\n");
    return this.readResponse(tag, timeoutMs);
  }
  close() {
    try {
      this.socket.write("A999 LOGOUT\r\n");
    } catch {
    }
    try {
      this.socket.end();
    } catch {
    }
  }
}
function gmailConfig() {
  let file = {};
  try {
    file = JSON.parse(import_node_fs2.default.readFileSync(import_node_path3.default.join(DATA_DIR, "gmail.json"), "utf8"));
  } catch {
  }
  const user = (process.env.VOKE_GMAIL_USER || file.user || "").trim();
  const pass = String(process.env.VOKE_GMAIL_APP_PASSWORD || file.pass || "").replace(/\s+/g, "");
  const domain = process.env.VOKE_EMAIL_DOMAIN || file.domain || user.split("@")[1] || "gmail.com";
  return { user, pass, domain, host: process.env.VOKE_IMAP_HOST || file.host || "imap.gmail.com" };
}
async function gmailSession() {
  const cfg = gmailConfig();
  if (!cfg.user || !cfg.pass) {
    throw new Error("configure VOKE_GMAIL_USER/VOKE_GMAIL_APP_PASSWORD ou crie data/gmail.json com {user,pass}");
  }
  const session = await ImapSession.connect(cfg.host);
  await session.command(`LOGIN ${imapQuote(cfg.user)} ${imapQuote(cfg.pass)}`);
  return session;
}
async function gmailWaitConfirmLink(alias, tries = 30, pause = 3e3) {
  const session = await gmailSession();
  let mailbox = "INBOX";
  try {
    await session.command('SELECT "INBOX"');
    for (let i = 0; i < tries; i++) {
      await new Promise((r2) => setTimeout(r2, pause));
      if (i === 10 && mailbox === "INBOX") {
        await session.command('SELECT "[Gmail]/All Mail"');
        mailbox = "All Mail";
      }
      const search = await session.command(`UID SEARCH TO ${imapQuote(alias)}`);
      const hit = search.raw.toString("latin1").match(/\* SEARCH([^\r\n]*)/i);
      const uids = hit ? hit[1].trim().split(/\s+/).filter(Boolean) : [];
      const recent = uids.slice(-5);
      for (let ui = recent.length - 1; ui >= 0; ui--) {
        const uid = recent[ui];
        const fetched = await session.command(`UID FETCH ${uid} (BODY.PEEK[])`);
        for (const literal of fetched.literals) {
          const link = imapSignupLink(literal);
          if (link) return link;
        }
      }
    }
  } finally {
    session.close();
  }
  throw new Error("link de confirmacao nao chegou no Gmail");
}
function gmailAlias(taken = /* @__PURE__ */ new Set()) {
  const cfg = gmailConfig();
  const local = (cfg.user.split("@")[0] || "vokefarm").split("+")[0];
  const domain = cfg.domain || "gmail.com";
  for (let i = 0; i < 6; i++) {
    const addr = local + "+vk" + import_node_crypto2.default.randomBytes(6).toString("hex") + "@" + domain;
    if (!taken.has(addr)) return addr;
  }
  return local + "+vk" + import_node_crypto2.default.randomBytes(6).toString("hex") + "@" + domain;
}
var recovering = false;
async function gmailListAliases() {
  const s = await gmailSession();
  try {
    await s.command('SELECT "[Gmail]/All Mail"');
    const cfg = gmailConfig();
    const base = (cfg.user.split("@")[0] || "").split("+")[0];
    const r = await s.command('UID SEARCH TO "' + base + '"');
    const m = r.raw.toString("latin1").match(/\* SEARCH([^\r\n]*)/i);
    const uids = m ? m[1].trim().split(/\s+/).filter(Boolean) : [];
    const out = [];
    for (const uid of uids.slice(-80)) {
      const f = await s.command('UID FETCH ' + uid + ' (BODY.PEEK[HEADER.FIELDS (TO SUBJECT)])');
      for (const lit of f.literals) {
        const t = lit.toString("utf8");
        const to = (t.match(/^To:\s*(.+)$/im) || [])[1] || "";
        if (!/confirm|reset|password/i.test(t)) continue;
        for (const e of (to.match(/[a-z0-9.+-]+@gmail\.com/gi) || [])) {
          if (e.toLowerCase() !== cfg.user.toLowerCase()) out.push(e.toLowerCase());
        }
      }
    }
    return [...new Set(out)];
  } finally {
    s.close();
  }
}
async function supabaseRecover(email) {
  const r = await jfetch(SUPABASE + "/auth/v1/recover", {
    method: "POST",
    headers: H({ apikey: SUPA_KEY, "Content-Type": "application/json" }),
    body: JSON.stringify({ email })
  });
  return r.status;
}
async function gmailWaitRecoveryLink(email, tries = 20) {
  const s = await gmailSession();
  try {
    await s.command('SELECT "[Gmail]/All Mail"');
    for (let i = 0; i < tries; i++) {
      await new Promise((r) => setTimeout(r, 3e3));
      const q = await s.command('UID SEARCH TO "' + email + '"');
      const m = q.raw.toString("latin1").match(/\* SEARCH([^\r\n]*)/i);
      const uids = m ? m[1].trim().split(/\s+/).filter(Boolean) : [];
      for (const uid of uids.slice(-3).reverse()) {
        const f = await s.command('UID FETCH ' + uid + ' (BODY.PEEK[])');
        for (const lit of f.literals) {
          const text = lit.toString("latin1").replace(/=\r?\n/g, "");
          const urls = (text.match(/https?:\/\/[^\s"'<>]+/g) || []).map((u) => u.replace(/&amp;/g, "&").replace(/[),.;]+$/, ""));
          const hit = urls.find((u) => /type=recovery|type%3Drecovery/i.test(u));
          if (hit) return hit;
        }
      }
    }
    return null;
  } finally {
    s.close();
  }
}
async function supabaseSetPassword(token, pass) {
  const r = await fetch(SUPABASE + "/auth/v1/user", {
    method: "PUT",
    headers: H({ apikey: SUPA_KEY, Authorization: "Bearer " + token, "Content-Type": "application/json" }),
    body: JSON.stringify({ password: pass }),
    signal: AbortSignal.timeout(3e4)
  });
  return r.status;
}
async function recoverFarm(onEvent = () => {
}) {
  if (recovering) return;
  recovering = true;
  try {
    const cfg = gmailConfig();
    if (!cfg.user || !cfg.pass) return;
    const aliases = await gmailListAliases();
    const have = new Set(loadStore().map((k) => k.email));
    const pending = aliases.filter((a) => !have.has(a));
    for (const email of pending.slice(0, 40)) {
      const password = "Xk9#" + import_node_crypto2.default.createHash("sha256").update(email).digest("hex").slice(0, 16);
      try {
        let sb = await supabaseLogin(email, password).catch(() => null);
        if (!sb) {
          await supabaseRecover(email);
          const link = await gmailWaitRecoveryLink(email);
          if (!link) {
            onEvent({ type: "recover_wait", email });
            break;
          }
          const v = await fetch(link, { redirect: "manual", headers: H(), signal: AbortSignal.timeout(2e4) });
          const loc = v.headers.get("location") || "";
          const tok = (loc.match(/access_token=([^&]+)/) || [])[1];
          if (!tok) {
            onEvent({ type: "recover_fail", email, error: "sem token" });
            continue;
          }
          await supabaseSetPassword(tok, password);
          sb = await supabaseLogin(email, password);
        }
        const key = await claimTestKey(sb, email);
        const cur = loadStore();
        if (!cur.some((k) => k.email === email)) {
          cur.push({ email, password, key: key.key, key_id: key.id, expires_at: key.expires_at, claimed_at: Date.now(), created: Date.now() });
          saveStore(cur);
        }
        onEvent({ type: "recover_ok", email, key: key.key, expires_at: key.expires_at });
      } catch (e) {
        onEvent({ type: "recover_fail", email, error: String(e.message || e) });
      }
      await new Promise((r) => setTimeout(r, 3e3));
    }
  } finally {
    recovering = false;
  }
}
async function supabaseSignup(email, password) {
  const r = await jfetch(`${SUPABASE}/auth/v1/signup`, {
    method: "POST",
    headers: H({ apikey: SUPA_KEY, "Content-Type": "application/json" }),
    body: JSON.stringify({ email, password })
  });
  if (r.status !== 200) {
    const d = typeof r.body === "string" ? r.body.slice(0, 180) : JSON.stringify(r.body).slice(0, 180);
    throw new Error(`signup ${r.status}: ${d}`);
  }
}
async function supabaseLogin(email, password) {
  const r = await jfetch(`${SUPABASE}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: H({ apikey: SUPA_KEY, "Content-Type": "application/json" }),
    body: JSON.stringify({ email, password })
  });
  if (r.status !== 200 || !r.body.access_token) {
    const d = typeof r.body === "string" ? r.body.slice(0, 160) : JSON.stringify(r.body).slice(0, 160);
    throw new Error(`login ${r.status}: ${d}`);
  }
  return r.body.access_token;
}
async function claimTestKey(sbToken, email) {
  const r = await cfjfetch(`${VOKE}/api/v1/user/test-key`, {
    method: "POST",
    headers: H({
      Authorization: `Bearer ${sbToken}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: "https://www.vokeapi.com",
      Referer: "https://www.vokeapi.com/"
    }),
    body: JSON.stringify({ name: "Free Test API Key (3h Expiry)", email })
  });
  if (r.status !== 200 && r.status !== 201 || !r.body.key) {
    const detail = typeof r.body === "string" ? r.body.slice(0, 180) : JSON.stringify(r.body).slice(0, 180);
    throw new Error(`test-key ${r.status}: ${detail}`);
  }
  return r.body;
}
async function listServerKeys(sbToken) {
  const r = await cfjfetch(`${VOKE}/api/v1/user/keys`, {
    headers: H({ Authorization: `Bearer ${sbToken}` })
  });
  return Array.isArray(r.body) ? r.body : [];
}
async function deleteServerKey(sbToken, keyId) {
  const r = await cfjfetch(`${VOKE}/api/v1/user/keys/${keyId}`, {
    method: "DELETE",
    headers: H({ Authorization: `Bearer ${sbToken}` })
  });
  return r.status === 200;
}
async function provisionOne() {
  const cfg = gmailConfig();
  if (!cfg.user || !cfg.pass) {
    throw new Error("configure VOKE_GMAIL_USER/VOKE_GMAIL_APP_PASSWORD ou crie data/gmail.json com {user,pass}");
  }
  const taken = new Set(loadStore().map((k) => k.email));
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    const email = gmailAlias(taken);
    taken.add(email);
    const password = "Xk9#" + import_node_crypto2.default.createHash("sha256").update(email).digest("hex").slice(0, 16);
    try {
      const signup = await supabaseSignup(email, password);
      const fresh = signup && Array.isArray(signup.identities) && signup.identities.length > 0;
      if (!fresh) {
        try {
          const sbToken0 = await supabaseLogin(email, password);
          const key0 = await claimTestKey(sbToken0, email);
          return { email, password, key: key0.key, key_id: key0.id, expires_at: key0.expires_at, claimed_at: Date.now(), created: Date.now() };
        } catch (e0) {
          lastError = e0;
          continue;
        }
      }
      const link = await gmailWaitConfirmLink(email);
      const verify = await fetch(link, { redirect: "manual", headers: H(), signal: AbortSignal.timeout(2e4) });
      if (![200, 302, 303].includes(verify.status)) throw new Error(`verify ${verify.status}`);
      const sbToken = await supabaseLogin(email, password);
      const key = await claimTestKey(sbToken, email);
      return { email, password, key: key.key, key_id: key.id, expires_at: key.expires_at, claimed_at: Date.now(), created: Date.now() };
    } catch (e) {
      lastError = e;
      if (/signup 429/.test(e.message)) throw e;
    }
  }
  throw lastError || new Error("provision falhou");
}
async function provisionFromCredentials(email, password) {
  let sbToken;
  try {
    sbToken = await supabaseLogin(email, password);
  } catch (firstErr) {
    if (String(firstErr.message || firstErr).includes("email_not_confirmed")) {
      throw new Error(`${firstErr.message} — clique no link de confirmacao na caixa de entrada; o proxy cria/renova a chave sozinho depois`);
    }
    let signupErr = null;
    try {
      await supabaseSignup(email, password);
    } catch (e) {
      signupErr = e;
    }
    try {
      sbToken = await supabaseLogin(email, password);
    } catch (secondErr) {
      const hint = signupErr
        ? `signup falhou: ${signupErr.message}`
        : "email ainda nao confirmado; clique no link de confirmacao na caixa de entrada e o proxy renova a chave sozinho";
      throw new Error(`${secondErr.message} — ${hint}`);
    }
  }
  const keys = await listServerKeys(sbToken);
  const now = Date.now() / 1e3;
  let found = null;
  for (const k of keys) {
    const ks = k.key || k.api_key || k.apiKey;
    if (!ks) continue;
    const e = parseExpiry(k.expires_at || k.expiry);
    if (e == null || e > now) {
      found = { key: ks, id: k.id, expires_at: k.expires_at || k.expiry || null };
      break;
    }
  }
  let action = "existente";
  let claim = found;
  if (!claim) {
    action = "criada";
    try {
      claim = await claimTestKey(sbToken, email);
    } catch {
      for (const k of keys) {
        try {
          await deleteServerKey(sbToken, k.id);
        } catch {
        }
      }
      claim = await claimTestKey(sbToken, email);
    }
  }
  const store = loadStore();
  const idx = store.findIndex((k) => String(k.email || "").toLowerCase() === email.toLowerCase());
  const entry = { email, password, key: claim.key, key_id: claim.id, expires_at: claim.expires_at, claimed_at: Date.now(), created: idx >= 0 ? store[idx].created || Date.now() : Date.now() };
  if (idx >= 0) store[idx] = entry;
  else store.push(entry);
  saveStore(store);
  return { ...entry, action };
}
async function refreshKey(entry) {
  const sbToken = await supabaseLogin(entry.email, entry.password);
  const keys = await listServerKeys(sbToken);
  for (const k of keys) {
    try {
      await deleteServerKey(sbToken, k.id);
    } catch {
    }
  }
  const key = await claimTestKey(sbToken, entry.email);
  entry.key = key.key;
  entry.key_id = key.id;
  entry.expires_at = key.expires_at;
  entry.claimed_at = Date.now();
  return entry;
}
async function ensureEntryKey(entry) {
  if (!entry.key || entry.dead) {
    const out = await provisionFromCredentials(entry.email, entry.password);
    entry.key = out.key;
    entry.key_id = out.key_id;
    entry.expires_at = out.expires_at;
    entry.claimed_at = out.claimed_at;
  } else {
    await refreshKey(entry);
  }
  return entry;
}
async function provision(n, onEvent = () => {
}) {
  const keys = loadStore();
  for (let i = 0; i < n; i++) {
    onEvent({ type: "provision_start", index: i + 1, total: n });
    try {
      const entry = await provisionOne();
      const idx = keys.findIndex((k) => k.email === entry.email);
      if (idx >= 0) keys[idx] = entry;
      else keys.push(entry);
      saveStore(keys);
      onEvent({ type: "provision_ok", email: entry.email, key: entry.key, expires_at: entry.expires_at });
    } catch (e) {
      const msg = String(e.message || e);
      onEvent({ type: "provision_fail", error: msg });
      log(`provision falhou: ${msg}`);
    }
    if (i < n - 1) await new Promise((r) => setTimeout(r, 2e3));
  }
  return loadStore();
}
async function refreshAll(onEvent = () => {
}) {
  if (refreshing) return loadStore().filter((k) => !k.dead);
  refreshing = true;
  try {
    const keys = loadStore();
    let renewed = 0;
    for (let i = 0; i < keys.length; i++) {
      onEvent({ type: "refresh_start", email: keys[i].email, index: i + 1, total: keys.length });
      try {
        await ensureEntryKey(keys[i]);
        renewed++;
        keys[i].fail_count = 0;
        delete keys[i].last_error;
        delete keys[i].last_error_at;
        delete keys[i].dead;
        saveStore(keys);
        onEvent({ type: "refresh_ok", email: keys[i].email, key: keys[i].key, expires_at: keys[i].expires_at });
      } catch (e) {
        keys[i].fail_count = (keys[i].fail_count || 0) + 1;
        keys[i].last_error = String(e.message || e);
        keys[i].last_error_at = Date.now();
        const expiresOn = parseExpiry(keys[i].expires_at);
        if (keys[i].fail_count >= 3 && expiresOn != null && expiresOn <= Date.now() / 1e3) keys[i].dead = true;
        saveStore(keys);
        onEvent({ type: "refresh_fail", email: keys[i].email, error: String(e.message || e), fail_count: keys[i].fail_count, dead: Boolean(keys[i].dead) });
      }
      if (i < keys.length - 1) await new Promise((r) => setTimeout(r, 1500));
    }
      const alive = loadStore().filter((k) => !k.dead || k.password);
      saveStore(alive);
    alive.renewed = renewed;
    return alive;
  } finally {
    refreshing = false;
  }
}
var import_node_crypto2, import_node_fs2, import_node_path3, MAILTM, SUPABASE, SUPA_KEY, VOKE, UA, H, refreshing;
var init_voke_farm = __esm({
  "src/voke_farm.mjs"() {
    import_node_crypto2 = __toESM(require("node:crypto"), 1);
    import_node_fs2 = __toESM(require("node:fs"), 1);
    import_node_path3 = __toESM(require("node:path"), 1);
    init_voke_paths();
    MAILTM = "https://api.mail.tm";
    SUPABASE = "https://sicjcaxnmswazlejwzds.supabase.co";
    SUPA_KEY = "sb_publishable_PGo2g_-Hc_9pkWZYz0ImRw_afVaz8YF";
    VOKE = (process.env.VOKE_API_BASE || "https://www.vokeapi.com").replace(/\/$/, "");
    UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
    H = /* @__PURE__ */ __name((extra = {}) => ({ "User-Agent": UA, ...extra }), "H");
    __name(log2, "log");
    __name(loadStore, "loadStore");
    __name(saveStore, "saveStore");
    __name(parseExpiry, "parseExpiry");
    __name(jfetch, "jfetch");
    __name(imapQuote, "imapQuote");
    __name(imapSignupLink, "imapSignupLink");
    __name(gmailSession, "gmailSession");
    __name(gmailWaitConfirmLink, "gmailWaitConfirmLink");
    __name(gmailAlias, "gmailAlias");
    __name(supabaseSignup, "supabaseSignup");
    __name(supabaseLogin, "supabaseLogin");
    __name(claimTestKey, "claimTestKey");
    __name(listServerKeys, "listServerKeys");
    __name(deleteServerKey, "deleteServerKey");
    __name(provisionOne, "provisionOne");
    __name(provisionFromCredentials, "provisionFromCredentials");
    __name(refreshKey, "refreshKey");
    __name(ensureEntryKey, "ensureEntryKey");
    __name(provision, "provision");
    __name(refreshAll, "refreshAll");
  }
});

// src/keyring.mjs
var keyring_exports = {};
__export(keyring_exports, {
  KeyRing: () => KeyRing,
  keepFarmFed: () => keepFarmFed,
  provisionMissing: () => provisionMissing
});
async function keepFarmFed(ring2, minAlive, onEvent = () => {
}) {
  for (; ; ) {
    try {
      const keys = loadStore();
      const now = Date.now() / 1e3;
      for (const entry of keys) {
        const exp = parseExpiry(entry.expires_at);
        if (entry.dead || !entry.key || (exp && exp - now < RENEW_AHEAD)) {
          if (entry.dead && !entry.password) continue;
          try {
            await ensureEntryKey(entry);
            entry.fail_count = 0;
            delete entry.last_error;
            delete entry.last_error_at;
            delete entry.dead;
            saveStore(keys);
            ring2.markRenewal();
            keeperState.lastRenewalAt = Date.now();
            onEvent({ type: "renewal", email: entry.email, expires_at: entry.expires_at });
            log2(`renova preventiva: ${entry.email} -> 3h novas`);
          } catch (e) {
            entry.fail_count = (entry.fail_count || 0) + 1;
            entry.last_error = String(e.message || e);
            entry.last_error_at = Date.now();
            if (entry.fail_count >= 3 && exp != null && exp <= Date.now() / 1e3) entry.dead = true;
            saveStore(keys);
            log2(`renova falhou ${entry.email} (${entry.fail_count}/3): ${e.message}${entry.dead ? "; sera substituida" : "; tenta de novo no proximo ciclo"}`);
          }
          await new Promise((r) => setTimeout(r, 1500));
        }
      }
      const dead = keys.filter((k) => k.dead);
      if (dead.length) {
        saveStore(keys.filter((k) => !k.dead || k.password));
        await provisionMissing(ring2, minAlive, onEvent);
      }
      if (ring2.alive().length < minAlive) {
        await provisionMissing(ring2, minAlive, onEvent);
      }
      keeperState.lastCycleAt = Date.now();
    } catch (e) {
      ring2.markError();
      log2(`keeper erro: ${e.message}`);
    }
    await new Promise((r) => setTimeout(r, KEEPER_INTERVAL_MS));
  }
}
async function provisionMissing(ring2, minAlive, onEvent = () => {
}) {
  if (provisioning) return;
  provisioning = true;
  try {
    const alive = ring2.alive().length;
    if (alive < minAlive) {
      onEvent({ type: "provision_batch", deficit: minAlive - alive });
      log2(`farm: ${alive} viva(s), minimo ${minAlive}; contas salvas renovam sozinhas — salve mais (email+senha) no painel para repor`);
    }
  } finally {
    provisioning = false;
  }
}
var RENEW_AHEAD, KEEPER_INTERVAL_MS, KeyRing, provisioning;
var init_keyring = __esm({
  "src/keyring.mjs"() {
    init_voke_farm();
    RENEW_AHEAD = 30 * 60;
    KEEPER_INTERVAL_MS = Math.max(1e3, Number(process.env.VOKE_KEEPER_INTERVAL_MS) || 6e4);
    KeyRing = class {
      static {
        __name(this, "KeyRing");
      }
      constructor() {
        this.blocked = /* @__PURE__ */ new Map();
        this.dead = /* @__PURE__ */ new Set();
        this.cursor = 0;
        this.stats = { requests: 0, failovers: 0, cooldowns: 0, kills: 0, renewals: 0, errors: 0 };
      }
      refresh() {
      }
      alive() {
        const now = Date.now() / 1e3;
        return loadStore().filter((k) => {
          if (k.dead || this.dead.has(k.key)) return false;
          if ((this.blocked.get(k.key) || 0) > now) return false;
          const exp = parseExpiry(k.expires_at);
          return !(exp && exp <= now);
        });
      }
      next() {
        const pool = this.alive();
        if (!pool.length) return null;
        const entry = pool[this.cursor % pool.length];
        this.cursor = (this.cursor + 1) % 2147483647;
        return entry;
      }
      penalize(key, seconds) {
        this.blocked.set(key, Date.now() / 1e3 + seconds);
        this.stats.cooldowns++;
        log2(`cooldown ${seconds}s: ${key.slice(0, 22)}...`);
      }
      kill(key) {
        this.dead.add(key);
        this.stats.kills++;
        log2(`key morta (401/403): ${key.slice(0, 22)}...`);
      }
      markFailover() {
        this.stats.failovers++;
      }
      markRequest() {
        this.stats.requests++;
      }
      markRenewal() {
        this.stats.renewals++;
      }
      markError() {
        this.stats.errors++;
      }
    };
    __name(keepFarmFed, "keepFarmFed");
    provisioning = false;
    __name(provisionMissing, "provisionMissing");
  }
});

// src/index.mjs
var import_node_http = __toESM(require("node:http"), 1);
var import_node_fs3 = __toESM(require("node:fs"), 1);
init_keyring();

// src/gateway.mjs
init_voke_config();
var SSE_PEEK_LIMIT = 4096;
var UPSTREAM_TIMEOUT_MS = Number(process.env.VOKE_UPSTREAM_TIMEOUT_MS || 300000);
var RETRY_WINDOW_MS = Number(process.env.VOKE_RETRY_WINDOW_MS || 240000);
var STREAM_FIRST_BYTE_TIMEOUT_MS = Number(process.env.VOKE_STREAM_FIRST_BYTE_TIMEOUT_MS || 120000);
var REASONING_VISIBLE_MODELS = /* @__PURE__ */ new Map([
  ["gpt-6-luna", { store: true, reasoning_effort: "high" }]
]);
function enhanceReasoningRequest(payload) {
  if (!payload || !payload.stream) return false;
  const cfg = REASONING_VISIBLE_MODELS.get(payload.model);
  if (!cfg) return false;
  let changed = false;
  if (payload.store == null) {
    payload.store = cfg.store;
    changed = true;
  }
  if (payload.reasoning_effort == null) {
    payload.reasoning_effort = cfg.reasoning_effort;
    changed = true;
  }
  return changed;
}
__name(enhanceReasoningRequest, "enhanceReasoningRequest");
function makeGatewayHandler(ring2, modelsCache2, onEvent = () => {
}) {
  return /* @__PURE__ */ __name(async function gateway(req, res) {
    const url = new URL(req.url, "http://x");
    const body = await readBody(req);
    let streaming = false;
    let payload = null;
    try {
      payload = JSON.parse(body || "{}");
      streaming = Boolean(payload.stream);
    } catch {
    }
    let requestBody = body;
    let enhanced = false;
    if (payload && typeof payload === "object") {
      try {
        enhanced = enhanceReasoningRequest(payload);
      } catch {
      }
    }
    const retryDeadline = Date.now() + RETRY_WINDOW_MS;
    let retryCount = 0;
    let lastUpstream = null;
    let lastWaitLogAt = 0;
    for (; Date.now() < retryDeadline; ) {
      const entry = ring2.next();
      if (!entry) {
        if (!loadStore().length) {
          return sendJson(res, 503, {
            error: { message: "Nenhuma key disponÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ­vel em data/farm_keys.json; gere keys no painel (aba Contas)", type: "proxy_farm_exhausted", code: "no_keys" }
          });
        }
        if (ring2.__renewExhausted) ring2.__renewExhausted().catch(() => {});
        const now = Date.now() / 1e3;
        const stillBlocked = Array.from(ring2.blocked.values()).filter((until) => until > now);
        const earliest = stillBlocked.length ? Math.min(...stillBlocked) : 0;
        const waitMs = earliest > 0
          ? Math.min(Math.max((earliest - now) * 1000 + 250, 1000), 10000)
          : 2000;
        if (Date.now() - lastWaitLogAt > 10000) {
          lastWaitLogAt = Date.now();
          log(`todas as keys em espera; aguardando ${Math.round(waitMs / 1000)}s`);
        }
        await sleep(waitMs);
        continue;
      }
      const key = entry.key;
      ring2.markRequest();
      const statModel = String(payload && payload.model || "desconhecido");
      if (!modelUsage[statModel]) modelUsage[statModel] = { requests: 0 };
      modelUsage[statModel].requests++;
      req.__model = statModel;
      const upstreamBody = requestBody === body && enhanced ? JSON.stringify(payload) : requestBody;
      let upstream;
      try {
        upstream = await cfFetch(UPSTREAM + url.pathname + url.search, {
          method: req.method,
          headers: {
            Authorization: `Bearer ${key}`,
            "Content-Type": req.headers["content-type"] || "application/json",
            Accept: req.headers.accept || "application/json",
            ...(req.headers["x-title"] ? { "X-Title": req.headers["x-title"] } : {}),
            ...(req.headers["http-referer"] ? { "HTTP-Referer": req.headers["http-referer"] } : {})
          },
          body: ["GET", "HEAD"].includes(req.method) ? void 0 : upstreamBody,
          signal: streaming ? null : AbortSignal.timeout(Math.min(UPSTREAM_TIMEOUT_MS, RETRY_WINDOW_MS))
        });
      } catch (e) {
        ring2.markError();
        log(`rede (${e.cause?.code || e.message})`);
        ring2.markFailover();
        ring2.penalize(key, 10);
        lastUpstream = { status: 0, message: e.cause?.code || e.message };
        await sleep(backoffMs(retryCount++));
        continue;
      }
      if (upstream.status === 200) {
        if (streaming) {
          const peekReader = upstream.body.getReader();
          let peek;
          try {
            peek = await Promise.race([
              peekReader.read(),
              sleep(STREAM_FIRST_BYTE_TIMEOUT_MS).then(() => "timeout")
            ]);
          } catch (e) {
            peekReader.cancel().catch(() => {});
            ring2.markError();
            ring2.markFailover();
            ring2.penalize(key, 10);
            log(`stream upstream interrompido antes do primeiro byte (${e.cause?.code || e.message}); tentando outra key`);
            lastUpstream = { status: 0, message: e.cause?.code || e.message };
            await sleep(backoffMs(retryCount++));
            continue;
          }
          if (peek === "timeout") {
            peekReader.cancel().catch(() => {});
            ring2.markError();
            ring2.markFailover();
            ring2.penalize(key, 15);
            log("upstream sem primeiro byte; tentando outra key");
            lastUpstream = { status: 0, message: "sem primeiro byte" };
            await sleep(backoffMs(retryCount++));
            continue;
          }
          const peekBuf = peek.value ? Buffer.from(peek.value) : Buffer.alloc(0);
          const peekText = new TextDecoder().decode(peekBuf.subarray(0, SSE_PEEK_LIMIT));
          if (payload && requestBody === body && isReasoningLimitError(peekText)) {
            peekReader.cancel().catch(() => {});
            requestBody = bumpRequestBody(payload);
            log("limite de output de reasoning atingido; nova tentativa com max_tokens ampliado");
            continue;
          }
          if (payload && requestBody === body && isUpstreamTemporaryError(peekText)) {
            peekReader.cancel().catch(() => {});
            ring2.markError();
            ring2.markFailover();
            ring2.penalize(key, 15);
            log("upstream temporariamente indisponÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ­vel no stream; tentando outra key");
            lastUpstream = { status: 502, message: "Service temporarily unavailable" };
            await sleep(backoffMs(retryCount++));
            continue;
          }
          if (req.__publicUser) req.__publicStream = true;
          try {
            return await relayStream(req, res, upstream, key, ring2, peek, peekReader);
          } catch (e) {
            if (res.headersSent) throw e;
            ring2.markError();
            ring2.markFailover();
            ring2.penalize(key, 10);
            log(`stream falhou antes do primeiro token (${e.cause?.code || e.message}); tentando outra key`);
            lastUpstream = { status: 0, message: e.cause?.code || e.message };
            await sleep(backoffMs(retryCount++));
            continue;
          }
        }
        const data2 = Buffer.from(await upstream.arrayBuffer());
        const data2Text = data2.toString("utf8");
        if (req.__publicUser) {
          try {
            req.__publicUsage = JSON.parse(data2Text)?.usage || null;
          } catch {
            req.__publicUsage = null;
          }
        }
        if (payload && requestBody === body && isReasoningLimitError(data2Text)) {
          requestBody = bumpRequestBody(payload);
          log("limite de output de reasoning atingido; nova tentativa com max_tokens ampliado");
          continue;
        }
        if (payload && requestBody === body && isUpstreamTemporaryError(data2Text)) {
          ring2.markError();
          ring2.markFailover();
          ring2.penalize(key, 15);
          log("upstream respondeu 200 com erro temporÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡rio; tentando outra key");
          lastUpstream = { status: 502, message: extractUpstreamMessage(data2Text) };
          await sleep(backoffMs(retryCount++));
          continue;
        }
        copyHeaders(upstream, res);
        return res.writeHead(200).end(normalizeResponseBody(data2, upstream.headers.get("content-type")));
      }
      if (upstream.status === 429) {
        const ra = parseInt(upstream.headers.get("retry-after") || "30", 10);
        ring2.penalize(key, (Number.isFinite(ra) ? ra : 30) + 5);
        await drain(upstream);
        lastUpstream = { status: 429, message: "rate limit do upstream" };
        await sleep(backoffMs(retryCount++));
        continue;
      }
      if (upstream.status >= 500) {
        const errText = await safeText(upstream);
        ring2.markError();
        ring2.markFailover();
        ring2.penalize(key, 15);
        log(`upstream ${upstream.status}; tentando outra key`);
        lastUpstream = { status: upstream.status, message: extractUpstreamMessage(errText) };
        await sleep(backoffMs(retryCount++));
        continue;
      }
      if (upstream.status === 401 || upstream.status === 403) {
        await drain(upstream);
        ring2.markError();
        ring2.kill(key);
        continue;
      }
      if (upstream.status === 405) {
        const errText = await safeText(upstream);
        ring2.markError();
        ring2.markFailover();
        ring2.penalize(key, 20);
        log("upstream 405 (temporariamente indisponivel); tentando outra key");
        lastUpstream = { status: 405, message: extractUpstreamMessage(errText) || "modelo temporariamente indisponivel no upstream" };
        await sleep(backoffMs(retryCount++));
        continue;
      }
      const data = Buffer.from(await upstream.arrayBuffer());
      if (payload && requestBody === body && isReasoningLimitError(data.toString("utf8"))) {
        requestBody = bumpRequestBody(payload);
        log("limite de output de reasoning atingido; nova tentativa com max_tokens ampliado");
        continue;
      }
      copyHeaders(upstream, res);
      return res.writeHead(upstream.status).end(data);
    }
    const retriedForMs = Date.now() - (retryDeadline - RETRY_WINDOW_MS);
    return sendJson(res, 502, {
      error: {
        message: lastUpstream?.message
          ? `ServiÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§o upstream indisponÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ­vel apÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ³s ${Math.round(retriedForMs / 1000)}s de tentativas: ${lastUpstream.message}`
          : `Falha ao contatar o serviÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§o upstream apÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ³s ${Math.round(retriedForMs / 1000)}s de tentativas`,
        type: "upstream_error",
        code: "retry_window_exhausted"
      }
    });
  }, "gateway");
}
__name(makeGatewayHandler, "makeGatewayHandler");
function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;
    req.on("data", (c) => {
      size += c.length;
      if (size > 20 * 1024 * 1024) {
        tooLarge = true;
      } else if (!tooLarge) {
        chunks.push(c);
      }
    });
    req.on("end", () => tooLarge
      ? reject(Object.assign(new Error("corpo da requisiÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o excede 20 MB"), { statusCode: 413 }))
      : resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}
__name(readBody, "readBody");
async function drain(resp) {
  try {
    await resp.arrayBuffer();
  } catch {
  }
}
__name(drain, "drain");
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
__name(sleep, "sleep");
function backoffMs(attempt) {
  return Math.min(15000, 750 * 2 ** Math.min(attempt, 5)) + Math.floor(Math.random() * 400);
}
__name(backoffMs, "backoffMs");
async function safeText(resp) {
  try {
    return Buffer.from(await resp.arrayBuffer()).toString("utf8");
  } catch {
    return "";
  }
}
__name(safeText, "safeText");
function extractUpstreamMessage(text) {
  if (!text) return null;
  try {
    const o = JSON.parse(text);
    return o?.error?.message || o?.message || text.slice(0, 200);
  } catch {
    return text.slice(0, 200);
  }
}
__name(extractUpstreamMessage, "extractUpstreamMessage");
function isUpstreamTemporaryError(text) {
  return typeof text === "string" && (
    text.includes("Service temporarily unavailable") ||
    /"type"\s*:\s*"upstream_error"/.test(text) && /"code"\s*:\s*(?:50[23]|"upstream_stream_read_error")/.test(text)
  );
}
__name(isUpstreamTemporaryError, "isUpstreamTemporaryError");
function copyHeaders(upstream, res) {
  for (const h of ["content-type", "cache-control", "retry-after", "x-request-id", "x-voke-call-id", "x-voke-model"]) {
    const v = upstream.headers.get(h);
    if (v) res.setHeader(h, v);
  }
}
__name(copyHeaders, "copyHeaders");
function sendJson(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(obj));
}
__name(sendJson, "sendJson");
var REASONING_LIMIT_MSG = "output limit while reasoning";
var REASONING_OUTPUT_FLOOR = 8192;
function isReasoningLimitError(text) {
  return typeof text === "string" && text.includes(REASONING_LIMIT_MSG);
}
__name(isReasoningLimitError, "isReasoningLimitError");
function bumpRequestBody(payload) {
  const next = { ...payload };
  if (Number.isFinite(next.max_completion_tokens)) {
    next.max_completion_tokens = Math.max(REASONING_OUTPUT_FLOOR, next.max_completion_tokens);
  } else {
    next.max_tokens = Math.max(REASONING_OUTPUT_FLOOR, Number(next.max_tokens) || REASONING_OUTPUT_FLOOR);
  }
  return JSON.stringify(next);
}
__name(bumpRequestBody, "bumpRequestBody");
function normalizeResponseBody(buf, contentType) {
  if (!contentType || !contentType.includes("json")) return buf;
  try {
    const obj = JSON.parse(buf.toString("utf8"));
    normalizeMessageReasoning(obj?.choices?.[0]?.message || {});
    return Buffer.from(JSON.stringify(obj));
  } catch {
    return buf;
  }
}
__name(normalizeResponseBody, "normalizeResponseBody");
function normalizeMessageReasoning(msg) {
  if (!msg || typeof msg !== "object") return;
  if (msg.reasoning_content == null) {
    const alt = msg.reasoning ?? msg.thinking;
    if (alt != null) msg.reasoning_content = typeof alt === "string" ? alt : JSON.stringify(alt);
  }
  if (msg.reasoning_content == null && typeof msg.content === "string") {
    const m = msg.content.match(/^<think(?:ing)?>([\s\S]*?)(?:<\/think(?:ing)?>|$)/i);
    if (m) {
      msg.reasoning_content = m[1].trim();
      msg.content = msg.content.slice(m[0].length).replace(/^\s+/, "");
    }
  }
}
__name(normalizeMessageReasoning, "normalizeMessageReasoning");
function extractReasoningFromChunk(obj) {
  const delta = obj?.choices?.[0]?.delta;
  if (!delta || typeof delta !== "object") return null;
  const alt = delta.reasoning_content ?? delta.reasoning ?? delta.thinking;
  if (typeof alt === "string") return alt;
  if (typeof delta.content === "string") {
    const m = delta.content.match(/^<think(?:ing)?>([\s\S]*)$/i);
    if (m) return m[1];
  }
  return null;
}
__name(extractReasoningFromChunk, "extractReasoningFromChunk");
async function relayStream(req, res, upstream, key, ring2, prefetched = null, existingReader = null) {
  const reader = existingReader || upstream.body.getReader();
  const first = prefetched || await reader.read();
  const firstChunk = first.value ? Buffer.from(first.value) : Buffer.alloc(0);
  const firstText = new TextDecoder().decode(firstChunk.subarray(0, SSE_PEEK_LIMIT));
  const isSse = (upstream.headers.get("content-type") || "").includes("event-stream") || firstText.startsWith("data:");
  res.writeHead(200, {
    "Content-Type": upstream.headers.get("content-type") || "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive"
  });
  if (firstChunk.length) res.write(firstChunk);
  if (first.done) return res.end();
  let closed = false;
  const onClose = () => {
    closed = true;
    reader.cancel().catch(() => {});
  };
  res.on("close", onClose);
  let sseBuf = "";
  const writeOut = async (buf) => {
    if (!res.write(buf)) {
      await Promise.race([
        new Promise((resolve) => res.once("drain", resolve)),
        new Promise((resolve) => res.once("close", resolve))
      ]);
    }
  };
  try {
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) break;
      if (closed) break;
      if (!isSse) {
        await writeOut(Buffer.from(value));
        continue;
      }
      sseBuf += Buffer.from(value).toString("utf8");
      const frames = sseBuf.split("\n\n");
      sseBuf = frames.pop();
      if (frames.length) {
        let out = "";
        for (const frame of frames) {
          const t = transformSseFrame(frame);
          if (t != null) out += t + "\n\n";
        }
        if (out) await writeOut(Buffer.from(out));
      }
      if (sseBuf.length > SSE_PEEK_LIMIT) {
        await writeOut(Buffer.from(sseBuf));
        sseBuf = "";
      }
    }
    if (sseBuf && !closed) await writeOut(Buffer.from(sseBuf));
  } catch (e) {
    if (!closed) {
      ring2.markError();
      log(`stream interrompido: ${e.message}`);
      if (isSse && !res.destroyed) {
        await writeOut(Buffer.from(`event: error\ndata: ${JSON.stringify({ error: { message: "ConexÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o com o serviÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§o upstream interrompida", type: "upstream_error", code: "stream_interrupted" } })}\n\n`));
      }
    }
  } finally {
    res.removeListener("close", onClose);
  }
  if (!closed && !res.destroyed) res.end();
}
__name(relayStream, "relayStream");
function transformSseFrame(frame) {
  const lines = frame.split("\n");
  const idx = lines.findIndex((l) => l.startsWith("data:"));
  if (idx === -1) return frame;
  const payload = lines[idx].slice(5).trim();
  if (!payload || payload === "[DONE]") return frame;
  let obj;
  try {
    obj = JSON.parse(payload);
  } catch {
    return frame;
  }
  const delta = obj?.choices?.[0]?.delta;
  if (!delta || typeof delta !== "object") return frame;
  const alt = delta.reasoning_content ?? delta.reasoning ?? delta.thinking;
  if (typeof alt === "string" && delta.reasoning_content == null) {
    delta.reasoning_content = alt;
    return frame;
  }
  if (typeof delta.content === "string") {
    const open = delta.content.match(/^<think(?:ing)?>\s?([\s\S]*)$/i);
    if (open) {
      delta.content = open[1];
      delta.reasoning_content = (delta.reasoning_content || "") + open[1];
      return lines.slice(0, idx).concat(lines[idx].slice(0, 5) + JSON.stringify(obj)).concat(lines.slice(idx + 1)).join("\n");
    }
    const close = delta.content.match(/^([\s\S]*?)<\/think(?:ing)?>\s?([\s\S]*)$/i);
    if (close) {
      if (close[1]) {
        delta.reasoning_content = (delta.reasoning_content || "") + close[1];
      }
      delta.content = close[2];
      return lines.slice(0, idx).concat(lines[idx].slice(0, 5) + JSON.stringify(obj)).concat(lines.slice(idx + 1)).join("\n");
    }
  }
  return frame;
}
__name(transformSseFrame, "transformSseFrame");
async function gatewayRetry(req, res, ring2) {
  const handler = ring2.__gateway;
  if (handler) return handler(req, res);
  return sendJson(res, 502, { error: { message: "stream upstream falhou", type: "upstream_error" } });
}
__name(gatewayRetry, "gatewayRetry");

// src/public.mjs
var STATE_SECRET = process.env.VOKE_STATE_SECRET || "";
var PUBLIC_RPM = parseInt(process.env.PUBLIC_RPM || "20", 10);
var PUBLIC_DAY_REQ = parseInt(process.env.PUBLIC_DAY_REQ || "400", 10);
var PUBLIC_DAY_TOKENS = parseInt(process.env.PUBLIC_DAY_TOKENS || "4000000", 10);
var PUBLIC_MAX_USERS = parseInt(process.env.PUBLIC_MAX_USERS || "500", 10);
var PUBLIC_KEYS_PER_USER = parseInt(process.env.PUBLIC_KEYS_PER_USER || "5", 10);
function ensureSessionSecret() {
  const f = import_node_path.default.join(DATA_DIR, "session_secret.txt");
  try {
    const v = import_node_fs.default.readFileSync(f, "utf8").trim();
    if (v) return v;
  } catch {
  }
  const s = import_node_crypto.default.randomBytes(32).toString("hex");
  import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  import_node_fs.default.writeFileSync(f, s);
  return s;
}
__name(ensureSessionSecret, "ensureSessionSecret");
function loadUsersFile() {
  try {
    const v = JSON.parse(import_node_fs.default.readFileSync(import_node_path.default.join(DATA_DIR, "users.json"), "utf8"));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
__name(loadUsersFile, "loadUsersFile");
function saveUsersFile(list) {
  import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  import_node_fs.default.writeFileSync(import_node_path.default.join(DATA_DIR, "users.json"), JSON.stringify(list, null, 2));
}
__name(saveUsersFile, "saveUsersFile");
function todayUTC() {
  return new Date().toISOString().slice(0, 10);
}
__name(todayUTC, "todayUTC");
function secondsToUtcMidnight() {
  const now = new Date();
  const ms = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + 864e5 - Date.now();
  return Math.max(1, Math.ceil(ms / 1e3));
}
__name(secondsToUtcMidnight, "secondsToUtcMidnight");
function hashPassword(pw, salt) {
  return import_node_crypto.default.scryptSync(pw, salt, 32).toString("hex");
}
__name(hashPassword, "hashPassword");
function verifyPassword(pw, salt, hash) {
  const a = import_node_crypto.default.scryptSync(pw, salt, 32);
  const b = Buffer.from(hash, "hex");
  return a.length === b.length && import_node_crypto.default.timingSafeEqual(a, b);
}
__name(verifyPassword, "verifyPassword");
function signToken(userId) {
  const payload = Buffer.from(JSON.stringify({ uid: userId, exp: Date.now() + 30 * 864e5 })).toString("base64url");
  const sig = import_node_crypto.default.createHmac("sha256", sessionSecret).update(payload).digest("base64url");
  return `vk_t_${payload}.${sig}`;
}
__name(signToken, "signToken");
function verifyToken(token) {
  if (typeof token !== "string" || !token.startsWith("vk_t_")) return null;
  const body = token.slice(5);
  const i = body.lastIndexOf(".");
  if (i < 8) return null;
  const payload = body.slice(0, i);
  const sig = body.slice(i + 1);
  const expect = import_node_crypto.default.createHmac("sha256", sessionSecret).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !import_node_crypto.default.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!p.uid || p.exp < Date.now()) return null;
    return p;
  } catch {
    return null;
  }
}
__name(verifyToken, "verifyToken");
function newApiKey(user) {
  const kid = "k_" + import_node_crypto.default.randomBytes(6).toString("hex");
  let key;
  if (STATE_SECRET) {
    const payload = Buffer.from(JSON.stringify({ u: user.id, k: kid, i: Date.now() })).toString("base64url");
    key = "vk_live_" + payload + "." + import_node_crypto.default.createHmac("sha256", STATE_SECRET).update(payload).digest("base64url");
  } else {
    key = "vk_live_" + import_node_crypto.default.randomBytes(24).toString("hex");
  }
  return { id: kid, key, created: Date.now() };
}
__name(newApiKey, "newApiKey");
function verifyStateKey(key) {
  const rest = key.slice("vk_live_".length);
  const i = rest.lastIndexOf(".");
  if (i < 8) return null;
  const payload = rest.slice(0, i);
  const sig = rest.slice(i + 1);
  const expect = import_node_crypto.default.createHmac("sha256", STATE_SECRET).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !import_node_crypto.default.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof p.u === "string" ? p.u : null;
  } catch {
    return null;
  }
}
__name(verifyStateKey, "verifyStateKey");
function publicUserView(u) {
  return { id: u.id, email: u.email, created: u.created };
}
__name(publicUserView, "publicUserView");
function usageView(u) {
  const d = u.usage || {};
  const live = d.day === todayUTC();
  return {
    today_req: live ? d.req || 0 : 0,
    today_tokens: live ? d.tok || 0 : 0,
    total_req: d.total_req || 0,
    limits: { rpm: PUBLIC_RPM, day_req: PUBLIC_DAY_REQ, day_tokens: PUBLIC_DAY_TOKENS }
  };
}
__name(usageView, "usageView");
function publicAuthUser(req) {
  const h = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const p = verifyToken(h);
  if (!p) return null;
  const u = publicUsers.find((u2) => u2.id === p.uid) || null;
  return u && !u.banned ? u : null;
}
__name(publicAuthUser, "publicAuthUser");
function clientIpOf(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (fwd) return String(fwd).split(",")[0].trim();
  return req.socket.remoteAddress || "local";
}
__name(clientIpOf, "clientIpOf");
function bumpPublicUsage(user, status, usage, model) {
  const today = todayUTC();
  user.last_seen = Date.now();
  const d = user.usage || (user.usage = { day: today, req: 0, tok: 0, total_req: 0 });
  if (d.day !== today) {
    d.day = today;
    d.req = 0;
    d.tok = 0;
  }
  if (status < 500) {
    d.req = (d.req || 0) + 1;
    d.total_req = (d.total_req || 0) + 1;
  }
  if (usage) {
    const t = (Number(usage.prompt_tokens) || 0) + (Number(usage.completion_tokens) || 0);
    if (t > 0) d.tok = (d.tok || 0) + t;
    if (t > 0 && model) {
      const bm = user.by_model || (user.by_model = {});
      const m = bm[model] || (bm[model] = { req: 0, tok: 0 });
      m.req = (m.req || 0) + 1;
      m.tok = (m.tok || 0) + t;
      user.last_model = model;
    }
  }
  publicDirty = true;
}
__name(bumpPublicUsage, "bumpPublicUsage");
function flushPublicUsers() {
  if (!publicDirty) return;
  publicDirty = false;
  saveUsersFile(publicUsers);
}
__name(flushPublicUsers, "flushPublicUsers");
function pruneBuckets(map, ttlMs) {
  const now = Date.now();
  for (const [k, v] of map) {
    if (Array.isArray(v)) {
      while (v.length && now - v[v.length - 1] > ttlMs) v.pop();
      if (!v.length) map.delete(k);
    } else if (v.until && v.until < now) map.delete(k);
  }
}
__name(pruneBuckets, "pruneBuckets");
function registerHandler(req, res) {
  return readBody2(req).then((raw) => {
    const body = JSON.parse(raw || "{}");
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254) return sendJson2(res, 400, { error: "informe um e-mail vÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lido" });
    if (password.length < 8 || password.length > 200) return sendJson2(res, 400, { error: "a senha precisa de 8 a 200 caracteres" });
    if (publicUsers.length >= PUBLIC_MAX_USERS) return sendJson2(res, 503, { error: "servidor cheio no momento; tente mais tarde" });
    if (publicUsers.some((u) => u.email === email)) return sendJson2(res, 409, { error: "e-mail jÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ cadastrado" });
    const ip = clientIpOf(req);
    const rb = regBuckets.get(ip) || { count: 0, until: Date.now() + 36e5 };
    pruneBuckets(regBuckets, 36e5);
    if (rb.count >= 5) return sendJson2(res, 429, { error: "muitos cadastros deste IP; tente novamente em 1 hora" });
    rb.count++;
    regBuckets.set(ip, rb);
    const salt = import_node_crypto.default.randomBytes(16).toString("hex");
    const user = {
      id: "u_" + import_node_crypto.default.randomBytes(8).toString("hex"),
      email,
      salt,
      hash: hashPassword(password, salt),
      created: Date.now(),
      keys: [],
      usage: { day: todayUTC(), req: 0, tok: 0, total_req: 0 }
    };
    const firstKey = newApiKey(user);
    user.keys.push(firstKey);
    publicUsers.push(user);
    rebuildPublicIndex();
    saveUsersFile(publicUsers);
    log(`cadastro pÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂºblico: ${email}`);
    sendJson2(res, 201, { ok: true, user: publicUserView(user), token: signToken(user.id), key: firstKey.key, key_id: firstKey.id });
  }).catch((e) => {
    if (e instanceof SyntaxError) return sendJson2(res, 400, { error: "corpo invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lido" });
    sendJson2(res, 500, { error: String(e.message || e) });
  });
}
__name(registerHandler, "registerHandler");
function loginHandler(req, res) {
  return readBody2(req).then((raw) => {
    const body = JSON.parse(raw || "{}");
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const ip = clientIpOf(req);
    const lf = loginFails.get(ip) || { count: 0, until: Date.now() + 9e5 };
    pruneBuckets(loginFails, 9e5);
    if (lf.count >= 10 && lf.until > Date.now()) return sendJson2(res, 429, { error: "muitas tentativas; aguarde 15 minutos" });
    const u = publicUsers.find((x) => x.email === email);
    if (!u || !verifyPassword(password, u.salt, u.hash)) {
      lf.count++;
      loginFails.set(ip, lf);
      return sendJson2(res, 401, { error: "e-mail ou senha incorretos" });
    }
    loginFails.delete(ip);
    sendJson2(res, 200, { ok: true, user: publicUserView(u), token: signToken(u.id) });
  }).catch((e) => {
    if (e instanceof SyntaxError) return sendJson2(res, 400, { error: "corpo invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lido" });
    sendJson2(res, 500, { error: String(e.message || e) });
  });
}
__name(loginHandler, "loginHandler");
function meHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lida" });
  sendJson2(res, 200, {
    user: publicUserView(u),
    keys: u.keys.map((k) => ({ id: k.id, key: k.key, created: k.created })),
    usage: usageView(u)
  });
}
__name(meHandler, "meHandler");
function newKeyHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lida" });
  if (u.keys.length >= PUBLIC_KEYS_PER_USER) return sendJson2(res, 409, { error: `limite de ${PUBLIC_KEYS_PER_USER} chaves por conta atingido` });
  const k = newApiKey(u);
  u.keys.push(k);
  rebuildPublicIndex();
  saveUsersFile(publicUsers);
  sendJson2(res, 201, { ok: true, id: k.id, key: k.key });
}
__name(newKeyHandler, "newKeyHandler");
function deleteKeyHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lida" });
  const idx = u.keys.findIndex((k) => k.id === req.params.id);
  if (idx < 0) return sendJson2(res, 404, { error: "chave nÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o encontrada" });
  u.keys.splice(idx, 1);
  rebuildPublicIndex();
  saveUsersFile(publicUsers);
  sendJson2(res, 200, { ok: true });
}
__name(deleteKeyHandler, "deleteKeyHandler");
function usageHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lida" });
  sendJson2(res, 200, { usage: usageView(u) });
}
__name(usageHandler, "usageHandler");
function healthHandler(req, res) {
  sendJson2(res, 200, { ok: true });
}
__name(healthHandler, "healthHandler");
function modelsPublicHandler(req, res) {
  return getModels().then((d) => sendJson2(res, 200, d)).catch((e) => sendJson2(res, 502, { error: { message: e.message, type: "upstream_error" } }));
}
__name(modelsPublicHandler, "modelsPublicHandler");
function publicRateCheck(user) {
  const d = user.usage || {};
  if (d.day === todayUTC()) {
    if ((d.req || 0) >= PUBLIC_DAY_REQ) {
      return { status: 429, error: { message: `Limite diÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡rio de ${PUBLIC_DAY_REQ} requisiÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂµes atingido. Tente novamente ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ  meia-noite (UTC).`, type: "rate_limit_error", code: "daily_request_limit", retry_after: secondsToUtcMidnight() } };
    }
    if ((d.tok || 0) >= PUBLIC_DAY_TOKENS) {
      return { status: 429, error: { message: `Limite diÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡rio de ${PUBLIC_DAY_TOKENS} tokens atingido. Tente novamente ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ  meia-noite (UTC).`, type: "rate_limit_error", code: "daily_token_limit", retry_after: secondsToUtcMidnight() } };
    }
  }
  const now = Date.now();
  const bucket = rpmBuckets.get(user.id) || [];
  while (bucket.length && now - bucket[0] > 6e4) bucket.shift();
  if (bucket.length >= PUBLIC_RPM) {
    const waitS = Math.max(1, Math.ceil((bucket[0] + 6e4 - now) / 1e3));
    rpmBuckets.set(user.id, bucket);
    return { status: 429, error: { message: `Limite de ${PUBLIC_RPM} requisiÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂµes por minuto atingido.`, type: "rate_limit_error", code: "rpm_limit", retry_after: waitS } };
  }
  bucket.push(now);
  rpmBuckets.set(user.id, bucket);
  return null;
}
__name(publicRateCheck, "publicRateCheck");
function rebuildPublicIndex() {
  publicByKey.clear();
  for (const u of publicUsers) {
    for (const k of u.keys) publicByKey.set(k.key, u);
  }
}
__name(rebuildPublicIndex, "rebuildPublicIndex");
var sessionSecret, publicUsers, publicByKey, rpmBuckets, loginFails, regBuckets, publicDirty;
sessionSecret = ensureSessionSecret();
publicUsers = loadUsersFile();
publicByKey = new Map();
rpmBuckets = new Map();
loginFails = new Map();
regBuckets = new Map();
publicDirty = false;
rebuildPublicIndex();
setInterval(flushPublicUsers, 2e4).unref();
setInterval(() => pruneBuckets(rpmBuckets, 6e4), 3e5).unref();
setInterval(() => {
  pruneBuckets(loginFails, 9e5);
  pruneBuckets(regBuckets, 36e5);
}, 5 * 6e4).unref();
if (publicUsers.length) log(`pÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂºblico: ${publicUsers.length} contas, ${publicByKey.size} chaves`);

// src/index.mjs
init_voke_farm();
init_voke_config();
var ring = new KeyRing();
var bootAt = Date.now();
var events = [];
var modelUsage = {};
var keeperState = { lastCycleAt: 0, lastRenewalAt: 0 };
var liveClients = /* @__PURE__ */ new Set();
if (process.env.VOKE_PARENT_PID) {
  const parentPid = Number(process.env.VOKE_PARENT_PID);
  if (Number.isInteger(parentPid) && parentPid > 0) {
    setInterval(() => {
      try { process.kill(parentPid, 0); }
      catch (e) { if (e.code === "ESRCH") process.exit(0); }
    }, 2000).unref();
  }
}
process.on("uncaughtException", (e) => log(`uncaught: ${e.message}`));
process.on("unhandledRejection", (e) => log(`unhandledRejection: ${e?.message || e}`));
process.on("exit", () => {
  if (publicDirty) {
    try {
      saveUsersFile(publicUsers);
    } catch {
    }
  }
});
function pushEvent(ev) {
  ev.t = (/* @__PURE__ */ new Date()).toISOString();
  events.unshift(ev);
  if (events.length > 200) events.pop();
  for (const res of liveClients) {
    try {
      res.write(`data: ${JSON.stringify(ev)}

`);
    } catch {
    }
  }
}
__name(pushEvent, "pushEvent");
var gatewayHandler = makeGatewayHandler(ring, null, pushEvent);
ring.__gateway = gatewayHandler;
var modelsCache = { data: null, at: 0 };
async function getModels() {
  if (modelsCache.data && Date.now() - modelsCache.at < 3e5) return modelsCache.data;
  let entry = ring.next();
  if (!entry) {
    const nowS = Date.now() / 1e3;
    const store = loadStore();
    const anyUsable = store.some((k) => {
      if (k.dead) return false;
      const e = parseExpiry(k.expires_at);
      return e == null || e > nowS;
    });
    if (!anyUsable && store.length) {
      try {
        await refreshAll(pushEvent);
      } catch {
      }
      entry = ring.next();
    }
  }
  if (!entry) throw new Error("Nenhuma key disponÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ­vel em data/farm_keys.json");
  try {
    const r = await cfFetch(`${UPSTREAM}/v1/models`, {
      headers: { Authorization: `Bearer ${entry.key}` },
      signal: AbortSignal.timeout(30000)
    });
    const d = await r.json();
    if (r.status === 200) {
      modelsCache.data = d;
      modelsCache.at = Date.now();
      return d;
    }
    throw new Error(`upstream models ${r.status}`);
  } catch {
    throw new Error("Falha ao carregar modelos do serviÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§o upstream");
  }
}
__name(getModels, "getModels");
var exhaustedRenewAt = 0;
var renewingExhausted = false;
ring.__renewExhausted = async () => {
  if (renewingExhausted || Date.now() - exhaustedRenewAt < 6e4) return;
  exhaustedRenewAt = Date.now();
  renewingExhausted = true;
  try {
    log("todas as chaves esgotadas; renovacao automatica em segundo plano");
    const alive = await refreshAll(pushEvent);
    modelsCache = { data: null, at: 0 };
    log(`renovacao automatica concluida: ${alive.length} chaves vivas`);
  } catch (e) {
    log(`renovacao automatica falhou: ${e.message}`);
  } finally {
    renewingExhausted = false;
  }
};
function sendJson2(res, status, obj) {
  const body = JSON.stringify(obj, null, 2);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(body);
}
__name(sendJson2, "sendJson");
function readBody2(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}
__name(readBody2, "readBody");
function adminAuth(req) {
  const pw = ensureAdminPassword();
  const user = process.env.VOKE_ADMIN_USER || "v1ncz";
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  return Boolean(pw) && (token === pw || token === `${user}:${pw}`);
}
__name(adminAuth, "adminAuth");
var ADMIN_ROUTES = [
  ["/admin/api/accounts/import", "POST", async (req, res) => {
    const body = JSON.parse(await readBody2(req) || "[]");
    const list = Array.isArray(body) ? body : [];
    const keys = loadStore();
    let added = 0;
    for (const e of list) {
      if (!e || !e.email || !e.key) continue;
      const idx = keys.findIndex((k) => k.email === e.email);
      const entry = { email: e.email, password: e.password, key: e.key, key_id: e.key_id || null, expires_at: e.expires_at, claimed_at: Date.now(), created: Date.now() };
      if (idx >= 0) keys[idx] = entry;
      else keys.push(entry);
      added++;
    }
    saveStore(keys);
    sendJson2(res, 200, { ok: true, added, total: keys.length });
  }],
  ["/admin/api/recover", "POST", async (req, res) => {
    recoverFarm(pushEvent).catch(() => {
    });
    sendJson2(res, 202, { ok: true });
  }],
  ["/admin/api/probe", "GET", async (req, res) => {
    const target = String(req.query.url || "");
    if (!/^https?:\/\//.test(target)) return sendJson2(res, 400, { error: "url invalida" });
    try {
      if (req.query.mode === "nav") {
        await cfEnsure();
        const nav = await cfState.page.goto(target, { waitUntil: "domcontentloaded", timeout: 6e4 });
        for (let i = 0; i < 50; i++) {
          const t = await cfState.page.title().catch(() => "");
          if (t && !/just a moment|um momento/i.test(t)) break;
          await cfState.page.waitForTimeout(1200);
        }
        const body = await cfState.page.evaluate(() => (document.body ? document.body.innerText : "").slice(0, 240));
        return sendJson2(res, 200, { status: nav ? nav.status() : 0, title: await cfState.page.title(), url: cfState.page.url(), body });
      }
      const r = await cfFetch(target, { headers: H(), redirect: "manual", signal: AbortSignal.timeout(6e4) });
      const text = await r.text();
      sendJson2(res, 200, { status: r.status, ct: r.headers.get("content-type"), server: r.headers.get("server"), cf: r.headers.get("cf-ray"), body: text.slice(0, 240) });
    } catch (e) {
      sendJson2(res, 502, { error: String(e.message || e) });
    }
  }],
  ["/admin/api/overview", "GET", async (req, res) => {
    const keys = loadStore();
    const now = Date.now() / 1e3;
    const alive = keys.filter((k) => !k.dead && !((ring.blocked.get(k.key) || 0) > now)).filter((k) => {
      const e = parseExpiry(k.expires_at);
      return !(e && e <= now);
    });
    sendJson2(res, 200, {
      uptime_s: Math.floor((Date.now() - bootAt) / 1e3),
      keys_alive: alive.length,
      keys_total: keys.length,
      stats: ring.stats,
      cooldown: ring.blocked.size,
      events: events.slice(0, 40)
    });
  }],
  ["/admin/api/accounts", "GET", async (req, res) => {
    const keys = loadStore();
    const now = Date.now() / 1e3;
    sendJson2(res, 200, keys.map((k) => {
      const expiry = parseExpiry(k.expires_at);
      return {
        id: import_node_crypto.default.createHash("sha256").update(k.key).digest("hex").slice(0, 16),
        email: k.email || "Credencial importada",
        password: k.password || null,
        key: "..." + k.key.slice(-4),
        expires_at: k.expires_at || null,
        seconds_left: expiry == null ? null : Math.floor(expiry - now),
        dead: Boolean(k.dead || ring.dead.has(k.key) || expiry != null && expiry <= now),
        fail_count: k.fail_count || 0,
        last_error: k.last_error || null,
        last_error_at: k.last_error_at || null,
        cooldown_until: ring.blocked.get(k.key) || 0,
        created: k.created || null
      };
    }));
  }],
  ["/admin/api/accounts", "POST", async (req, res) => {
    const body = JSON.parse(await readBody(req) || "{}");
    const key = typeof body.key === "string" ? body.key.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "Credencial importada";
    if (!key || key.length > 4096 || /\s/.test(key) || email.length > 200) {
      return sendJson2(res, 400, { error: "Informe uma API key vÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lida e um nome com atÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ© 200 caracteres" });
    }
    const keys = loadStore();
    if (keys.some((entry) => entry.key === key)) return sendJson2(res, 409, { error: "Esta credencial jÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ estÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ cadastrada" });
    keys.push({ email: email || "Credencial importada", key, created: Date.now() });
    saveStore(keys);
    modelsCache = { data: null, at: 0 };
    pushEvent({ type: "account_added", email: email || "Credencial importada" });
    sendJson2(res, 201, { ok: true });
  }],
  ["/admin/api/accounts/credentials", "POST", async (req, res) => {
    const raw = JSON.parse(await readBody2(req) || "{}");
    const list = Array.isArray(raw) ? raw : raw.accounts && Array.isArray(raw.accounts) ? raw.accounts : [{ email: raw.email, password: raw.password }];
    if (!list.length || list.length > 20) return sendJson2(res, 400, { error: "Informe de 1 a 20 contas no formato {email, password}" });
    const results = [];
    for (const item of list) {
      const email = String((item && item.email) || "").trim();
      const password = String((item && item.password) || "");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || password.length < 6 || password.length > 200) {
        results.push({ email, ok: false, error: "Email invalido ou senha com menos de 6 caracteres" });
        continue;
      }
      try {
        const out = await provisionFromCredentials(email, password);
        modelsCache = { data: null, at: 0 };
        pushEvent({ type: "account_added", email: out.email, action: out.action });
        results.push({ email, ok: true, action: out.action, key: out.key ? "..." + String(out.key).slice(-4) : null, expires_at: out.expires_at || null });
      } catch (e) {
        results.push({ email, ok: false, error: String(e.message || e) });
      }
      if (item !== list[list.length - 1]) await new Promise((r) => setTimeout(r, 1500));
    }
    sendJson2(res, 200, { ok: results.every((r) => r.ok), results });
  }],
  ["/admin/api/accounts/:id", "DELETE", async (req, res) => {
    const keys = loadStore();
    const remaining = keys.filter((entry) => import_node_crypto.default.createHash("sha256").update(entry.key).digest("hex").slice(0, 16) !== req.params.id);
    if (remaining.length === keys.length) return sendJson2(res, 404, { error: "Credencial nÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o encontrada" });
    saveStore(remaining);
    modelsCache = { data: null, at: 0 };
    pushEvent({ type: "account_removed" });
    sendJson2(res, 200, { ok: true });
  }],
  ["/admin/api/accounts/:email/refresh", "POST", async (req, res) => {
    const keys = loadStore();
    const entry = keys.find((k) => k.email === req.params.email);
    if (!entry) return sendJson2(res, 404, { error: "Conta nÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o encontrada" });
    try {
      await refreshKey(entry);
      saveStore(keys);
      pushEvent({ type: "refresh_ok", email: entry.email, key: entry.key, expires_at: entry.expires_at });
      sendJson2(res, 200, { ok: true, email: entry.email, expires_at: entry.expires_at });
    } catch (e) {
      sendJson2(res, 502, { error: String(e.message || e) });
    }
  }],
  ["/admin/api/accounts/refresh-all", "POST", async (req, res) => {
    try {
      const alive = await refreshAll(pushEvent);
      sendJson2(res, 200, { ok: true, alive: alive.length, renewed: alive.renewed ?? alive.length });
    } catch (e) {
      sendJson2(res, 500, { error: String(e.message || e) });
    }
  }],
  ["/admin/api/accounts/generate", "POST", async (req, res) => {
    const body = JSON.parse(await readBody(req) || "{}");
    const count = Math.floor(Number(body.count));
    if (!Number.isFinite(count) || count < 1 || count > 50) {
      return sendJson2(res, 400, { error: "Informe uma quantidade entre 1 e 50 contas" });
    }
    if (provisioning) return sendJson2(res, 409, { error: "JÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ existe uma geraÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o de contas em andamento" });
    pushEvent({ type: "generate_start", total: count });
    const { provision: provision2 } = await Promise.resolve().then(() => (init_voke_farm(), voke_farm_exports));
    provision2(count, pushEvent).then((keys) => {
      modelsCache = { data: null, at: 0 };
      pushEvent({ type: "generate_done", total: count, alive: keys.filter((k) => !k.dead).length });
    }).catch((e) => {
      pushEvent({ type: "generate_fail", error: String(e.message || e) });
    });
    sendJson2(res, 202, { ok: true, started: count });
  }],
  ["/admin/api/users", "GET", (req, res) => sendJson2(res, 200, publicUsers.map((u) => ({ id: u.id, email: u.email, created: u.created, banned: !!u.banned, keys: (u.keys || []).length, last_seen: u.last_seen || null, online: !!(u.last_seen && Date.now() - u.last_seen < 3e5), today_req: (u.usage && u.usage.day === todayUTC()) ? u.usage.req || 0 : 0, today_tokens: (u.usage && u.usage.day === todayUTC()) ? u.usage.tok || 0 : 0, total_req: (u.usage && u.usage.total_req) || 0, by_model: u.by_model || {}, last_model: u.last_model || null })) )],
  ["/admin/api/users/:id/ban", "POST", (req, res) => {
    const u = publicUsers.find((x) => x.id === req.params.id);
    if (!u) return sendJson2(res, 404, { error: "conta nao encontrada" });
    u.banned = true;
    publicDirty = true;
    flushPublicUsers();
    pushEvent({ type: "user_banned", email: u.email });
    sendJson2(res, 200, { ok: true, banned: true });
  }],
  ["/admin/api/users/:id/unban", "POST", (req, res) => {
    const u = publicUsers.find((x) => x.id === req.params.id);
    if (!u) return sendJson2(res, 404, { error: "conta nao encontrada" });
    delete u.banned;
    publicDirty = true;
    flushPublicUsers();
    pushEvent({ type: "user_unbanned", email: u.email });
    sendJson2(res, 200, { ok: true, banned: false });
  }],
  ["/admin/api/users/:id", "DELETE", (req, res) => {
    const idx = publicUsers.findIndex((x) => x.id === req.params.id);
    if (idx < 0) return sendJson2(res, 404, { error: "conta nao encontrada" });
    const [removed] = publicUsers.splice(idx, 1);
    rebuildPublicIndex();
    saveUsersFile(publicUsers);
    pushEvent({ type: "user_deleted", email: removed.email });
    sendJson2(res, 200, { ok: true, deleted: removed.email });
  }],
  ["/admin/api/farm/status", "GET", (req, res) => {
    const entries = loadStore().map((k) => {
      const exp = parseExpiry(k.expires_at);
      return { email: k.email, key_id: k.key_id || null, has_key: !!k.key, expires_at: k.expires_at || null, seconds_left: exp == null ? null : Math.max(0, Math.floor(exp - Date.now() / 1e3)), renew_in_seconds: exp == null ? null : Math.max(0, Math.floor(exp - Date.now() / 1e3 - RENEW_AHEAD)), dead: !!k.dead, fail_count: k.fail_count || 0, last_error: k.last_error || null };
    });
    sendJson2(res, 200, { keeper_enabled: process.env.VOKE_FARM_KEEPER === "1", renew_ahead_min: Math.round(RENEW_AHEAD / 60), min_alive: Number(process.env.VOKE_MIN_ALIVE || 3), last_cycle_at: keeperState.lastCycleAt, last_renewal_at: keeperState.lastRenewalAt, accounts: entries });
  }],
  ["/admin/api/usage/models", "GET", (req, res) => sendJson2(res, 200, Object.entries(modelUsage).map(([model, v]) => ({ model, requests: v.requests })).sort((a, b) => b.requests - a.requests))],
  ["/admin/api/models", "GET", async (req, res) => {
    try { sendJson2(res, 200, await getModels()); }
    catch (e) { sendJson2(res, 502, { error: { message: e.message, type: "upstream_error" } }); }
  }],
  ["/admin/api/keys/reveal", "GET", async (req, res) => {
    sendJson2(res, 410, { error: "A credencial nÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ© disponibilizada pela API administrativa" });
  }],
  ["/admin/api/events", "GET", (req, res) => sendJson2(res, 200, events)],
  ["/admin/api/live", "GET", (req, res) => {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    });
    res.write(`data: ${JSON.stringify({ type: "hello", t: (/* @__PURE__ */ new Date()).toISOString() })}

    `);
    liveClients.add(res);
    const heartbeat = setInterval(() => {
      if (!res.destroyed) res.write(": keep-alive\n\n");
    }, 25e3);
    req.on("close", () => {
      clearInterval(heartbeat);
      liveClients.delete(res);
    });
  }]
];
function seedFromEnv() {
  let raw = process.env.VOKE_FARM_CREDENTIALS;
  if (!raw) {
    try {
      const f = import_node_path.default.join(ROOT, "farm_seed.json");
      if (import_node_fs.default.existsSync(f)) raw = import_node_fs.default.readFileSync(f, "utf8");
    } catch {
    }
  }
  if (!raw) return;
  let list;
  try {
    list = JSON.parse(raw);
  } catch {
    log("VOKE_FARM_CREDENTIALS invalido (json esperado [{email,password}])");
    return;
  }
  if (!Array.isArray(list)) return;
  const keys = loadStore();
  if (keys.length) return;
  let added = 0;
  for (const item of list) {
    const email = String((item && item.email) || "").trim();
    const password = String((item && item.password) || "");
    if (!email || !password) continue;
    if (keys.some((k) => String(k.email || "").toLowerCase() === email.toLowerCase())) continue;
    keys.push({ email, password, key: "", key_id: null, expires_at: null, claimed_at: null, created: Date.now() });
    added++;
  }
  if (added) {
    saveStore(keys);
    log(`farm semeadas do ambiente: ${added} conta(s) aguardando chave`);
  }
}
__name(seedFromEnv, "seedFromEnv");
var server = import_node_http.default.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  req.query = Object.fromEntries(url.searchParams);
  const route = url.pathname;
  if (route.startsWith("/v1/") && route !== "/v1/models") {
    const started = Date.now();
    res.once("finish", () => {
      pushEvent({ type: "request", method: req.method, path: route, status: res.statusCode, duration_ms: Date.now() - started });
      if (req.__publicUser) {
        const usage = req.__publicUsage || (req.__publicStream && res.statusCode === 200
          ? { prompt_tokens: 0, completion_tokens: Math.max(0, Math.floor((res.bytesSent || 0) / 4)) }
          : null);
        bumpPublicUsage(req.__publicUser, res.statusCode, usage, req.__model);
      }
    });
  }
  try {
    res.setHeader("Access-Control-Allow-Origin", process.env.VOKE_CORS_ORIGIN || "http://127.0.0.1:" + PORT);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      return res.end();
    }
    if (route.startsWith("/v1/") || route.startsWith("/api/v1/chat") || route === "/models") {
      const isCatalog = route === "/v1/models" || route === "/models";
      const suppliedKey = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
      let owner = suppliedKey ? publicByKey.get(suppliedKey) : null;
      if (!owner && STATE_SECRET && suppliedKey.startsWith("vk_live_")) {
        const uid = verifyStateKey(suppliedKey);
        if (uid) {
          owner = publicUsers.find((u) => u.id === uid) || { id: uid, email: "(conta restabelecida)", keys: [], usage: { day: todayUTC(), req: 0, tok: 0, total_req: 0 } };
        }
      }
      if (owner) {
        if (owner.banned) return sendJson2(res, 403, { error: { message: "Conta banida", type: "banned" } });
        const limited = publicRateCheck(owner);
        if (limited) return sendJson2(res, limited.status, { error: limited.error });
        req.__publicUser = owner;
      } else if (process.env.VOKE_CLIENT_API_KEY) {
        const expected = process.env.VOKE_CLIENT_API_KEY;
        const a = Buffer.from(suppliedKey);
        const b = Buffer.from(expected);
        const isClientKey = a.length === b.length && import_node_crypto.default.timingSafeEqual(a, b);
        if (!isClientKey && !adminAuth(req)) {
          return sendJson2(res, 401, { error: { message: "Credencial local invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lida", type: "authentication_error" } });
        }
      } else if (process.env.VOKE_PUBLIC === "1" && !isCatalog && !adminAuth(req)) {
        return sendJson2(res, 401, { error: { message: "Use sua API key pÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂºblica (crie uma conta no site) ou configure VOKE_CLIENT_API_KEY", type: "authentication_error", code: "missing_public_key" } });
      }
    }
    if (route === "/v1/models" || route === "/models") {
      try { return sendJson2(res, 200, await getModels()); }
      catch (e) { return sendJson2(res, 502, { error: { message: e.message, type: "upstream_error" } }); }
    }
    if (route.startsWith("/v1/") || route.startsWith("/api/v1/chat")) {
      if (route === "/v1/chat/completions" || route === "/v1/completions" || route === "/v1/responses" || route === "/v1/messages") {
        return await gatewayHandler(req, res);
      }
      return sendJson2(res, 404, { error: { message: `rota nao suportada: ${route}`, type: "not_found" } });
    }
    if (route.startsWith("/api/public/")) {
      if (route === "/api/public/register" && req.method === "POST") return registerHandler(req, res);
      if (route === "/api/public/login" && req.method === "POST") return loginHandler(req, res);
      if (route === "/api/public/health" && req.method === "GET") return healthHandler(req, res);
      if (route === "/api/public/models" && req.method === "GET") return modelsPublicHandler(req, res);
      if (route === "/api/public/me" && req.method === "GET") return meHandler(req, res);
      if (route === "/api/public/keys" && req.method === "POST") return newKeyHandler(req, res);
      if (route === "/api/public/usage" && req.method === "GET") return usageHandler(req, res);
      if (route.startsWith("/api/public/keys/") && req.method === "DELETE") {
        req.params = { id: decodeURIComponent(route.slice("/api/public/keys/".length)) };
        return deleteKeyHandler(req, res);
      }
      return sendJson2(res, 404, { error: "rota pÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂºblica desconhecida" });
    }
    if (route === "/admin/api/auth" && req.method === "POST") {
      const body = JSON.parse(await readBody2(req) || "{}");
      const adminPassword = ensureAdminPassword();
      const ok = Boolean(adminPassword) && body.password === adminPassword && (!body.user || body.user === (process.env.VOKE_ADMIN_USER || "v1ncz"));
      return sendJson2(res, ok ? 200 : 401, { ok });
    }
    if (route.startsWith("/admin/api/")) {
      if (!adminAuth(req)) return sendJson2(res, 401, { error: "senha do painel" });
      for (const [pattern, method, handler] of ADMIN_ROUTES) {
        if (req.method !== method) continue;
        const names = [];
        const rx = new RegExp("^" + pattern.replace(/:[^/]+/g, (m2) => {
          names.push(m2.slice(1));
          return "([^/]+)";
        }) + "$");
        const m = route.match(rx);
        if (m) {
          req.params = {};
          names.forEach((n, i) => {
            req.params[n] = decodeURIComponent(m[i + 1]);
          });
          return await handler(req, res);
        }
      }
      return sendJson2(res, 404, { error: "rota admin desconhecida" });
    }
    if (route === "/admin/voke-logo.png") {
      const logoPath = import_node_path.default.join(import_node_path.default.dirname(ADMIN_HTML), "voke-logo.png");
      res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "public, max-age=3600" });
      return res.end(import_node_fs3.default.readFileSync(logoPath));
    }
    if (route === "/" || route === "/playground" || route === "/playground/") {
      try {
        const html = import_node_fs3.default.readFileSync(PUBLIC_HTML);
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
        return res.end(html);
      } catch {
        return sendJson2(res, 404, { error: { message: "site pÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂºblico nÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o encontrado", type: "not_found" } });
      }
    }
    if (route === "/v1nczz" || route === "/v1nczz/") {
      let htmlPath = ADMIN_HTML;
      if (!import_node_fs3.default.existsSync(htmlPath)) htmlPath = ADMIN_HTML_FALLBACK;
      const html = import_node_fs3.default.readFileSync(htmlPath);
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(html);
    }
    if (route === "/health") {
      return sendJson2(res, 200, { status: "ok", keys_alive: ring.alive().length });
    }
    if (route.startsWith("/assets/")) {
      const assetName = decodeURIComponent(route.slice("/assets/".length));
      if (!assetName || assetName.includes("..") || assetName.includes("\\") || assetName.includes("/")) {
        return sendJson2(res, 400, { error: { message: "asset invÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡lido", type: "bad_request" } });
      }
      const assetPath = import_node_path3.default.join(ROOT, "assets", assetName);
      if (!import_node_fs3.default.existsSync(assetPath)) return sendJson2(res, 404, { error: { message: "asset nÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o encontrado", type: "not_found" } });
      const contentType = assetName.endsWith(".glb") ? "model/gltf-binary" : "application/octet-stream";
      res.writeHead(200, { "Content-Type": contentType, "Cache-Control": "public, max-age=3600" });
      return res.end(import_node_fs3.default.readFileSync(assetPath));
    }
    sendJson2(res, 404, { error: { message: `rota desconhecida: ${route}`, type: "not_found" } });
  } catch (e) {
    ring.markError();
    if (!res.headersSent) sendJson2(res, e.statusCode || 500, { error: { message: String(e.message || e), type: "internal" } });
    else if (!res.destroyed) res.destroy(e);
  }
});
if (process.env.VOKE_PARENT_PID) {
  let shutdownInput = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => {
    shutdownInput = (shutdownInput + chunk).slice(-1024);
    if (shutdownInput.includes("shutdown\n")) {
      for (const client of liveClients) client.end();
      server.close(() => process.exit(0));
      setTimeout(() => process.exit(0), 4000).unref();
    }
  });
}
server.listen(PORT, process.env.VOKE_BIND || "127.0.0.1", async () => {
  ensureAdminPassword();
  seedFromEnv();
  const selfUrl = (process.env.VOKE_SELF_URL || "").replace(/\/$/, "");
  if (selfUrl) {
    setInterval(() => {
      fetch(`${selfUrl}/health`, { signal: AbortSignal.timeout(1e4) }).catch(() => {
      });
    }, 3e5);
    log(`auto-ping ativo: ${selfUrl}/health`);
  }
  log(`VokeProxy em http://127.0.0.1:${PORT}/v1 | painel: http://127.0.0.1:${PORT}/v1nczz`);
  log(`chaves de acesso: data/admin_secret.txt`);
  const bootStore = loadStore();
  const bootWithKey = bootStore.filter((k) => !k.dead && k.key).length;
  const bootWaiting = bootStore.filter((k) => !k.dead && !k.key).length;
  if (bootWithKey === 0 && bootWaiting === 0) log("farm vazia: salve contas (email+senha) no painel");
  else {
    if (bootWithKey) log(`farm: ${bootWithKey} key(s) viva(s)`);
    if (bootWaiting) log(`${bootWaiting} conta(s) aguardando chave; o keeper vai entrar e criar as chaves`);
  }
  if (process.env.VOKE_FARM_KEEPER === "1") {
    keepFarmFed(ring, MIN_ALIVE, pushEvent).catch((e) => log(`keeper parou: ${e.message}`));
    log(`keeper de farm ativo (min_alive=${MIN_ALIVE})`);
  } else {
    log("provisionamento e renovacao automatica desativados; importe suas credenciais pelo painel");
  }
  if (!process.env.VOKE_CLIENT_API_KEY) {
    log("AVISO: VOKE_CLIENT_API_KEY nÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ£o definida; o proxy /v1 estÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ aberto a quem alcanÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ§ar a porta");
  }
  if (process.env.VOKE_PUBLIC === "1") log("modo pÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂºblico ativo: /v1 exige API key pÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¾ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¾ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¾ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬Å¡ÂÂ¦ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ÂÂ¢ââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÂÂ¦ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ââ‚¬ÂÂ ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬âââ‚¬Å¾ÂÂ¢ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬Å¡ÂÂ¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’ââ‚¬Å¡ÂÂ¬ÃÆ’Æ’ââ‚¬ÂÂ¦ÃÆ’ââ‚¬Å¡ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ââ‚¬ ââ‚¬â„¢ÃÆ’Æ’ÂÂ¢ÃÆ’ÂÂ¢ââ‚¬Å¡ÂÂ¬ÃÆ’ââ‚¬¦ÂÂ¡ÃÆ’Æ’Æââ‚¬â„¢ÃÆ’ÂÂ¢âââ‚¬Å¡ÂÂ¬ÅÂÂ¡ÃÆ’Æ’ââ‚¬Å¡ÃÆ’ââ‚¬Å¡ÂÂºblica (site) ou VOKE_CLIENT_API_KEY");
});
