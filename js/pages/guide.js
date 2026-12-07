/* ==========================================================================
   Páginas do guia (início, runas e build): ponto de entrada
   Monta só as seções que existem na página atual, a partir de js/data/*.js,
   e liga as interações disponíveis.
   ========================================================================== */
(function (YG) {
  "use strict";

  const C = YG.components;

  function mount(selector, html) {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
    return el;
  }

  function renderRunes() {
    if (!YG.data || !YG.data.precision || !document.getElementById("precision-slots")) return;
    const p = YG.data.precision;
    const r = YG.data.resolve;

    mount("#precision-path", C.RunePath(p.slots));
    mount("#precision-slots", p.slots.map(function (s, i) { return C.RuneSlot(s, i); }).join(""));
    mount("#resolve-slots", r.slots.map(function (s, i) { return C.RuneSlot(s, i); }).join(""));
    mount("#unused-runes", r.unused.map(function (u) { return C.RuneCard(u, { size: "md" }); }).join(""));
    mount("#shard-rows", YG.data.shards.map(C.ShardRow).join(""));
    C.KeystoneCompare.render(document.getElementById("keystone-compare"), YG.data.keystones);
  }

  function renderBuild() {
    if (!YG.data || !YG.data.build || !document.getElementById("build-groups")) return;
    const b = YG.data.build;
    const intro = document.getElementById("build-intro");
    if (intro) intro.textContent = b.intro;
    let n = 0;
    mount("#build-groups", b.groups.map(function (g, i) {
      return C.BuildGroup(g, i, g.numbered === false ? null : ++n);
    }).join(""));
    mount("#unused-items", b.unused.items.map(C.ItemCard).join(""));
    const note = document.getElementById("unused-items-note");
    if (note) note.textContent = b.unused.note;
  }

  function renderConditions() {
    if (!YG.data || !YG.data.conditions || !document.getElementById("phases")) return;
    mount("#phases", YG.data.conditions.map(C.PhaseCard).join(""));
  }

  function renderCombos() {
    const box = document.getElementById("combo-list");
    if (!YG.data || !YG.data.combos || !box) return;
    box.innerHTML = YG.data.combos.map(YG.components.ComboCard).join("");

    /* Movimento reduzido: o vídeo não toca sozinho, ganha controles. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.querySelectorAll("video").forEach(function (v) {
        v.removeAttribute("autoplay");
        v.pause();
        v.controls = true;
      });
    }
  }

  function init() {
    renderRunes();
    renderBuild();
    renderConditions();
    renderCombos();
    YG.assets.watch(document);
    if (C && C.Tooltip) C.Tooltip.init();
    YG.ui.navigation.init();
    YG.ui.reveal.init();
    if (YG.ui.fitText) YG.ui.fitText.init();
    if (YG.ui.lightbox) YG.ui.lightbox.init();
    YG.effects.wind.start(document.getElementById("wind"));
    document.documentElement.classList.add("js-ready");
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})((window.YG = window.YG || {}));
