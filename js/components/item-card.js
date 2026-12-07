/* ==========================================================================
   Componente: ItemCard e BuildGroup (seção Build)
   ========================================================================== */
(function (YG) {
  "use strict";

  function ItemCard(it) {
    return `
      <li class="item is-${it.status}">
        <span class="item__icon" data-fallback="${YG.esc(YG.initials(it.name))}">
          ${YG.assets.imgTag(it.icon, it.name)}
        </span>
        <span class="item__text">
          <span class="item__name">${YG.esc(it.name)}</span>
          <span class="badge badge--${it.status}">${YG.esc(it.badge)}</span>
          ${it.text ? `<span class="item__desc">${YG.esc(it.text)}</span>` : ""}
        </span>
      </li>`;
  }

  /* num: número exibido no bloco (null = bloco sem número, como as botas). */
  function BuildGroup(group, index, num) {
    return `
      <article class="build-group glass reveal" style="--d:${index * 70}ms">
        <header class="build-group__head">
          ${num ? `<span class="build-group__num" aria-hidden="true">${num}</span>` : ""}
          <h3 class="build-group__title">${YG.esc(group.title)}</h3>
        </header>
        <ul class="build-group__list">${group.items.map(ItemCard).join("")}</ul>
      </article>`;
  }


  YG.components = YG.components || {};
  YG.components.ItemCard = ItemCard;
  YG.components.BuildGroup = BuildGroup;
})((window.YG = window.YG || {}));
