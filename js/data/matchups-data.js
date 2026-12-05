/* ==========================================================================
   Yasuo Guide: matchups do top e do mid (conteúdo do Hiyamoto, resumido)
   key  = nome do campeão no Data Dragon (ícone)
   tier = classificação tirada das palavras dele:
          dificil | skill | mediana | tranquila | (vazio = ele não classificou)
   ========================================================================== */
(function (YG) {
  "use strict";

  YG.data = YG.data || {};

  YG.data.tiers = {
    dificil:   { label: "Difícil" },
    skill:     { label: "Skill matchup" },
    mediana:   { label: "Mediana" },
    tranquila: { label: "Tranquila" }
  };

  YG.data.matchups = [
    { name: "Darius", key: "Darius", tier: "dificil", text: "Uma das piores lanes do Yasuo, mas não é impossível. Na trade, dê o E quando ele for usar o Q. No geral evite tradar e tente baitar o E dele. Se der para pokear e sair, saia: trade longa você perde." },
    { name: "Volibear", key: "Volibear", tier: "dificil", text: "Lane horrível, mas jogável se você baitar o Q ou ele usar à toa. Trade curta sempre que puder e nunca tome o E nem o segundo W. Depois que ele usa o E fica mais tranquilo." },
    { name: "Pantheon", key: "Pantheon", tier: "dificil", text: "Lane ruim, mas dá para vencer. Desvie ou baite o Q. Seu W também cancela o Q arremessado. Cuidado ao pressionar perto da torre dele. Quando ele usar o E, surfe nele para atacar por trás." },
    { name: "Olaf", key: "Olaf", tier: "dificil", text: "Difícil, mas vencível. Cancele ou baite o Q, pokeie sem ficar colado nele o tempo todo e tome muito cuidado pós-nível 6." },
    { name: "Irelia", key: "Irelia", tier: "skill", text: "Você bloqueia o E e a ult. No top ela costuma ser mais problemática, mas dá para vencer jogando melhor. Sempre que ela for dar o Q, antecipe e dê o Q1/Q3 no minion." },
    { name: "Renekton", key: "Renekton", tier: "dificil", text: "Extremamente ruim, mas jogável. Trade no early quando ele estiver sem a passiva. Dá para prever o E dele e usar o seu E junto para ganhar distância (mecânica difícil). No geral, trade curta baitando W/E e muito cuidado pós-6." },
    { name: "Riven", key: "Riven", tier: "skill", text: "Pende mais para a Riven. Baite pelo menos um Q (se der, todos), preveja o E dela e cancele a ult se possível." },
    { name: "Mordekaiser", key: "Mordekaiser", tier: "mediana", text: "Desvie ou baite Q/E, faça trades curtas e tenha MUITO cuidado com o seu posicionamento pós-6." },
    { name: "Garen", key: "Garen", tier: "mediana", text: "Lane chata, mas jogável. Com bom spacing e cancelando o Q dele já está ótimo. Use os minions para não tomar o dano do E." },
    { name: "Aatrox", key: "Aatrox", tier: "mediana", text: "Jogável se você evitar o dano do Q, ou ao menos não tomar a ponta. Você cancela o W e o E dele é previsível." },
    { name: "Kennen", key: "Kennen", tier: "mediana", text: "Pode começar de E e upar o E para ir e voltar. Evite tomar muito poke e cancele o Q. Pressionar contra ele não é muito recomendado." },
    { name: "Quinn", key: "Quinn", tier: "tranquila", text: "Muito fácil. Evite o poke nos níveis 1 e 2; do 3 em diante já dá para jogar. Não pressione o tempo todo, faça freeze sempre que possível. Você cancela o cegar e os ataques básicos." },
    { name: "Ornn", key: "Ornn", tier: "tranquila", text: "Muito tranquilo. Você cancela o Q e a ult; só não tome W/E à toa e evite ficar perto de terrenos." },
    { name: "Dr. Mundo", key: "DrMundo", tier: "tranquila", text: "Você cancela o Q dele, então no geral é só desviar. Você deve vencer." },
    { name: "Swain", key: "Swain", tier: "tranquila", text: "Muito tranquilo: você cancela Q/E e o W é quase impossível de tomar. Com sua mobilidade, tradando você provavelmente vence. Atenção pós-6." },
    { name: "Singed", key: "Singed", tier: "tranquila", text: "Evite o gás, movimente-se bem e cuidado ao pressionar para não tomar o puxão. Você deve vencer." },
    { name: "Gnar", key: "Gnar", tier: "tranquila", text: "Muito tranquila: você cancela o AA e o Q (ida e volta). Cuidado com o Mega Gnar: nessa forma, desvie ou cancele o Q e evite o stun. O pulo dá para evitar se houver atalhos para surfar. Atenção ao pressionar." },
    { name: "Jax", key: "Jax", tier: "dificil", text: "Muito perigoso: trade longa você não vence. Dá para sair do E dele usando seu E nele no corpo a corpo, e quando ele for usar o Q é uma boa hora para o E. Mal posicionado ou errando, você morre, principalmente pós-6." },
    { name: "Gwen", key: "Gwen", tier: "skill", text: "Evite o Q dela, principalmente carregado, e dá para tradar de boa. Você cancela a ult, então é jogável." },
    { name: "Nasus", key: "Nasus", tier: "mediana", text: "Priorize freezar e punir ao máximo para ele não stackar, porque o boneco é full scale. Na trade no early você vence; pós-6 complica." },
    { name: "Fiora", key: "Fiora", tier: "skill", text: "Difícil e de dedo. Evite tomar os Q com a marca. Você cancela o W dela e pode ficar perto da parede para ela não estourar todas as marcas." },
    { name: "K'Sante", key: "KSante", tier: "mediana", text: "Desvie ou baite o Q, o E/Q e o W, e você pode tradar. Pós-6, mais atenção." },
    { name: "Sion", key: "Sion", tier: "tranquila", text: "Evite o Q e trade com ele." },
    { name: "Gragas", key: "Gragas", tier: "tranquila", text: "Evite o E e você provavelmente vence. Você cancela o Q e o R, então é bem tranquilo." },
    { name: "Jayce", key: "Jayce", tier: "dificil", text: "Bem desconfortável. Evite os pokes e use o W principalmente na bola de energia, grande ou pequena. Com o martelo dá para desviar do pulo, mas é fácil ele te punir, te jogar longe e fugir. Em trade longa, se ele errar, morre." },
    { name: "Gangplank", key: "Gangplank", tier: "dificil", text: "Desconfortável. Não tome os barris (ou tire-os) na trade e você tem chance. Seu W cancela o Q dele, mas use com inteligência. Se acertar a ult, use-a na hora por causa do W dele." },
    { name: "Camille", key: "Camille", tier: "skill", text: "Baite ou desvie do W dela; você também cancela o E. Evite tomar o Q2." },
    { name: "Malphite", key: "Malphite", tier: "tranquila", text: "Aproveite ao máximo o early para punir, porque depois disso é só com Lembranças do Lorde Dominik, e olhe lá." },
    { name: "Cho'Gath", key: "Chogath", tier: "mediana", text: "Puna bastante no early, evite o Q e cuidado pós-6." },
    { name: "Kayle", key: "Kayle", tier: "tranquila", text: "Tranquila, você ganha de boa. Só pós-6 evite tomar muito poke." },
    { name: "Sett", key: "Sett", tier: "dificil", text: "Lane horrível: se der espaço, principalmente perto da wave, você morre. Desvie ou baite o E, não tome o W e faça trocas curtas para não tomar 100 a 0." },
    { name: "Shen", key: "Shen", tier: "tranquila", text: "Fácil. Cancele a ida do Q para ele não pegar a passiva e não tome o E (desvie ou baite) que você ganha." },
    { name: "Zaahen", key: "Zaahen", tier: "skill", text: "Cancele o W e evite a ult. No geral, não deixe ele stackar a passiva. No Q, tenha bom spacing ou saia pelos minions para não tomar o Q2." },
    { name: "Teemo", key: "Teemo", tier: "tranquila", text: "Você vence: cancela tudo dele com o W. Compre a lente vermelha." },
    { name: "Rumble", key: "Rumble", tier: "mediana", text: "Cuidado quando ele stackar a passiva e evite o dano do foguinho. Você cancela o Q dele; atenção pós-6." },
    { name: "Akali", key: "Akali", tier: "skill", text: "Dá para fazer E-Q-W para surfar, aplicar o dano do Q e usar o W para cancelar ou baitar o Q dela. O mais importante é cancelar ou não tomar o E. Se ela der o W, saia com o E nos minions, ou EQ nos minions para tentar acertá-la. Pós-6 é muito perigoso." },
    { name: "Illaoi", key: "Illaoi", tier: "mediana", text: "Vencível se você não tomar o E. Tomou, já era. Desvie ou baite o Q, baite também o W e cuidado pós-6." },
    { name: "Maokai", key: "Maokai", tier: "tranquila", text: "De boa, você vence em trade curta ou longa." },
    { name: "Trundle", key: "Trundle", tier: "mediana", text: "Priorize trade curta. Ele é bem forte antes do nível 5, mas é vencível. Pós-6, em trade longa você não vence. Baite a ult dele primeiro." },
    { name: "Tryndamere", key: "Tryndamere", tier: "dificil", text: "Difícil. Não tome o E à toa e cuide do posicionamento. Use bem o seu E e pokeie sem tomar dano. Pós-6, muito cuidado: priorize trades curtas ou faça ele gastar a ult." },
    { name: "Poppy", key: "Poppy", tier: "dificil", text: "Desconfortável, mas vencível se você não ficar perto de paredes e não usar o E à toa." },
    { name: "Wukong", key: "MonkeyKing", tier: "tranquila", text: "Você vence trade curta e longa com tranquilidade." },
    { name: "Yorick", key: "Yorick", tier: "mediana", text: "Você vence, mas cuidado com o E e com a Donzela (R). Puna ao máximo antes do 6: em trade longa com a Donzela, a chance dele vencer é maior." },
    { name: "Tahm Kench", key: "TahmKench", tier: "tranquila", text: "Você vence. Não tome o Q à toa (dá para cancelar) e cuidado perto da torre pós-6." },
    { name: "Kled", key: "Kled", tier: "mediana", text: "Não tome o Q, seu W cancela. Se ele estiver sem o calango, fique atento se vai voltar ou não: isso pode decidir a lane." },
    { name: "Ambessa", key: "Ambessa", tier: "skill", text: "Tipo uma Riven, só que mais tranquila. Desvie ou baite a ult, baite os Q e desvie do Q2." },
    { name: "Urgot", key: "Urgot", tier: "mediana", text: "Não tome o E. Você cancela o W dele com o seu W, desvia fácil do Q e cancela a ult. Sem tomar o E, trade curta ou longa você provavelmente vence." },
    { name: "Warwick", key: "Warwick", tier: "mediana", text: "Puna e não deixe ele se aproximar para ficar dando Q. Não encurte a distância e, no corpo a corpo, não tome o fear. Pós-6, muito cuidado." }
  ];

  /* Matchups do mid (conteúdo do Hiyamoto, resumido). */
  YG.data.matchupsMid = [
    { name: "Lissandra", key: "Lissandra", tier: "mediana", text: "Tente baitar o W e cancelar o Q ou o E. Evitando muito poke e jogando mais perto da sua torre, fica tranquilo de lidar." },
    { name: "Akali", key: "Akali", tier: "skill", text: "A lane é mais curta, então cuidado para não tomar dano à toa e não conseguir revidar por causa da fumaça. No geral, cancele o E sempre." },
    { name: "Vladimir", key: "Vladimir", tier: "dificil", text: "Difícil, mas vencível. Evite principalmente o Q3, cancele o E dele e cuidado com a poça. De resto, você tem que jogar melhor: não dá para subestimar." },
    { name: "Anivia", key: "Anivia", tier: "mediana", text: "Não subestime ela. Você cancela o Q e o E, então é só tomar cuidado com o poke." },
    { name: "Ahri", key: "Ahri", tier: "mediana", text: "Jogável. Guarde o seu W para o charme dela e você provavelmente vence." },
    { name: "Zed", key: "Zed", tier: "skill", text: "Skill matchup, mas é para você vencer. Você cancela as shurikens, então basta ter timing para o R dele e evitar o poke da sombra." },
    { name: "Yone", key: "Yone", tier: "skill", text: "Seu early é mais favorecido, e dá para ir para cima quando ele gastar o Q para farmar. No geral, cuidado com o seu E." },
    { name: "Syndra", key: "Syndra", tier: "tranquila", text: "Totalmente vencível. Se você desviar do stun, ela não pode fazer mais nada: é só se aproximar e matar. Você também cancela a ult, então evite o poke dela, que é bem previsível." },
    { name: "Veigar", key: "Veigar", tier: "tranquila", text: "Sem segredo. Você cancela o Q, sai fácil do W e também cancela o R, então ele não pode fazer nada." },
    { name: "Akshan", key: "Akshan", tier: "tranquila", text: "O nível 1 dele é MUITO forte, então cuidado. Do nível 3 em diante o seu jogo começa. Você cancela o Q e o R dele, então com o W disponível fica tranquilo." },
    { name: "Sylas", key: "Sylas", tier: "skill", text: "Skill matchup, mas é para você vencer. Você cancela o E e o R dele. Se ele errar o E ou você cancelar, fica bem vencível, principalmente se usar o W para impedir que ele pegue a sua ult." },
    { name: "LeBlanc", key: "Leblanc", tier: "dificil", text: "Lane difícil. Evite pressionar o tempo inteiro. Desvie ou cancele a corrente dela (E) para não estourar, não tome poke à toa e trade quando ela usar o W." },
    { name: "Talon", key: "Talon", tier: "tranquila", text: "Fácil. Use o seu W para cancelar o W dele, na ida ou na volta, e você também cancela o R. É só clicar para frente e não deixar ele ativar a passiva." },
    { name: "Katarina", key: "Katarina", tier: "tranquila", text: "Muito fácil, não tem o que ela possa fazer. Você cancela o Q e o R dela. Só não use o seu Q de forma muito óbvia, para ela não desviar com o E." },
    { name: "Aurora", key: "Aurora", tier: "mediana", text: "Você cancela o Q, mas fique atento ao uso do seu W e ao dano dela, que é MUITO alto. Pós-6 complica ainda mais. Evite o poke no early e puna quando ela usar mal o W ou o E." },
    { name: "Ryze", key: "Ryze", tier: "mediana", text: "Você deve vencer, mas fique atento a como usa o seu W. No geral, é só clicar para frente e matar." },
    { name: "Twisted Fate", key: "TwistedFate", tier: "tranquila", text: "A lane mais fácil que existe. Use o seu W quando ele for jogar a carta amarela (ou outra) em você e mate ele." },
    { name: "Orianna", key: "Orianna", tier: "mediana", text: "Ela te dá muito poke, então fique atento. Você para o Q dela e, em trade longa, você vence." },
    { name: "Lux", key: "Lux", tier: "mediana", text: "Você para as skills dela, menos o R, mas ela dá muito dano na lane. Cuidado com como você surfa e usa o W. Quando ela gastar o Q à toa, vá para cima e bata, ou use o W." },
    { name: "Seraphine", key: "Seraphine", tier: "tranquila", text: "Extremamente fácil: você cancela TUDO dela. É só clicar para frente que você vence." },
    { name: "Hwei", key: "Hwei", tier: "dificil", text: "Difícil, porque ele tem MUITA variedade de skills. Cuidado principalmente com o fear. O resto dá para desviar, baitar ou cancelar algumas com o W, e o R você também cancela. No geral, evite tomar muito poke do Q." },
    { name: "Ekko", key: "Ekko", tier: "mediana", text: "Você ganha dele, mas não pode cair no W. Você cancela o Q, o que também facilita tradar." },
    { name: "Zoe", key: "Zoe", tier: "mediana", text: "Use o seu W na bolha dela, que é a principal fonte de burst. Evitando isso, você mata ela de boa." },
    { name: "Corki", key: "Corki", tier: "tranquila", text: "Fácil, você ganha. Só não tome a metralhadora à toa. As outras skills você cancela com o W." },
    { name: "Xerath", key: "Xerath", tier: "tranquila", text: "Muito fácil. Você cancela o Q e o E (não o W e o R). Use o seu W principalmente no E dele e clique para frente que você mata." },
    { name: "Mel", key: "Mel", tier: "mediana", text: "Com a Mel sem refletir projéteis, ficou mais fácil. Baite o Q dela quando puder e cancele o stun que você vence." },
    { name: "Fizz", key: "Fizz", tier: "mediana", text: "Você vence se conseguir revidar o dano, e em trade longa você vence. Você cancela o R, então é só tomar muito cuidado com o E dele." },
    { name: "Locke", key: "Locke", tier: "mediana", text: "Cancele com o W ou desvie do Q e do R dele, clique para frente e mate. Mas não subestime: jogando mal ele pode te matar, principalmente se acertar todos os Q." },
    { name: "Cassiopeia", key: "Cassiopeia", tier: "mediana", text: "Se baitar o Q, você vence. Não use o W à toa, porque errando um pouco você perde a troca, curta ou longa. Use o W no E dela e você provavelmente vence." },
    { name: "Taliyah", key: "Taliyah", tier: "dificil", text: "Não surfe quando ela deixar os tijolos no chão, para não tomar stun e muito dano. Use o W no Q dela e jogue melhor. Evitando o máximo de poke, está ótimo." },
    { name: "Viktor", key: "Viktor", tier: "mediana", text: "Você cancela o Q e o E, mas ele tem isso toda hora. Clique para frente quando puder e não tome o stun do W. É uma lane perigosa." },
    { name: "Annie", key: "Annie", tier: "mediana", text: "Boneca insuportável. Fique atento à passiva dela: quando ela não tiver, você pode ir para cima." },
    { name: "Naafiri", key: "Naafiri", tier: "tranquila", text: "Tranquila. Em trade curta você vence usando bem o W ou desviando do Q dela, e em trade longa também vence de boa." },
    { name: "Kassadin", key: "Kassadin", tier: "tranquila", text: "Boneco de scale. Faça freeze nele e, se ele clicar para frente, puna e mate." },
    { name: "Azir", key: "Azir", tier: "mediana", text: "Você cancela o R dele, mas ele te pokeia muito fácil, então saiba quando ir para cima. Tome muito cuidado ao se posicionar perto da torre. Em trade longa e de perto, você vence." },
    { name: "Galio", key: "Galio", tier: "tranquila", text: "Fácil e vencível tranquilamente. Baite ou desvie do E dele, baite o W e cancele o Q. Não tem nada que ele possa fazer." },
    { name: "Qiyana", key: "Qiyana", tier: "skill", text: "Você vence jogando melhor e sem tomar dano à toa no início. Você cancela o R e o Q, então use MUITO bem o seu W." },
    { name: "Vex", key: "Vex", tier: "dificil", text: "Lane difícil. Atenção à passiva dela quando for engajar: se ela não tiver, vá para cima; se tiver, baite ou cancele alguma skill para não tomar o fear. Cuidado com como você se comporta para ela não te dar 100 a 0." },
    { name: "Malzahar", key: "Malzahar", tier: "tranquila", text: "Fácil: clique para frente e ele morre. Não tome o E dele e cuidado pós-6." },
    { name: "Aurelion Sol", key: "AurelionSol", tier: "tranquila", text: "Extremamente fácil, você vence. É só clicar para frente e matar." },
    { name: "Morgana", key: "Morgana", tier: "tranquila", text: "Muito fácil. Você cancela o Q e isso basta. O Escudo Negro dela não tira o dano, então é só clicar para frente e matar." }
  ];

  /* Matchups do bot (conteúdo do Hiyamoto, com a escrita revisada). */
  YG.data.matchupsBot = [
    { name: "Vayne", key: "Vayne", tier: "mediana", text: "Não fique tomando os 3 stacks do W dela igual bobo e cuidado ao se aproximar dos terrenos. Guarde sua wall mais para o E dela ou para o R, caso ela ulte. Se estiver com os minions, aproveite." },
    { name: "Ezreal", key: "Ezreal", tier: "tranquila", text: "Sem muito segredo: você cancela o Q e o W, então é só não ficar tomando o poke dele." },
    { name: "Kalista", key: "Kalista", tier: "mediana", text: "Matchup um pouco desconfortável. Tente tradar sempre que estiver com a sua wall, porque ela se afasta e se aproxima com facilidade. Quando conseguir chegar perto, bata nela até matar ou para tirar um dano e sair." },
    { name: "Caitlyn", key: "Caitlyn", tier: "mediana", text: "Cuidado com as traps. O Q, o E e o R dela você cancela, então é só não tomar o E que fica tranquilo." },
    { name: "Miss Fortune", key: "MissFortune", tier: "tranquila", text: "Você cancela tudo dela. É só saber se posicionar durante a fase de rotas que você não vai ser punido." },
    { name: "Kai'Sa", key: "Kaisa", tier: "mediana", text: "É um pouco delicado jogar contra, mas é vencível. Guarde seu W para o W dela, se possível, ou para o Q em trades curtas. De resto, você vence." },
    { name: "Lucian", key: "Lucian", tier: "mediana", text: "Não fique tomando o Q igual bobo durante a fase de rotas e guarde seu W para quando ele for combar, principalmente quando usar o E. O W e o R dele também são canceláveis, então é tranquilo." },
    { name: "Aphelios", key: "Aphelios", tier: "tranquila", text: "Só tome cuidado com a arma vermelha, a única que ultrapassa a wall. O resto das armas e o R são canceláveis, então é só jogar melhor." },
    { name: "Smolder", key: "Smolder", tier: "tranquila", text: "Boneco de scale. Ele não faz nada se você conseguir freezar, e não ganha de você em trade nenhuma. É só usar bem o seu W." },
    { name: "Jinx", key: "Jinx", tier: "tranquila", text: "Você deve vencer, porque tudo é cancelável. Não tome trap igual bobo e guarde seu W para o W dela, se possível." },
    { name: "Twitch", key: "Twitch", tier: "tranquila", text: "Você cancela tudo com o W. Pode usar o seu W no W dele durante a trade para remover o slow, e aí ele não faz mais nada." },
    { name: "Draven", key: "Draven", tier: "mediana", text: "Ele tem DPS alto, então tome cuidado com isso. Guarde seu W para quando usar o E para se aproximar ou sair da trade, mas, se for preciso, use durante a trade mesmo." },
    { name: "Ashe", key: "Ashe", tier: "tranquila", text: "É só tradar: você cancela literalmente tudo dela." },
    { name: "Tristana", key: "Tristana", tier: "tranquila", text: "Guarde seu W para a bomba não estourar. Você também cancela o pulo dela. É vencível." },
    { name: "Sivir", key: "Sivir", tier: "mediana", text: "É chato. Cuidado ao ficar perto das waves no early e priorize guardar o tornado durante as trades para ela gastar o escudo." },
    { name: "Xayah", key: "Xayah", tier: "mediana", text: "Fique atento às penas acumuladas. Se você cancelar a volta das penas ou o R, fica tranquilo. De resto, pode usar o W durante as trades também." },
    { name: "Zeri", key: "Zeri", tier: "tranquila", text: "Ela não faz nada contra você. É só usar o W durante as trades e ficar atento quando ela for ultar. Usando bem o seu W, você deve vencer." },
    { name: "Varus", key: "Varus", tier: "mediana", text: "É uma matchup delicada, mas você trada com ele. Use o W geralmente para o Q dele, sempre. Pode usar para o R, mas, se tomar o Q, use a wall sempre por causa dele." },
    { name: "Jhin", key: "Jhin", tier: "tranquila", text: "Padrão. O boneco dele é muito ruim contra você: se conseguir se aproximar, é só bater nele. Use seu W para cancelar o stun ou, geralmente, o quarto tiro. O R também é cancelável, então é isso. 4!" },
    { name: "Kog'Maw", key: "KogMaw", tier: "mediana", text: "O boneco é um pouquinho chato. Use o seu W durante as trades, principalmente para o E ou o Q dele. De resto, é só desviar do R." }
  ];
})((window.YG = window.YG || {}));
