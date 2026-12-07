/* ==========================================================================
   Componente: ComboCard (página Combos)
   Vídeo curto em loop, sem som, com a sequência de teclas e as situações.
   ========================================================================== */
(function (YG) {
  "use strict";
  YG.components = YG.components || {};

  function Keys(keys) {
    return keys.map(function (k, i) {
      const sep = i ? '<span class="combo__plus" aria-hidden="true">+</span>' : "";
      const wide = k.length > 1 ? " key--wide" : "";
      return `${sep}<kbd class="key${wide}">${YG.esc(k)}</kbd>`;
    }).join("");
  }

  function Media(c) {
    if (!c.video) {
      return `
        <div class="combo__media combo__media--empty" role="img" aria-label="Vídeo do combo ${YG.esc(c.name)} em breve">
          <span class="combo__soon">Vídeo em breve</span>
        </div>`;
    }
    const poster = c.poster ? ` poster="${YG.esc(c.poster)}"` : "";
    return `
      <div class="combo__media">
        <video src="${YG.esc(c.video)}"${poster} autoplay muted loop playsinline preload="metadata"
               aria-label="Vídeo do combo ${YG.esc(c.name)}"></video>
      </div>`;
  }

  function Situations(list) {
    if (!list || !list.length) return "";
    return `
      <h3 class="combo__label">Quando usar</h3>
      <ol class="combo__list">
        ${list.map(function (s) { return `<li>${YG.esc(s)}</li>`; }).join("")}
      </ol>`;
  }

  function Tip(tip) {
    if (!tip) return "";
    return `
      <div class="combo__tip">
        <h3 class="combo__label">${YG.esc(tip.label)}</h3>
        <p>${YG.esc(tip.text)}</p>
      </div>`;
  }

  function ComboCard(c, index) {
    return `
      <article class="combo glass reveal" id="combo-${YG.esc(c.id)}" aria-label="${YG.esc(c.name)}" style="--d:${index * 70}ms">
        ${Media(c)}
        <div class="combo__body">
          ${c.keys && c.keys.length ? `<p class="combo__keys" aria-label="Teclas: ${YG.esc(c.keys.join(", "))}">${Keys(c.keys)}</p>` : ""}
          ${c.tag ? `<p class="combo__tag">${YG.esc(c.tag)}</p>` : ""}
          <p class="combo__text">${YG.esc(c.text)}</p>
          ${Situations(c.situations)}
          ${Tip(c.tip)}
        </div>
      </article>`;
  }

  YG.components.ComboCard = ComboCard;
})(window.YG = window.YG || {});
