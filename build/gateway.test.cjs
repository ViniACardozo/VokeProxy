const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const http = require("node:http");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { performance } = require("node:perf_hooks");
const { setTimeout: delay } = require("node:timers/promises");

const payload = {
  model: "local-mock-model",
  messages: [{ role: "user", content: "local test only" }],
  stream: false
};
const reply = { choices: [{ message: { role: "assistant", content: "mock success" } }] };

async function listen(server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server.address().port;
}

async function close(server) {
  const closed = new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  });
  server.closeAllConnections();
  await closed;
}

function json(res, status, body, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json", ...headers });
  res.end(JSON.stringify(body));
}

async function fixture(t, respond, { keyCount = 3, timeoutMs = 2000 } = {}) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "VokeProxy gateway test "));
  const keys = Array.from({ length: keyCount }, (_, index) => `fake-local-only-key-${index + 1}`);
  const calls = [];
  let child;
  let childClosed;
  let upstream;
  let output = "";
  let spawnError;

  t.after(async () => {
    try {
      if (child) {
        if (child.exitCode === null && child.signalCode === null) child.kill();
        await childClosed;
      }
    } finally {
      try {
        if (upstream?.listening) await close(upstream);
      } finally {
        await fs.rm(directory, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      }
    }
  });

  const data = path.join(directory, "data");
  const keysFile = path.join(directory, "fake-keys.json");
  await fs.mkdir(data);
  await fs.writeFile(keysFile, JSON.stringify(keys.map(key => ({ key }))));
  await fs.writeFile(path.join(data, "admin_secret.txt"), "fake-local-only-admin");

  upstream = http.createServer((req, res) => {
    const chunks = [];
    req.on("data", chunk => chunks.push(chunk));
    req.on("end", () => {
      const call = {
        method: req.method,
        url: req.url,
        authorization: req.headers.authorization,
        body: Buffer.concat(chunks).toString("utf8"),
        at: performance.now(),
        responseClosed: false
      };
      res.once("close", () => { call.responseClosed = true; });
      calls.push(call);
      respond(req, res, calls.length);
    });
  });
  const upstreamPort = await listen(upstream);
  const probe = http.createServer();
  const port = await listen(probe);
  await close(probe);
  const base = `http://127.0.0.1:${port}`;

  // Do not inherit real VOKE settings, Node preloads, or proxy configuration.
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => /^(systemroot|windir|path|temp|tmp)$/i.test(name)));
  Object.assign(env, {
    VOKE_DATA_DIR: data,
    VOKE_KEYS_FILE: keysFile,
    VOKE_FARM_KEEPER: "0",
    VOKE_BIND: "127.0.0.1",
    VOKE_PORT: String(port),
    VOKE_UPSTREAM_URL: `http://127.0.0.1:${upstreamPort}`,
    VOKE_UPSTREAM_TIMEOUT_MS: String(timeoutMs),
    VOKE_RETRY_WINDOW_MS: "10000",
    VOKE_CLIENT_API_KEY: "fake-local-only-client"
  });
  child = spawn(process.execPath, [path.resolve(__dirname, "../server.cjs")], {
    cwd: directory,
    env,
    windowsHide: true,
    stdio: ["ignore", "pipe", "pipe"]
  });
  childClosed = new Promise(resolve => child.once("close", resolve));
  child.on("error", error => { spawnError = error; });
  const capture = chunk => { output = (output + chunk).slice(-8000); };
  child.stdout.on("data", capture);
  child.stderr.on("data", capture);

  let ready = false;
  const deadline = performance.now() + 8000;
  while (performance.now() < deadline) {
    if (spawnError) throw spawnError;
    if (child.exitCode !== null || child.signalCode !== null) throw new Error(`Gateway exited: ${output}`);
    let response;
    try {
      response = await fetch(base + "/health", { signal: AbortSignal.timeout(500) });
    } catch {
      await delay(25);
      continue;
    }
    assert.equal(response.status, 200);
    assert.equal((await response.json()).keys_alive, keyCount, "must load only the temporary fake keys");
    ready = true;
    break;
  }
  assert.ok(ready, `Gateway readiness timed out: ${output}`);
  assert.equal(calls.length, 0, "startup and health checks must not contact upstream");

  return {
    calls,
    keys,
    async request(requestPayload = payload) {
      const response = await fetch(base + "/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: "Bearer fake-local-only-client", "Content-Type": "application/json" },
        body: JSON.stringify(requestPayload),
        signal: AbortSignal.timeout(30000)
      });
      const text = await response.text();
      let body;
      try { body = JSON.parse(text); } catch { body = text; }
      return { status: response.status, body };
    }
  };
}

