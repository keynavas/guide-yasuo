/* ==========================================================================
   Yasuo Guide — build de itens (conteúdo do Hiyamoto, resumido)
   Ícones: oficiais da Riot (Data Dragon 16.23.1), salvos em assets/img/itens/.
   Nomes: versão oficial em português (BR), conferida no item.json pt_BR.
   status: principal | alternativa | situacional | nao-utilizo
   ========================================================================== */
(function (YG) {
  "use strict";

  const item = function (id) { return "assets/img/itens/" + id + ".webp"; };

  YG.data = YG.data || {};

  YG.data.build = {
    intro: "A build do Yasuo varia muito e tem bastante de preferência. Aqui vai, resumido, o que funciona melhor em cada situação e o que eu costumo fazer.",
    groups: [
      {
        title: "Botas",
        items: [
          { name: "Grevas do Berserker", icon: item(3006), status: "principal", badge: "Minha preferência",
            text: "EU vou de bota de velocidade de ataque porque gosto e estou muito acostumado. Nem sempre é a essencial, mas dá para fazer." },
          { name: "Botas Galvanizadas de Aço", icon: item(3047), status: "alternativa", badge: "Superior",
            text: "A bota defensiva é superior à de velocidade de ataque." },
          { name: "Passos de Mercúrio", icon: item(3111), status: "alternativa", badge: "Superior",
            text: "A bota de resistência mágica também é superior à de velocidade de ataque." }
        ]
      },
      {
        title: "Primeiro item",
        items: [
          { name: "Mata-Cráquens", icon: item(6672), status: "principal", badge: "Eu costumo rushar",
            text: "EU rusho porque gosto de tradar e jogo top: a pior lane para o Yasuo, mas a que eu prefiro. Lane isolada, com muita trade, então tem que ter dedo." },
          { name: "Chuva de Canivete", icon: item(3095), status: "situacional", badge: "Vs. rangeds",
            text: "Contra rangeds ou quando estiver de Agilidade nos Pés. Dá mais velocidade para sair fácil de trades curtas e ganks." },
          { name: "Espada do Rei Destruído", icon: item(3153), status: "situacional", badge: "Vs. muita vida",
            text: "Viável contra campeões com MUITA vida." },
          { name: "Arco-escudo Imortal", icon: item(6673), status: "situacional", badge: "1º ou 2º item",
            text: "Pode ser rushado de primeiro ou de segundo. O escudo serve para não morrer para burst e sobreviver." }
        ]
      },
      {
        title: "Segundo item",
        items: [
          { name: "Gume do Infinito", icon: item(3031), status: "situacional", badge: "Early forte",
            text: "Se estiver muito forte no early (4/0, 5/0…), pode rushar contra squishies ou contra muita vida máxima." },
          { name: "Lembranças do Lorde Dominik", icon: item(3036), status: "situacional", badge: "Vs. armadura",
            text: "Contra campeões com muita armadura. Atenção: armadura, não vida máxima. Jogando top, é bem provável que você rushe com frequência." }
        ]
      },
      {
        title: "Situacionais",
        items: [
          { name: "Dança da Morte", icon: item(6333), status: "principal", badge: "Meu 3º item vs. AD",
            text: "EU gosto de fazer de terceiro contra comps com muito dano AD: você tanka mais e sobrevive bem melhor." },
          { name: "Semblante Espiritual", icon: item(3065), status: "situacional", badge: "Muita cura",
            text: "Quando você precisa tankar e recebe muita cura e escudo, como de uma Sona ou Soraka. Bom contra Vladimir, Volibear, Zac." },
          { name: "Força da Natureza", icon: item(4401), status: "situacional", badge: "AP constante",
            text: "Contra APs que dão dano mágico o tempo todo: Lillia, Cassiopeia, Brand, Teemo, Singed." },
          { name: "Rookern Lamúrico", icon: item(2504), status: "situacional", badge: "Burst AP",
            text: "Contra o AP que te explode: Evelynn, Annie, Zoe." },
          { name: "Presságio de Randuin", icon: item(3143), status: "situacional", badge: "Vs. críticos",
            text: "Contra muitos campeões de crítico. Sem segredo, e tanka muito." },
          { name: "Anjo Guardião", icon: item(3026), status: "situacional", badge: "Último item",
            text: "EU costumo fazer de último item, quando a situação é extrema e não dá para vacilar." }
        ]
      }
    ],
    unused: {
      note: "Não faço Limite da Razão nem Mandíbula de Malmortius porque os itens contra AP acima são muito superiores, e dá até para fazer mais de um.",
      items: [
        { name: "Dançarina Fantasma", icon: item(3046), status: "nao-utilizo", badge: "Não faço" },
        { name: "Limite da Razão", icon: item(3091), status: "nao-utilizo", badge: "Não faço" },
        { name: "Mandíbula de Malmortius", icon: item(3156), status: "nao-utilizo", badge: "Não faço" },
        { name: "Sedenta por Sangue", icon: item(3072), status: "nao-utilizo", badge: "Não faço" }
      ]
    },
    phases: [
      { name: "Early game", text: "Você depende mais do seu dedo: tem que saber clicar para frente. O importante é sobreviver até o spike do primeiro item, que é quando você começa a dar trabalho.", tip: "Priorize o CS, sempre." },
      { name: "Mid game", text: "Aqui muita gente cai pelo macro, e o micro já não pesa tanto. Saiba quando pressionar a side e quando não.", tip: "Priorize o CS, sempre." },
      { name: "Late game", text: "O Yasuo escala muito e é muito forte no late. Saiba quando jogar com o time e se posicionar: você está forte e pode decidir o jogo.", tip: "Priorize o CS, sempre." }
    ]
  };
})((window.YG = window.YG || {}));
