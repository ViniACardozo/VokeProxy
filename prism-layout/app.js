(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const MODELS = [
    { id: "deepseek-v4-pro", provider: "DeepSeek", family: "deepseek", code: "DS", tier: "principal", desc: "Raciocínio de ponta e código agêntico para cargas exigentes." },
    { id: "deepseek-v4-flash", provider: "DeepSeek", family: "deepseek", code: "DS", tier: "rápido", desc: "Inteligência rápida para código, agentes e contexto longo." },
    { id: "deepseek-v4.1-flash", provider: "DeepSeek", family: "deepseek", code: "DS", tier: "rápido", desc: "Código e raciocínio DeepSeek para fluxos agênticos." },
    { id: "laguna-s-2.1", provider: "Poolside", family: "poolside", code: "PS", tier: "principal", desc: "Código agêntico para grandes bases e fluxos autônomos." },
    { id: "grok-4.6-fast", provider: "xAI", family: "xai", code: "XA", tier: "rápido", desc: "Grok 4.6 rápido, com janela de 500 mil tokens." },
    { id: "grok-4.7", provider: "xAI", family: "xai", code: "XA", tier: "principal", desc: "Grok flagship para raciocínio, análise e agentes." },
    { id: "grok-build-0.1", provider: "xAI", family: "xai", code: "XA", tier: "código", desc: "Grok focado em desenvolvimento de software e código agêntico." },
    { id: "glm-5.3-flash", provider: "Zhipu", family: "zhipu", code: "ZP", tier: "rápido", desc: "Raciocínio e código rápidos para cargas de produção." },
    { id: "dots-3-note-preview", provider: "LLM360", family: "llm360", code: "36", tier: "preview", desc: "Raciocínio em preview para código e conhecimento técnico." },
    { id: "qwen3.8-flash", provider: "Qwen", family: "qwen", code: "QW", tier: "rápido", desc: "Multimodal rápido com contexto longo, código e ferramentas." },
    { id: "north-mini-code", provider: "North", family: "north", code: "NO", tier: "código", desc: "Compacto e focado em código para o dia a dia." },
    { id: "nemotron-3-ultra-550b-a55b", provider: "NVIDIA", family: "nvidia", code: "NV", tier: "fronteira", desc: "Raciocínio em larga escala para as cargas mais exigentes." },
    { id: "liquid/lfm-2.5-2.6b", provider: "Liquid", family: "liquid", code: "LQ", tier: "código", desc: "Compacto de 2,6B, feito para dispositivos e agentes." },
    { id: "gpt-6-luna", provider: "OpenAI", family: "openai", code: "OA", tier: "principal", desc: "Alta precisão de raciocínio e contexto de cerca de 1,1M de tokens." },
    { id: "gpt-oss-120b", provider: "OpenAI", family: "openai", code: "OA", tier: "aberto", desc: "Modelo aberto de 120B para uso geral." },
  ];

  const countEl = document.getElementById("model-count");
  const providerEl = document.getElementById("provider-count");
  const statusLabel = document.getElementById("status-label");
  const factText = document.getElementById("fact-text");
  const factNext = document.getElementById("fact-next");
  const rows = document.getElementById("activity-rows");
  const empty = document.getElementById("activity-empty");
  const windowEl = document.querySelector(".flight-window");

  const providerCount = new Set(MODELS.map((m) => m.provider)).size;

  function countUp(el, target) {
    el.setAttribute("aria-label", `${target} modelos ativos`);
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    const started = performance.now();
    const duration = 900;
    function step(now) {
      const k = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.round(target * eased));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  countUp(countEl, MODELS.length);
  providerEl.textContent = String(providerCount);
  statusLabel.textContent = `${MODELS.length} modelos ativos`;

  if (empty) empty.hidden = true;

  for (const model of MODELS) {
    const li = document.createElement("li");
    li.dataset.family = model.family;
    const card = document.createElement("div");
    card.className = "model-card";
    card.title = `${model.id} — ${model.desc}`;
    card.innerHTML = `
      <span class="model-mark" aria-hidden="true">${model.code}</span>
      <span class="flight-body">
        <span class="model-label">${model.id}</span>
        <span class="model-meta">
          <span class="provider">${model.provider}</span>
          <span class="tier">${model.tier}</span>
        </span>
        <span class="model-state">ativo agora</span>
      </span>`;
    li.append(card);
    rows.append(li);
  }

  let factIndex = 0;
  function showFact(i, instant = false) {
    const model = MODELS[i % MODELS.length];
    const text = `${model.id} — ${model.desc}`;
    if (reduceMotion || instant) {
      factText.textContent = text;
      return;
    }
    factText.style.opacity = "0";
    setTimeout(() => {
      factText.textContent = text;
      factText.style.opacity = "1";
    }, 160);
  }
  showFact(0, true);
  setInterval(() => showFact(++factIndex), 6500);
  factNext.addEventListener("click", () => showFact(++factIndex));

  let down = false;
  let startX = 0;
  let startScroll = 0;
  windowEl.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true;
    startX = e.clientX;
    startScroll = windowEl.scrollLeft;
    windowEl.classList.add("dragging");
    windowEl.setPointerCapture(e.pointerId);
  });
  windowEl.addEventListener("pointermove", (e) => {
    if (!down) return;
    windowEl.scrollLeft = startScroll - (e.clientX - startX);
  });
  const release = () => {
    down = false;
    windowEl.classList.remove("dragging");
  };
  windowEl.addEventListener("pointerup", release);
  windowEl.addEventListener("pointercancel", release);
})();
