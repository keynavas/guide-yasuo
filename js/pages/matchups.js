/* ==========================================================================
   Página Matchups — lista, busca e filtro por dificuldade
   ========================================================================== */
(function (YG) {
  "use strict";

  /* Ícones oficiais da Riot (Data Dragon 16.23.1), salvos no projeto. */
  const icon = function (key) { return "assets/img/campeoes/" + key + ".webp"; };

  /* Busca sem acento e sem diferença de maiúsculas. */
  function norm(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function Card(m) {
    const tier = YG.data.tiers[m.tier];
    const badge = tier ? `<span class="badge tier tier--${m.tier}">${YG.esc(tier.label)}</span>` : "";
    return `
      <li class="mu glass" data-tier="${m.tier || "none"}">
        <div class="mu__head">
          <span class="mu__icon" data-fallback="${YG.esc(m.name.slice(0, 2).toUpperCase())}">
            ${YG.assets.imgTag(icon(m.key), m.name)}
          </span>
          <div>
            <h3 class="mu__name">${YG.esc(m.name)}</h3>
            ${badge}
          </div>
        </div>
        <p class="mu__text">${YG.esc(m.text)}</p>
      </li>`;
  }

  function init() {
    const list = document.getElementById("mu-list");
    const search = document.getElementById("mu-search");
    const chips = document.querySelectorAll(".chip[data-tier]");
    const count = document.getElementById("mu-count");
    const empty = document.getElementById("mu-empty");
    const laneName = document.getElementById("mu-lane-name");
    const laneTabs = document.querySelectorAll(".lane-tab");
    const sortAZ = function (list) {
      /* Ordem alfabética (A–Z) pelo nome exibido. */
      return list.slice().sort(function (a, b) {
        return a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" });
      });
    };
    const lanes = {
      top: sortAZ(YG.data.matchups),
      mid: sortAZ(YG.data.matchupsMid || []),
      bot: sortAZ(YG.data.matchupsBot || [])
    };
    let lane = lanes[location.hash.slice(1)] ? location.hash.slice(1) : "top";
    let data = lanes[lane];
    let tier = "all";

    laneTabs.forEach(function (t) { t.querySelector(".lane-tab__n").textContent = lanes[t.dataset.lane].length; });

    /* Contagem em cada filtro (da lane atual) */
    function countChips() {
      chips.forEach(function (c) {
        const t = c.dataset.tier;
        const n = t === "all" ? data.length : data.filter(function (m) { return m.tier === t; }).length;
        c.querySelector(".chip__n").textContent = n;
      });
    }

    function setLane(next, push) {
      lane = next;
      data = lanes[lane];
      laneTabs.forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.lane === lane)); });
      laneName.textContent = lane;
      countChips();
      if (push) history.replaceState(null, "", "#" + lane);
    }

    function render() {
      const q = norm(search.value.trim());
      const shown = data.filter(function (m) {
        return (tier === "all" || m.tier === tier) && (!q || norm(m.name).includes(q));
      });
      list.innerHTML = shown.map(Card).join("");
      YG.assets.watch(list);
      count.textContent = shown.length === 1 ? "1 campeão" : shown.length + " campeões";
      empty.hidden = shown.length > 0;
    }

    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        tier = c.dataset.tier;
        chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
        render();
      });
    });
    search.addEventListener("input", render);
    laneTabs.forEach(function (t, i) {
      t.addEventListener("click", function () { setLane(t.dataset.lane, true); render(); });
      t.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const step = e.key === "ArrowRight" ? 1 : -1;
        const next = laneTabs[(i + step + laneTabs.length) % laneTabs.length];
        next.focus(); setLane(next.dataset.lane, true); render();
      });
    });
    document.getElementById("mu-clear").addEventListener("click", function () {
      search.value = "";
      tier = "all";
      chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.tier === "all")); });
      render();
      search.focus();
    });

    setLane(lane, false);
    render();
    YG.assets.watch(document);
    YG.ui.navigation.init();
    YG.ui.reveal.init();
    YG.effects.wind.start(document.getElementById("wind"));
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})((window.YG = window.YG || {}));
