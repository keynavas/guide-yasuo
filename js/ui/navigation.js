/* ==========================================================================
   UI: menu fixo, menu mobile, link ativo, rolagem suave, voltar ao topo
   ========================================================================== */
(function (YG) {
  "use strict";

  function init() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("menu");
    const links = Array.from(document.querySelectorAll(".nav__link"));
    const toTop = document.querySelector(".to-top");
    const progress = document.querySelector(".progress");

    /* Menu mobile */
    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    }
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });

    /* Rolagem suave para qualquer âncora interna (mantém o foco acessível). */
    document.addEventListener("click", function (e) {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const target = id ? document.getElementById(id) : document.body;
      if (!target) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (id) {
        history.replaceState(null, "", "#" + id);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });

    /* Link ativo conforme a seção visível */
    const sections = links.map(function (l) { return document.querySelector(l.getAttribute("href")); }).filter(Boolean);
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          const on = l.getAttribute("href") === "#" + en.target.id;
          l.classList.toggle("is-active", on);
          if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });

    /* Cabeçalho compacto, barra de progresso e botão de topo */
    let ticking = false;
    function onScroll() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", y > 24);
      toTop.classList.toggle("is-visible", y > window.innerHeight * 0.8);
      progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }

  YG.ui = YG.ui || {};
  YG.ui.navigation = { init: init };
})((window.YG = window.YG || {}));
