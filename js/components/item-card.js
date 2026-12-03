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

  function BuildGroup(group, index) {
    return `
      <article class="build-group glass reveal" style="--d:${index * 70}ms">
        <header class="build-group__head">
          <span class="build-group__num" aria-hidden="true">${index + 1}</span>
          <h3 class="build-group__title">${YG.esc(group.title)}</h3>
        </header>
        <ul class="build-group__list">${group.items.map(ItemCard).join("")}</ul>
      </article>`;
  }

  function Phase(p, index) {
    return `
      <li class="phase glass reveal" style="--d:${index * 90}ms">
        <span class="phase__step">Fase ${index + 1}</span>
        <h4 class="phase__name">${YG.esc(p.name)}</h4>
        <p class="phase__text">${YG.esc(p.text)}</p>
        <p class="phase__tip"><span class="live-dot" aria-hidden="true"></span>${YG.esc(p.tip)}</p>
      </li>`;
  }

  YG.components = YG.components || {};
  YG.components.ItemCard = ItemCard;
  YG.components.BuildGroup = BuildGroup;
  YG.components.Phase = Phase;
})((window.YG = window.YG || {}));