function assertAttempts(calls, keys, count) {
  assert.equal(calls.length, count, "must make exactly the expected upstream attempts");
  assert.equal(calls[0].authorization, `Bearer ${keys[0]}`);
  assert.equal(new Set(calls.map(call => call.authorization)).size, count, "each retry must use a different credential");
  for (const call of calls) {
    assert.ok(keys.some(key => call.authorization === `Bearer ${key}`), "only fake credentials may reach the mock");
    assert.equal(call.method, "POST");
    assert.equal(call.url, "/v1/chat/completions");
    assert.deepEqual(JSON.parse(call.body), payload, "retries must preserve the non-stream request");
  }
}

test("5xx failures try other credentials and eventually succeed", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res, attempt) => {
    if (attempt < 3) return json(res, attempt === 1 ? 500 : 503, { error: "mock unavailable" });
    json(res, 200, reply);
  });
  assert.deepEqual(await gateway.request(), { status: 200, body: reply });
  assertAttempts(gateway.calls, gateway.keys, 3);
});

test("429 retries with another credential", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res, attempt) => {
    if (attempt === 1) return json(res, 429, { error: "mock rate limit" }, { "Retry-After": "60" });
    json(res, 200, reply);
  }, { keyCount: 2 });
  assert.deepEqual(await gateway.request(), { status: 200, body: reply });
  assertAttempts(gateway.calls, gateway.keys, 2);
});

test("streaming responses reuse the prefetched reader", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res) => {
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.end('data: {"choices":[{"delta":{"content":"mock stream"}}]}\\n\\ndata: [DONE]\\n\\n');
  }, { keyCount: 1 });
  const requestPayload = { ...payload, stream: true };
  const response = await gateway.request(requestPayload);
  assert.equal(response.status, 200);
  assert.match(response.body, /mock stream/);
  assert.match(response.body, /\[DONE\]/);
  assert.equal(gateway.calls.length, 1);
  assert.deepEqual(JSON.parse(gateway.calls[0].body), requestPayload);
});

test("upstream stream read errors in the initial SSE event fail over to another credential", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res, attempt) => {
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    if (attempt === 1) {
      return res.end('data: {"error":{"message":"Upstream response stream was interrupted","type":"upstream_error","code":"upstream_stream_read_error"}}\n\n');
    }
    res.end('data: {"choices":[{"delta":{"content":"recovered stream"}}]}\n\ndata: [DONE]\n\n');
  }, { keyCount: 2 });
  const response = await gateway.request({ ...payload, stream: true });
  assert.equal(response.status, 200);
  assert.match(response.body, /recovered stream/);
  assert.doesNotMatch(response.body, /upstream_stream_read_error/);
  assert.equal(gateway.calls.length, 2);
  assert.notEqual(gateway.calls[0].authorization, gateway.calls[1].authorization);
});

test("upstream socket reset before the first stream byte fails over", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res, attempt) => {
    if (attempt === 1) {
      res.writeHead(200, { "Content-Type": "text/event-stream" });
      return res.socket.destroy();
    }
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.end('data: {"choices":[{"delta":{"content":"recovered stream"}}]}\n\ndata: [DONE]\n\n');
  }, { keyCount: 2 });
  const response = await gateway.request({ ...payload, stream: true });
  assert.equal(response.status, 200);
  assert.match(response.body, /recovered stream/);
  assert.equal(gateway.calls.length, 2);
  assert.notEqual(gateway.calls[0].authorization, gateway.calls[1].authorization);
});

