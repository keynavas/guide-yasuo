/* ==========================================================================
   Componente: RuneCard e RuneSlot
   RuneCard  → um ícone de runa com nome, selo de status e tooltip.
   RuneSlot  → um bloco da árvore (ex.: "Segunda runa") com suas opções.
   ========================================================================== */
(function (YG) {
  "use strict";

  let uid = 0;

  const initials = YG.initials;

  function RuneCard(rune, opts) {
    const o = opts || {};
    const id = "tip-" + (++uid);
    const size = o.size || "md";
    const official = rune.official
      ? `<span class="rune__official">${YG.esc(rune.official)}</span>` : "";

    return `
      <div class="rune rune--${size} is-${rune.status}" data-tooltip-host>
        <button class="rune__trigger" type="button" aria-describedby="${id}">
          <span class="rune__icon" data-fallback="${YG.esc(initials(rune.name))}">
            ${YG.assets.imgTag(rune.icon, rune.name)}
          </span>
          <span class="rune__name">${YG.esc(rune.name)}</span>
          ${official}
          <span class="badge badge--${rune.status}">${YG.esc(rune.badge)}</span>
        </button>
        <span class="tooltip" role="tooltip" id="${id}">
          <strong>${YG.esc(YG.statusLabel[rune.status])}</strong>
          ${YG.esc(rune.tip || rune.text || "")}
        </span>
      </div>`;
  }

  function RuneSlot(slot, index, opts) {
    const o = opts || {};
    const many = slot.options.length > 1;
    const cards = slot.options.map(function (rune, i) {
      return RuneCard(rune, { size: i === 0 ? "lg" : "md" });
    }).join(many ? '<span class="slot__or" aria-hidden="true">ou</span>' : "");

    return `
      <article class="slot glass reveal" style="--d:${index * 70}ms">
        <header class="slot__head">
          <span class="slot__step">${YG.esc(slot.step)}</span>
          <h3 class="slot__title">${YG.esc(slot.title)}</h3>
        </header>
        <div class="slot__runes ${many ? "slot__runes--pair" : ""}">${cards}</div>
        <p class="slot__lead">${YG.esc(slot.lead)}</p>
        ${slot.body ? `<p class="slot__body">${YG.esc(slot.body)}</p>` : ""}
        ${o.footer || ""}
      </article>`;
  }

  /* Trilha resumida: ícones das escolhas principais em sequência. */
  function RunePath(slots) {
    return slots.map(function (slot) {
      const r = slot.options[0];
      return `
        <li class="path__step">
          <span class="path__icon" data-fallback="${YG.esc(initials(r.name))}">
            ${YG.assets.imgTag(r.icon, "")}
          </span>
          <span class="path__label">${YG.esc(r.name)}</span>
        </li>`;
    }).join("");
  }

  YG.components = YG.components || {};
  YG.components.RuneCard = RuneCard;
  YG.components.RuneSlot = RuneSlot;
  YG.components.RunePath = RunePath;
})((window.YG = window.YG || {}));
