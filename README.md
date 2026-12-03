# Yasuo · The Way of the Wind

Guia pessoal de runas, build e matchups do Yasuo (League of Legends),
criado por **Hiyamoto**. Todo o conteúdo do guia é de autoria dele.

Site desenvolvido por **@navas.vibecode**.

Site estático: HTML, CSS e JavaScript puros, sem build e sem dependências.

## Como abrir

- **Mais simples:** dê dois cliques em `index.html`.
- **Recomendado (igual ao site publicado):** rode um servidor local na pasta:
  ```bash
  python3 -m http.server 8000
  # depois abra http://localhost:8000
  ```
- **Publicar:** envie a pasta inteira para Netlify, Vercel, GitHub Pages ou
  qualquer hospedagem estática. Não há etapa de build.

## Estrutura

```
yasuo-guide/
├── index.html                 Página 1: capa, Sobre o Hiyamoto e O campeão
├── runas.html                 Página 2: Precisão, Determinação, fragmentos, setup alternativo e filosofia
├── build.html                 Página 3: itens, itens que não faço e fases do jogo
├── matchups.html              Página 4: matchups do Top e do Mid, com busca e filtro
├── css/
│   └── style.css              Folha de estilo única, dividida em 6 seções numeradas
├── js/
│   ├── core/
│   │   └── assets.js          Caminho das imagens, fallback, monograma e escape de texto
│   ├── data/                  CONTEÚDO do guia (edite aqui)
│   │   ├── guide-data.js      Runas, fragmentos e comparação Ritmo Fatal × Agilidade
│   │   ├── build-data.js      Itens, itens que não faço e fases do jogo
│   │   └── matchups-data.js   Matchups do Top e do Mid
│   ├── components/            Pedaços de interface reutilizáveis
│   │   ├── rune-card.js       Card de runa, bloco da árvore e trilha resumida
│   │   ├── shard-row.js       Linha de fragmentos
│   │   ├── item-card.js       Card de item, grupo da build e fase do jogo
│   │   ├── keystone-compare.js Seletor "Lane de trade / Poke extremo"
│   │   └── tooltip.js         Balões de explicação das runas
│   ├── ui/                    Comportamentos da página
│   │   ├── navigation.js      Menu, link ativo, rolagem suave, botão de topo
│   │   ├── reveal.js          Animação de entrada ao rolar
│   │   ├── fit-text.js        Mantém frases em uma linha só
│   │   └── lightbox.js        Ampliar as imagens do "Sobre"
│   ├── effects/
│   │   └── wind-canvas.js     Partículas de brasa/vento no fundo
│   └── pages/                 Ponto de entrada de cada página
│       ├── guide.js           Início, runas e build (monta só o que existe na página)
│       └── matchups.js
├── assets/
│   ├── img/
│   │   ├── arte/              Arte da página inicial e do rodapé
│   │   ├── runas/             Ícones das runas e fragmentos
│   │   ├── itens/             Ícones dos itens
│   │   ├── campeoes/          Ícones dos campeões (matchups)
│   │   └── sobre/             Prints de Grão-Mestre
│   └── svg/favicon.svg
├── scripts/
│   ├── baixar-imagens.sh      Baixa os 2 ícones que ainda vêm da Riot (Mac/Linux)
│   └── baixar-imagens.ps1     O mesmo para Windows
├── .editorconfig
└── .gitignore
```

## Boas práticas adotadas

- **Conteúdo separado da interface:** todo texto do guia fica em `js/data/`.
  Para mudar uma runa, item ou matchup, edite só esses arquivos.
- **Componentes reutilizáveis:** cada pedaço de interface é uma função em
  `js/components/` que recebe dados e devolve HTML.
- **Sem variáveis globais soltas:** tudo vive no namespace `window.YG`.
- **Segurança:** todo texto vindo dos dados passa por `YG.esc()` antes de
  virar HTML.
- **CSS único e organizado:** um só `style.css`, com variáveis de cor e fonte
  no topo, sem regras duplicadas.
- **Acessibilidade:** link "Pular para o conteúdo", foco visível, `aria-*` nos
  menus, abas e tooltips, textos alternativos e respeito a "reduzir movimento".
- **Desempenho:** imagens em WebP, carregamento preguiçoso (`loading="lazy"`),
  scripts com `defer` e animações só com `transform`/`opacity`.
- **SEO:** título, descrição e Open Graph em cada página.

## Editando o conteúdo

| Arquivo | O que muda |
|---|---|
| `js/data/guide-data.js` | Runas, fragmentos e a comparação de keystones |
| `js/data/build-data.js` | Itens da build, itens que não faço e fases do jogo |
| `js/data/matchups-data.js` | Matchups (`tier`: `dificil`, `skill`, `mediana`, `tranquila`) |

Status das runas e itens: `principal`, `alternativa`, `situacional`, `nao-utilizo`.
O selo, a cor e o tooltip saem automaticamente desse campo.

## Imagens

Quase todas as imagens estão dentro do projeto. Só os dois símbolos das
árvores (Precisão e Determinação) ainda vêm do servidor da Riot. Para o site
funcionar 100% offline, rode `scripts/baixar-imagens` e troque
`USE_LOCAL = false` para `true` em `js/core/assets.js`.

## Aviso legal

Yasuo Guide não é endossado pela Riot Games. League of Legends, Yasuo e as
artes e ícones utilizados são propriedade da Riot Games, Inc.
