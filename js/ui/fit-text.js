/* ==========================================================================
   UI: texto em uma linha só
   Elementos com [data-fit] nunca quebram linha: se não couberem na largura
   do pai, a letra diminui até caber (o tamanho do CSS é o máximo).
   ========================================================================== */
(function (YG) {
  "use strict";

  function fitAll() {
    document.querySelectorAll("[data-fit]").forEach(function (el) {
      el.style.removeProperty("--fit-size");
      const max = parseFloat(getComputedStyle(el).fontSize);
      const avail = el.parentElement.clientWidth;
      const need = el.scrollWidth;
      if (need > avail && need > 0) {
        el.style.setProperty("--fit-size", Math.floor(max * (avail / need) * 0.97 * 10) / 10 + "px");
      }
    });
  }

  function init() {
    fitAll();
    let timer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(fitAll, 120);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  }

  YG.ui = YG.ui || {};
  YG.ui.fitText = { init: init };
})((window.YG = window.YG || {}));