for (const keyCount of [1, 2, 3]) {
  test(`exhausted 5xx failures return 502 with ${keyCount} credential(s)`, { timeout: 30000 }, async t => {
    const gateway = await fixture(t, (req, res) => json(res, 503, { error: "mock unavailable" }), { keyCount });
    const response = await gateway.request();
    assertAttempts(gateway.calls, gateway.keys, keyCount);
    assert.equal(response.status, 502, JSON.stringify(response.body));
    assert.equal(response.body.error.type, "upstream_error");
    assert.equal(response.body.error.code, "retry_window_exhausted");
  });
}

test("VOKE_UPSTREAM_TIMEOUT_MS aborts a hung non-stream attempt and fails over", { timeout: 15000 }, async t => {
  const timeoutMs = 300;
  const gateway = await fixture(t, (req, res, attempt) => {
    // No headers, response, or mock-side timer: only the gateway can trigger failover.
    if (attempt === 1) return;
    json(res, 200, reply);
  }, { keyCount: 2, timeoutMs });
  const started = performance.now();
  assert.deepEqual(await gateway.request(), { status: 200, body: reply });
  const elapsed = performance.now() - started;
  assertAttempts(gateway.calls, gateway.keys, 2);
  assert.ok(gateway.calls[1].at - gateway.calls[0].at >= timeoutMs * 0.8, "failover must wait for the configured timeout");
  assert.ok(elapsed < 3000, `configured ${timeoutMs}ms timeout must beat the 5s client deadline (took ${elapsed}ms)`);
  assert.ok(gateway.calls[0].responseClosed, "timed-out upstream connection must be aborted");
});

test("gpt-6-luna stream gains store and reasoning_effort for visible reasoning", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res) => {
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.end('data: {"choices":[{"delta":{"reasoning_content":"mock thinking"}}]}\\n\\ndata: [DONE]\\n\\n');
  }, { keyCount: 1 });
  const requestPayload = {
    model: "gpt-6-luna",
    messages: [{ role: "user", content: "local test only" }],
    stream: true
  };
  const response = await gateway.request(requestPayload);
  assert.equal(response.status, 200);
  assert.match(response.body, /mock thinking/);
  const forwarded = JSON.parse(gateway.calls[0].body);
  assert.equal(forwarded.store, true, "upstream must receive store:true so reasoning is emitted");
  assert.equal(forwarded.reasoning_effort, "high", "upstream must receive reasoning_effort so reasoning is emitted");
  assert.equal(forwarded.model, "gpt-6-luna");
  assert.deepEqual(forwarded.messages, requestPayload.messages);
});

test("gpt-6-luna keeps caller-supplied store and reasoning_effort", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res) => {
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.end('data: {"choices":[{"delta":{"reasoning_content":"mock thinking"}}]}\\n\\ndata: [DONE]\\n\\n');
  }, { keyCount: 1 });
  const requestPayload = {
    model: "gpt-6-luna",
    messages: [{ role: "user", content: "local test only" }],
    stream: true,
    store: false,
    reasoning_effort: "low"
  };
  await gateway.request(requestPayload);
  const forwarded = JSON.parse(gateway.calls[0].body);
  assert.equal(forwarded.store, false, "caller store preference must win");
  assert.equal(forwarded.reasoning_effort, "low", "caller reasoning_effort must win");
});

test("other models stream without injected reasoning flags", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res) => {
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.end('data: {"choices":[{"delta":{"content":"mock stream"}}]}\\n\\ndata: [DONE]\\n\\n');
  }, { keyCount: 1 });
  const requestPayload = {
    model: "glm-5.3-flash",
    messages: [{ role: "user", content: "local test only" }],
    stream: true
  };
  await gateway.request(requestPayload);
  const forwarded = JSON.parse(gateway.calls[0].body);
  assert.deepEqual(forwarded, requestPayload, "non-reasoning models must pass through untouched");
});

test("non-stream gpt-6-luna is not rewritten", { timeout: 15000 }, async t => {
  const gateway = await fixture(t, (req, res) => json(res, 200, reply), { keyCount: 1 });
  const requestPayload = {
    model: "gpt-6-luna",
    messages: [{ role: "user", content: "local test only" }],
    stream: false
  };
  await gateway.request(requestPayload);
  assert.deepEqual(JSON.parse(gateway.calls[0].body), requestPayload, "non-stream bodies must not be rewritten");
});
