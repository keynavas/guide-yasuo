/* ==========================================================================
   Componente: PhaseCard (página Condições)
   Fase da partida com o texto principal e, se houver, perguntas e respostas.
   ========================================================================== */
(function (YG) {
  "use strict";

  function Faq(list) {
    if (!list || !list.length) return "";
    return `
      <dl class="phase__faq">
        ${list.map(function (f) {
          return `
          <div class="phase__qa">
            <dt>${YG.esc(f.q)}</dt>
            <dd>${YG.esc(f.a)}</dd>
          </div>`;
        }).join("")}
      </dl>`;
  }

  function PhaseCard(p, index) {
    return `
      <li class="phase glass reveal" style="--d:${index * 90}ms">
        <div class="phase__head">
          <span class="phase__step">Fase ${index + 1}</span>
          <h2 class="phase__name">${YG.esc(p.name)}</h2>
        </div>
        <div class="phase__body">
          <p class="phase__text">${YG.esc(p.text)}</p>
          ${Faq(p.faq)}
        </div>
      </li>`;
  }

  YG.components = YG.components || {};
  YG.components.PhaseCard = PhaseCard;
})((window.YG = window.YG || {}));
