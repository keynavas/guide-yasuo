/* ==========================================================================
   Componente: KeystoneCompare
   Comparação visual Ritmo Fatal x Agilidade nos Pés com seletor de cenário.
   ========================================================================== */
(function (YG) {
  "use strict";

  function Card(k) {
    const official = k.official ? `<span class="rune__official">${YG.esc(k.official)}</span>` : "";
    return `
      <article class="ks glass is-${k.status}" data-ks="${k.id}">
        <div class="ks__top">
          <span class="ks__icon" data-fallback="${YG.esc(YG.initials(k.name))}">
            ${YG.assets.imgTag(k.icon, k.name)}
          </span>
          <div>
            <span class="badge badge--${k.status}">${YG.esc(k.badge)}</span>
            <h3 class="ks__name">${YG.esc(k.name)}</h3>
            ${official}
          </div>
        </div>
        <dl class="ks__meta">
          <div><dt>Cenário</dt><dd>${YG.esc(k.scenario)}</dd></div>
          <div><dt>Prioridade</dt><dd>${YG.esc(k.priority)}</dd></div>
        </dl>
        <p class="ks__text">${YG.esc(k.text)}</p>
        <ul class="ks__points">${k.points.map(function (p) { return `<li>${YG.esc(p)}</li>`; }).join("")}</ul>
      </article>`;
  }

  function render(el, list) {
    const tabs = list.map(function (k, i) {
      return `<button type="button" role="tab" class="seg__btn" id="seg-${k.id}"
        aria-selected="${i === 0}" data-target="${k.id}">${YG.esc(k.scenario)}</button>`;
    }).join("");

    el.innerHTML = `
      <div class="seg" role="tablist" aria-label="Escolha o cenário da lane">
        ${tabs}<span class="seg__glider" aria-hidden="true"></span>
      </div>
      <p class="compare__verdict" aria-live="polite"></p>
      <div class="compare__grid">
        ${list.map(Card).join('<span class="compare__vs" aria-hidden="true">vs</span>')}
      </div>`;

    const verdict = el.querySelector(".compare__verdict");
    const buttons = el.querySelectorAll(".seg__btn");

    function select(id) {
      const k = list.find(function (x) { return x.id === id; });
      el.dataset.active = id;
      buttons.forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.target === id)); });
      el.querySelectorAll(".ks").forEach(function (c) { c.classList.toggle("is-active", c.dataset.ks === id); });
      verdict.innerHTML = `${YG.esc(k.scenario)}: <strong>${YG.esc(k.name)}</strong>, ${YG.esc(k.priority.toLowerCase())}.`;
    }

    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { select(b.dataset.target); });
      b.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const next = buttons[(i + (e.key === "ArrowRight" ? 1 : buttons.length - 1)) % buttons.length];
        next.focus();
        select(next.dataset.target);
      });
    });
    el.querySelectorAll(".ks").forEach(function (c) {
      c.addEventListener("click", function () { select(c.dataset.ks); });
    });

    select(list[0].id);
    YG.assets.watch(el);
  }

  YG.components = YG.components || {};
  YG.components.KeystoneCompare = { render: render };
})((window.YG = window.YG || {}));
