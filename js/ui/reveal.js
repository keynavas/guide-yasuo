/* ==========================================================================
   UI: animação de entrada das seções ao rolar
   ========================================================================== */
(function (YG) {
  "use strict";

  function init() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    const revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        revealer.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { revealer.observe(el); });
  }

  YG.ui = YG.ui || {};
  YG.ui.reveal = { init: init };
})((window.YG = window.YG || {}));
