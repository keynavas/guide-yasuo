/* ==========================================================================
   Componente: ShardRow
   Uma linha de fragmento de atributo com todas as opções e explicações.
   ========================================================================== */
(function (YG) {
  "use strict";

  function ShardOption(s) {
    return `
      <li class="shard is-${s.status}" tabindex="0">
        <span class="shard__icon" data-fallback="${YG.esc(YG.initials(s.name))}">
          ${YG.assets.imgTag(s.icon, s.name)}
        </span>
        <span class="shard__text">
          <span class="shard__name">${YG.esc(s.name)}${s.short ? ` <abbr title="Attack speed">(${YG.esc(s.short)})</abbr>` : ""}</span>
          <span class="badge badge--${s.status}">${YG.esc(s.badge)}</span>
          <span class="shard__desc">${YG.esc(s.text)}</span>
        </span>
      </li>`;
  }

  function ShardRow(row, index) {
    return `
      <article class="shard-row glass reveal" style="--d:${index * 80}ms">
        <header class="shard-row__head">
          <span class="shard-row__num" aria-hidden="true">${index + 1}</span>
          <div>
            <span class="slot__step">${YG.esc(row.step)}</span>
            <h3 class="slot__title">${YG.esc(row.title)}</h3>
            <p class="shard-row__lead">${YG.esc(row.lead)}</p>
          </div>
        </header>
        <ul class="shard-row__list shard-row__list--${row.options.length}">
          ${row.options.map(ShardOption).join("")}
        </ul>
      </article>`;
  }

  YG.components = YG.components || {};
  YG.components.ShardRow = ShardRow;
})((window.YG = window.YG || {}));
