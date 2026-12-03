/* ==========================================================================
   Efeito: vento e partículas no fundo
   Canvas fixo, leve: poucas partículas, pausa quando a aba está oculta
   e fica estático com prefers-reduced-motion.
   ========================================================================== */
(function (YG) {
  "use strict";

  function start(canvas) {
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, parts = [], streaks = [], raf = 0;

    function rand(a, b) { return a + Math.random() * (b - a); }

    function makePart() {
      return { x: rand(0, w), y: rand(0, h), r: rand(0.5, 1.8), v: rand(0.25, 0.9), a: rand(0.15, 0.6), t: rand(0, 6.28) };
    }
    function makeStreak(fresh) {
      return { x: fresh ? rand(-w, w) : rand(-w * 0.6, -80), y: rand(0, h), len: rand(80, 260), v: rand(2.2, 4.8), a: rand(0.04, 0.14), lift: rand(-0.18, -0.06) };
    }

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 16000));
      parts = Array.from({ length: count }, makePart);
      streaks = Array.from({ length: Math.round(count / 6) }, function () { return makeStreak(true); });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      streaks.forEach(function (s) {
        const g = ctx.createLinearGradient(s.x, s.y, s.x + s.len, s.y + s.len * s.lift);
        g.addColorStop(0, "rgba(255, 122, 61,0)");
        g.addColorStop(0.6, "rgba(255, 122, 61," + s.a + ")");
        g.addColorStop(1, "rgba(255, 236, 220,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.quadraticCurveTo(s.x + s.len * 0.5, s.y + s.len * s.lift * 1.6, s.x + s.len, s.y + s.len * s.lift);
        ctx.stroke();
      });
      parts.forEach(function (p) {
        ctx.fillStyle = "rgba(255, 190, 140," + (p.a * (0.6 + 0.4 * Math.sin(p.t))) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      });
    }

    function step() {
      parts.forEach(function (p) {
        p.x += p.v; p.y -= p.v * 0.25; p.t += 0.02;
        if (p.x > w + 10 || p.y < -10) { p.x = rand(-20, w * 0.3); p.y = rand(h * 0.2, h + 10); }
      });
      streaks.forEach(function (s, i) {
        s.x += s.v; s.y += s.v * s.lift;
        if (s.x > w + 40) streaks[i] = makeStreak(false);
      });
      draw();
      raf = requestAnimationFrame(step);
    }

    resize();
    let timer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(function () { resize(); if (reduce) draw(); }, 150);
    });

    if (reduce) { draw(); return; }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(step);
    });
    raf = requestAnimationFrame(step);
  }

  YG.effects = YG.effects || {};
  YG.effects.wind = { start: start };
})((window.YG = window.YG || {}));
