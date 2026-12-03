/* ==========================================================================
   UI: ampliar as imagens da seção "Sobre o Hiyamoto"
   ========================================================================== */
(function (YG) {
  "use strict";

  function init() {
    const box = document.getElementById("lightbox");
    if (!box) return;
    const img = box.querySelector("img");
    const cap = box.querySelector("figcaption");
    const closeBtn = box.querySelector(".lightbox__close");
    let opener = null;

    function open(btn) {
      opener = btn;
      img.src = btn.dataset.full;
      img.alt = btn.querySelector("img").alt;
      cap.textContent = btn.dataset.caption || "";
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }
    function close() {
      box.hidden = true;
      document.body.style.overflow = "";
      if (opener) opener.focus();
    }

    document.querySelectorAll(".shot[data-full]").forEach(function (btn) {
      btn.addEventListener("click", function () { open(btn); });
    });
    closeBtn.addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  }

  YG.ui = YG.ui || {};
  YG.ui.lightbox = { init: init };
})((window.YG = window.YG || {}));
