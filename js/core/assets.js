/* ==========================================================================
   Assets — resolve o endereço das imagens oficiais e cuida do fallback.

   Por padrão as imagens vêm do CDN oficial da Riot (Data Dragon).
   Se você rodar scripts/baixar-imagens.(sh|ps1), mude USE_LOCAL para true
   e o site passa a usar as cópias em assets/img/ (funciona offline).
   ========================================================================== */
(function (YG) {
  "use strict";

  const USE_LOCAL = false;
  const DDRAGON = "https://ddragon.leagueoflegends.com/cdn/img/";
  const LOCAL = "assets/img/";
  /* Espelho da CommunityDragon, usado se o Data Dragon falhar. */
  const CDRAGON = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/";

  function src(path) {
    /* Arquivos do próprio projeto (assets/...) ou embutidos (data:) vão direto. */
    /* Prévia num arquivo só: imagens embutidas por caminho. */
    if (window.YG_INLINE && window.YG_INLINE[path]) return window.YG_INLINE[path];
    if (/^(assets\/|data:)/.test(path)) return path;
    if (/^https?:/.test(path)) {
      /* Ícones versionados (campeões e itens): com USE_LOCAL, usa a cópia baixada. */
      const m = path.match(/\/cdn\/[^/]+\/img\/(.+)$/);
      return USE_LOCAL && m ? LOCAL + m[1] : path;
    }
    return (USE_LOCAL ? LOCAL : DDRAGON) + path;
  }

  function mirror(path) {
    return path.startsWith("perk-images/") ? CDRAGON + path.toLowerCase() : null;
  }

  /* Uma imagem que falha tenta o espelho; se falhar de novo, mostra o
     monograma do item (a classe .is-missing ativa o estilo de reserva). */
  function handleError(img) {
    const path = img.dataset.path;
    const alt = path && mirror(path);
    if (alt && img.dataset.tried !== "1") {
      img.dataset.tried = "1";
      img.src = alt;
      return;
    }
    const holder = img.closest("[data-fallback]");
    if (holder) holder.classList.add("is-missing");
    img.remove();
  }

  /* Monta a tag <img> já com o caminho de reserva. */
  function imgTag(path, alt, extra) {
    const cls = extra && extra.className ? ` class="${extra.className}"` : "";
    const lazy = extra && extra.eager ? "" : ' loading="lazy"';
    return `<img src="${src(path)}" data-path="${path}" alt="${YG.esc(alt)}"${cls}${lazy} decoding="async">`;
  }

  /* Liga o fallback em qualquer imagem com data-path (inclusive as do HTML). */
  function watch(root) {
    (root || document).querySelectorAll("img[data-path]").forEach(function (img) {
      if (img.dataset.bound) return;
      img.dataset.bound = "1";
      if (img.getAttribute("src") !== src(img.dataset.path)) img.src = src(img.dataset.path);
      img.addEventListener("error", function () { handleError(img); });
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) handleError(img);
    });
  }

  /* Escapa texto antes de montar HTML. */
  YG.esc = function (value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* Monograma usado quando a imagem não carrega (compartilhado pelos componentes). */
  YG.initials = function (name) {
    return name.split(/\s+/).filter(function (w) { return w.length > 2; })
      .slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase() || name[0];
  };

  YG.assets = { src: src, imgTag: imgTag, watch: watch };
})((window.YG = window.YG || {}));
