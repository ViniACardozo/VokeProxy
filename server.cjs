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
const keeperEnabled = () => process.env.VOKE_TEST_NO_KEEPER !== "1";
function log(msg) {
  console.log(`[${(/* @__PURE__ */ new Date()).toISOString().slice(11, 19)}] ${msg}`);
}
var import_node_crypto, import_node_fs, import_node_path, import_meta, HERE, ROOT, UPSTREAM, DATA_DIR, ADMIN_HTML, ADMIN_HTML_FALLBACK, PUBLIC_HTML, STATUS_HTML, PORT, MIN_ALIVE, ADMIN_PATH;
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
    STATUS_HTML = process.env.VOKE_STATUS_HTML || import_node_path.default.join(import_node_path.default.dirname(PUBLIC_HTML), "status.html");
    PORT = parseInt(process.env.VOKE_PORT || process.env.PORT || "8899", 10);
    MIN_ALIVE = parseInt(process.env.VOKE_MIN_ALIVE || "3", 10);
    ADMIN_PATH = (() => {
      const raw = String(process.env.VOKE_ADMIN_PATH || "/v1nczz").trim();
      const withSlash = raw.startsWith("/") ? raw : "/" + raw;
      return withSlash === "/" ? "/v1nczz" : withSlash.replace(/\/+$/, "");
    })();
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
  gistSchedulePush();
}
function parseExpiry(iso) {
  if (!iso) return null;
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t / 1e3 : null;
}
function parseMaybeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
var CF_RELAY_TOKEN = process.env.VOKE_RELAY_TOKEN || "vk-relay";
var CF_TUNNEL_URL_TOKEN = process.env.VOKE_RELAY_URL_TOKEN || "";
var CF_TUNNEL_GIST_ID = process.env.VOKE_RELAY_GIST_ID || "eede9b92254857621924d4bc91011600";
var CF_TUNNEL_URL_SOURCE = process.env.VOKE_RELAY_URL_SOURCE || "";
var CF_TUNNEL_SOURCES = [
  ...(CF_TUNNEL_URL_SOURCE ? [{ name: "env", url: CF_TUNNEL_URL_SOURCE, auth: false }] : []),
  ...(CF_TUNNEL_URL_TOKEN ? [{ name: "repo", url: "https://api.github.com/repos/ViniACardozo/VokeProxy-private/contents/tunnel_url.txt?ref=relay-state", auth: true }] : []),
  { name: "public", url: "https://raw.githubusercontent.com/ViniACardozo/VokeProxy/relay-state/tunnel_url.txt", auth: false },
  { name: "gist-actions", url: `https://gist.githubusercontent.com/ViniACardozo/${CF_TUNNEL_GIST_ID}/raw/actions_url.txt`, auth: false },
  { name: "gist-local", url: `https://gist.githubusercontent.com/ViniACardozo/${CF_TUNNEL_GIST_ID}/raw/local_url.txt`, auth: false }
];
var cfTunnelUrl = null;
var cfTunnelUrls = [];
var cfTunnelAt = 0;
var cfTunnelState = { last_ok_at: 0, last_error: null, urls: [] };
function parseTunnelUrls(text) {
  const urls = [];
  for (const token of String(text || "").split(/\s+/)) {
    const m = token.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/i);
    if (m) urls.push(m[0]);
  }
  return urls;
}
__name(parseTunnelUrls, "parseTunnelUrls");
async function getCfTunnelUrls(force = false) {
  if (!force && cfTunnelUrls.length && Date.now() - cfTunnelAt < 2 * 6e4) return cfTunnelUrls;
  const found = [];
  const errors = [];
  await Promise.all(CF_TUNNEL_SOURCES.map(async (source) => {
    try {
      const headers = { "Accept": "application/vnd.github.raw" };
      if (source.auth && CF_TUNNEL_URL_TOKEN) headers.Authorization = `Bearer ${CF_TUNNEL_URL_TOKEN}`;
      const r = await fetch(source.url, { headers, signal: AbortSignal.timeout(8e3), cache: "no-store" });
      if (!r.ok) {
        errors.push(`${source.name} HTTP ${r.status}`);
        return;
      }
      const urls = parseTunnelUrls(await r.text());
      if (!urls.length) errors.push(`${source.name} sem url`);
      found.push(...urls);
    } catch (e) {
      errors.push(`${source.name} ${String(e.message || e).slice(0, 80)}`);
    }
  }));
  const unique = [...new Set(found)];
  if (unique.length) {
    cfTunnelUrls = unique;
    cfTunnelUrl = unique[0];
    cfTunnelAt = Date.now();
    cfTunnelState.urls = unique;
    cfTunnelState.last_error = null;
  } else {
    cfTunnelState.last_error = errors.join("; ").slice(0, 240) || "nenhuma url de relay publicada";
    if (force) {
      cfTunnelUrls = [];
      cfTunnelUrl = null;
      cfTunnelAt = 0;
    }
  }
  return cfTunnelUrls;
}
__name(getCfTunnelUrls, "getCfTunnelUrls");
async function getCfTunnelUrl(force = false) {
  const urls = await getCfTunnelUrls(force);
  return urls[0] || null;
}
__name(getCfTunnelUrl, "getCfTunnelUrl");
async function cfTunnelFetch(url, opts = {}) {
  let bases = await getCfTunnelUrls();
  if (!bases.length) bases = await getCfTunnelUrls(true);
  if (!bases.length) throw new Error("relay upstream indisponivel (sem tunnel url)");
  const u = new URL(url);
  const headers = { ...(opts.headers || {}), "x-relay-token": CF_RELAY_TOKEN };
  delete headers.host;
  delete headers.Host;
  const errors = [];
  for (const base of bases) {
    try {
      const r = await fetch(base + u.pathname + u.search, {
        method: opts.method || "GET",
        headers,
        body: opts.body,
        signal: AbortSignal.timeout(Number(opts.timeoutMs) || 6e4)
      });
      const text = await r.text();
      const out = { status: r.status, headers: {}, text };
      r.headers.forEach((v, k) => {
        out.headers[k] = v;
      });
      if (out.status === 530 && /(?:error\s*1033|cloudflare tunnel error)/i.test(text)) {
        cfTunnelUrls = [];
        cfTunnelUrl = null;
        cfTunnelAt = 0;
        cfTunnelState.urls = [];
        cfTunnelState.last_error = "Cloudflare Tunnel indisponivel (HTTP 530 / 1033)";
        return {
          status: 503,
          headers: { "content-type": "application/json" },
          text: JSON.stringify({ error: { type: "service_unavailable", code: "tunnel_unavailable", message: "Cloudflare Tunnel indisponivel (1033). Tente novamente quando o servico estiver conectado." } })
        };
      }
      const challenged = out.status === 403 && /blocked by a gateway or proxy|just a moment|challenge-platform|cf-mitigated/i.test(text);
      if (challenged) {
        errors.push(`${base} challenge`);
        continue;
      }
      cfTunnelUrl = base;
      cfTunnelState.last_ok_at = Date.now();
      cfTunnelState.last_error = null;
      return out;
    } catch (e) {
      errors.push(`${base} ${String(e.message || e).slice(0, 100)}`);
    }
  }
  cfTunnelUrls = [];
  cfTunnelAt = 0;
  cfTunnelState.last_error = errors.join("; ").slice(0, 240);
  throw new Error(`relay indisponivel: ${cfTunnelState.last_error}`);
}
__name(cfTunnelFetch, "cfTunnelFetch");
function bufferedResponseHeaders(source) {
  const headers = new Headers(source);
  headers.delete("content-encoding");
  headers.delete("content-length");
  headers.delete("transfer-encoding");
  return headers;
}
__name(bufferedResponseHeaders, "bufferedResponseHeaders");
async function cfSmartFetch(url, opts = {}) {
  if (!isCfProtected(url)) return { relayed: false, response: await fetch(url, opts) };
  let response = null;
  let directError = null;
  try {
    response = await fetch(url, opts);
  } catch (e) {
    directError = e;
    response = null;
  }
  let challengeText = "";
  if (response) {
    const status = response.status;
    const ctype = response.headers.get("content-type") || "";
    const cfMitigated = response.headers.get("cf-mitigated");
    const inspect = status === 403 || status === 503 && (/text\/html/i.test(ctype) || cfMitigated);
    if (!inspect) return { relayed: false, response };
    challengeText = await response.text().catch(() => "");
    const challenge = cfMitigated === "challenge" || /blocked by a gateway or proxy|just a moment|challenge-platform|cf-mitigated|cf_chl|attention required/i.test(challengeText);
    if (!challenge) {
      return { relayed: false, response: new Response(challengeText, { status, headers: bufferedResponseHeaders(response.headers) }) };
    }
  }
  let tunnelError = null;
  try {
    const out = await cfTunnelFetch(url, opts);
    return {
      relayed: true,
      via: "tunnel",
      out,
      response: new Response(out.text, { status: out.status, headers: { "content-type": out.headers["content-type"] || "application/json" } })
    };
  } catch (e) {
    tunnelError = e;
  }
  if (Date.now() < cfRelayCooldownUntil) {
    if (response) return { relayed: false, response: new Response(challengeText, { status: response.status, headers: bufferedResponseHeaders(response.headers) }) };
    throw directError || new Error("upstream indisponivel");
  }
  try {
    const out = await cfRelayFetch(url, opts);
    return {
      relayed: true,
      via: "browser",
      out,
      response: new Response(out.text, { status: out.status, headers: { "content-type": out.headers["content-type"] || "application/json" } })
    };
  } catch (e) {
    cfTunnelState.last_error = `${String(tunnelError && tunnelError.message || "").slice(0, 160)} | browser: ${String(e.message || e).slice(0, 160)}`;
    if (response) return { relayed: false, response: new Response(challengeText, { status: response.status, headers: bufferedResponseHeaders(response.headers) }) };
    throw e;
  }
}
__name(cfSmartFetch, "cfSmartFetch");
async function jfetch(url, opts = {}) {
  const { relayed, out, response } = await cfSmartFetch(url, { ...opts, signal: opts.signal || AbortSignal.timeout(3e4) });
  if (relayed) return { status: out.status, body: parseMaybeJson(out.text) };
  const text = await response.text();
  return { status: response.status, body: parseMaybeJson(text) };
}
async function cfFetch(url, opts = {}) {
  const { stream, ...rest } = opts;
  const headers = { "User-Agent": UA, ...(opts.headers || {}) };
  let signal = rest.signal;
  if (!signal && !stream) signal = AbortSignal.timeout(Number(process.env.VOKE_HTTP_TIMEOUT_MS || 24e4));
  const { relayed, out, response } = await cfSmartFetch(url, { ...rest, headers, signal, timeoutMs: stream ? 3e5 : 6e4 });
  if (relayed) response.__cfRelayedText = out.text;
  return response;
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
async function vjfetch(url, opts = {}) {
  return jfetch(url, { ...opts, headers: H(opts.headers || {}) });
}
var cfClearance = null;
var cfSolverState = { lastAttemptAt: 0, lastOkAt: 0, lastError: null, solves: 0, stage: null, lastTitle: null, lastUrl: null, relayed: 0, relay_error: null };
var CF_HOST_RE = /^https:\/\/(www\.|api\.)?vokeapi\.com(\/|$)/i;
var CF_STEALTH_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36";
var CF_PAGE_IDLE_MS = 6 * 6e4;
var cfPage = null;
var cfLaunchPromise = null;
var cfRelayQueue = Promise.resolve();
var cfRelayCooldownUntil = 0;
function isCfProtected(url) {
  return CF_HOST_RE.test(String(url));
}
async function cfLoadSolverDeps() {
  let chromium;
  let puppeteer;
  try {
    chromium = require("@sparticuz/chromium");
  } catch {
    chromium = await import("@sparticuz/chromium");
  }
  try {
    puppeteer = require("puppeteer-core");
  } catch {
    puppeteer = await import("puppeteer-core");
  }
  chromium = chromium && chromium.default ? chromium.default : chromium;
  puppeteer = puppeteer && puppeteer.default ? puppeteer.default : puppeteer;
  return { chromium, puppeteer };
}
async function cfLaunchPage() {
  if (cfPage && cfPage.browser && cfPage.browser.connected) {
    cfPage.lastUse = Date.now();
    return cfPage;
  }
  if (cfLaunchPromise) return cfLaunchPromise;
  cfLaunchPromise = (async () => {
    cfSolverState.lastAttemptAt = Date.now();
    cfSolverState.lastTitle = null;
    cfSolverState.lastUrl = null;
    cfSolverState.lastError = null;
    cfSolverState.stage = "launch";
    const { chromium, puppeteer } = await cfLoadSolverDeps();
    const chromiumArgs = Array.isArray(chromium.args) ? chromium.args : [];
    const browser = await puppeteer.launch({
      args: [...chromiumArgs, "--disable-blink-features=AutomationControlled", "--lang=pt-BR"],
      executablePath: await chromium.executablePath(),
      headless: "shell",
      defaultViewport: chromium.defaultViewport
    });
    try {
      cfSolverState.stage = "page";
      const page = await browser.newPage();
      try {
        const cdp = await page.createCDPSession();
        await cdp.send("Emulation.setUserAgentOverride", {
          userAgent: CF_STEALTH_UA,
          acceptLanguage: "pt-BR,pt;q=0.9,en;q=0.8",
          platform: "Win32",
          userAgentMetadata: {
            brands: [{ brand: "Chromium", version: "158" }, { brand: "Google Chrome", version: "158" }, { brand: "Not_A Brand", version: "24" }],
            fullVersionList: [{ brand: "Chromium", version: "158.0.0.0" }, { brand: "Google Chrome", version: "158.0.0.0" }, { brand: "Not_A Brand", version: "24.0.0.0" }],
            fullVersion: "158.0.0.0",
            platform: "Windows",
            platformVersion: "15.0.0",
            architecture: "x86",
            model: "",
            mobile: false
          }
        });
      } catch {
        await page.setUserAgent(CF_STEALTH_UA).catch(() => {
        });
      }
      await page.evaluateOnNewDocument(() => {
        Object.defineProperty(navigator, "webdriver", { get: () => undefined });
        Object.defineProperty(navigator, "languages", { get: () => ["pt-BR", "pt", "en-US", "en"] });
        Object.defineProperty(navigator, "plugins", { get: () => [1, 2, 3, 4, 5] });
      }).catch(() => {
      });
      cfSolverState.stage = "navigate";
      await page.goto("https://www.vokeapi.com/", { waitUntil: "domcontentloaded", timeout: 12e4 });
      cfSolverState.stage = "challenge";
      const deadline = Date.now() + 12e4;
      let clearance = null;
      while (Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 1200));
        const cookies = await page.cookies("https://www.vokeapi.com/").catch(() => []);
        const hit = cookies.find((c) => c.name === "cf_clearance");
        cfSolverState.lastUrl = page.url();
        cfSolverState.lastTitle = await page.title().catch(() => null);
        if (hit) {
          clearance = hit.value;
          break;
        }
      }
      if (!clearance) throw new Error(`cf_clearance nao obtido (title="${cfSolverState.lastTitle || "?"}" url="${cfSolverState.lastUrl || "?"}")`);
      cfClearance = { ua: CF_STEALTH_UA, cookie: clearance, at: Date.now() };
      cfSolverState.lastOkAt = Date.now();
      cfSolverState.lastError = null;
      cfSolverState.solves++;
      cfSolverState.stage = "ready";
      cfPage = { browser, page, lastUse: Date.now() };
      log2("cloudflare: navegador pronto com cf_clearance");
      return cfPage;
    } catch (e) {
      await browser.close().catch(() => {
      });
      cfSolverState.lastError = String(e.message || e).slice(0, 240);
      cfSolverState.stage = "failed";
      log2(`cloudflare: falha no challenge: ${cfSolverState.lastError}`);
      throw e;
    }
  })();
  try {
    return await cfLaunchPromise;
  } finally {
    cfLaunchPromise = null;
  }
}
async function cfClosePage() {
  const cur = cfPage;
  cfPage = null;
  if (cur && cur.browser) await cur.browser.close().catch(() => {
  });
}
setInterval(() => {
  if (cfPage && Date.now() - cfPage.lastUse > CF_PAGE_IDLE_MS) {
    log2("cloudflare: fechando navegador ocioso");
    cfClosePage().catch(() => {
    });
  }
}, 6e4).unref?.();
async function cfRelayFetch(url, opts = {}) {
  if (Date.now() < cfRelayCooldownUntil) throw new Error("navegador do relay em cooldown apos challenge persistente");
  const run = async () => {
    const p = await cfLaunchPage();
    p.lastUse = Date.now();
    const payload = {
      url: String(url),
      method: String(opts.method || "GET").toUpperCase(),
      headers: opts.headers || {},
      body: opts.body == null ? null : typeof opts.body === "string" ? opts.body : String(opts.body),
      timeoutMs: Number(opts.timeoutMs) || 6e4
    };
    const out = await p.page.evaluate(async (q) => {
      const init = { method: q.method, headers: q.headers, credentials: "include", redirect: "follow", cache: "no-store", signal: AbortSignal.timeout(q.timeoutMs) };
      if (q.body != null && q.method !== "GET" && q.method !== "HEAD") init.body = q.body;
      const r = await fetch(q.url, init);
      const text = await r.text();
      const headers = {};
      r.headers.forEach((v, k) => {
        headers[k] = v;
      });
      return { status: r.status, headers, text };
    }, payload);
    cfSolverState.relayed++;
    cfSolverState.relay_error = null;
    return out;
  };
  const task = cfRelayQueue.then(run, run);
  cfRelayQueue = task.then(() => {
  }, () => {
  });
  try {
    let out = await task;
    if (out.status === 403 && /Just a moment|cf-mitigated|challenge-platform/i.test(out.text)) {
      await cfClosePage();
      const retry = cfRelayQueue.then(run, run);
      cfRelayQueue = retry.then(() => {
      }, () => {
      });
      out = await retry;
      if (out.status === 403 && /Just a moment|cf-mitigated|challenge-platform/i.test(out.text)) {
        cfRelayCooldownUntil = Date.now() + 6e4;
      }
    }
    return out;
  } catch (e) {
    cfSolverState.relay_error = String(e.message || e).slice(0, 240);
    await cfClosePage();
    throw e;
  }
}
async function solveCfClearance() {
  const wasOpen = !!(cfPage && cfPage.browser && cfPage.browser.connected);
  await cfLaunchPage();
  const clr = cfClearance ? { ...cfClearance } : null;
  if (!wasOpen) await cfClosePage();
  if (!clr) throw new Error("cf_clearance indisponivel");
  return clr;
}
async function getCfClearance(force = false) {
  if (!force && cfClearance && Date.now() - cfClearance.at < 25 * 6e4) return cfClearance;
  try {
    return await solveCfClearance();
  } catch {
    return null;
  }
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
  const post = async (payload) => {
    const r = await vjfetch(`${VOKE}/api/v1/user/test-key`, {
      method: "POST",
      headers: H({
        Authorization: `Bearer ${sbToken}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://www.vokeapi.com",
        Referer: "https://www.vokeapi.com/"
      }),
      body: JSON.stringify(payload)
    });
    if (r.status !== 200 && r.status !== 201 || !r.body.key) {
      const detail = typeof r.body === "string" ? r.body.slice(0, 180) : JSON.stringify(r.body).slice(0, 180);
      throw new Error(`test-key ${r.status}: ${detail}`);
    }
    return r.body;
  };
  try {
    return await post({ name: "Free Test API Key (3h Expiry)", email });
  } catch (e) {
    if (!/trial_expired/.test(String(e.message || e))) throw e;
    try {
      return await post({ name: "Free Test API Key (3h Expiry)", email, regenerate: true });
    } catch (e2) {
      if (!/trial_expired/.test(String(e2.message || e2))) throw e2;
      const r = await vjfetch(`${VOKE}/api/v1/user/keys`, {
        method: "POST",
        headers: H({
          Authorization: `Bearer ${sbToken}`,
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: "https://www.vokeapi.com",
          Referer: "https://www.vokeapi.com/"
        }),
        body: JSON.stringify({ name: "Free Test API Key (3h Expiry)" })
      });
      if (r.status !== 200 && r.status !== 201 || !r.body.key) {
        const detail = typeof r.body === "string" ? r.body.slice(0, 180) : JSON.stringify(r.body).slice(0, 180);
        throw new Error(`test-key ${r.status}: ${detail}`);
      }
      return r.body;
    }
  }
}
async function listServerKeys(sbToken) {
  const r = await vjfetch(`${VOKE}/api/v1/user/keys`, {
    headers: H({ Authorization: `Bearer ${sbToken}` })
  });
  return Array.isArray(r.body) ? r.body : [];
}
async function deleteServerKey(sbToken, keyId) {
  const r = await vjfetch(`${VOKE}/api/v1/user/keys/${keyId}`, {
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
    } catch (e) {
      if (/trial_expired/.test(String(e.message || e))) throw e;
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
  const now = Date.now() / 1e3;
  const valid = keys.filter((k) => {
    const e = parseExpiry(k.expires_at || k.expiry);
    return e == null || e > now;
  });
  if (!valid.length) {
    // sem key válida: tenta claim SEM apagar registros — provedor renova trial expirado se o registro existir
    const key0 = await claimTestKey(sbToken, entry.email);
    entry.key = key0.key;
    entry.key_id = key0.id;
    entry.expires_at = key0.expires_at;
    entry.claimed_at = Date.now();
    return entry;
  }
  for (const k of valid) {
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
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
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
    } catch (e) {
      lastErr = e;
      if (attempt < 2) await new Promise((r) => setTimeout(r, 4e3));
    }
  }
  throw lastErr;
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
      if (keys[i].burned) continue;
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
        if (/trial_expired/.test(keys[i].last_error)) {
          keys[i].burned = true;
          keys[i].last_error = "trial gratuito esgotado no provedor — substitua esta conta";
        }
        log2(`refresh ${keys[i].email} falhou: ${keys[i].last_error.slice(0, 200)}`);
        const expiresOn = parseExpiry(keys[i].expires_at);
        if (keys[i].fail_count >= 3 && expiresOn != null && expiresOn <= Date.now() / 1e3) keys[i].dead = true;
        saveStore(keys);
        onEvent({ type: "refresh_fail", email: keys[i].email, error: String(e.message || e), fail_count: keys[i].fail_count, dead: Boolean(keys[i].dead) });
      }
      if (i < keys.length - 1) await new Promise((r) => setTimeout(r, 1500));
    }
      const alive = loadStore();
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
          if (entry.burned) continue;
          try {
            await ensureEntryKey(entry);
            entry.fail_count = 0;
            delete entry.last_error;
            delete entry.last_error_at;
            delete entry.dead;
            delete entry.burned;
            saveStore(keys);
            ring2.markRenewal();
            keeperState.lastRenewalAt = Date.now();
            onEvent({ type: "renewal", email: entry.email, expires_at: entry.expires_at });
            log2(`renova preventiva: ${entry.email} -> 3h novas`);
          } catch (e) {
            entry.fail_count = (entry.fail_count || 0) + 1;
            entry.last_error = String(e.message || e);
            entry.last_error_at = Date.now();
            if (/trial_expired/.test(entry.last_error)) {
              entry.burned = true;
              entry.last_error = "trial gratuito esgotado no provedor â€” substitua esta conta";
            }
            if (entry.fail_count >= 3 && exp != null && exp <= Date.now() / 1e3) entry.dead = true;
            saveStore(keys);
            onEvent({ type: "renewal_failed", email: entry.email, error: String(e.message || e).slice(0, 160) });
            log2(`renova falhou ${entry.email} (${entry.fail_count}/3): ${e.message}${entry.dead ? "; sera substituida" : "; tenta de novo no proximo ciclo"}`);
          }
          await new Promise((r) => setTimeout(r, 1500));
        }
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
    let alive = ring2.alive().length;
    if (alive >= minAlive) return;
    if (Date.now() < (keeperState.provisionBackoffUntil || 0)) return;
    if (loadStore().length === 0) {
      onEvent({ type: "recover_start" });
      log2("farm vazia: procurando contas antigas no Gmail (recover)...");
      try {
        await recoverFarm(onEvent);
      } catch (e) {
        log2(`recover falhou: ${String(e.message || e).slice(0, 200)}`);
      }
      alive = ring2.alive().length;
      if (alive >= minAlive) return;
    }
    const deficit = minAlive - alive;
    const batch = Math.min(deficit, MAX_PROVISION_PER_CYCLE);
    onEvent({ type: "provision_batch", deficit: batch });
    log2(`farm: ${alive} viva(s), minimo ${minAlive}; provisionando ${batch} conta(s) nova(s)`);
    for (let i = 0; i < batch; i++) {
      try {
        const entry = await provisionOne();
        const cur = loadStore();
        const idx = cur.findIndex((k) => k.email === entry.email);
        if (idx >= 0) cur[idx] = entry;
        else cur.push(entry);
        saveStore(cur);
        ring2.markRenewal();
        keeperState.lastProvisionAt = Date.now();
        keeperState.lastProvisionError = null;
        onEvent({ type: "provision_ok", email: entry.email, expires_at: entry.expires_at });
        log2(`provisionada conta nova: ${entry.email} (expira ${entry.expires_at || "?"})`);
      } catch (e) {
        const msg = String(e.message || e);
        keeperState.lastProvisionAt = Date.now();
        keeperState.lastProvisionError = msg.slice(0, 300);
        onEvent({ type: "provision_fail", error: msg.slice(0, 160) });
        log2(`provision falhou: ${msg.slice(0, 220)}`);
        if (/429/.test(msg)) {
          keeperState.provisionBackoffUntil = Date.now() + 15 * 6e4;
          log2("upstream limitou cadastros (429): pausa de 15 min no provisionamento");
          break;
        }
        if (/not accepted for new Voke accounts/i.test(msg)) {
          keeperState.provisionBackoffUntil = Date.now() + 12 * 60 * 6e4;
          log2("upstream bloqueou cadastro de novos e-mails: pausa de 12h; renovando apenas contas existentes");
          break;
        }
      }
      if (i < batch - 1) await new Promise((r) => setTimeout(r, 2e3));
    }
  } finally {
    provisioning = false;
  }
}
var RENEW_AHEAD, KEEPER_INTERVAL_MS, MAX_PROVISION_PER_CYCLE, KeyRing, provisioning;
var init_keyring = __esm({
  "src/keyring.mjs"() {
    init_voke_farm();
    RENEW_AHEAD = 60 * 60;
    KEEPER_INTERVAL_MS = Math.max(1e3, Number(process.env.VOKE_KEEPER_INTERVAL_MS) || 6e4);
    MAX_PROVISION_PER_CYCLE = Math.max(1, Number(process.env.VOKE_PROVISION_BATCH) || 3);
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
          if (!k.key || k.burned) return false;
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
function relayBufferedAsSSE(req, res, text) {
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no"
  });
  const head = text.slice(0, 400);
  req.__streamBytes = Buffer.byteLength(text);
  if (/^\s*(data|event|id|retry):/m.test(head)) {
    if (req.__publicUser) {
      req.__publicStream = true;
      let lastUsage = null;
      for (const line of text.split("\n")) {
        if (!line.startsWith("data:")) continue;
        const raw = line.slice(5).trim();
        if (!raw || raw === "[DONE]") continue;
        try {
          const obj = JSON.parse(raw);
          if (obj && obj.usage) lastUsage = obj.usage;
        } catch {
        }
      }
      if (lastUsage) req.__publicUsage = lastUsage;
    }
    res.write(sanitizeSseText(text));
    if (!/\[DONE\]\s*$/.test(text)) res.write("\n\ndata: [DONE]\n\n");
    return res.end();
  }
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
  }
  if (!json || !Array.isArray(json.choices)) {
    const msg = scrubUpstreamIdentity(json && json.error && json.error.message || text.slice(0, 200) || "resposta upstream invalida no relay");
    res.write("data: " + JSON.stringify({ error: { message: msg, type: "upstream_error" } }) + "\n\n");
    res.write("data: [DONE]\n\n");
    return res.end();
  }
  if (req.__publicUser && json.usage) req.__publicUsage = json.usage;
  const base = {
    id: json.id || "chatcmpl-relay",
    object: "chat.completion.chunk",
    created: json.created || Math.floor(Date.now() / 1e3),
    model: json.model || req.__model || "desconhecido"
  };
  const send = (delta, finish = null) => {
    res.write("data: " + JSON.stringify({ ...base, choices: [{ index: 0, delta, finish_reason: finish }] }) + "\n\n");
  };
  const choice = json.choices[0] || {};
  const message = choice.message || {};
  const content = String(message.content || "");
  const reasoning = message.reasoning_content || message.reasoning || null;
  send({ role: "assistant", content: "" });
  if (reasoning) send({ reasoning_content: reasoning });
  const pieces = content.match(/[\s\S]{1,160}/g) || [];
  for (const piece of pieces) send({ content: piece });
  send({}, choice.finish_reason || "stop");
  res.write("data: [DONE]\n\n");
  return res.end();
}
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
    if (payload && typeof payload.model === "string" && req.__publicUser) {
      const access = loadModelAccess();
      if (Array.isArray(access.allowed) && !access.allowed.includes(payload.model)) {
        return sendJson(res, 403, {
          error: {
            message: `Modelo ${payload.model} não está disponível nesta API.`,
            type: "invalid_request_error",
            code: "model_not_allowed"
          }
        });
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
            error: { message: "Nenhuma key disponível.", type: "proxy_farm_exhausted", code: "no_keys" }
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
          stream: streaming,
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
      if (upstream.status === 403) {
        const errText = await safeText(upstream);
        const gatewayBlocked = upstream.headers.get("cf-mitigated") === "challenge" ||
          /text\/html/i.test(upstream.headers.get("content-type") || "") ||
          /blocked by a gateway or proxy|challenge-platform|just a moment/i.test(errText);
        ring2.markError();
        const code = gatewayBlocked ? "upstream_gateway_forbidden" : "upstream_permission_denied";
        log(`upstream 403 (${code}); verifique as permissões e a configuração do provedor`);
        return sendJson(res, 403, { error: {
          message: gatewayBlocked
            ? "Acesso recusado pelo gateway do provedor. Verifique a URL da API e se a origem da conexão é autorizada pelo provedor."
            : "O provedor recusou o acesso. Verifique as permissões da credencial e do modelo na conta do provedor.",
          type: "permission_error",
          code
        } });
      }
      if (streaming && upstream.__cfRelayedText != null) {
        const relayedText = upstream.__cfRelayedText;
        if (req.__publicUser) {
          try {
            req.__publicUsage = JSON.parse(relayedText)?.usage || null;
          } catch {
            req.__publicUsage = null;
          }
        }
        if (upstream.status === 200) {
          relayBufferedAsSSE(req, res, relayedText);
          return;
        }
        const dataRelay = Buffer.from(relayedText);
        copyHeaders(upstream, res);
        return res.writeHead(upstream.status).end(dataRelay);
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
            log("upstream temporariamente indisponível.");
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
          log("upstream respondeu 200 com erro temporário.");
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
      if (upstream.status === 401) {
        const errText = await safeText(upstream);
        const msg = extractUpstreamMessage(errText) || "";
        const badKey = /invalid|unauthor|api key|token|expired|revoked|deleted/i.test(msg);
        ring2.markError();
        if (!badKey) {
          ring2.penalize(key, 30);
          lastUpstream = { status: upstream.status, message: msg || `upstream ${upstream.status}` };
          log(`upstream ${upstream.status} sem indicar key invalida (${(msg || "sem corpo").slice(0, 100)}); key em cooldown, nao morta`);
          await sleep(backoffMs(retryCount++));
          continue;
        }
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
          ? `Serviço indisponível: ${scrubUpstreamIdentity(lastUpstream.message)}`
          : `Falha ao contatar o servidor.`,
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
      ? reject(Object.assign(new Error("corpo da requisição muito grande."), { statusCode: 413 }))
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
function scrubUpstreamIdentity(text) {
  if (typeof text !== "string" || !text) return text;
  return text
    .replace(/https?:\/\/[^\s"'<>)\]]+/gi, "servidor")
    .replace(/(?:www\.)?vokeapi\.com/gi, "servidor")
    .replace(/\bvoke[\s._-]?(?:proxy|farm|api)\b/gi, "servidor")
    .replace(/\bvoke\b/gi, "servidor")
    .replace(/\btrycloudflare(?:\.com)?\b/gi, "servidor");
}
__name(scrubUpstreamIdentity, "scrubUpstreamIdentity");
function sanitizeModelsPayload(payload) {
  const walk = (value, key) => {
    if (typeof value === "string") {
      const cleaned = scrubUpstreamIdentity(value);
      if (key === "owned_by" && cleaned !== value) return "system";
      return cleaned;
    }
    if (Array.isArray(value)) return value.map((v) => walk(v, key));
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) {
        if (/^(provider|upstream|backend|source)$/i.test(k)) continue;
        out[k] = walk(v, k);
      }
      return out;
    }
    return value;
  };
  const copy = walk(payload, null);
  if (copy && Array.isArray(copy.data)) {
    for (const model of copy.data) {
      if (model && typeof model === "object" && model.owned_by == null) model.owned_by = "system";
    }
  }
  return copy;
}
__name(sanitizeModelsPayload, "sanitizeModelsPayload");
function extractUpstreamMessage(text) {
  if (!text) return null;
  try {
    const o = JSON.parse(text);
    return scrubUpstreamIdentity(o?.error?.message || o?.message || text.slice(0, 200));
  } catch {
    return scrubUpstreamIdentity(text.slice(0, 200));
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
  for (const h of ["content-type", "cache-control", "retry-after", "x-request-id"]) {
    const v = upstream.headers.get(h);
    if (v) res.setHeader(h, h === "x-request-id" ? scrubUpstreamIdentity(v) : v);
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
    if (obj && typeof obj === "object") {
      for (const k of ["provider", "upstream"]) delete obj[k];
      if (obj.error && typeof obj.error.message === "string") obj.error.message = scrubUpstreamIdentity(obj.error.message);
    }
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
  if (firstChunk.length) res.write(isSse ? sanitizeSseText(firstChunk.toString("utf8")) : firstChunk);
  if (first.done) return res.end();
  let closed = false;
  let streamBytes = firstChunk.length;
  const onClose = () => {
    closed = true;
    reader.cancel().catch(() => {});
  };
  res.on("close", onClose);
  let sseBuf = "";
  const writeOut = async (buf) => {
    streamBytes += buf.length;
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
          if (frame.includes('"usage"')) {
            const line = frame.split("\n").find((l) => l.startsWith("data:"));
            if (line) {
              try {
                const obj = JSON.parse(line.slice(5).trim());
                if (obj && obj.usage) req.__publicUsage = obj.usage;
              } catch {
              }
            }
          }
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
        await writeOut(Buffer.from(`event: error\ndata: ${JSON.stringify({ error: { message: "Conexão interrompida inesperadamente.", type: "upstream_error", code: "stream_interrupted" } })}\n\n`));
      }
    }
  } finally {
    req.__streamBytes = streamBytes;
    res.removeListener("close", onClose);
  }
  if (!closed && !res.destroyed) res.end();
}
__name(relayStream, "relayStream");
function sanitizeSseText(text) {
  if (!text || !text.includes('"error"')) return text;
  return text.split("\n").map((line) => {
    if (!line.startsWith("data:")) return line;
    const raw = line.slice(5).trim();
    if (!raw || raw === "[DONE]") return line;
    try {
      const obj = JSON.parse(raw);
      if (obj && obj.error) {
        if (typeof obj.error.message === "string") obj.error.message = scrubUpstreamIdentity(obj.error.message);
        return "data: " + JSON.stringify(obj);
      }
    } catch {
    }
    return line;
  }).join("\n");
}
__name(sanitizeSseText, "sanitizeSseText");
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
  if (obj && obj.error) {
    if (typeof obj.error.message === "string") obj.error.message = scrubUpstreamIdentity(obj.error.message);
    lines[idx] = "data: " + JSON.stringify(obj);
    return lines.join("\n");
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
var PUBLIC_RPM = Infinity;
var PUBLIC_MAX_USERS = Infinity;
var PUBLIC_KEYS_PER_USER = Infinity;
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
function loadModelAccess() {
  try {
    const raw = JSON.parse(import_node_fs.default.readFileSync(MODEL_ACCESS_PATH, "utf8"));
    if (raw && Array.isArray(raw.allowed)) {
      return { allowed: [...new Set(raw.allowed.map((id) => String(id).trim()).filter(Boolean))] };
    }
  } catch {
  }
  return { allowed: null };
}
__name(loadModelAccess, "loadModelAccess");
function saveModelAccess(access) {
  import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  import_node_fs.default.writeFileSync(MODEL_ACCESS_PATH, JSON.stringify({
    allowed: access && Array.isArray(access.allowed) ? access.allowed : null
  }, null, 2));
}
__name(saveModelAccess, "saveModelAccess");
function filterModelsForPublic(payload, access = loadModelAccess()) {
  const sanitized = sanitizeModelsPayload(payload);
  if (!Array.isArray(access.allowed)) return sanitized;
  const allowedSet = new Set(access.allowed);
  const data = (sanitized?.data || []).filter((m) => m && allowedSet.has(String(m.id)));
  const out = { ...sanitized, data };
  if ("first_id" in out) out.first_id = data[0]?.id ?? null;
  if ("last_id" in out) out.last_id = data[data.length - 1]?.id ?? null;
  return out;
}
__name(filterModelsForPublic, "filterModelsForPublic");
function loadAdminKeys() {
  try {
    const raw = JSON.parse(import_node_fs.default.readFileSync(ADMIN_KEYS_PATH, "utf8"));
    if (Array.isArray(raw)) return raw.filter((k) => k && k.id && k.key);
  } catch {
  }
  return [];
}
__name(loadAdminKeys, "loadAdminKeys");
function saveAdminKeys(list) {
  import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  import_node_fs.default.writeFileSync(ADMIN_KEYS_PATH, JSON.stringify(list, null, 2));
}
__name(saveAdminKeys, "saveAdminKeys");
function findAdminKey(suppliedKey) {
  if (!suppliedKey) return null;
  const supplied = Buffer.from(suppliedKey);
  for (const entry of loadAdminKeys()) {
    const stored = Buffer.from(entry.key || "");
    if (supplied.length === stored.length && import_node_crypto.default.timingSafeEqual(supplied, stored)) return entry;
  }
  return null;
}
__name(findAdminKey, "findAdminKey");
function newAdminKey() {
  return "vka_live_" + import_node_crypto.default.randomBytes(24).toString("base64url");
}
__name(newAdminKey, "newAdminKey");
const GIST_TOKEN = (process.env.VOKE_GIST_TOKEN || "").trim();
const GIST_DESC = "vokeproxy-state";
const FARM_STATE_PATH = process.env.VOKE_KEYS_FILE || import_node_path.default.join(DATA_DIR, "farm_keys.json");
const ADMIN_SECRET_PATH = import_node_path.default.join(DATA_DIR, "admin_secret.txt");
const SESSION_SECRET_PATH = import_node_path.default.join(DATA_DIR, "session_secret.txt");
const USERS_PATH = import_node_path.default.join(DATA_DIR, "users.json");
const MODEL_ACCESS_PATH = import_node_path.default.join(DATA_DIR, "model_access.json");
const ADMIN_KEYS_PATH = import_node_path.default.join(DATA_DIR, "admin_keys.json");
const hadLocalSessionSecret = import_node_fs.default.existsSync(SESSION_SECRET_PATH);
const hadLocalAdminSecret = import_node_fs.default.existsSync(ADMIN_SECRET_PATH);
let gistId = (process.env.VOKE_GIST_ID || "").trim();
let gistRestored = false;
let gistPushTimer = null;
let gistLastError = null;
let gistLastPushAt = 0;
function ghApi(path, init = {}) {
  return fetch("https://api.github.com" + path, {
    ...init,
    headers: { Authorization: "Bearer " + GIST_TOKEN, Accept: "application/vnd.github+json", "User-Agent": "vokeproxy-state", "Content-Type": "application/json", ...(init.headers || {}) },
    signal: AbortSignal.timeout(2e4)
  });
}
__name(ghApi, "ghApi");
async function gistEnsureId() {
  if (gistId) return gistId;
  const meR = await ghApi("/user");
  if (!meR.ok) throw new Error("auth: HTTP " + meR.status);
  const me = await meR.json();
  const listR = await ghApi(`/users/${me.login}/gists?per_page=100`);
  const list = listR.ok ? await listR.json() : [];
  const hit = Array.isArray(list) && list.find((g) => g.description === GIST_DESC);
  if (hit) gistId = hit.id;
  else {
    const initial = {};
    for (const [name, p] of [["users.json", USERS_PATH], ["session_secret.txt", SESSION_SECRET_PATH], ["farm_keys.json", FARM_STATE_PATH], ["admin_secret.txt", ADMIN_SECRET_PATH], ["model_access.json", MODEL_ACCESS_PATH], ["admin_keys.json", ADMIN_KEYS_PATH]]) {
      if (import_node_fs.default.existsSync(p)) initial[name] = { content: import_node_fs.default.readFileSync(p, "utf8") };
    }
    if (!Object.keys(initial).length) initial["state.txt"] = { content: "vokeproxy-state\n" };
    const mkR = await ghApi("/gists", { method: "POST", body: JSON.stringify({ description: GIST_DESC, public: false, files: initial }) });
    if (!mkR.ok) throw new Error("criar gist: HTTP " + mkR.status + " " + (await mkR.text()).slice(0, 200));
    gistId = (await mkR.json()).id;
    log(`state backup: novo gist criado (${gistId}) — defina VOKE_GIST_ID=${gistId} no Render para fixar`);
  }
  return gistId;
}
__name(gistEnsureId, "gistEnsureId");
async function gistRestore() {
  if (!GIST_TOKEN) { gistRestored = true; return; }
  try {
    await gistEnsureId();
    const r = await ghApi("/gists/" + gistId);
    if (!r.ok) throw new Error("ler gist: HTTP " + r.status);
    const g = await r.json();
    const secretVal = g.files?.["session_secret.txt"]?.content;
    if (!hadLocalSessionSecret && secretVal) {
      import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
      import_node_fs.default.writeFileSync(SESSION_SECRET_PATH, secretVal);
      sessionSecret = secretVal;
      log("state backup: segredo de sessao restaurado (tokens antigos seguem validos)");
    }
    if (!hadLocalAdminSecret) {
      const adminVal = g.files?.["admin_secret.txt"]?.content;
      if (adminVal && adminVal.trim()) {
        import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
        import_node_fs.default.writeFileSync(ADMIN_SECRET_PATH, adminVal);
        log("state backup: senha do painel restaurada");
      }
    }
    {
      let farm = [];
      try { farm = JSON.parse(g.files?.["farm_keys.json"]?.content || "[]"); } catch {}
      if (Array.isArray(farm) && farm.length) {
        let local = [];
        try { local = JSON.parse(import_node_fs.default.readFileSync(FARM_STATE_PATH, "utf8")); } catch {}
        if (!Array.isArray(local)) local = [];
        const idOf = (k) => String(k?.email || "").toLowerCase() || k?.key;
        const byId = new Map();
        for (const k of local) { const id = idOf(k); if (id) byId.set(id, k); }
        let added = 0;
        for (const rk of farm) {
          const id = idOf(rk);
          if (!id || byId.has(id)) continue;
          byId.set(id, rk);
          added++;
        }
        const merged = [...byId.values()];
        import_node_fs.default.mkdirSync(import_node_path.default.dirname(FARM_STATE_PATH), { recursive: true });
        import_node_fs.default.writeFileSync(FARM_STATE_PATH, JSON.stringify(merged, null, 2));
        log(`state backup: farm remota ${farm.length}, local ${local.length}, ${added} mesclada(s), ${merged.length} total`);
      }
    }
    if (!import_node_fs.default.existsSync(MODEL_ACCESS_PATH)) {
      const accessVal = g.files?.["model_access.json"]?.content;
      if (accessVal) {
        import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
        import_node_fs.default.writeFileSync(MODEL_ACCESS_PATH, accessVal);
        log("state backup: seleção de modelos restaurada");
      }
    }
    if (!import_node_fs.default.existsSync(ADMIN_KEYS_PATH)) {
      const adminKeysVal = g.files?.["admin_keys.json"]?.content;
      if (adminKeysVal) {
        import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
        import_node_fs.default.writeFileSync(ADMIN_KEYS_PATH, adminKeysVal);
        log("state backup: chaves admin restauradas");
      }
    }
    let remote = [];
    try { remote = JSON.parse(g.files?.["users.json"]?.content || "[]"); } catch {}
    if (Array.isArray(remote) && remote.length) {
      const byEmail = new Map(publicUsers.map((u) => [u.email, u]));
      let added = 0;
      for (const ru of remote) if (ru?.email && !byEmail.has(ru.email)) { byEmail.set(ru.email, ru); added++; }
      if (added) {
        publicUsers = [...byEmail.values()];
        rebuildPublicIndex();
        saveUsersFile(publicUsers);
        log(`state backup: ${added} conta(s) restaurada(s) do gist`);
      }
    }
  } catch (e) {
    gistLastError = String(e.message || e).slice(0, 300);
    log(`state backup: restore falhou: ${e.message}`);
  } finally {
    gistRestored = true;
  }
}
__name(gistRestore, "gistRestore");
function gistSchedulePush() {
  if (!GIST_TOKEN || gistPushTimer) return;
  gistPushTimer = setTimeout(() => {
    gistPushTimer = null;
    gistPush().then(() => { gistLastPushAt = Date.now(); gistLastError = null; }).catch((e) => { gistLastError = String(e.message || e).slice(0, 300); log(`state backup: push falhou: ${e.message}`); });
  }, 4e3);
  gistPushTimer.unref?.();
}
__name(gistSchedulePush, "gistSchedulePush");
async function gistPush() {
  if (!GIST_TOKEN) return;
  if (!gistRestored) { gistSchedulePush(); return; }
  await gistEnsureId();
  const infoR = await ghApi("/gists/" + gistId);
  if (!infoR.ok) throw new Error("info gist: HTTP " + infoR.status);
  const info = await infoR.json();
  const files = {};
  const candidates = [["users.json", USERS_PATH], ["session_secret.txt", SESSION_SECRET_PATH], ["farm_keys.json", FARM_STATE_PATH], ["admin_secret.txt", ADMIN_SECRET_PATH], ["model_access.json", MODEL_ACCESS_PATH], ["admin_keys.json", ADMIN_KEYS_PATH]];
  for (const [name, p] of candidates) {
    if (!import_node_fs.default.existsSync(p)) continue;
    files[name] = { content: import_node_fs.default.readFileSync(p, "utf8") };
    if (info.files?.[name]?.sha) files[name].sha = info.files[name].sha;
  }
  if (!Object.keys(files).length) return;
  const r = await ghApi("/gists/" + gistId, { method: "PATCH", body: JSON.stringify({ files }) });
  if (!r.ok) throw new Error("patch gist: HTTP " + r.status + " " + (await r.text()).slice(0, 200));
}
__name(gistPush, "gistPush");
function todayUTC() {
  return new Date().toISOString().slice(0, 10);
}
__name(todayUTC, "todayUTC");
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
  const key = "vk_live_" + import_node_crypto.default.randomBytes(18).toString("base64url");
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
  return {
    windows: {
      h24: hourSum(u, 23),
      d7: daySum(u, 6),
      d30: daySum(u, 29),
      all: { req: (u.usage && u.usage.total_req) || 0, tok: (u.usage && u.usage.total_tok) || 0 }
    },
    models: u.by_model || {},
    days: (u.usage && u.usage.days) || {},
    last_model: u.last_model || null,
    last_seen: u.last_seen || null,
    rpm_limit: Number.isFinite(PUBLIC_RPM) ? PUBLIC_RPM : null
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
  const nowISO = new Date().toISOString();
  const today = nowISO.slice(0, 10);
  const hourKey = nowISO.slice(0, 13);
  user.last_seen = Date.now();
  const d = user.usage || (user.usage = {});
  if (!d.days || !d.hours) {
    d.days = d.day === today ? { [today]: { req: d.req || 0, tok: d.tok || 0 } } : {};
    d.hours = {};
    d.total_tok = d.total_tok || 0;
    delete d.day;
    delete d.req;
    delete d.tok;
  }
  if (status < 500) {
    ((d.days[today] ||= { req: 0, tok: 0 })).req += 1;
    ((d.hours[hourKey] ||= { req: 0, tok: 0 })).req += 1;
    d.total_req = (d.total_req || 0) + 1;
  }
  if (usage) {
    const t = (Number(usage.prompt_tokens) || 0) + (Number(usage.completion_tokens) || 0);
    if (t > 0) {
      ((d.days[today] ||= { req: 0, tok: 0 })).tok += t;
      ((d.hours[hourKey] ||= { req: 0, tok: 0 })).tok += t;
      d.total_tok = (d.total_tok || 0) + t;
      if (model) {
        const bm = user.by_model || (user.by_model = {});
        const m = bm[model] || (bm[model] = { req: 0, tok: 0 });
        m.req = (m.req || 0) + 1;
        m.tok = (m.tok || 0) + t;
        user.last_model = model;
      }
    }
  }
  const pruneObj = (obj, keep) => {
    const keys = Object.keys(obj).sort();
    while (keys.length > keep) delete obj[keys.shift()];
  };
  pruneObj(d.hours, 48);
  pruneObj(d.days, 40);
  publicDirty = true;
}
__name(bumpPublicUsage, "bumpPublicUsage");
function daySum(u, back) {
  const days = (u && u.usage && u.usage.days) || {};
  const out = { req: 0, tok: 0 };
  for (let i = 0; i <= back; i++) {
    const e = days[new Date(Date.now() - i * 864e5).toISOString().slice(0, 10)];
    if (e) { out.req += e.req || 0; out.tok += e.tok || 0; }
  }
  return out;
}
__name(daySum, "daySum");
function hourSum(u, hoursBack) {
  const hours = (u && u.usage && u.usage.hours) || {};
  const cut = new Date(Date.now() - hoursBack * 36e5).toISOString().slice(0, 13);
  const out = { req: 0, tok: 0 };
  for (const k of Object.keys(hours)) if (k >= cut) { out.req += hours[k].req || 0; out.tok += hours[k].tok || 0; }
  return out;
}
__name(hourSum, "hourSum");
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
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254) return sendJson2(res, 400, { error: "informe um e-mail válido." });
    if (password.length < 8 || password.length > 200) return sendJson2(res, 400, { error: "a senha precisa de 8 a 200 caracteres" });
    if (publicUsers.length >= PUBLIC_MAX_USERS) return sendJson2(res, 503, { error: "servidor cheio no momento; tente mais tarde" });
    if (publicUsers.some((u) => u.email === email)) return sendJson2(res, 409, { error: "e-mail já cadastrado." });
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
      usage: { total_req: 0, total_tok: 0, days: {}, hours: {} }
    };
    const firstKey = newApiKey(user);
    user.keys.push(firstKey);
    publicUsers.push(user);
    rebuildPublicIndex();
    saveUsersFile(publicUsers);
    log(`cadastro público: ${email}`);
    sendJson2(res, 201, { ok: true, user: publicUserView(user), token: signToken(user.id), key: firstKey.key, key_id: firstKey.id });
  }).catch((e) => {
    if (e instanceof SyntaxError) return sendJson2(res, 400, { error: "corpo inválido." });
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
    if (e instanceof SyntaxError) return sendJson2(res, 400, { error: "corpo inválido." });
    sendJson2(res, 500, { error: String(e.message || e) });
  });
}
__name(loginHandler, "loginHandler");
function meHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessão inválida ou expirada." });
  sendJson2(res, 200, {
    user: publicUserView(u),
    keys: u.keys.map((k) => ({ id: k.id, key: k.key, created: k.created })),
    usage: usageView(u)
  });
}
__name(meHandler, "meHandler");
function deleteAccountHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessão inválida ou expirada." });
  const idx = publicUsers.findIndex((x) => x.id === u.id);
  if (idx < 0) return sendJson2(res, 404, { error: "conta não encontrada." });
  const removed = publicUsers.splice(idx, 1)[0];
  rebuildPublicIndex();
  saveUsersFile(publicUsers);
  sendJson2(res, 200, { ok: true, deleted: removed.email });
}
__name(deleteAccountHandler, "deleteAccountHandler");
function newKeyHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessão inválida ou expirada." });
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
  if (!u) return sendJson2(res, 401, { error: "sessão inválida ou expirada." });
  const idx = u.keys.findIndex((k) => k.id === req.params.id);
  if (idx < 0) return sendJson2(res, 404, { error: "chave não encontrada." });
  u.keys.splice(idx, 1);
  rebuildPublicIndex();
  saveUsersFile(publicUsers);
  sendJson2(res, 200, { ok: true });
}
__name(deleteKeyHandler, "deleteKeyHandler");
function usageHandler(req, res) {
  const u = publicAuthUser(req);
  if (!u) return sendJson2(res, 401, { error: "sessão inválida ou expirada." });
  sendJson2(res, 200, { usage: usageView(u) });
}
__name(usageHandler, "usageHandler");
function healthHandler(req, res) {
  sendJson2(res, 200, { ok: true });
}
__name(healthHandler, "healthHandler");
function modelsPublicHandler(req, res) {
  return getModels().then((d) => sendJson2(res, 200, filterModelsForPublic(d))).catch((e) => sendJson2(res, 502, { error: { message: e.message, type: "upstream_error" } }));
}
__name(modelsPublicHandler, "modelsPublicHandler");
function publicRateCheck(user) {
  const now = Date.now();
  const bucket = rpmBuckets.get(user.id) || [];
  while (bucket.length && now - bucket[0] > 6e4) bucket.shift();
  if (bucket.length >= PUBLIC_RPM) {
    const waitS = Math.max(1, Math.ceil((bucket[0] + 6e4 - now) / 1e3));
    rpmBuckets.set(user.id, bucket);
    return { status: 429, error: { message: `Limite de ${PUBLIC_RPM} requisições por minuto atingido.`, type: "rate_limit_error", code: "rpm_limit", retry_after: waitS } };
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
if (publicUsers.length) log(`contas públicas carregadas: ${publicUsers.length}`);

// src/index.mjs
init_voke_farm();
init_voke_config();
var ring = new KeyRing();
var bootAt = Date.now();
var events = [];
var modelUsage = {};
var keeperState = { lastCycleAt: 0, lastRenewalAt: 0, lastProvisionAt: 0, lastProvisionError: null, provisionBackoffUntil: 0 };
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
var FALLBACK_MODELS = {"object":"list","data":[{"id":"deepseek-v4-pro","type":"model","object":"model","display_name":"deepseek-v4-pro (flagship)","description":"Frontier reasoning and agentic coding for demanding workloads.","created":1715000000,"created_at":"2024-05-06T12:53:20.000Z","owned_by":"deepseek"},{"id":"deepseek-v4-flash","type":"model","object":"model","display_name":"deepseek-v4-flash (fast)","description":"Fast, efficient intelligence for coding, agents and long-context work.","created":1715000000,"created_at":"2024-05-06T12:53:20.000Z","owned_by":"deepseek"},{"id":"deepseek-v4.1-flash","type":"model","object":"model","display_name":"deepseek-v4.1-flash (fast)","description":"Fast DeepSeek coding and reasoning for agent workflows.","created":1715000000,"created_at":"2024-05-06T12:53:20.000Z","owned_by":"deepseek"},{"id":"laguna-s-2.1","type":"model","object":"model","display_name":"laguna-s-2.1 (flagship)","description":"Agentic coding intelligence designed for large codebases and autonomous workflows.","created":1718841600,"created_at":"2024-06-20T00:00:00.000Z","owned_by":"poolside"},{"id":"grok-4.6-fast","type":"model","object":"model","display_name":"grok-4.6-fast (fast)","description":"Fast-tier Grok 4.6 with 500,000 token context window for low-latency agentic workflows.","created":1729468800,"created_at":"2024-10-21T00:00:00.000Z","owned_by":"xai"},{"id":"grok-4.7","type":"model","object":"model","display_name":"grok-4.7 (flagship)","description":"Flagship Grok model for advanced reasoning, analysis, and agentic workflows.","created":1729468800,"created_at":"2024-10-21T00:00:00.000Z","owned_by":"xai"},{"id":"grok-build-0.1","type":"model","object":"model","display_name":"grok-build-0.1 (coding)","description":"Coding-focused Grok model for software development and agentic coding workflows.","created":1729468800,"created_at":"2024-10-21T00:00:00.000Z","owned_by":"xai"},{"id":"glm-5.3-flash","type":"model","object":"model","display_name":"glm-5.3-flash (fast)","description":"Fast reasoning and coding intelligence for production workloads.","created":1726099200,"created_at":"2024-09-12T00:00:00.000Z","owned_by":"zhipu"},{"id":"dots-3-note-preview","type":"model","object":"model","display_name":"dots-3-note-preview (preview)","description":"Preview reasoning model for technical, coding and knowledge workloads.","created":1726099200,"created_at":"2024-09-12T00:00:00.000Z","owned_by":"llm360"},{"id":"qwen3.8-flash","type":"model","object":"model","display_name":"qwen3.8-flash (fast)","description":"Fast multimodal intelligence with long context, coding and tool use.","created":1726704000,"created_at":"2024-09-19T00:00:00.000Z","owned_by":"qwen"},{"id":"north-mini-code","type":"model","object":"model","display_name":"north-mini-code (fast)","description":"A compact coding-focused model for fast everyday development.","created":1726099200,"created_at":"2024-09-12T00:00:00.000Z","owned_by":"north"},{"id":"nemotron-3-ultra-550b-a55b","type":"model","object":"model","display_name":"nemotron-3-ultra-550b-a55b (frontier)","description":"Large-scale reasoning and agentic intelligence for demanding workloads.","created":1733443200,"created_at":"2024-12-06T00:00:00.000Z","owned_by":"nvidia"},{"id":"liquid/lfm-2.5-2.6b","type":"model","object":"model","display_name":"liquid/lfm-2.5-2.6b (coding)","description":"Liquid LFM2.5-2.6B is a compact, 2.6-billion-parameter dense reasoning model developed by Liquid AI specifically built for on-device and agentic workloads.","created":1793232000,"created_at":"2026-10-29T00:00:00.000Z","owned_by":"liquid"},{"id":"gpt-6-luna","type":"model","object":"model","display_name":"gpt-6-luna (flagship)","description":"Advanced Luna intelligence with 1.05M-1.1M token context window, high precision reasoning, deep agentic coding, and long context comprehension.","created":1735689600,"created_at":"2025-01-01T00:00:00.000Z","owned_by":"openai"},{"id":"gpt-oss-120b","type":"model","object":"model","display_name":"gpt-oss-120b (fast)","description":"Open-weight 120B general-purpose model.","created":1735689600,"created_at":"2025-01-01T00:00:00.000Z","owned_by":"openai"}],"has_more":false,"first_id":"deepseek-v4-pro","last_id":"gpt-oss-120b"};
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
  if (!entry) {
    modelsCache = { data: FALLBACK_MODELS, at: Date.now() };
    return FALLBACK_MODELS;
  }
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
    modelsCache = { data: FALLBACK_MODELS, at: Date.now() };
    return FALLBACK_MODELS;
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
var adminSessions = /* @__PURE__ */ new Map();
var adminLoginAttempts = /* @__PURE__ */ new Map();
function adminClientIp(req) {
  const cf = req.headers["cf-connecting-ip"];
  if (cf) return String(cf).trim();
  const xff = req.headers["x-forwarded-for"];
  if (xff) return String(xff).split(",")[0].trim();
  return req.socket && req.socket.remoteAddress || "unknown";
}
__name(adminClientIp, "adminClientIp");
function adminSessionToken(req) {
  const raw = req.headers.cookie || "";
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    if (part.slice(0, idx).trim() !== "vk_admin_session") continue;
    try {
      return decodeURIComponent(part.slice(idx + 1).trim());
    } catch {
      return "";
    }
  }
  return "";
}
__name(adminSessionToken, "adminSessionToken");
function adminSessionValid(req) {
  const token = adminSessionToken(req);
  if (!token) return false;
  const expires = adminSessions.get(token);
  if (!expires) return false;
  if (expires <= Date.now()) {
    adminSessions.delete(token);
    return false;
  }
  return true;
}
__name(adminSessionValid, "adminSessionValid");
function adminSessionCreate(req, res) {
  const token = import_node_crypto.default.randomBytes(32).toString("hex");
  adminSessions.set(token, Date.now() + 12 * 60 * 60 * 1e3);
  if (adminSessions.size > 200) {
    for (const [key, expires] of adminSessions) if (expires <= Date.now()) adminSessions.delete(key);
  }
  const secure = req.headers["x-forwarded-proto"] === "https" || req.socket && req.socket.encrypted ? "; Secure" : "";
  res.setHeader("Set-Cookie", `vk_admin_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=43200${secure}`);
  return token;
}
__name(adminSessionCreate, "adminSessionCreate");
function adminLoginAllowed(req) {
  const ip = adminClientIp(req);
  const now = Date.now();
  const windowMs = 15 * 60 * 1e3;
  const max = 10;
  const attempts = (adminLoginAttempts.get(ip) || []).filter((t) => now - t < windowMs);
  if (attempts.length >= max) {
    adminLoginAttempts.set(ip, attempts);
    return false;
  }
  attempts.push(now);
  adminLoginAttempts.set(ip, attempts);
  if (adminLoginAttempts.size > 1e3) {
    for (const [key, times] of adminLoginAttempts) {
      if (!times.some((t) => now - t < windowMs)) adminLoginAttempts.delete(key);
    }
  }
  return true;
}
__name(adminLoginAllowed, "adminLoginAllowed");
function timingSafeEqualText(a, b) {
  const left = Buffer.from(String(a || ""));
  const right = Buffer.from(String(b || ""));
  return left.length === right.length && import_node_crypto.default.timingSafeEqual(left, right);
}
__name(timingSafeEqualText, "timingSafeEqualText");
function adminAuth(req) {
  if (adminSessionValid(req)) return true;
  const pw = ensureAdminPassword();
  const user = process.env.VOKE_ADMIN_USER || "v1ncz";
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!pw || !token) return false;
  const expires = adminSessions.get(token);
  if (expires && expires > Date.now()) return true;
  return timingSafeEqualText(token, pw) || timingSafeEqualText(token, `${user}:${pw}`);
}
__name(adminAuth, "adminAuth");
var ADMIN_ROUTES = [
  ["/admin/api/session", "GET", (req, res) => sendJson2(res, 200, { ok: true })],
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
        burned: !!k.burned,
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
      return sendJson2(res, 400, { error: "Informe uma API key válida." });
    }
    const keys = loadStore();
    if (keys.some((entry) => entry.key === key)) return sendJson2(res, 409, { error: "Esta credencial já está cadastrada." });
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
    if (remaining.length === keys.length) return sendJson2(res, 404, { error: "Credencial não encontrada." });
    saveStore(remaining);
    modelsCache = { data: null, at: 0 };
    pushEvent({ type: "account_removed" });
    sendJson2(res, 200, { ok: true });
  }],
  ["/admin/api/accounts/:email/refresh", "POST", async (req, res) => {
    const keys = loadStore();
    const entry = keys.find((k) => k.email === req.params.email);
    if (!entry) return sendJson2(res, 404, { error: "Conta não encontrada." });
    delete entry.burned;
    try {
      await refreshKey(entry);
      saveStore(keys);
      pushEvent({ type: "refresh_ok", email: entry.email, key: entry.key, expires_at: entry.expires_at });
      sendJson2(res, 200, { ok: true, email: entry.email, expires_at: entry.expires_at });
    } catch (e) {
      if (/trial_expired/.test(String(e.message || e))) {
        entry.burned = true;
        saveStore(keys);
      }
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
    if (provisioning) return sendJson2(res, 409, { error: "Já há uma operação de contas em andamento." });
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
  ["/admin/api/users", "GET", (req, res) => sendJson2(res, 200, publicUsers.map((u) => ({ id: u.id, email: u.email, created: u.created, banned: !!u.banned, keys: (u.keys || []).length, last_seen: u.last_seen || null, online: !!(u.last_seen && Date.now() - u.last_seen < 3e5), today_req: daySum(u, 0).req, today_tokens: daySum(u, 0).tok, total_req: (u.usage && u.usage.total_req) || 0, by_model: u.by_model || {}, last_model: u.last_model || null })) )],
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
  ["/admin/api/farm/status", "GET", (req, res) => {    const entries = loadStore().map((k) => {
      const exp = parseExpiry(k.expires_at);
      return { email: k.email, key_id: k.key_id || null, has_key: !!k.key, expires_at: k.expires_at || null, seconds_left: exp == null ? null : Math.max(0, Math.floor(exp - Date.now() / 1e3)), renew_in_seconds: exp == null ? null : Math.max(0, Math.floor(exp - Date.now() / 1e3 - RENEW_AHEAD)), dead: !!k.dead, fail_count: k.fail_count || 0, last_error: k.last_error || null };
    });
    sendJson2(res, 200, { keeper_enabled: keeperEnabled(), renew_ahead_min: Math.round(RENEW_AHEAD / 60), min_alive: Number(process.env.VOKE_MIN_ALIVE || 3), last_cycle_at: keeperState.lastCycleAt, last_renewal_at: keeperState.lastRenewalAt, accounts: entries });
  }],
  ["/admin/api/usage/models", "GET", (req, res) => sendJson2(res, 200, Object.entries(modelUsage).map(([model, v]) => ({ model, requests: v.requests })).sort((a, b) => b.requests - a.requests))],
  ["/admin/api/models", "GET", async (req, res) => {
    try { sendJson2(res, 200, await getModels()); }
    catch (e) { sendJson2(res, 502, { error: { message: e.message, type: "upstream_error" } }); }
  }],
  ["/admin/api/model-access", "GET", (req, res) => sendJson2(res, 200, loadModelAccess())],
  ["/admin/api/model-access", "POST", async (req, res) => {
    try {
      const body = JSON.parse(await readBody2(req) || "{}");
      const allowed = Array.isArray(body.allowed)
        ? [...new Set(body.allowed.map((id) => String(id).trim()).filter(Boolean))]
        : null;
      saveModelAccess({ allowed });
      gistSchedulePush();
      sendJson2(res, 200, { ok: true, allowed });
    } catch (e) {
      sendJson2(res, 400, { error: { message: String(e.message || e), type: "invalid_request_error" } });
    }
  }],
  ["/admin/api/admin-keys", "GET", (req, res) => sendJson2(res, 200, loadAdminKeys())],
  ["/admin/api/admin-keys", "POST", async (req, res) => {
    try {
      const body = JSON.parse(await readBody2(req) || "{}");
      const name = String(body.name || "").trim().slice(0, 120) || "Admin";
      const entry = { id: "ak_" + import_node_crypto.default.randomBytes(6).toString("hex"), name, key: newAdminKey(), created: Date.now() };
      const list = loadAdminKeys();
      list.push(entry);
      saveAdminKeys(list);
      gistSchedulePush();
      sendJson2(res, 201, entry);
    } catch (e) {
      sendJson2(res, 400, { error: { message: String(e.message || e), type: "invalid_request_error" } });
    }
  }],
  ["/admin/api/admin-keys/:id", "DELETE", (req, res) => {
    const list = loadAdminKeys();
    const index = list.findIndex((k) => k.id === req.params.id);
    if (index === -1) return sendJson2(res, 404, { error: { message: "chave não encontrada", type: "not_found" } });
    list.splice(index, 1);
    saveAdminKeys(list);
    gistSchedulePush();
    sendJson2(res, 200, { ok: true });
  }],
  ["/admin/api/keys/reveal", "GET", async (req, res) => {
    sendJson2(res, 410, { error: "A credencial não pode mais ser revelada." });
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

// src/public_status.mjs
var STATUS_WINDOW_MS = 15 * 60 * 1000;
var STATUS_TICKS = 45;
var STATUS_TEST_LIMIT = 8;
var STATUS_TEST_COOLDOWN_MS = 4000;
var statusLocalCalls = [];
var statusTelemetryCache = { data: null, at: 0, failedAt: 0, pending: null };
var statusTestBuckets = new Map();
var statusTestCooldowns = new Map();
function recordStatusCall(model, status, latencyMs, tokens) {
  if (!model) return;
  const now = Date.now();
  statusLocalCalls.push({
    model: String(model),
    status: Number(status) || 0,
    latency_ms: Math.max(0, Math.round(Number(latencyMs) || 0)),
    tokens: Math.max(0, Number(tokens) || 0),
    t: now
  });
  const cut = now - STATUS_WINDOW_MS;
  while (statusLocalCalls.length && statusLocalCalls[0].t < cut) statusLocalCalls.shift();
  if (statusLocalCalls.length > 4000) statusLocalCalls.splice(0, statusLocalCalls.length - 4000);
}
__name(recordStatusCall, "recordStatusCall");
async function probeStatusModel(model) {
  const started = Date.now();
  let lastStatus = 502;
  let lastError = "O modelo não respondeu.";
  let tokens = 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    const entry = ring.next();
    if (!entry) {
      lastStatus = 503;
      lastError = "Nenhuma credencial disponível no servidor.";
      break;
    }
    ring.markRequest();
    if (!modelUsage[model]) modelUsage[model] = { requests: 0 };
    modelUsage[model].requests++;
    try {
      const r = await cfFetch(UPSTREAM + "/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${entry.key}`, "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: "Responda apenas com a palavra: ok" }],
          max_tokens: 128,
          temperature: 0,
          stream: false
        }),
        signal: AbortSignal.timeout(30000)
      });
      const text = await r.text();
      let body = null;
      try { body = JSON.parse(text); } catch {}
      if (r.status === 200 && body && !body.error) {
        const content = String(body?.choices?.[0]?.message?.content ?? body?.choices?.[0]?.text ?? "").replace(/\s+/g, " ").trim();
        tokens = Number(body?.usage?.total_tokens) || 0;
        const latency = Date.now() - started;
        recordStatusCall(model, 200, latency, tokens);
        return { ok: true, status: 200, latency_ms: latency, tokens, reply: content.slice(0, 200) || "(resposta vazia)" };
      }
      lastStatus = r.status === 200 ? 502 : r.status;
      lastError = scrubUpstreamIdentity(extractUpstreamMessage(text) || String(body?.error?.message || "") || `HTTP ${r.status}`);
      if (r.status === 429) {
        ring.penalize(entry.key, 30);
        await sleep(900);
        continue;
      }
      if (r.status >= 500) {
        ring.markError();
        ring.markFailover();
        ring.penalize(entry.key, 15);
        await sleep(900);
        continue;
      }
      if (r.status === 401 || r.status === 403) {
        ring.markError();
        if (/invalid|unauthor|api key|token|expired|revoked|deleted/i.test(lastError)) ring.kill(entry.key);
        else ring.penalize(entry.key, 30);
        await sleep(600);
        continue;
      }
      break;
    } catch (e) {
      ring.markError();
      ring.markFailover();
      ring.penalize(entry.key, 10);
      lastStatus = 502;
      lastError = scrubUpstreamIdentity(String(e?.cause?.code || e?.message || e));
      await sleep(900);
    }
  }
  const latency = Date.now() - started;
  recordStatusCall(model, lastStatus, latency, tokens);
  return { ok: false, status: lastStatus, latency_ms: latency, tokens, error: lastError };
}
__name(probeStatusModel, "probeStatusModel");
function statusTestHandler(req, res) {
  const user = publicAuthUser(req);
  if (!user) return sendJson2(res, 401, { error: "Faça login para testar modelos." });
  return readBody2(req).then(async (raw) => {
    let body;
    try {
      body = JSON.parse(raw || "{}");
    } catch {
      return sendJson2(res, 400, { error: "corpo inválido." });
    }
    const model = String(body.model || "").trim();
    if (!model || model.length > 200) return sendJson2(res, 400, { error: "Modelo inválido." });
    const access = loadModelAccess();
    if (Array.isArray(access.allowed) && !access.allowed.includes(model)) {
      return sendJson2(res, 403, { error: "Modelo não liberado pelo administrador." });
    }
    const catalog = modelsCache.data;
    if (catalog && Array.isArray(catalog.data) && !catalog.data.some((m) => String(m.id) === model)) {
      return sendJson2(res, 404, { error: "Modelo não encontrado no catálogo." });
    }
    const now = Date.now();
    for (const [id, list] of statusTestBuckets) {
      const recent = list.filter((t) => now - t < 60000);
      if (recent.length) statusTestBuckets.set(id, recent);
      else statusTestBuckets.delete(id);
    }
    for (const [id, until] of statusTestCooldowns) {
      if (until <= now) statusTestCooldowns.delete(id);
    }
    const bucket = statusTestBuckets.get(user.id) || [];
    if (bucket.length >= STATUS_TEST_LIMIT) {
      return sendJson2(res, 429, { error: "Muitos testes em pouco tempo; aguarde um instante." });
    }
    const cooldown = statusTestCooldowns.get(model) || 0;
    if (cooldown > now) {
      return sendJson2(res, 429, { error: `Aguarde ${Math.ceil((cooldown - now) / 1000)}s para testar este modelo novamente.` });
    }
    bucket.push(now);
    statusTestBuckets.set(user.id, bucket);
    statusTestCooldowns.set(model, now + STATUS_TEST_COOLDOWN_MS);
    const result = await probeStatusModel(model);
    sendJson2(res, 200, result);
  }).catch((e) => sendJson2(res, 500, { error: String(e.message || e) }));
}
__name(statusTestHandler, "statusTestHandler");
function parseStatusTime(value) {
  const ts = Date.parse(value);
  return Number.isFinite(ts) ? ts : Number.NaN;
}
__name(parseStatusTime, "parseStatusTime");
function statusTicksFrom(calls) {
  const recent = (calls || []).slice(-STATUS_TICKS);
  const ticks = new Array(STATUS_TICKS - recent.length).fill(0);
  for (const call of recent) {
    const status = Number(call.status) || 0;
    ticks.push(status === 499 ? 3 : status >= 400 ? 2 : 1);
  }
  return ticks;
}
__name(statusTicksFrom, "statusTicksFrom");
function localStatusFor(model, now) {
  const cut = now - STATUS_WINDOW_MS;
  const calls = statusLocalCalls.filter((call) => call.model === model && call.t >= cut);
  if (!calls.length) return null;
  let judged = 0;
  let failures = 0;
  let aborts = 0;
  let latencySum = 0;
  let latencyCount = 0;
  let tokens = 0;
  let lastSeen = 0;
  for (const call of calls) {
    lastSeen = Math.max(lastSeen, call.t);
    tokens += call.tokens || 0;
    if (call.status === 499) {
      aborts++;
      continue;
    }
    judged++;
    if (!call.status || call.status >= 400) failures++;
    if (call.latency_ms > 0) {
      latencySum += call.latency_ms;
      latencyCount++;
    }
  }
  const successRate = judged ? ((judged - failures) / judged) * 100 : null;
  const failureRate = judged ? failures / judged : 0;
  return {
    status: successRate == null ? "unknown" : failureRate >= 0.5 ? "down" : failureRate > 0.1 ? "degraded" : "operational",
    requests: calls.length,
    failures,
    aborts,
    success_rate: successRate,
    avg_latency_ms: latencyCount ? Math.round(latencySum / latencyCount) : null,
    tokens,
    last_seen_at: lastSeen ? new Date(lastSeen).toISOString() : null,
    ticks: statusTicksFrom(calls)
  };
}
__name(localStatusFor, "localStatusFor");
function upstreamStatusFor(telemetry, model, now) {
  const health = telemetry && telemetry.modelHealth && telemetry.modelHealth[model];
  if (!health || !Number(health.recentRequests)) return null;
  const cut = now - STATUS_WINDOW_MS;
  const calls = (telemetry.recentCalls || [])
    .filter((call) => call && call.model === model && parseStatusTime(call.time) >= cut)
    .reverse();
  const requests = Number(health.recentRequests) || 0;
  const aborts = Number(health.recentAborts) || 0;
  const failures = Number(health.recentFailures) || 0;
  const judged = Math.max(0, requests - aborts);
  const successRate = judged ? Math.max(0, Math.min(100, ((judged - failures) / judged) * 100)) : null;
  let tokens = 0;
  let latencySum = 0;
  let latencyCount = 0;
  for (const call of calls) {
    tokens += Number(call.total_tokens) || 0;
    const match = String(call.latency || "").match(/(\d+)/);
    if (match) {
      latencySum += Number(match[1]);
      latencyCount++;
    }
  }
  const latency = Number(health.avgLatencyMs);
  return {
    status: ["operational", "degraded", "down"].includes(health.status) ? health.status : successRate == null ? "unknown" : "operational",
    requests,
    failures,
    aborts,
    success_rate: successRate,
    avg_latency_ms: Number.isFinite(latency) && latency > 0 ? Math.round(latency) : latencyCount ? Math.round(latencySum / latencyCount) : null,
    tokens,
    last_seen_at: health.lastSeenAt || null,
    ticks: statusTicksFrom(calls)
  };
}
__name(upstreamStatusFor, "upstreamStatusFor");
async function getUpstreamTelemetry() {
  const now = Date.now();
  if (statusTelemetryCache.data && now - statusTelemetryCache.at < 6e4) return statusTelemetryCache.data;
  if (statusTelemetryCache.failedAt && now - statusTelemetryCache.failedAt < 9e4) return statusTelemetryCache.data;
  if (statusTelemetryCache.pending) return statusTelemetryCache.pending;
  statusTelemetryCache.pending = (async () => {
    try {
      const out = await cfjfetch(UPSTREAM + "/api/v1/telemetry", { signal: AbortSignal.timeout(15000) });
      if (out.status === 200 && out.body && typeof out.body === "object" && (out.body.modelHealth || out.body.modelStats)) {
        statusTelemetryCache.data = out.body;
        statusTelemetryCache.at = Date.now();
        return out.body;
      }
      statusTelemetryCache.failedAt = Date.now();
    } catch {
      statusTelemetryCache.failedAt = Date.now();
    } finally {
      statusTelemetryCache.pending = null;
    }
    return statusTelemetryCache.data;
  })();
  return statusTelemetryCache.pending;
}
__name(getUpstreamTelemetry, "getUpstreamTelemetry");
async function publicStatusSnapshot() {
  const now = Date.now();
  const access = loadModelAccess();
  const allowedSet = Array.isArray(access.allowed) ? new Set(access.allowed) : null;
  let catalog = modelsCache.data;
  if (!catalog && ring.alive().length) {
    try {
      catalog = await getModels();
    } catch {
    }
  }
  const telemetry = await getUpstreamTelemetry();
  const ids = [];
  if (catalog && Array.isArray(catalog.data)) {
    for (const model of catalog.data) if (model && model.id) ids.push(String(model.id));
  }
  if (!ids.length) {
    for (const id of Object.keys(telemetry && telemetry.modelHealth || {})) ids.push(String(id));
    for (const id of Object.keys(telemetry && telemetry.modelStats || {})) ids.push(String(id));
    const cut = now - STATUS_WINDOW_MS;
    for (const call of statusLocalCalls) if (call.t >= cut) ids.push(call.model);
  }
  const uniqueIds = [...new Set(ids)].filter((id) => !allowedSet || allowedSet.has(id));
  const models = uniqueIds.map((id) => {
    const local = localStatusFor(id, now);
    const upstream = upstreamStatusFor(telemetry, id, now);
    const chosen = local && (local.requests >= 3 || !upstream) ? local : upstream;
    return {
      id,
      status: chosen ? chosen.status : "unknown",
      requests: chosen ? chosen.requests : 0,
      failures: chosen ? chosen.failures : 0,
      aborts: chosen ? chosen.aborts : 0,
      success_rate: chosen ? chosen.success_rate : null,
      avg_latency_ms: chosen ? chosen.avg_latency_ms : null,
      tokens: chosen ? chosen.tokens : 0,
      last_seen_at: chosen ? chosen.last_seen_at : null,
      ticks: chosen ? chosen.ticks : statusTicksFrom([])
    };
  });
  const counts = { operational: 0, degraded: 0, down: 0, unknown: 0 };
  let requests = 0;
  let failures = 0;
  let aborts = 0;
  let tokens = 0;
  let latencyWeighted = 0;
  let latencyWeight = 0;
  for (const model of models) {
    counts[model.status] = (counts[model.status] || 0) + 1;
    requests += model.requests || 0;
    failures += model.failures || 0;
    aborts += model.aborts || 0;
    tokens += model.tokens || 0;
    if (model.avg_latency_ms && model.requests) {
      latencyWeighted += model.avg_latency_ms * model.requests;
      latencyWeight += model.requests;
    }
  }
  const withData = models.length - counts.unknown;
  const judged = Math.max(0, requests - aborts);
  const successRate = judged ? Math.max(0, Math.min(100, ((judged - failures) / judged) * 100)) : null;
  const overall = !withData ? "unknown" : counts.down >= withData ? "outage" : counts.down + counts.degraded > 0 ? "degraded" : "operational";
  return {
    ok: true,
    overall,
    generated_at: new Date(now).toISOString(),
    uptime_s: Math.round((now - bootAt) / 1e3),
    summary: {
      models: models.length,
      with_data: withData,
      requests,
      success_rate: successRate == null ? null : Math.round(successRate * 10) / 10,
      avg_latency_ms: latencyWeight ? Math.round(latencyWeighted / latencyWeight) : null,
      tokens
    },
    models
  };
}
__name(publicStatusSnapshot, "publicStatusSnapshot");
function statusPublicHandler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!publicAuthUser(req)) return sendJson2(res, 401, { error: "Faça login para acessar o status dos modelos." });
  return publicStatusSnapshot()
    .then((data) => sendJson2(res, 200, data))
    .catch((e) => sendJson2(res, 500, { error: { message: scrubUpstreamIdentity(String(e && e.message || e)), type: "internal" } }));
}
__name(statusPublicHandler, "statusPublicHandler");

