/* ==========================================================================
   Dados: combos do Yasuo (conteúdo do Hiyamoto, com a escrita revisada)
   - keys: sequência de teclas exibida em "teclas"
   - video: caminho do vídeo curto em assets/video/ (null = ainda sem vídeo)
   - tag, situations e tip são opcionais; keys pode ficar vazio
   ========================================================================== */
(function (YG) {
  "use strict";
  YG.data = YG.data || {};

  YG.data.combos = [
    {
      id: "eqf",
      name: "EQ Flash",
      keys: ["E", "Q", "Flash"],
      text: "O E+Q+Flash padrão do Yasuo serve para diminuir o tempo de reação do inimigo.",
      situations: [
        "Você precisa matar sem dar tempo para o inimigo reagir.",
        "Você precisa alcançar um alvo que está longe."
      ],
      video: "assets/video/eqf.mp4",
      poster: "assets/video/eqf-poster.webp"
    },
    {
      id: "eqf-insta",
      name: "E+Q+F Insta Combo",
      tag: "Insta combo · Segunda variação",
      keys: ["E", "Q", "Flash"],
      text: "Esse E+Q+Flash já é um pouco mais avançado. Agora o objetivo é o inimigo não ter nenhuma reação: ele só consegue counterar se antecipar e prever o combo.",
      tip: {
        label: "Como facilitar",
        text: "Deixe o dedo anelar no Q, o do meio no E e o indicador no F ou no D. Apertando os três ao mesmo tempo, a chance de o combo sair instantâneo é de 99%."
      },
      video: "assets/video/eqf-insta.mp4",
      poster: "assets/video/eqf-insta-poster.webp"
    },
    {
      id: "eqfr-insta",
      name: "E+Q+Flash+R Insta",
      tag: "Insta combo · Terceira variação",
      keys: ["E", "Q", "Flash", "R"],
      text: "Esse combo serve para combar e executar instantaneamente em situações de alto risco.",
      situations: [
        "Você está com pouca vida.",
        "Você precisa desviar de algo essencial."
      ],
      video: "assets/video/eqfr-insta.mp4",
      poster: "assets/video/eqfr-insta-poster.webp"
    },
    {
      id: "eqr",
      name: "E+Q+R Combo",
      tag: "Essencial",
      keys: ["E", "Q", "R"],
      text: "Esse combo é extremamente importante e essencial de saber executar. O objetivo é causar mais dano do que apertando só o R.",
      tip: {
        label: "Inimigo com pouca vida",
        text: "Se o inimigo estiver com pouca vida e você der E+Q+R, ele toma IK (instakill)."
      },
      video: "assets/video/eqr.mp4",
      poster: "assets/video/eqr-poster.webp"
    },
    {
      id: "eqr-insta",
      name: "Q3+E+Q+R Combo (versão instantânea)",
      tag: "Insta combo · Versão instantânea",
      keys: ["Q3", "E", "Q", "R"],
      text: "A versão instantânea do E+Q+R.",
      video: "assets/video/eqr-insta.mp4",
      poster: "assets/video/eqr-insta-poster.webp"
    },
    {
      id: "feqr",
      name: "Q3+Flash+E+Q+R",
      tag: "Segunda variação",
      keys: ["Q3", "Flash", "E", "Q", "R"],
      text: "Assim que o inimigo estiver em knockup, se você não tiver atalho para dar o E+Q+R, pode usar o Flash e causar mais dano. E o combo também é bonito.",
      situations: [
        "Você precisa necessariamente causar mais dano com o E+Q+R."
      ],
      video: "assets/video/feqr.mp4",
      poster: "assets/video/feqr-poster.webp"
    },
    {
      id: "keyblade",
      name: "Keyblade Combo",
      tag: "Keyblade",
      keys: ["E", "Q", "Flash", "AA", "E", "Q", "R"],
      text: "Esse combo junta o E+Q+Flash e o E+Q+R. O objetivo é neutralizar o tempo de reação e causar mais dano na execução do E+Q+R.",
      video: "assets/video/keyblade.mp4",
      poster: "assets/video/keyblade-poster.webp"
    },
    {
      id: "keyblade-windwall",
      name: "Keyblade Windwall Combo",
      tag: "Keyblade Windwall · Segunda variação",
      keys: ["E", "Q", "Flash", "AA", "W", "E", "Q", "R"],
      text: "Tem o mesmo objetivo de neutralizar o tempo de reação e causar mais dano na execução do E+Q+R.",
      situations: [
        "Você precisa bloquear algum projétil durante o combo."
      ],
      video: "assets/video/keyblade-windwall.mp4",
      poster: "assets/video/keyblade-windwall-poster.webp"
    }
  ];
})(window.YG = window.YG || {});
