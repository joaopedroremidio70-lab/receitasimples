// Seed data: João's 30 verified recipes, parsed verbatim from
// ~/workspace/your_files/sistema-receitas-30/receitas-30-simples.md and
// atualizacao-dezembro-10-receitas.md (December batch = the 10 flagged 2026-12).
// Quantities, steps, times and source notes are exactly as delivered in those files.

export interface SeedRecipe {
  slug: string;
  name: string;
  category: "sobremesa" | "lanche";
  ingredientGroups: { group: string | null; items: string[] }[];
  steps: string[];
  prepTime: string;
  extraTime: string;
  yieldText: string;
  note: string;
  sources: string[];
  batch: string;
  imageUrl: string;
  imageMime: string;
}

export const SEED_RECIPES: SeedRecipe[] = [
  {
    "slug": "mousse-de-limao",
    "name": "Mousse de limão",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 lata de leite condensado (395 g)",
          "1 lata de creme de leite (200 g)",
          "1/2 xícara de suco de limão puro, sem água (suco de 3 a 4 limões)",
          "Raspas de limão para decorar (opcional)"
        ]
      }
    ],
    "steps": [
      "Coloque o leite condensado e o creme de leite no liquidificador e bata por 3 minutos.",
      "Acrescente o suco de limão aos poucos, sem parar de bater, até ficar cremoso e firme.",
      "Despeje em um refratário ou em taças individuais.",
      "Leve à geladeira até firmar e decore com raspas de limão na hora de servir."
    ],
    "prepTime": "10 min",
    "extraTime": "Geladeira: 2 h",
    "yieldText": "8 a 10 porções",
    "note": "As duas concordam nas quantidades. Divergência só no tempo de geladeira (1 h numa fonte, 3 h em outra); usei 2 h como valor intermediário.",
    "sources": [
      "https://www.tudogostoso.com.br/receita/1621-mousse-de-limao.html",
      "https://www.tudogostoso.com.br/receita/155693-mousse-de-limao-rapido.html"
    ],
    "batch": "2026-12",
    "imageUrl": "https://saberlab-pt.com/wp-content/uploads/2025/12/receita-de-mousse-de-limao-585x585.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "mousse-de-maracuja",
    "name": "Mousse de maracujá",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 lata de leite condensado (395 g)",
          "1 caixa de creme de leite (200 g)",
          "200 ml de suco concentrado de maracujá, sem diluir"
        ]
      },
      {
        "group": "Para a calda (opcional)",
        "items": [
          "polpa de 1 maracujá maduro, com sementes",
          "2 colheres (sopa) de açúcar",
          "3 colheres (sopa) de água"
        ]
      }
    ],
    "steps": [
      "Coloque o leite condensado, o creme de leite e o suco de maracujá no liquidificador.",
      "Bata por 2 minutos, até ficar uniforme e cremoso.",
      "Despeje em um refratário ou em taças individuais.",
      "Para a calda, leve a polpa, o açúcar e a água ao fogo baixo por 2 a 3 minutos, deixe esfriar e coloque por cima na hora de servir.",
      "Leve à geladeira até firmar."
    ],
    "prepTime": "15 min",
    "extraTime": "Geladeira: 4 h",
    "yieldText": "6 a 8 porções",
    "note": "A quantidade de suco varia um pouco entre as fontes (200 ml numa, 1 xícara, cerca de 240 ml, na outra); 200 ml é a medida mais citada e foi a escolhida.",
    "sources": [
      "https://revistamenu.com.br/mousse-de-maracuja-perfeita-7-segredos-receita-cremosa",
      "https://www.westwing.com.br/guiar/receita-de-mousse-de-maracuja"
    ],
    "batch": "2026-12",
    "imageUrl": "https://www.luismiguelcosta.pt/wp-content/uploads/2022/03/receita-mousse-maracuja-1-768x512.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "pave-de-chocolate-simples",
    "name": "Pavê de chocolate simples",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 pacote de biscoito maisena (200 g)",
          "1 lata de leite condensado (395 g)",
          "4 colheres (sopa) de chocolate em pó 50% cacau",
          "1 colher (sopa) de amido de milho (maisena)",
          "1 e 1/2 xícara de leite integral (360 ml)",
          "Raspas de chocolate para decorar (opcional)"
        ]
      }
    ],
    "steps": [
      "Dissolva o amido em 1 xícara de leite frio.",
      "Em uma panela, fora do fogo, misture o leite com o amido, o leite condensado e o chocolate em pó.",
      "Leve ao fogo médio-baixo, mexendo sempre, por cerca de 10 minutos, até engrossar em ponto de mingau. Desligue e deixe esfriar um pouco.",
      "Umedeça os biscoitos no restante do leite (1/2 xícara) e monte em camadas no refratário: biscoito, creme, biscoito, creme.",
      "Cubra e leve à geladeira. Decore com raspas de chocolate na hora de servir."
    ],
    "prepTime": "30 min",
    "extraTime": "Geladeira: 1 h",
    "yieldText": "8 porções",
    "note": "Divergência no leite (1 e 1/2 xícara numa fonte, 500 ml + 1 xícara para umedecer na outra); usei a versão de 5 ingredientes, mais simples. O tempo de geladeira de 1 h é dessa mesma fonte; outras versões pedem 4 h ou mais.",
    "sources": [
      "https://www.tudoreceitas.com/receita-de-pave-simples-de-chocolate-15.html?print=1",
      "https://minhasreceitinhas.com.br/receita/pave-de-chocolate-simples-a-sobremesa-que-impressiona-sem-esforco/"
    ],
    "batch": "base",
    "imageUrl": "https://www.mundoreceitas.com/wp-content/uploads/2026/01/Pave-de-Chocolate.webp",
    "imageMime": "image/webp"
  },
  {
    "slug": "pave-de-limao",
    "name": "Pavê de limão",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 caixa de leite condensado (395 g)",
          "2 caixinhas de creme de leite (200 g cada)",
          "Suco de 2 limões (cerca de 1/2 xícara)",
          "400 g de bolacha tipo maisena (cerca de 2 pacotes)",
          "1 xícara (chá) de leite para molhar as bolachas",
          "Raspas de limão a gosto"
        ]
      }
    ],
    "steps": [
      "Bata no liquidificador o leite condensado, o creme de leite e o suco de limão até ficar cremoso.",
      "Umedeça rapidamente as bolachas no leite, sem encharcar.",
      "Monte em camadas no refratário: uma camada fina de creme, uma de bolacha, e repita até acabar, terminando com creme.",
      "Cubra com raspas de limão e leve à geladeira até firmar."
    ],
    "prepTime": "10 min",
    "extraTime": "Geladeira: 4 h",
    "yieldText": "8 porções",
    "note": "As fontes concordam na base; variam o suco (suco de 2 limões numa, 1/2 xícara na outra — medidas equivalentes) e o creme de leite (2 caixinhas numa, 1 e 1/2 lata na outra); usei a versão da Receiteria.",
    "sources": [
      "https://www.receiteria.com.br/receita/pave-de-limao-facil/",
      "https://www.tudogostoso.com.br/receita/177939-pave-de-limao.html"
    ],
    "batch": "base",
    "imageUrl": "https://thergon.com/wp-content/uploads/2026/05/Pave-De-Limao-Delicioso-1024x683.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "palha-italiana",
    "name": "Palha italiana",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 lata de leite condensado (395 g)",
          "4 colheres (sopa) de chocolate em pó 50% cacau",
          "1 colher (sopa) de manteiga ou margarina",
          "1 pacote de biscoito maisena (200 g)",
          "Açúcar refinado ou de confeiteiro para polvilhar (a gosto)"
        ]
      }
    ],
    "steps": [
      "Quebre os biscoitos em pedacinhos pequenos e reserve.",
      "Em uma panela, misture o leite condensado, a manteiga e o chocolate em pó.",
      "Leve ao fogo baixo, mexendo sempre, até o brigadeiro começar a soltar do fundo da panela.",
      "Retire do fogo, misture os biscoitos picados até formar uma massa.",
      "Despeje em uma forma untada com margarina, alise e leve à geladeira até firmar.",
      "Corte em quadrados e passe no açúcar."
    ],
    "prepTime": "30 min",
    "extraTime": "Geladeira: 1 h",
    "yieldText": "15 a 20 porções",
    "note": "Divergência no chocolate em pó: o TudoGostoso usa 8 colheres (sopa) e o Guia da Cozinha usa 4 colheres (sopa); 4 colheres é a medida mais comum nas fontes consultadas e foi a escolhida.",
    "sources": [
      "https://www.tudogostoso.com.br/receita/499-palha-italiana.html",
      "https://guiadacozinha.com.br/dicas-de-cozinha/palha-italiana-tradicional-receita-facil-para-fazer-e-vender/"
    ],
    "batch": "2026-12",
    "imageUrl": "https://img.tribunanacional.com.br/2026/01/como-fazer-palha-italiana-vender-h3-5-img-2.jpg",
    "imageMime": "image/webp"
  },
  {
    "slug": "brigadeiro-de-colher",
    "name": "Brigadeiro de colher",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 caixa de leite condensado (395 g)",
          "1 caixa de creme de leite (200 g)",
          "3 colheres (sopa) de chocolate em pó 50% cacau",
          "1 colher (sopa) de manteiga",
          "Chocolate granulado para decorar (a gosto)"
        ]
      }
    ],
    "steps": [
      "Em uma panela, ainda fora do fogo, misture o leite condensado e o chocolate em pó até não sobrar grumo.",
      "Junte o creme de leite e a manteiga e misture.",
      "Leve ao fogo médio-baixo, mexendo sempre, por 5 a 10 minutos, até engrossar e começar a borbulhar — retire antes do ponto de enrolar, ainda cremoso.",
      "Despeje em potinhos, decore com granulado e sirva morno ou gelado."
    ],
    "prepTime": "20 min",
    "extraTime": "Geladeira: não precisa (30 min na geladeira só para esfriar, se quiser)",
    "yieldText": "5 porções",
    "note": "A Receiteria usa só 3 ingredientes (sem manteiga) e 3 colheres de chocolate; o TudoGostoso usa 4 colheres de chocolate + 1 colher de margarina; usei a base de 3 colheres + 1 colher de manteiga, ponto intermediário entre as duas.",
    "sources": [
      "https://www.receiteria.com.br/receita/brigadeiro-de-colher-simples/?_rt=NDZ8MnxicmlnYWRlaXJvfDE3NTA1MzQ4MDI&_rt_nonce=9238dad3bf",
      "https://www.tudogostoso.com.br/receita/67539-brigadeiro-de-colher.html"
    ],
    "batch": "2026-12",
    "imageUrl": "https://www.receiteria.com.br/wp-content/uploads/receitas-de-brigadeiro-de-colher.webp",
    "imageMime": "image/webp"
  },
  {
    "slug": "gelatina-mosaico",
    "name": "Gelatina mosaico",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "4 caixas de gelatina de sabores diferentes (morango, uva, limão e abacaxi)",
          "1 lata de leite condensado (395 g)",
          "1 lata de creme de leite (200 g)",
          "1 envelope de gelatina em pó sem sabor (12 g)",
          "5 colheres (sopa) de água para hidratar a gelatina sem sabor"
        ]
      }
    ],
    "steps": [
      "Prepare cada gelatina colorida separadamente, dissolvendo cada uma em só 250 ml de água fervente (metade da água da embalagem, para ficar mais firme).",
      "Coloque cada sabor em um recipiente separado e leve à geladeira até firmar bem (3 a 4 h).",
      "Corte as gelatinas firmes em cubos e misture todos os cubos em uma travessa.",
      "Hidrate a gelatina sem sabor nas 5 colheres de água, deixe 3 minutos e dissolva em fogo baixo, sem ferver.",
      "Bata no liquidificador o creme de leite, o leite condensado e a gelatina sem sabor dissolvida, só até misturar.",
      "Despeje o creme sobre os cubos, misture de leve e leve à geladeira até firmar."
    ],
    "prepTime": "30 min",
    "extraTime": "Geladeira: 4 a 6 h após a montagem (mais 3 a 4 h para firmar as gelatinas coloridas)",
    "yieldText": "12 a 16 porções",
    "note": "Atenção: adaptação declarada. O TudoGostoso usa 5 sabores de gelatina; usei 4 sabores (versão da segunda fonte) para manter a receita mais simples. A quantidade de gelatina sem sabor também varia (1 envelope numa fonte, até 4 envelopes em outra); usei 1 envelope, da versão clássica.",
    "sources": [
      "https://amp.tudogostoso.com.br/receita/74446-gelatina-mosaico.html",
      "https://cozinhapra1.com.br/a-melhor-receita-de-gelatina-mosaico/"
    ],
    "batch": "base",
    "imageUrl": "https://www.recetin.com/wp-content/uploads/2009/12/mosaico_gelatinas.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "sorvete-caseiro-de-banana-com-chocolate",
    "name": "Sorvete caseiro de banana com chocolate",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "4 bananas maduras",
          "200 ml de creme de leite",
          "100 g de chocolate meio amargo",
          "Açúcar a gosto (opcional)"
        ]
      }
    ],
    "steps": [
      "Descasque as bananas, corte em rodelas e leve ao congelador por pelo menos 2 horas, até ficarem bem congeladas.",
      "Derreta o chocolate meio amargo em fogo baixo, mexendo sempre, e reserve.",
      "Bata as bananas congeladas com o creme de leite (e o açúcar, se usar) no liquidificador ou processador até virar um creme liso.",
      "Junte o chocolate derretido e bata de novo até incorporar.",
      "Coloque em um pote com tampa e leve ao congelador por 1 a 2 horas antes de servir."
    ],
    "prepTime": "10 min",
    "extraTime": "Congelador: 2 h (banana) + 1 a 2 h (final)",
    "yieldText": "4 porções",
    "note": "Divergência no número de bananas (4 numa fonte, 6 na outra) e no chocolate (100 g de chocolate meio amargo derretido numa, 2 colheres de cacau em pó na outra); usei a versão com chocolate derretido, com 4 bananas, por ser a mais citada para essa versão.",
    "sources": [
      "https://mestredasreceitas.com/ptbr/sorvete-caseiro-de-banana-com-chocolate/",
      "https://escolavegana.com/sorvete-de-banana-e-chocolate/"
    ],
    "batch": "2026-12",
    "imageUrl": "https://canaldareceita.com.br/wp-content/uploads/2025/06/Sorvete-Fitness-de-Banana-Congelada.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "creme-de-papaya",
    "name": "Creme de papaya",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 mamão papaya maduro, sem sementes",
          "3 bolas de sorvete de creme",
          "3 colheres (sopa) de leite condensado (opcional, só se o mamão estiver pouco doce)",
          "Calda de cassis a gosto para finalizar"
        ]
      }
    ],
    "steps": [
      "Descasque o mamão, retire as sementes e corte a polpa em cubos.",
      "Coloque o mamão e o sorvete de creme no liquidificador (junte o leite condensado, se for usar).",
      "Bata rapidamente, só até formar um creme liso e homogêneo — não bata demais, para não ficar líquido.",
      "Distribua em taças e finalize com calda de cassis por cima.",
      "Sirva logo em seguida, para manter a textura gelada."
    ],
    "prepTime": "5 min",
    "extraTime": "Geladeira: não precisa, servir na hora",
    "yieldText": "4 porções",
    "note": "Divergência no tamanho do mamão: uma fonte brasileira usa 1 mamão papaya inteiro com 3 bolas de sorvete; outra usa 1/2 mamão com 2 colheres de sorvete; a versão internacional confirma 1 mamão grande + cerca de 400 ml de sorvete de creme + 3 colheres de leite condensado. Usei 1 mamão papaya inteiro, padrão brasileiro.",
    "sources": [
      "https://msabores.com/creme-de-papaya/",
      "https://www.oliviascuisine.com/brazilian-papaya-cream/"
    ],
    "batch": "base",
    "imageUrl": "https://tudopertinente.com/wp-content/uploads/2026/07/a0041033-f557-4b9b-82bb-6065279c3850.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "torta-de-limao-gelada-simples",
    "name": "Torta de limão gelada simples",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "200 g de biscoito maisena",
          "100 g de manteiga derretida",
          "1 lata de leite condensado (395 g)",
          "1 caixa de creme de leite (200 g)",
          "120 ml de suco de limão espremido na hora (suco de 3 a 4 limões)",
          "Raspas de 1 limão para decorar"
        ]
      }
    ],
    "steps": [
      "Triture o biscoito até virar uma farofa fina e misture com a manteiga derretida até formar uma massa úmida.",
      "Forre o fundo de uma forma de fundo removível (20 cm) com essa base, pressionando bem, e leve à geladeira por 15 minutos para firmar.",
      "Bata no liquidificador o leite condensado, o creme de leite e o suco de limão até ficar homogêneo e cremoso.",
      "Despeje o recheio sobre a base gelada e alise a superfície.",
      "Leve à geladeira até ficar bem firme e decore com raspas de limão."
    ],
    "prepTime": "15 min",
    "extraTime": "Geladeira: 4 h",
    "yieldText": "8 a 10 porções",
    "note": "As fontes concordam na base (200 g de biscoito + 100 g de manteiga + 1 lata de leite condensado + 1 caixa de creme de leite); o suco varia de 120 ml a 150 ml e o tempo de geladeira de 2 h a 4 h; usei 120 ml e 4 h, valores mais citados.",
    "sources": [
      "https://minhasreceitinhas.com.br/receita/torta-de-limao-preguicosa-a-sobremesa-gelada-perfeita-para-o-calor/",
      "https://saboronline.com/torta-gelada-de-limao/"
    ],
    "batch": "2026-12",
    "imageUrl": "https://minhasreceitinhas.com.br/wp-content/uploads/2023/05/torta-de-limao-com-bolacha-Maria.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "brownie-simples-de-chocolate",
    "name": "Brownie simples de chocolate",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "2 ovos",
          "1 colher (sopa) de manteiga derretida",
          "1/2 xícara (chá) de farinha de trigo",
          "1/2 xícara (chá) de açúcar",
          "4 colheres (sopa) de achocolatado ou chocolate em pó"
        ]
      }
    ],
    "steps": [
      "Misture os ovos com o açúcar até ficar homogêneo.",
      "Junte a manteiga derretida e o achocolatado e misture bem.",
      "Acrescente a farinha de trigo e misture até formar uma massa lisa.",
      "Despeje em forma pequena untada e leve ao forno.",
      "Deixe amornar antes de cortar em quadrados."
    ],
    "prepTime": "10 min",
    "extraTime": "Forno: 25 a 30 min a 180°C",
    "yieldText": "6 porções",
    "note": "Há divergência de escala entre as fontes (a segunda usa 4 ovos, 2 xícaras de açúcar, 1 xícara de achocolatado e 1 xícara de farinha para 15 porções); usei a versão menor, de 6 porções. Atenção: o tempo de forno (25 a 30 min a 180°C) é adaptação das versões mais comuns, pois a fonte principal não informava o tempo no trecho consultado.",
    "sources": [
      "https://amp.tudogostoso.com.br/receita/299107-brownie-simples-e-rapido.html",
      "https://www.tudogostoso.com.br/receita/108922-brownie-de-chocolate-super-facil.html"
    ],
    "batch": "2026-12",
    "imageUrl": "https://rainbowplantlife.com/wp-content/uploads/2021/03/smaller-stack-of-brownies-936x1024.jpeg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "bolo-de-cenoura-simples",
    "name": "Bolo de cenoura simples",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": "Massa",
        "items": [
          "3 cenouras médias descascadas e picadas",
          "1/2 xícara (chá) de óleo",
          "4 ovos",
          "2 xícaras (chá) de açúcar",
          "2 e 1/2 xícaras (chá) de farinha de trigo",
          "1 colher (sopa) de fermento em pó"
        ]
      },
      {
        "group": "Cobertura",
        "items": [
          "1 colher (sopa) de manteiga",
          "3 colheres (sopa) de chocolate em pó",
          "1 xícara (chá) de açúcar",
          "1 xícara (chá) de leite"
        ]
      }
    ],
    "steps": [
      "Bata no liquidificador a cenoura, os ovos e o óleo até ficar liso.",
      "Despeje numa tigela e misture o açúcar, a farinha e, por último, o fermento.",
      "Coloque em forma untada e enfarinhada e leve ao forno.",
      "Para a cobertura, leve manteiga, chocolate, açúcar e leite ao fogo até ferver.",
      "Jogue a cobertura por cima do bolo ainda quente."
    ],
    "prepTime": "10 min",
    "extraTime": "Forno: 40 min a 180°C",
    "yieldText": "8 porções",
    "note": "Divergência nas fontes: a segunda usa 1 xícara de óleo, 3 ovos e 3 xícaras de farinha; usei a versão mais comum (1/2 xícara de óleo, 4 ovos, 2 e 1/2 xícaras de farinha).",
    "sources": [
      "https://www.tudogostoso.com.br/receita/23-bolo-de-cenoura.html",
      "https://www.tudogostoso.com.br/receita/24580-bolo-de-cenoura-simples.html"
    ],
    "batch": "base",
    "imageUrl": "https://culinariapravaler.org/wp-content/uploads/2026/04/Fatia-de-bolo-de-cenoura-com-chocolate-820x461.webp",
    "imageMime": "image/webp"
  },
  {
    "slug": "bolo-de-laranja-simples",
    "name": "Bolo de laranja simples",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "200 ml de suco de laranja natural (suco de 2 laranjas grandes)",
          "2 xícaras (chá) de farinha de trigo (280 g)",
          "1 xícara (chá) de açúcar (180 g)",
          "3/4 de xícara (chá) de óleo (180 ml)",
          "2 ovos",
          "1 colher (sopa) de fermento químico em pó"
        ]
      }
    ],
    "steps": [
      "Bata no liquidificador o suco, os ovos, o óleo e o açúcar.",
      "Despeje numa tigela e misture a farinha aos poucos.",
      "Acrescente o fermento por último e misture devagar.",
      "Coloque em forma untada e enfarinhada e leve ao forno.",
      "Espere amornar para desenformar."
    ],
    "prepTime": "20 min",
    "extraTime": "Forno: 30 min a 180°C",
    "yieldText": "10 a 12 fatias",
    "note": "Divergência: o TudoGostoso usa 4 ovos, 2 xícaras de açúcar, 1 xícara de óleo e casca de 1 laranja; usei a versão da Receiteria (2 ovos, 1 xícara de açúcar, 3/4 de xícara de óleo), mais enxuta.",
    "sources": [
      "https://www.receiteria.com.br/receita/bolo-de-laranja-simples/?_rt=MTY3fDZ8c3Vjb3wxNzY5NTUxNTQz&_rt_nonce=de668da1e4",
      "https://www.tudogostoso.com.br/receita/13953-bolo-de-laranja.html"
    ],
    "batch": "base",
    "imageUrl": "https://static.itdg.com.br/images/1200-675/f260c3b76492275e698749263c7f51f4/shutterstock-2463728589.jpg",
    "imageMime": "image/webp"
  },
  {
    "slug": "bolo-de-fuba-cremoso",
    "name": "Bolo de fubá cremoso",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "4 xícaras (chá) de leite",
          "4 ovos",
          "2 colheres (sopa) de manteiga derretida",
          "2 xícaras (chá) de fubá",
          "1 e 1/2 xícara (chá) de açúcar",
          "2 colheres (sopa) de farinha de trigo",
          "2 colheres (sopa) de fermento em pó",
          "1 pacote grande (100 g) de queijo parmesão ralado"
        ]
      }
    ],
    "steps": [
      "Bata todos os ingredientes no liquidificador, menos o fermento, até ficar liso.",
      "Misture o fermento por último, sem bater muito.",
      "Despeje em forma untada (a massa fica bem líquida, como mingau — é assim mesmo).",
      "Leve ao forno até dourar por cima e firmar.",
      "Deixe amornar antes de cortar, para o meio ficar cremoso."
    ],
    "prepTime": "10 min",
    "extraTime": "Forno: 40 min a 180°C",
    "yieldText": "10 porções",
    "note": "Divergência: a segunda fonte usa 3 xícaras de açúcar e 50 g de queijo ralado; usei 1 e 1/2 xícara de açúcar e 100 g de queijo (versão principal). Atenção: esta receita tem 8 ingredientes, 1 acima da preferência de até 7.",
    "sources": [
      "https://www.tudogostoso.com.br/receita/28143-bolo-de-fuba-cremoso.html",
      "https://www.tudogostoso.com.br/receita/3468-bolo-de-fuba-cremoso.html"
    ],
    "batch": "base",
    "imageUrl": "https://www.receitasnestle.com.br/sites/default/files/srh_recipes/6db526202d7bf2ade633959714b7e760.jpeg",
    "imageMime": "image/webp"
  },
  {
    "slug": "bolo-de-chocolate-simples-de-liquidificador",
    "name": "Bolo de chocolate simples de liquidificador",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": "Massa",
        "items": [
          "2 ovos",
          "1 xícara (chá) de leite",
          "1 xícara (chá) de óleo",
          "1 xícara (chá) de açúcar",
          "2 xícaras (chá) de farinha de trigo peneirada",
          "1 xícara (chá) de achocolatado ou chocolate em pó",
          "1 colher (sopa) de fermento em pó"
        ]
      },
      {
        "group": "Cobertura",
        "items": [
          "1 colher (sopa) de margarina",
          "3 colheres (sopa) de achocolatado ou chocolate em pó",
          "3 colheres (sopa) de açúcar",
          "1 xícara (chá) de leite"
        ]
      }
    ],
    "steps": [
      "Bata no liquidificador o leite, os ovos e o óleo.",
      "Acrescente o açúcar, a farinha e o achocolatado e bata até ficar liso.",
      "Misture o fermento por último, rapidinho.",
      "Despeje em forma de furo no meio untada e leve ao forno.",
      "Para a cobertura, leve margarina, achocolatado, açúcar e leite ao fogo até engrossar e jogue por cima do bolo."
    ],
    "prepTime": "10 min",
    "extraTime": "Forno: 35 min a 180°C",
    "yieldText": "8 porções",
    "note": "As duas fontes concordam nas quantidades da massa (a segunda não informava a medida do leite no trecho consultado; usei 1 xícara, igual à primeira fonte). Outras versões variam para 3 ovos e chocolate 50% cacau no lugar do achocolatado.",
    "sources": [
      "https://guiadacozinha.com.br/receitas/facil-e-delicioso-bolo-de-chocolate-de-liquidificador-fica-super-fofinho/",
      "https://www.buscape.com.br/liquidificador/conteudo/bolo-de-chocolate-de-liquidificador-receita"
    ],
    "batch": "base",
    "imageUrl": "https://images.aws.nestle.recipes/original/7571839534a385f67dcd4f1e8175938b_bolo-chocolate-fofinho-receitas-nestle.jpeg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "arroz-doce-cremoso",
    "name": "Arroz doce cremoso",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 xícara (chá) de arroz",
          "2 xícaras (chá) de água",
          "2 xícaras (chá) de leite quente",
          "1 caixa de leite condensado (395 g)",
          "1 caixa de creme de leite (200 g)",
          "Canela em pau a gosto",
          "Canela em pó a gosto para polvilhar"
        ]
      }
    ],
    "steps": [
      "Cozinhe o arroz na água com a canela em pau até ficar bem macio.",
      "Junte o leite quente e o leite condensado e mexa bem.",
      "Cozinhe em fogo baixo por cerca de 10 minutos, até engrossar.",
      "Desligue o fogo e misture o creme de leite.",
      "Sirva morno ou gelado, com canela em pó por cima."
    ],
    "prepTime": "25 min",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "6 porções",
    "note": "Divergência: a segunda fonte usa 1 litro de leite e não leva creme de leite (1 xícara de arroz, 2 xícaras de água, 1 litro de leite, 1 lata de leite condensado); usei a versão com creme de leite, mais cremosa, da primeira fonte.",
    "sources": [
      "https://www.tudogostoso.com.br/receita/320486-arroz-doce-cremoso-de-verdade-com-leite-condensado-e-creme-de-leite.html",
      "https://temperoemcasa.com.br/receita/arroz-doce-cremoso"
    ],
    "batch": "base",
    "imageUrl": "https://static.itdg.com.br/images/640-auto/fdedbb72ce437f8537d8b646467c5009/shutterstock-2253724157.jpg",
    "imageMime": "image/webp"
  },
  {
    "slug": "cocada-cremosa-de-panela",
    "name": "Cocada cremosa de panela",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 lata de leite condensado (395 g)",
          "1 caixinha de creme de leite (200 g)",
          "100 g de coco ralado",
          "1 colher (sopa) de manteiga sem sal"
        ]
      }
    ],
    "steps": [
      "Com o fogo ainda desligado, coloque tudo na panela e misture bem.",
      "Leve ao fogo baixo, mexendo sempre.",
      "Cozinhe por 12 a 15 minutos, até engrossar e soltar levemente do fundo.",
      "Despeje em potinhos ou numa travessa.",
      "Sirva morna ou gelada."
    ],
    "prepTime": "20 min",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "4 porções (6 a 8 potinhos pequenos)",
    "note": "As duas fontes concordam exatamente nas quantidades (só 4 ingredientes). Outras versões tradicionais levam açúcar e leite de coco e rendem mais; esta é a versão mais simples.",
    "sources": [
      "https://amp.tudogostoso.com.br/receita/320802-cocada-cremosa-de-4-ingredientes-feita-em-1-panela-so-deliciosa-e-sem-bagunca-na-cozinha.html",
      "https://tudodelicious.com/receita/cocada-cremosa-de-4-ingredientes/"
    ],
    "batch": "2026-12",
    "imageUrl": "https://festivaisceagesp.com.br/wp-content/uploads/2025/02/Cocada-Cremosa-683x1024.png",
    "imageMime": "image/webp"
  },
  {
    "slug": "beijinho-de-colher",
    "name": "Beijinho de colher",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 lata de leite condensado (395 g)",
          "1 colher (sopa) de manteiga sem sal",
          "100 g de coco ralado",
          "1/2 caixinha de creme de leite (100 g)",
          "Coco ralado para decorar"
        ]
      }
    ],
    "steps": [
      "Coloque o leite condensado, a manteiga e o coco numa panela, com o fogo desligado, e misture.",
      "Leve ao fogo baixo, mexendo sempre.",
      "Cozinhe por cerca de 10 minutos, até engrossar levemente (ponto mais mole que o de enrolar).",
      "Desligue o fogo e misture o creme de leite.",
      "Coloque em potinhos e polvilhe coco ralado por cima."
    ],
    "prepTime": "15 min",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "8 porções (cerca de 12 copinhos pequenos)",
    "note": "Divergência pequena: a Seara usa 1 pacote de coco ralado e 1/2 colher de margarina; usei 100 g de coco e 1 colher de manteiga, valores mais repetidos nas fontes consultadas.",
    "sources": [
      "https://receitadaboa.com.br/receitas/beijinho-de-colher-cremoso-receita-facil-e-deliciosa/",
      "https://www.seara.com.br/materia/beijinho-de-coco-aprenda-a-fazer-o-docinho-para-comer-de-colher-ou-enrolado/"
    ],
    "batch": "base",
    "imageUrl": "https://receitacerta.blog.br/wp-content/uploads/2024/05/Beijinho-de-Coco-de-Colher-1-768x512.webp",
    "imageMime": "image/webp"
  },
  {
    "slug": "curau-de-milho-verde",
    "name": "Curau de milho verde",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "5 espigas de milho verde (grãos retirados)",
          "1 litro de leite",
          "1 e 1/2 xícara (chá) de açúcar",
          "1 pitada de sal",
          "Canela em pó a gosto para polvilhar"
        ]
      }
    ],
    "steps": [
      "Retire os grãos das espigas com uma faca.",
      "Bata o milho com o leite no liquidificador por 3 minutos.",
      "Passe a mistura numa peneira fina.",
      "Leve o líquido coado ao fogo com o açúcar e a pitada de sal.",
      "Mexa até engrossar e cozinhe por cerca de 10 minutos em fogo baixo.",
      "Coloque num refratário e polvilhe canela por cima."
    ],
    "prepTime": "15 min",
    "extraTime": "Fogo baixo: 10 min",
    "yieldText": "8 a 10 porções",
    "note": "Divergência: a segunda fonte usa 4 xícaras de milho e 3 xícaras de leite para 9 porções; usei a versão tradicional de 5 espigas com 1 litro de leite. O rendimento varia entre as fontes (9 a 15 porções), por isso informei 8 a 10 porções como faixa prudente. Troca simples: 2 latas de milho verde escorrido substituem as 5 espigas.",
    "sources": [
      "https://www.tudogostoso.com.br/noticias/antes-mesmo-da-festa-junina-chegar-eu-ja-estava-fazendo-esse-curau-de-milho-verde-tradicional-e-irresistivel-a28873.htm",
      "https://www.tudogostoso.com.br/receita/136290-curau-de-milho-verde.html"
    ],
    "batch": "base",
    "imageUrl": "https://cristalalimentos.com.br/wp-content/uploads/2023/06/curau-milho-cristal-alimentos-1-1024x681.jpg",
    "imageMime": "image/webp"
  },
  {
    "slug": "bolo-de-maca-simples",
    "name": "Bolo de maçã simples",
    "category": "sobremesa",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "5 maçãs sem casca (cortadas em cubinhos)",
          "1 e 1/2 xícara (chá) de farinha de trigo (210 g)",
          "3/4 de xícara (chá) de açúcar (150 g)",
          "100 ml de leite",
          "1 e 1/2 colher (sopa) de margarina (20 g)",
          "2 ovos",
          "1 colher (sopa) rasa de fermento em pó",
          "1 colher (chá) de essência de baunilha",
          "Açúcar e canela para polvilhar"
        ]
      }
    ],
    "steps": [
      "Misture os ovos, o açúcar, a margarina, o leite e a baunilha.",
      "Junte a farinha e o fermento e misture até ficar homogêneo.",
      "Acrescente as maçãs em cubinhos e misture devagar.",
      "Despeje em forma untada, polvilhe açúcar com canela por cima.",
      "Leve ao forno até dourar e passar no teste do palito."
    ],
    "prepTime": "15 min",
    "extraTime": "Forno: 40 min a 180°C",
    "yieldText": "10 fatias",
    "note": "Divergência: a segunda fonte usa 3 maçãs, 1/2 xícara de óleo e 1/2 xícara de leite; usei a versão da Receiteria (5 maçãs, margarina, 100 ml de leite). Atenção: esta receita tem 9 ingredientes contando o polvilho, acima da preferência de até 7.",
    "sources": [
      "https://www.receiteria.com.br/receita/bolo-de-maca-simples/",
      "https://nutramakers.com.br/receitas/bolo-de-maca-simples/"
    ],
    "batch": "base",
    "imageUrl": "https://receitasdepesos.com.br/wp-content/uploads/2025/03/bolo-de-maca1-1080x720.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "tapioca-recheada-com-queijo",
    "name": "Tapioca recheada com queijo",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "3 colheres (sopa) de goma de tapioca hidratada",
          "2 fatias de queijo muçarela",
          "1 pitada de sal",
          "Orégano a gosto"
        ]
      }
    ],
    "steps": [
      "Aqueça uma frigideira antiaderente em fogo baixo.",
      "Peneire a goma na frigideira, formando um disco uniforme.",
      "Deixe 1 a 2 minutos, até a massa firmar e soltar do fundo.",
      "Coloque o queijo sobre metade da tapioca e polvilhe orégano.",
      "Dobre ao meio e deixe mais 1 minuto, até o queijo derreter. Sirva quente."
    ],
    "prepTime": "5 min",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "1 tapioca",
    "note": "Divergência pequena: a goma varia de 3 a 4 colheres (sopa) entre as fontes; usei 3 colheres, a mais comum.",
    "sources": [
      "https://www.tudogostoso.com.br/noticias/pronta-em-5-minutos-essa-tapioca-recheada-e-a-opcao-perfeita-para-o-lanche-ou-brunch-a23076.htm",
      "https://canaldareceita.com.br/como-fazer/tapioca-recheada-com-queijo-e-presunto/?amp=1"
    ],
    "batch": "2026-12",
    "imageUrl": "https://i1.wp.com/canaldareceita.com.br/wp-content/uploads/2025/07/Tapioca-Recheada-com-Queijo-e-Presunto.webp?w=1000&fit=1000,600&ssl=1",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "panqueca-de-banana-3-ingredientes",
    "name": "Panqueca de banana 3 ingredientes",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "2 ovos",
          "1 banana grande madura",
          "1/2 xícara (chá) de coco ralado sem açúcar",
          "Óleo de coco ou manteiga para untar",
          "Mel para servir (opcional)"
        ]
      }
    ],
    "steps": [
      "Bata os ovos levemente com um garfo.",
      "Amasse a banana até virar um purê.",
      "Misture a banana aos ovos e acrescente o coco ralado.",
      "Aqueça uma frigideira antiaderente untada em fogo baixo.",
      "Coloque porções da massa e doure 2 a 3 minutos de cada lado.",
      "Sirva morna, com mel se quiser."
    ],
    "prepTime": "10 min",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "4 panquecas (1 a 2 porções)",
    "note": "As duas fontes concordam na versão com coco. Variação anotada: existe a versão com aveia (1 banana, 2 ovos, 1/2 xícara de farinha de aveia) em outras fontes.",
    "sources": [
      "https://www.tudogostoso.com.br/noticias/nem-leite-nem-farinha-nem-acucar-e-nem-manteiga-eu-disse-adeus-ao-pao-no-cafe-da-manha-depois-que-aprendi-essa-receita-rapida-com-uma-nutricionista-a32800.htm",
      "https://www.mundoboaforma.com.br/receita-de-panqueca-de-banana-com-3-ingredientes/"
    ],
    "batch": "2026-12",
    "imageUrl": "https://receitasdepesos.com.br/wp-content/uploads/2025/03/panqueca-de-banana1-1080x720.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "bolinho-de-chuva-simples",
    "name": "Bolinho de chuva simples",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "2 ovos",
          "3/4 de xícara (chá) de açúcar",
          "2 colheres (sopa) de manteiga",
          "1/2 colher (chá) de sal",
          "1 colher (sopa) de fermento em pó",
          "1 xícara (chá) de leite",
          "2 xícaras (chá) de farinha de trigo",
          "Óleo para fritar",
          "Açúcar e canela em pó para polvilhar"
        ]
      }
    ],
    "steps": [
      "Numa tigela, misture os ovos, a manteiga, o açúcar e o sal.",
      "Acrescente o leite e a farinha aos poucos, mexendo até ficar homogêneo.",
      "Junte o fermento por último.",
      "Aqueça o óleo em panela funda.",
      "Frite às colheradas até dourar.",
      "Escorra e passe no açúcar com canela."
    ],
    "prepTime": "30 min",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "cerca de 30 bolinhos pequenos",
    "note": "Divergência anotada: o TudoGostoso usa 2 e 1/2 xícaras de farinha e só 2 colheres (sopa) de açúcar na massa; o Panelinha usa 2 xícaras de farinha e 3/4 de xícara de açúcar. Usei a base do Panelinha, mais comum nas fontes consultadas. O rendimento é adaptação: o Panelinha não informa; o TudoGostoso indica 8 porções.",
    "sources": [
      "https://panelinha.com.br/receita/bolinho-de-chuva",
      "https://www.tudogostoso.com.br/receita/4683-bolinho-de-chuva.html"
    ],
    "batch": "base",
    "imageUrl": "https://receitasdepesos.com.br/wp-content/uploads/2026/08/bolinhos-de-chuva.jpg",
    "imageMime": "image/webp"
  },
  {
    "slug": "pizza-de-pao-de-forma",
    "name": "Pizza de pão de forma",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "8 fatias de pão de forma",
          "1/2 xícara (chá) de molho de tomate (120 ml)",
          "200 g de queijo muçarela fatiado ou ralado",
          "8 fatias de presunto (cerca de 120 g)",
          "1 tomate sem sementes em rodelas finas",
          "8 azeitonas verdes sem caroço em rodelas",
          "1 colher (chá) de orégano",
          "1 colher (sopa) de azeite"
        ]
      }
    ],
    "steps": [
      "Preaqueça o forno a 200°C e forre uma assadeira com papel-manteiga.",
      "Arrume as fatias de pão lado a lado.",
      "Espalhe o molho sobre cada fatia.",
      "Distribua o presunto, a muçarela, o tomate e as azeitonas.",
      "Finalize com orégano e um fio de azeite.",
      "Asse por 15 minutos, até o queijo derreter e dourar."
    ],
    "prepTime": "25 min",
    "extraTime": "Forno: 15 min a 200°C",
    "yieldText": "8 porções",
    "note": "Divergência pequena: o TudoGostoso usa 150 g de muçarela, 150 g de presunto e 1 xícara de molho, com 10 minutos de forno.",
    "sources": [
      "https://saborfacil.com/pizza-de-pao-de-forma/",
      "https://www.tudogostoso.com.br/noticias/pizza-de-pao-de-forma-receita-facil-que-vai-salvar-o-seu-lanche-no-fim-de-semana-a7662.htm"
    ],
    "batch": "base",
    "imageUrl": "https://static.itdg.com.br/images/640-400/a45c1bb177379151837ca02b33bfca27/340705-original.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "enroladinho-de-salsicha-de-forno",
    "name": "Enroladinho de salsicha de forno",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "10 salsichas",
          "500 g de farinha de trigo (cerca de 3 e 1/2 xícaras)",
          "250 ml de leite morno",
          "10 g de fermento biológico seco (1 sachê)",
          "1 ovo",
          "2 colheres (sopa) de açúcar",
          "1 colher (chá) de sal",
          "2 colheres (sopa) de óleo ou manteiga",
          "1 gema para pincelar"
        ]
      }
    ],
    "steps": [
      "Ferva as salsichas por 3 minutos e reserve.",
      "Dissolva o fermento no leite morno com o açúcar.",
      "Junte o ovo, o óleo e o sal e vá colocando a farinha até formar uma massa macia.",
      "Sove e deixe crescer por 1 hora, até dobrar de volume.",
      "Divida em 10 partes, abra cada uma e enrole uma salsicha.",
      "Coloque na assadeira, pincele com a gema e asse até dourar."
    ],
    "prepTime": "ativo 30 min + 1 h de crescimento (total cerca de 1h30)",
    "extraTime": "Forno: 20 a 25 min a 180°C",
    "yieldText": "10 enroladinhos grandes (ou 20 pequenos, cortando a salsicha ao meio)",
    "note": "As fontes concordam nas quantidades. Atenção: esta é a única receita que passa dos 30 minutos, por causa do crescimento da massa. Troca simples para ficar dentro do limite: usar massa de pastel pronta no lugar da massa fermentada.",
    "sources": [
      "https://www.perdigao.com.br/receitas/enroladinho-de-salsicha-com-queijo-manteiga/",
      "https://magiadosaromas.com.br/enroladinho-de-salsicha-2/"
    ],
    "batch": "base",
    "imageUrl": "https://emofly.b-cdn.net/hbd_exvhac6ayb3ZKT/width:2048/plain/https://storage.googleapis.com/takeapp/media/cm5ia9dy6000203kz7z89doid.png",
    "imageMime": "image/png"
  },
  {
    "slug": "misto-quente-de-forno",
    "name": "Misto quente de forno",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 pacote de pão de forma",
          "300 g de queijo muçarela",
          "300 g de presunto",
          "1 pacote de requeijão (200 g)",
          "1 tomate em rodelas",
          "2 xícaras (chá) de molho de tomate",
          "Orégano a gosto"
        ]
      }
    ],
    "steps": [
      "Unte um refratário com margarina.",
      "Forre o fundo com metade do pão de forma.",
      "Espalhe metade do molho, o presunto, o requeijão e metade da muçarela.",
      "Cubra com o restante do pão, o molho e a muçarela.",
      "Finalize com o tomate em rodelas e orégano.",
      "Leve ao forno preaquecido a 180°C por 15 minutos."
    ],
    "prepTime": "30 min",
    "extraTime": "Forno: 15 min a 180°C",
    "yieldText": "8 porções",
    "note": "Divergência anotada: as quantidades variam entre as versões do TudoGostoso (presunto e muçarela de 300 g a 400 g; a segunda fonte usa 12 fatias de cada e 340 g de molho, com 25 minutos de preparo).",
    "sources": [
      "https://www.tudogostoso.com.br/receita/198670-misto-quente-de-forno-bonnie-clayd.html",
      "https://www.tudogostoso.com.br/receita/142552-misto-quente-de-forno.html"
    ],
    "batch": "base",
    "imageUrl": "https://www.confeiteiradesucesso.com/wp-content/uploads/2022/11/sanduichedeforno.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "sanduiche-natural-de-frango",
    "name": "Sanduíche natural de frango",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "250 g de frango cozido e desfiado",
          "6 colheres (sopa) de maionese (200 g)",
          "1/2 lata de milho-verde escorrido (85 g)",
          "1/2 cenoura ralada",
          "1 pacote de pão de forma",
          "1 dente de alho",
          "1/4 de cebola",
          "2 colheres (sopa) de água",
          "Salsinha, sal e colorau a gosto"
        ]
      }
    ],
    "steps": [
      "Refogue o alho e a cebola num fio de óleo.",
      "Junte o colorau e a cenoura ralada e refogue até murchar.",
      "Acrescente o milho e o frango, coloque a água e cozinhe 2 minutos em fogo baixo.",
      "Desligue, junte a salsinha e a maionese e misture até ficar cremoso.",
      "Deixe o recheio esfriar.",
      "Monte com 2 colheres (sopa) de recheio por sanduíche e feche com outra fatia de pão."
    ],
    "prepTime": "25 min (com o frango já cozido e desfiado)",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "8 sanduíches",
    "note": "Divergência anotada: a segunda fonte usa 500 g de frango, 1/2 xícara de maionese e 1/2 xícara de creme de leite, com 35 minutos. O tempo de 25 minutos vale com o frango já cozido; cozinhar o frango leva cerca de 20 minutos a mais.",
    "sources": [
      "https://www.receiteria.com.br/receita/lanche-natural-de-frango/",
      "https://receitasdepanela.com.br/sanduiche-natural-de-frango/"
    ],
    "batch": "base",
    "imageUrl": "https://maispinhais.com.br/wp-content/uploads/2025/07/Sanduiche-natural-de-frango-a-receita-facil-saudavel-e-cremosa-2.jpeg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "pastel-de-forno-com-massa-pronta",
    "name": "Pastel de forno com massa pronta",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1 pacote de massa de pastel pronta (300 g)",
          "150 g de queijo muçarela ralado",
          "150 g de presunto picado",
          "1 ovo para pincelar",
          "Orégano a gosto"
        ]
      }
    ],
    "steps": [
      "Preaqueça o forno a 200°C.",
      "Abra a massa e corte rodelas de cerca de 12 cm.",
      "Coloque o recheio de queijo e presunto no centro de cada disco.",
      "Feche e aperte as bordas com um garfo.",
      "Pincele com o ovo batido.",
      "Asse por 20 minutos, até dourar."
    ],
    "prepTime": "30 min",
    "extraTime": "Forno: 20 min a 200°C",
    "yieldText": "cerca de 10 pastéis",
    "note": "A segunda fonte usa massa caseira (não pronta), mas confirma o recheio de 150 g de muçarela + 150 g de presunto; o forno varia de 180°C por 25 minutos a 200°C por 20 minutos entre as fontes.",
    "sources": [
      "https://www.tudoreceitas.com/receita-de-pastel-de-feira-assado-8294.html",
      "https://minhasreceitinhas.com.br/receita/pastel-de-forno-de-queijo-e-presunto/"
    ],
    "batch": "base",
    "imageUrl": "https://receitinhas.com.br/wp-content/uploads/2022/09/pastel-de-forno-scaled.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "biscoito-de-polvilho-assado",
    "name": "Biscoito de polvilho assado",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "500 g de polvilho azedo",
          "200 ml de água fervente",
          "150 ml de óleo",
          "5 ovos",
          "1 colher (sopa) de sal"
        ]
      }
    ],
    "steps": [
      "Coloque o polvilho numa tigela e escalde com a água fervente.",
      "Junte o óleo e o sal e misture.",
      "Acrescente os ovos um a um, até a massa ficar lisa e firme.",
      "Modele palitinhos ou argolas com as mãos.",
      "Coloque numa assadeira sem untar, com espaço entre eles.",
      "Asse em forno preaquecido a 180°C por 25 minutos."
    ],
    "prepTime": "25 min",
    "extraTime": "Forno: 25 min a 180°C",
    "yieldText": "30 porções",
    "note": "As duas páginas concordam nas quantidades. Divergência anotada: outras versões do TudoGostoso para 500 g de polvilho usam de 1 a 2 ovos e acrescentam leite; a versão escolhida (5 ovos) é a que aparece em 2 páginas.",
    "sources": [
      "https://www.tudogostoso.com.br/receita/134285-biscoito-de-polvilho-assado-facil.html",
      "https://www.tudogostoso.com.br/receita/183024-biscoito-de-polvilho-assado.html"
    ],
    "batch": "base",
    "imageUrl": "https://receitasdepesos.com.br/wp-content/uploads/2025/06/biscoito-de-polvilho-assado-facil-e-rapido-1280x720-1.jpg",
    "imageMime": "image/jpeg"
  },
  {
    "slug": "pipoca-doce-de-panela",
    "name": "Pipoca doce de panela",
    "category": "lanche",
    "ingredientGroups": [
      {
        "group": null,
        "items": [
          "1/2 xícara (chá) de milho para pipoca (cerca de 100 g)",
          "1 xícara (chá) de açúcar",
          "50 g de manteiga",
          "1/2 colher (chá) de bicarbonato de sódio",
          "1 colher (sopa) de óleo",
          "1 pitada de sal"
        ]
      }
    ],
    "steps": [
      "Numa panela grande, coloque o óleo e 3 grãos de milho; quando um estourar, junte o restante, tampe e deixe estourar em fogo baixo (cerca de 5 minutos).",
      "Transfira a pipoca para uma assadeira e reserve.",
      "Na mesma panela, derreta o açúcar em fogo médio até virar caramelo dourado (cerca de 3 minutos).",
      "Desligue, junte a manteiga e o bicarbonato e misture.",
      "Jogue a pipoca no caramelo e misture rápido.",
      "Espalhe na assadeira, deixe esfriar 10 minutos e solte com as mãos."
    ],
    "prepTime": "15 min",
    "extraTime": "Forno: não vai ao forno",
    "yieldText": "4 porções",
    "note": "Divergência anotada: a segunda fonte usa o método \"tudo junto\" numa panela só, com 1/2 xícara de açúcar, 3 colheres (sopa) de óleo e 3 colheres (sopa) de água — versão mais simples, sem manteiga e sem bicarbonato. A versão do Panelinha (caramelo separado) foi escolhida por ser a fonte mais confiável e verificada na página.",
    "sources": [
      "https://panelinha.com.br/receita/pipoca-doce",
      "https://saborfacil.com/pipoca-doce/"
    ],
    "batch": "base",
    "imageUrl": "https://receitasdepesos.com.br/wp-content/uploads/2025/03/pipoca-doce-1074x720.jpg",
    "imageMime": "image/jpeg"
  }
];
