/* ==========================================================================
   Yasuo Guide: dados das runas, fragmentos e comparação
   Todo o conteúdo de runas e fragmentos vive aqui. Os componentes apenas
   leem estes objetos e montam a interface.

   status possíveis:
     "principal"   → minha escolha / minha preferência
     "alternativa" → jogável, mas não é a minha preferência
     "situacional" → só em situações específicas
     "nao-utilizo" → fora dos meus setups
   ========================================================================== */
(function (YG) {
  "use strict";

  /* Caminhos das imagens oficiais (Riot Data Dragon). */
  const ICON = {
    precisionTree: "perk-images/Styles/7201_Precision.png",
    resolveTree: "perk-images/Styles/7204_Resolve.png",

    /* Arte própria do Ritmo Fatal, sem fundo (arquivo local). */
    lethalTempo: "assets/img/runas/ritmo-fatal.png",
    /* Arte própria da Agilidade nos Pés, sem fundo (arquivo local). */
    fleetFootwork: "assets/img/runas/agilidade-nos-pes.png",
    /* Arte própria do Triunfo, sem fundo (arquivo local). */
    triumph: "assets/img/runas/triunfo.png",
    /* Arte própria da Absorção Vital, sem fundo (arquivo local). */
    absorbLife: "assets/img/runas/absorcao-vital.png",
    /* Arte própria da Espontaneidade, sem fundo (arquivo local). */
    alacrity: "assets/img/runas/espontaneidade.png",
    /* Arte própria da Linhagem, sem fundo (arquivo local). */
    bloodline: "assets/img/runas/linhagem.png",
    /* Arte própria do Até a Morte, sem fundo (arquivo local). */
    lastStand: "assets/img/runas/ate-a-morte.png",
    /* Arte própria do Dilacerar, sem fundo (arquivo local). */
    cutDown: "assets/img/runas/dilacerar.png",

    /* Arte própria do Osso Revestido, sem fundo (arquivo local). */
    bonePlating: "assets/img/runas/osso-revestido.png",
    /* Arte própria dos Ventos Revigorantes, sem fundo (arquivo local). */
    secondWind: "assets/img/runas/ventos-revigorantes.png",
    /* Arte própria do Crescimento Excessivo, sem fundo (arquivo local). */
    overgrowth: "assets/img/runas/crescimento-excessivo.png",
    /* Arte própria do Revitalizar, sem fundo (arquivo local). */
    revitalize: "assets/img/runas/revitalizar.png",
    /* Arte própria do Inabalável, sem fundo (arquivo local). */
    unflinching: "assets/img/runas/inabalavel.png",
    /* Arte própria do Golpe de Escudo, sem fundo (arquivo local). */
    shieldBash: "assets/img/runas/golpe-de-escudo.png",

    /* Arte própria do fragmento de velocidade de ataque (arquivo local). */
    shardAttackSpeed: "assets/img/runas/aspeed.png",
    /* Arte própria do fragmento de força adaptativa (arquivo local). */
    shardAdaptive: "assets/img/runas/forca-adaptativa.png",
    /* Arte própria do fragmento de vida escalável (arquivo local). */
    shardHealthScaling: "assets/img/runas/vida-escalavel.png",
    /* Arte própria do fragmento de velocidade de movimento (arquivo local). */
    shardMoveSpeed: "assets/img/runas/velocidade-movimento.png",
    /* Arte própria do fragmento de vida fixa (arquivo local). */
    shardHealthFlat: "assets/img/runas/vida-fixa.png",
    /* Arte própria do fragmento de tenacidade (arquivo local). */
    shardTenacity: "assets/img/runas/tenacidade.png"
  };

  YG.icons = ICON;

  /* ---------------------------------------------------------------------- */
  /* RUNAS PRIMÁRIAS — PRECISÃO / RITMO FATAL                                */
  /* ---------------------------------------------------------------------- */
  YG.data = YG.data || {};

  YG.data.precision = {
    tree: { name: "Precisão", icon: ICON.precisionTree },
    slots: [
      {
        step: "Primeira runa",
        title: "Ritmo Fatal",
        lead: "Minha escolha para lanes em que existe possibilidade de trocar dano frequentemente.",
        body: "Ela favorece as trocas: quanto mais a luta se prolonga, mais o dano se acumula. É isso que encaixa no combo do Yasuo nas lanes em que dá para trocar o tempo todo.",
        options: [
          {
            name: "Ritmo Fatal",
            icon: ICON.lethalTempo,
            status: "principal",
            badge: "Minha escolha",
            tip: "Uso sempre que for lane de trade. Favorece as trocas e o potencial de dano acumulado durante os combates."
          }
        ]
      },
      {
        step: "Segunda runa",
        title: "Triunfo ou Absorção Vital",
        lead: "Minha preferência é Triunfo.",
        body: "Absorção Vital também é jogável, mas prefiro bem mais o Triunfo. Na maioria das vezes ele será melhor, porque o Yasuo frequentemente se encontra em situações de alto risco, e nessas situações a recuperação de vida pode fazer diferença e salvar uma luta.",
        options: [
          {
            name: "Triunfo",
            icon: ICON.triumph,
            status: "principal",
            badge: "Minha preferência",
            tip: "Na maioria das vezes é melhor: o Yasuo vive em situações de alto risco e a recuperação de vida acaba salvando muito."
          },
          {
            name: "Absorção Vital",
            icon: ICON.absorbLife,
            status: "alternativa",
            badge: "Jogável",
            tip: "Também é jogável, mas prefiro bem mais o Triunfo."
          }
        ]
      },
      {
        step: "Terceira runa",
        title: "Espontaneidade ou Linhagem",
        lead: "Minha preferência é Espontaneidade.",
        body: "Espontaneidade entra para obter velocidade de ataque. Linhagem é a alternativa para escalar por conta da sustentação e cura. Apesar de Linhagem ser jogável, prefiro Espontaneidade.",
        options: [
          {
            name: "Espontaneidade",
            official: "Lenda: Espontaneidade",
            icon: ICON.alacrity,
            status: "principal",
            badge: "Minha preferência",
            tip: "Para obter velocidade de ataque."
          },
          {
            name: "Linhagem",
            official: "Lenda: Linhagem",
            icon: ICON.bloodline,
            status: "alternativa",
            badge: "Jogável",
            tip: "Alternativa para escalar por conta da sustentação e cura."
          }
        ]
      },
      {
        step: "Quarta runa",
        title: "Até a Morte ou Dilacerar",
        lead: "Até a Morte é minha escolha na maioria das partidas.",
        body: "Dilacerar deve ser utilizado somente contra campeões muito resistentes, com maior quantidade de vida máxima.",
        options: [
          {
            name: "Até a Morte",
            icon: ICON.lastStand,
            status: "principal",
            badge: "Na maioria das partidas",
            tip: "Minha escolha na maioria das partidas."
          },
          {
            name: "Dilacerar",
            icon: ICON.cutDown,
            status: "situacional",
            badge: "Situacional",
            tip: "Somente contra campeões muito resistentes, com maior quantidade de vida máxima."
          }
        ]
      }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /* RUNAS SECUNDÁRIAS — DETERMINAÇÃO                                         */
  /* ---------------------------------------------------------------------- */
  YG.data.resolve = {
    tree: { name: "Determinação", icon: ICON.resolveTree },
    slots: [
      {
        step: "Primeira escolha",
        title: "Osso Revestido",
        lead: "Utilize contra lanes melee.",
        body: "Sem segredo, com exceção de Gangplank.",
        options: [
          {
            name: "Osso Revestido",
            icon: ICON.bonePlating,
            status: "situacional",
            badge: "Contra melee",
            tip: "Contra lanes melee. Sem segredo, com exceção de Gangplank."
          }
        ]
      },
      {
        step: "Segunda escolha",
        title: "Ventos Revigorantes",
        lead: "Utilize contra lanes ranged no geral.",
        body: "É essencial recuperar vida durante a fase de rotas por conta do poke recebido.",
        options: [
          {
            name: "Ventos Revigorantes",
            icon: ICON.secondWind,
            status: "situacional",
            badge: "Contra ranged",
            tip: "Contra lanes ranged no geral: recuperar vida na fase de rotas por conta do poke recebido."
          }
        ]
      },
      {
        step: "Terceira escolha",
        title: "Crescimento Excessivo ou Revitalizar",
        lead: "Crescimento Excessivo na maioria dos jogos.",
        body: "Crescimento Excessivo é minha escolha na maioria dos jogos, principalmente quando quero escalar. Revitalizar, utilizo somente quando preciso de defesa extrema ou quando preciso de muita cura.",
        options: [
          {
            name: "Crescimento Excessivo",
            icon: ICON.overgrowth,
            status: "principal",
            badge: "Na maioria dos jogos",
            tip: "Minha escolha na maioria dos jogos, principalmente quando quero escalar."
          },
          {
            name: "Revitalizar",
            icon: ICON.revitalize,
            status: "situacional",
            badge: "Situacional",
            tip: "Somente quando preciso de defesa extrema ou de muita cura."
          }
        ]
      }
    ],
    unused: [
      { name: "Inabalável", icon: ICON.unflinching, status: "nao-utilizo", badge: "Não utilizo", tip: "Não faz parte dos meus setups." },
      { name: "Golpe de Escudo", icon: ICON.shieldBash, status: "nao-utilizo", badge: "Não utilizo", tip: "Não faz parte dos meus setups." }
    ]
  };

  /* ---------------------------------------------------------------------- */
  /* FRAGMENTOS DE ATRIBUTOS                                                  */
  /* ---------------------------------------------------------------------- */
  YG.data.shards = [
    {
      step: "Primeiro fragmento",
      title: "Velocidade de ataque",
      lead: "Sempre utilizo velocidade de ataque. Não existe exceção nos meus setups.",
      options: [
        { name: "Velocidade de ataque", short: "ASPEED", icon: ICON.shardAttackSpeed, status: "principal", badge: "Sempre", text: "Sem exceção nos meus setups." }
      ]
    },
    {
      step: "Segundo fragmento",
      title: "Força adaptativa ou vida escalável",
      lead: "Força adaptativa na maioria das vezes.",
      options: [
        { name: "Força adaptativa", icon: ICON.shardAdaptive, status: "principal", badge: "Na maioria das vezes", text: "Minha escolha na maioria das vezes." },
        { name: "Vida escalável", icon: ICON.shardHealthScaling, status: "situacional", badge: "Vs. Juggernauts e tanks", text: "Alterno para duas opções de vida escalável somente quando estou contra Juggernauts ou tanks." }
      ]
    },
    {
      step: "Terceiro fragmento",
      title: "Depende da composição adversária",
      lead: "As escolhas dependem da composição adversária.",
      options: [
        { name: "Velocidade de movimento", icon: ICON.shardMoveSpeed, status: "situacional", badge: "Só no mid", text: "Utilizo somente no mid para facilitar rotações, mas não considero muito viável." },
        { name: "Vida fixa (+65)", icon: ICON.shardHealthFlat, status: "situacional", badge: "Vs. squishies", text: "Minha escolha contra composições com campeões squishy." },
        { name: "Tenacidade", icon: ICON.shardTenacity, status: "situacional", badge: "Muito CC inimigo", text: "Utilizo quando existe uma quantidade muito grande de controle de grupo (CC) na equipe adversária." },
        { name: "Vida escalável", icon: ICON.shardHealthScaling, status: "situacional", badge: "Priorizar scale", text: "Outra opção quando quero priorizar o scale." }
      ]
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* COMPARAÇÃO — RITMO FATAL x FLEET FOOTWORK                                */
  /* ---------------------------------------------------------------------- */
  YG.data.keystones = [
    {
      id: "trade",
      scenario: "Lane de trade",
      name: "Ritmo Fatal",
      icon: ICON.lethalTempo,
      status: "principal",
      badge: "Setup principal",
      priority: "Trocar dano",
      text: "Utilizado quando existe possibilidade de realizar trades. Oferece maior potencial de dano nas trocas.",
      points: ["Possibilidade de realizar trades", "Maior potencial de dano nas trocas", "Dano adaptativo que se acumula no combo"]
    },
    {
      id: "poke",
      scenario: "Poke extremo",
      name: "Agilidade nos Pés",
      icon: ICON.fleetFootwork,
      status: "situacional",
      badge: "Situacional",
      priority: "Sobreviver à fase de rotas",
      text: "Utilizado quando existe poke extremo e a prioridade é conseguir sustentação durante a fase de rotas.",
      points: ["Poke extremo na lane", "Healar na lanephase", "Sustentação acima do dano nas trocas"]
    }
  ];

  /* Rótulos usados pelos selos de status. */
  YG.statusLabel = {
    principal: "Escolha principal",
    alternativa: "Alternativa",
    situacional: "Situacional",
    "nao-utilizo": "Não utilizo"
  };
})((window.YG = window.YG || {}));
