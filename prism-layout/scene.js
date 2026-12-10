(() => {
  const canvas = document.getElementById("sky");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 0, H = 0, DPR = 1;
  let stars = [];
  let dust = [];

  function build() {
    const starCount = Math.round(Math.min(220, (W * H) / 7200));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() < 0.86 ? 0.35 + Math.random() * 0.7 : 0.9 + Math.random() * 0.8,
      a: 0.14 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.35 + Math.random() * 0.9,
      bright: Math.random() < 0.045,
    }));
    dust = Array.from({ length: 26 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.5 + Math.random() * 0.9,
      a: 0.04 + Math.random() * 0.1,
      speed: 4 + Math.random() * 12,
      drift: -4 + Math.random() * 8,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    build();
    if (reduceMotion) draw(0);
  }

  function aurora(t) {
    const blobs = [
      [W * 0.68, H * 0.42, H * 0.36, "148,124,255", 0.075 + 0.008 * Math.sin(t * 0.5)],
      [W * 0.79, H * 0.5, H * 0.27, "96,190,255", 0.05 + 0.007 * Math.sin(t * 0.4 + 2)],
      [W * 0.61, H * 0.57, H * 0.24, "255,160,150", 0.04 + 0.006 * Math.sin(t * 0.34 + 4)],
    ];
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const [x, y, r, c, a] of blobs) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${c},${a})`);
      g.addColorStop(0.55, `rgba(${c},${a * 0.45})`);
      g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawStars(t) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const star of stars) {
      const tw = reduceMotion ? 0.75 : 0.55 + 0.45 * Math.sin(t * star.speed + star.phase);
      const a = star.a * tw;
      ctx.fillStyle = `rgba(226,222,255,${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
      if (star.bright) {
        ctx.strokeStyle = `rgba(210,200,255,${(a * 0.5).toFixed(3)})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(star.x - 4, star.y);
        ctx.lineTo(star.x + 4, star.y);
        ctx.moveTo(star.x, star.y - 4);
        ctx.lineTo(star.x, star.y + 4);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawDust(t) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const p of dust) {
      const y = ((p.y - t * p.speed) % H + H) % H;
      const x = (p.x + Math.sin(t * 0.3 + p.phase) * p.drift + W) % W;
      const a = p.a * (0.7 + 0.3 * Math.sin(t * 0.8 + p.phase));
      ctx.fillStyle = `rgba(210,206,255,${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    aurora(t);
    drawStars(t);
    drawDust(t);
  }

  let start = null;
  function frame(now) {
    if (start === null) start = now;
    draw((now - start) / 1000);
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  if (!reduceMotion) requestAnimationFrame(frame);
})();
