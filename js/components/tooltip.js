/* ==========================================================================
   Componente: Tooltip
   Hover e foco abrem pelo CSS. Aqui: toque no celular, tecla Esc e
   ajuste para o balão nunca sair da tela.
   ========================================================================== */
(function (YG) {
  "use strict";

  /* Mede no próximo quadro, quando o balão já está visível. */
  function fit(host) {
    requestAnimationFrame(function () { measure(host); });
  }

  function measure(host) {
    const tip = host.querySelector(".tooltip");
    if (!tip || !tip.offsetParent) return;
    tip.style.setProperty("--shift", "0px");
    const r = tip.getBoundingClientRect();
    const pad = 12;
    let shift = 0;
    if (r.left < pad) shift = pad - r.left;
    else if (r.right > window.innerWidth - pad) shift = window.innerWidth - pad - r.right;
    tip.style.setProperty("--shift", shift + "px");
  }

  function closeAll(except) {
    document.querySelectorAll("[data-tooltip-host].is-open").forEach(function (h) {
      if (h !== except) h.classList.remove("is-open");
    });
  }

  let openY = 0;

  function init() {
    document.addEventListener("pointerover", function (e) {
      const host = e.target.closest && e.target.closest("[data-tooltip-host]");
      if (host) fit(host);
    });
    document.addEventListener("focusin", function (e) {
      const host = e.target.closest && e.target.closest("[data-tooltip-host]");
      if (host) fit(host);
    });
    document.addEventListener("click", function (e) {
      const trigger = e.target.closest && e.target.closest("[data-tooltip-host] .rune__trigger");
      if (!trigger) { closeAll(); return; }
      const host = trigger.closest("[data-tooltip-host]");
      closeAll(host);
      host.classList.toggle("is-open");
      openY = window.scrollY;
      fit(host);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll();
    });
    /* Fecha o balão aberto por toque quando a página rola de verdade. */
    window.addEventListener("scroll", function () {
      if (Math.abs(window.scrollY - openY) > 60) closeAll();
    }, { passive: true });
  }

  YG.components = YG.components || {};
  YG.components.Tooltip = { init: init };
})((window.YG = window.YG || {}));