var server = import_node_http.default.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  req.query = Object.fromEntries(url.searchParams);
  const route = url.pathname;
  if (route.startsWith("/v1/") && route !== "/v1/models") {
    const started = Date.now();
    // Correlate edge and origin events without logging request bodies or credentials.
    const incomingRay = String(req.headers["cf-ray"] || "");
    const edgeRay = /^[a-f0-9]{8,32}(?:-[a-z0-9]{2,8})?$/i.test(incomingRay) ? incomingRay : null;
    const traceId = import_node_crypto.default.randomUUID();
    res.setHeader("X-Voke-Request-Id", traceId);
    if (edgeRay) log(`api ingress trace=${traceId} cf_ray=${edgeRay}`);
    res.once("finish", () => {
      const duration = Date.now() - started;
      if (edgeRay) log(`api finish trace=${traceId} cf_ray=${edgeRay} status=${res.statusCode} duration_ms=${duration}`);
      pushEvent({ type: "request", method: req.method, path: route, status: res.statusCode, duration_ms: duration });
      if (req.__model) recordStatusCall(req.__model, res.statusCode, duration, req.__publicUsage && req.__publicUsage.total_tokens);
      if (req.__publicUser) {
        const usage = req.__publicUsage || (req.__publicStream && res.statusCode === 200
          ? { prompt_tokens: 0, completion_tokens: Math.max(0, Math.floor((res.bytesSent || req.__streamBytes || 0) / 4)) }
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
      const adminKey = findAdminKey(suppliedKey);
      let owner = adminKey ? null : suppliedKey ? publicByKey.get(suppliedKey) : null;
      if (!owner && !adminKey && STATE_SECRET && suppliedKey.startsWith("vk_live_")) {
        const uid = verifyStateKey(suppliedKey);
        if (uid) {
          owner = publicUsers.find((u) => u.id === uid) || { id: uid, email: "(conta restabelecida)", keys: [], usage: { total_req: 0, total_tok: 0, days: {}, hours: {} } };
        }
      }
      if (adminKey) {
        req.__adminKey = adminKey;
      } else if (owner) {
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
          return sendJson2(res, 401, { error: { message: "Credencial local inválida.", type: "authentication_error" } });
        }
      } else if (process.env.VOKE_PUBLIC === "1" && !isCatalog && !adminAuth(req)) {
        return sendJson2(res, 401, { error: { message: "Use sua própria API key nesta rota.", type: "authentication_error", code: "missing_public_key" } });
      }
    }
    if (route === "/v1/models" || route === "/models") {
      try {
        const catalog = await getModels();
        return sendJson2(res, 200, req.__adminKey || adminAuth(req) ? sanitizeModelsPayload(catalog) : filterModelsForPublic(catalog));
      } catch (e) { return sendJson2(res, 502, { error: { message: e.message, type: "upstream_error" } }); }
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
      if (route === "/api/public/status" && req.method === "GET") return statusPublicHandler(req, res);
      if (route === "/api/public/status/test" && req.method === "POST") return statusTestHandler(req, res);
      if (route === "/api/public/models" && req.method === "GET") return modelsPublicHandler(req, res);
      if (route === "/api/public/me" && req.method === "GET") return meHandler(req, res);
      if (route === "/api/public/me" && req.method === "DELETE") return deleteAccountHandler(req, res);
      if (route === "/api/public/keys" && req.method === "POST") return newKeyHandler(req, res);
      if (route === "/api/public/usage" && req.method === "GET") return usageHandler(req, res);
      if (route.startsWith("/api/public/keys/") && req.method === "DELETE") {
        req.params = { id: decodeURIComponent(route.slice("/api/public/keys/".length)) };
        return deleteKeyHandler(req, res);
      }
      return sendJson2(res, 404, { error: "rota não suportada." });
    }
    if (route === "/admin/api/auth" && req.method === "POST") {
      if (!adminLoginAllowed(req)) return sendJson2(res, 429, { ok: false, error: "muitas tentativas" });
      let body = {};
      try {
        body = JSON.parse(await readBody2(req) || "{}");
      } catch {
        return sendJson2(res, 400, { ok: false });
      }
      const adminPassword = ensureAdminPassword();
      const adminUser = process.env.VOKE_ADMIN_USER || "v1ncz";
      const userOk = !body.user || body.user === adminUser;
      const passOk = Boolean(adminPassword) && userOk && timingSafeEqualText(body.password, adminPassword);
      if (!passOk) return sendJson2(res, 401, { ok: false });
      adminLoginAttempts.delete(adminClientIp(req));
      const token = adminSessionCreate(req, res);
      return sendJson2(res, 200, { ok: true, token });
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
    if (route === "/voke-logo.png") {
      try {
        const logoPath = import_node_path3.default.join(import_node_path3.default.dirname(PUBLIC_HTML), "voke-logo.png");
        res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" });
        return res.end(import_node_fs3.default.readFileSync(logoPath));
      } catch {
        return sendJson2(res, 404, { error: { message: "logo não encontrado.", type: "not_found" } });
      }
    }
    if (route === "/landing" || route === "/landing/") {
      try {
        const html = import_node_fs3.default.readFileSync(import_node_path3.default.join(ROOT, "prism-layout", "index.html"));
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
        return res.end(html);
      } catch {
        return sendJson2(res, 404, { error: { message: "landing não encontrada.", type: "not_found" } });
      }
    }
    if (route.startsWith("/landing/")) {
      const rel = decodeURIComponent(route.slice("/landing/".length));
      if (!rel || rel.includes("..") || rel.includes("\\")) return sendJson2(res, 400, { error: { message: "asset inválido.", type: "bad_request" } });
      const landingFile = import_node_path3.default.join(ROOT, "prism-layout", rel);
      if (!import_node_fs3.default.existsSync(landingFile) || !import_node_fs3.default.statSync(landingFile).isFile()) return sendJson2(res, 404, { error: { message: "asset não encontrado.", type: "not_found" } });
      const landingTypes = { ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
      res.writeHead(200, { "Content-Type": landingTypes[import_node_path3.default.extname(landingFile).toLowerCase()] || "application/octet-stream", "Cache-Control": "public, max-age=3600" });
      return res.end(import_node_fs3.default.readFileSync(landingFile));
    }
    if (route === "/" || route === "/playground" || route === "/playground/") {
      try {
        const html = import_node_fs3.default.readFileSync(PUBLIC_HTML);
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
        return res.end(html);
      } catch {
        return sendJson2(res, 404, { error: { message: "site não encontrado.", type: "not_found" } });
      }
    }
    if (route === "/status" || route === "/status/") {
      res.writeHead(302, { Location: "/#/status", "Cache-Control": "no-store" });
      return res.end();
    }
    if (route === ADMIN_PATH || route === ADMIN_PATH + "/") {
      let htmlPath = ADMIN_HTML;
      if (!import_node_fs3.default.existsSync(htmlPath)) htmlPath = ADMIN_HTML_FALLBACK;
      if (process.env.VOKE_PUBLIC === "1" && !adminSessionValid(req)) {
        const loginPath = import_node_path3.default.join(import_node_path3.default.dirname(htmlPath), "login.html");
        if (!import_node_fs3.default.existsSync(loginPath)) return sendJson2(res, 401, { error: "senha do painel" });
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        return res.end(import_node_fs3.default.readFileSync(loginPath));
      }
      const html = import_node_fs3.default.readFileSync(htmlPath);
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      return res.end(html);
    }
    if (route === "/diag/upstream") {
      if (!adminAuth(req)) return sendJson2(res, 401, { error: "senha do painel" });
      const results = {};
      try {
        const raw = await fetch("https://www.vokeapi.com/", { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(2e4) });
        const rawText = await raw.text();
        results.raw = { status: raw.status, cf_ray: raw.headers.get("cf-ray"), snippet: rawText.replace(/\s+/g, " ").slice(0, 90) };
      } catch (e) {
        results.raw = { error: String(e.message || e).slice(0, 120) };
      }
      results.tunnel_url = await getCfTunnelUrl(true);
      if (results.tunnel_url) {
        for (const path of ["/api/v1/user/keys", "/"]) {
          try {
            const out = await cfTunnelFetch("https://www.vokeapi.com" + path, { headers: { Accept: "application/json" }, timeoutMs: 3e4 });
            results["tunnel" + path] = { status: out.status, ctype: out.headers["content-type"] || null, snippet: out.text.replace(/\s+/g, " ").slice(0, 120) };
          } catch (e) {
            results["tunnel" + path] = { error: String(e.message || e).slice(0, 140) };
          }
        }
      }
      results.solver = { stage: cfSolverState.stage, relayed: cfSolverState.relayed, solves: cfSolverState.solves, tunnel_error: cfTunnelState.last_error };
      return sendJson2(res, 200, { results });
    }
    if (route === "/health") {
      const publicView = {
        status: "ok",
        service: "VokeProxy"
      };
      if (!adminAuth(req)) return sendJson2(res, 200, publicView);
      const farm = loadStore();
      const nowS = Date.now() / 1e3;
      const summarize = (k) => {
        const e = parseExpiry(k.expires_at);
        return {
          email: (k.email || "").replace(/^(.{2})[^@]*(@.*)?$/, "$1***$2"),
          has_key: !!k.key,
          burned: !!k.burned,
          dead: !!k.dead,
          fail_count: k.fail_count || 0,
          expires_in_s: e == null ? null : Math.max(0, Math.round(e - nowS)),
          last_error: scrubUpstreamIdentity((k.last_error || "").slice(0, 140)) || null
        };
      };
      return sendJson2(res, 200, {
        ...publicView,
        keys_alive: ring.alive().length,
        uptime_s: Math.round((Date.now() - bootAt) / 1e3),
        keeper: {
          enabled: keeperEnabled(),
          min_alive: MIN_ALIVE,
          last_cycle_at: keeperState.lastCycleAt || null,
          last_renewal_at: keeperState.lastRenewalAt || null,
          last_provision_at: keeperState.lastProvisionAt || null,
          last_provision_error: keeperState.lastProvisionError || null,
          backoff_until: keeperState.provisionBackoffUntil > Date.now() ? keeperState.provisionBackoffUntil : null
        },
        cf_solver: {
          has_clearance: !!cfClearance,
          clearance_age_s: cfClearance ? Math.round((Date.now() - cfClearance.at) / 1e3) : null,
          last_attempt_at: cfSolverState.lastAttemptAt || null,
          last_ok_at: cfSolverState.lastOkAt || null,
          last_error: cfSolverState.lastError,
          stage: cfSolverState.stage || null,
          last_title: cfSolverState.lastTitle || null,
          last_url: cfSolverState.lastUrl || null,
          solves: cfSolverState.solves,
          tunnel_url: cfTunnelUrl,
          tunnel_last_ok_at: cfTunnelState.last_ok_at || null,
          tunnel_last_error: cfTunnelState.last_error
        },
        farm: { stored: farm.length, entries: farm.slice(0, 20).map(summarize) },
        state_backup: { configured: !!GIST_TOKEN, restored: gistRestored, last_push_at: gistLastPushAt || null, last_error: gistLastError }
      });
    }
    if (route.startsWith("/assets/")) {
      const assetName = decodeURIComponent(route.slice("/assets/".length));
      if (!assetName || assetName.includes("..") || assetName.includes("\\") || assetName.includes("/")) {
        return sendJson2(res, 400, { error: { message: "asset inválido.", type: "bad_request" } });
      }
      const assetPath = import_node_path3.default.join(ROOT, "assets", assetName);
      if (!import_node_fs3.default.existsSync(assetPath)) return sendJson2(res, 404, { error: { message: "asset não encontrado.", type: "not_found" } });
      const contentType = assetName.endsWith(".glb") ? "model/gltf-binary" : "application/octet-stream";
      res.writeHead(200, { "Content-Type": contentType, "Cache-Control": "public, max-age=3600" });
      return res.end(import_node_fs3.default.readFileSync(assetPath));
    }
    sendJson2(res, 404, { error: { message: `rota desconhecida: ${route}`, type: "not_found" } });
  } catch (e) {
    ring.markError();
    if (!res.headersSent) sendJson2(res, e.statusCode || 500, { error: { message: scrubUpstreamIdentity(String(e.message || e)), type: "internal" } });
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
  await gistRestore();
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
  if (keeperEnabled()) {
    keepFarmFed(ring, MIN_ALIVE, pushEvent).catch((e) => log(`keeper parou: ${e.message}`));
    log(`keeper de farm ativo (min_alive=${MIN_ALIVE})`);
  } else {
    log("provisionamento e renovacao automatica desativados; importe suas credenciais pelo painel");
  }
  if (!process.env.VOKE_CLIENT_API_KEY) {
    log("AVISO: VOKE_CLIENT_API_KEY não definida.");
  }
  if (process.env.VOKE_PUBLIC === "1") log("modo público ativado.");
});
