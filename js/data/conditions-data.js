/* ==========================================================================
   Dados: condições de jogo por fase da partida (conteúdo do Hiyamoto,
   com a escrita revisada)
   - faq: perguntas e respostas da fase (opcional)
   ========================================================================== */
(function (YG) {
  "use strict";
  YG.data = YG.data || {};

  YG.data.conditions = [
    {
      name: "Early game",
      text: "No early game você precisa saber ser agressivo e, ao mesmo tempo, tomar muito cuidado. O Yasuo é um boneco de scale: quanto menos você vacilar na fase de rotas, melhor. Então priorize o CS e clique para frente para pegar kills ou qualquer vantagem que aparecer. O seu spike é o primeiro item, tenha paciência até lá.",
      faq: [
        {
          q: "O que fazer se eu estiver na frente?",
          a: "Priorize o CS e o impacto pelo mapa, e tome extremo cuidado com o over. Como o Yasuo é um boneco vulnerável, qualquer erro pode deixar você para trás rapidamente."
        },
        {
          q: "O que fazer se eu estiver atrás?",
          a: "Se você estiver 0/2 ou 0/3, respeite o momento: pare de clicar para frente e responda às waves e aos roams. Só clique para frente se estiver jogando melhor ou tiver uma boa oportunidade de voltar para o jogo. Mas também não é para ficar totalmente passivo."
        }
      ]
    },
    {
      name: "Mid game",
      text: "É no meio do jogo que aparece a maioria dos erros dos jogadores de Yasuo, porque aqui o macro pesa mais. Saiba quando ficar na side e como se posicionar nela, e quando puxar e quando não. Evite morrer à toa nas sides e fique atento ao mapa quando não tiver informação de alguém. Puxe quando tiver informação e puder, e redobre a atenção se não tiver informação ou se o inimigo estiver por perto. Se estiver confiante e souber que dá para fazer um 1v2 ou mais, vá em frente.",
      faq: [
        {
          q: "Quando lutar?",
          a: "A prioridade é lutar quando tiver objetivos. Fora isso, lute quando houver uma chance real de matar com vantagem numérica, em um pickoff ou para pegar um shutdown, principalmente se você tiver knockup, que facilita muito. Mas tenha noção do que está fazendo e se vale a pena. Se decidir que não é uma boa, apenas dê give e deixe o resto se virar."
        }
      ]
    },
    {
      name: "Late game",
      text: "É basicamente a mesma ideia, mas aqui a condição é saber manter uma boa formação e uma boa posição. Qualquer erro pode custar o jogo, e nesse ponto você pode decidir a partida. Então não desperdice por nada qualquer chance de pickoff, ângulo de combo e afins."
    }
  ];
})((window.YG = window.YG || {}));
