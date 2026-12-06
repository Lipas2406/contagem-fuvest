// Guia de Estatística: as aulas (slides dos professores) viradas em perguntas com a resposta pronta (06/12/2026).
// Cada questão leva a página ou o slide (p); nas aulas em PowerPoint o app mostra a imagem do slide. Gerado por
// montar-guia.mjs a partir de fonte-nova/*.json: não editar à mão.
window.GUIA.assuntos.push({
 "id": "ES",
 "materia": "Estatística",
 "titulo": "Estatística",
 "sub": "Da introdução à interpretação de resultados",
 "listas": [
  {
   "id": "ES1",
   "titulo": "Introdução à Estatística",
   "curto": "Introdução",
   "base": [
    "Estatística vem do latim status (estado, condição). O termo Statistik foi popularizado por Gottfried Achenwall em 1749, para designar a ciência do Estado.",
    "Estatística é a ciência que tem por objetivo planejar, coletar, tabular, analisar e interpretar informações, dando suporte à tomada de decisão baseada em evidências.",
    "Grandes nomes: Galton (estatística nas ciências biológicas), Pearson (estatística matemática, 1º departamento de estatística) e Fisher (estatística moderna).",
    "A estatística é necessária porque dá análises objetivas, reduz atribuição incorreta de causas, separa padrões reais de coincidências, dá rigor às publicações e avalia o grau de confiança das conclusões.",
    "Estatística descritiva organiza, resume e apresenta dados com tabelas, gráficos e medidas numéricas, sem concluir além do que os dados mostram.",
    "Estatística inferencial generaliza, prevê ou infere sobre uma população a partir de uma amostra, usando métodos probabilísticos.",
    "Descritiva: coleta e apresentação de dados (tabelas de frequência, gráficos, medidas de posição e dispersão). Inferencial: estimativas e testes de hipóteses (amostragem, testes estatísticos).",
    "Exemplo: a idade média de 4 professores (35, 25, 60 e 40) é 40 anos (descritiva). A idade média de todos os torcedores de um time, estimada por amostra, é inferencial."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "Qual a origem da palavra estatística e quando ela passou a ser usada?",
     "r": [
      "Vem do latim status, que significa \"estado\" ou \"condição\".",
      "Surgiu no século XVIII, quando a prática de coletar dados populacionais, econômicos e sociais pelos governos europeus se consolidou como ferramenta administrativa."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 2,
     "t": "Quem popularizou o termo Statistik e com que sentido?",
     "r": [
      "Gottfried Achenwall (1719 a 1772), professor alemão, em 1749, para designar a \"ciência do Estado\"."
     ],
     "p": 2
    },
    {
     "n": 3,
     "t": "Quais foram os grandes nomes da história da estatística citados e a contribuição de cada um?",
     "r": [],
     "p": 3,
     "tab": {
      "cab": [
       "Nome",
       "Contribuição"
      ],
      "linhas": [
       [
        "Francis Galton (1822 a 1911)",
        "Estatística nas ciências biológicas; estatística em genética; métodos gráficos para análise de dados"
       ],
       [
        "Karl Pearson (1857 a 1936)",
        "Estatística matemática; 1º Departamento de Estatística (University College London)"
       ],
       [
        "Ronald A. Fisher (1890 a 1962)",
        "Estatística moderna; sistematização de métodos usados até hoje"
       ]
      ]
     }
    },
    {
     "n": 4,
     "t": "O que é estatística?",
     "r": [
      "Ciência que tem por objetivo planejar, coletar, tabular, analisar e interpretar informações.",
      "Dá suporte para a tomada de decisão baseada em evidências.",
      "Aplica-se em pesquisas eleitorais, pesquisas clínicas, pesquisas climáticas, estudos farmacológicos, vigilância epidemiológica, entre outros."
     ],
     "p": 3,
     "oral": true
    },
    {
     "n": 5,
     "t": "Quais são as etapas do trabalho estatístico, da informação ao uso final?",
     "r": [
      "Coleta, organização, descrição, análise e interpretação.",
      "O resultado são informações que auxiliam na tomada de decisão.",
      "O slide também pergunta: existe diferença entre Estatística e Bioestatística? (o slide não traz a resposta)."
     ],
     "p": 4,
     "oral": true
    },
    {
     "n": 6,
     "t": "Cite as cinco razões pelas quais a estatística é necessária.",
     "r": [
      "Proporciona análises objetivas, evitando interpretações tendenciosas ou subjetivas.",
      "Reduz o risco de atribuição incorreta de causas a diferenças ou variações observadas.",
      "Auxilia na identificação de padrões reais, diferenciando-os de coincidências aleatórias.",
      "Confere clareza e rigor científico às publicações, relatórios e apresentações.",
      "Permite avaliar o grau de confiança das conclusões por meio de métodos probabilísticos."
     ],
     "p": 6,
     "oral": true
    },
    {
     "n": 7,
     "t": "Quais são as fases da pesquisa científica mostradas no ciclo do slide?",
     "r": [
      "Ciclo de quatro fases: 1) levantamento de hipóteses (descrição do problema, perguntas e hipóteses); 2) planejamento e coleta de dados (coleta qualificada de dados relevantes para testar as hipóteses); 3) análise de dados (descrição e análise dos dados obtidos na coleta); 4) resultados obtidos (exposição e avaliação dos resultados), com a comunicação fechando o ciclo.",
      "O slide anterior destaca que o ponto de partida é a pergunta de investigação."
     ],
     "p": 7,
     "oral": true
    },
    {
     "n": 8,
     "t": "Como a estatística se classifica?",
     "r": [
      "Em duas grandes áreas: estatística descritiva e estatística inferencial."
     ],
     "p": 8
    },
    {
     "n": 9,
     "t": "O que é estatística descritiva?",
     "r": [
      "Conjunto de métodos para organizar, resumir e apresentar dados de maneira clara, por meio de tabelas, gráficos e medidas numéricas.",
      "Descreve um conjunto de dados sem tirar conclusões além daquilo que os dados mostram."
     ],
     "p": 8,
     "oral": true
    },
    {
     "n": 10,
     "t": "O que é estatística inferencial?",
     "r": [
      "Conjunto de técnicas para fazer generalizações, previsões ou inferências sobre uma população, baseando-se em dados de uma amostra.",
      "Tira conclusões ou toma decisões com base em dados parciais, utilizando métodos probabilísticos."
     ],
     "p": 9,
     "oral": true
    },
    {
     "n": 11,
     "t": "Exemplo descritivo: quatro professores têm 35, 25, 60 e 40 anos. Qual a idade média deles?",
     "r": [
      "Soma: 35 + 25 + 60 + 40 = 160.",
      "Média: 160 / 4 = 40.",
      "Resposta: 40 anos. Essa é uma descrição, pois todos os dados foram coletados, sem generalizar."
     ],
     "p": 10
    },
    {
     "n": 12,
     "t": "Exemplo inferencial: como estimar a idade média da população de torcedores de um time se não dá para perguntar a todos?",
     "r": [
      "Coleta-se uma amostra e, a partir dela, estima-se a média da população.",
      "O slide traz a estimativa: média de 28,5 ± 6,2 anos (IC95% de 20,5 a 55,6)."
     ],
     "p": 11,
     "oral": true
    },
    {
     "n": 13,
     "t": "Compare estatística descritiva e inferencial quanto ao que envolvem, à finalidade e aos exemplos.",
     "r": [],
     "p": 12,
     "tab": {
      "cab": [
       "",
       "Descritiva",
       "Inferencial"
      ],
      "linhas": [
       [
        "Envolve",
        "Coleta e apresentação dos dados",
        "Estimativas e testes de hipóteses"
       ],
       [
        "Finalidade",
        "Descrever os dados coletados",
        "Gerar informações para tomar decisões"
       ],
       [
        "Exemplos",
        "Tabelas de frequência, gráficos, medidas de posição e dispersão",
        "Amostragem, estimativas, testes de hipóteses, testes estatísticos"
       ]
      ]
     }
    },
    {
     "n": 14,
     "t": "Os slides de curiosidade dizem que dormir 8 horas por noite durante 1 ano e bocejar 15 vezes por dia durante 50 anos resultam em quê?",
     "r": [
      "8 horas por noite durante 1 ano: 121 dias dormindo.",
      "15 bocejos por dia ao longo de 50 anos: 9,1 horas bocejando.",
      "São exemplos de como a estatística transforma dados cotidianos em números."
     ],
     "p": 13
    },
    {
     "n": 15,
     "t": "Os gráficos de torcidas e streamings do slide são estatística descritiva ou inferencial?",
     "r": [
      "Descritiva: apresentam dados em gráficos e tabelas (maiores torcidas do Brasil por região, fonte Globo Esporte 04/2023; streamings mais assinados, fonte Just Watch 03/2024, com Netflix em 27%, Prime Video em 18%, Disney+ e Max em 13%, Globoplay em 11%).",
      "Resolução montada com a aula; o slide não traz a classificação."
     ],
     "p": 15
    },
    {
     "n": 16,
     "t": "Qual a frase de Jonathan Rosenberg que encerra a aula?",
     "r": [
      "\"Dados são a espada do século XXI, e quem conseguir manejá-los, será o Samurai.\""
     ],
     "p": 16
    },
    {
     "n": 17,
     "t": "O slide inferencial do torcedor mostra 28,5 ± 6,2 anos com IC95% de 20,5 a 55,6. Há algo estranho nesse intervalo?",
     "r": [
      "O intervalo apresentado (20,5 a 55,6) não é simétrico em torno de 28,5, e 28,5 ± 6,2 daria cerca de 22,3 a 34,7.",
      "⚠ Confirme com o professor: o intervalo do slide parece não corresponder à média e ao desvio apresentados, pode ser só ilustrativo."
     ],
     "p": 11
    }
   ]
  },
  {
   "id": "ES2",
   "titulo": "Variáveis de pesquisa",
   "curto": "Variáveis",
   "base": [
    "Variável de pesquisa é toda e qualquer característica ou atributo que se quer mensurar em uma investigação científica.",
    "Quanto ao tipo, as variáveis são qualitativas (qualidades, atributos, sem valor numérico) ou quantitativas (características representadas por números).",
    "Qualitativas se dividem em nominais (sem ordem, ex.: grupo sanguíneo, cor dos cabelos, formato de comprimido) e ordinais (com ordem, ex.: escolaridade, escala Likert, dor leve, moderada ou severa).",
    "Quantitativas se dividem em discretas (contagens, ex.: filhos, irmãos, óbitos, alunos em sala) e contínuas (medidas, ex.: peso, altura, idade, colesterol).",
    "Variável dependente sofre influência de outra, é a variável de resposta.",
    "Variável independente influencia a outra e é a variável de grupamento: divide os indivíduos da pesquisa em grupos.",
    "Classificar corretamente a variável é fundamental para escolher o teste estatístico adequado e registrá-la no programa de estatística."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "O que é uma variável de pesquisa?",
     "r": [
      "Toda e qualquer característica ou atributo que se quer mensurar em uma investigação científica."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 2,
     "t": "Quais são os dois grandes tipos de variáveis e como se definem?",
     "r": [],
     "p": 3,
     "tab": {
      "cab": [
       "Tipo",
       "Definição"
      ],
      "linhas": [
       [
        "Qualitativas",
        "Qualidades, atributos, dados que não são associados a valores numéricos"
       ],
       [
        "Quantitativas",
        "Características representadas por números"
       ]
      ]
     }
    },
    {
     "n": 3,
     "t": "O que é uma variável qualitativa nominal? Dê exemplos de saúde e do dia a dia.",
     "r": [
      "É uma variável qualitativa cujas categorias não seguem uma ordem. Exemplos do slide: cor dos cabelos (preto, castanho, loiro, ruivo, branco, grisalho), formato de comprimidos (redondo, oval, oblongo, triangular), grupo sanguíneo (A, B, AB, O).",
      "O slide também usa como exemplo orientação sexual e identidade de gênero."
     ],
     "p": 4,
     "oral": true
    },
    {
     "n": 4,
     "t": "Cor dos cabelos e formato de comprimidos são que tipo de variável?",
     "r": [
      "Qualitativas nominais. As categorias (preto, castanho, loiro... e redondo, oval, oblongo, triangular) não têm ordem natural."
     ],
     "p": 5
    },
    {
     "n": 5,
     "t": "O que é uma variável qualitativa ordinal? Dê exemplos.",
     "r": [
      "É uma variável qualitativa cujas categorias têm uma ordem. Exemplos do slide: escolaridade, escala Likert e a intensidade de dor (leve, moderado, severo)."
     ],
     "p": 6,
     "oral": true
    },
    {
     "n": 6,
     "t": "A escala Likert é de que tipo de variável?",
     "r": [
      "Qualitativa ordinal."
     ],
     "p": 7
    },
    {
     "n": 7,
     "t": "O que é uma variável quantitativa contínua? Dê exemplos.",
     "r": [
      "Variável quantitativa que pode assumir valores numéricos medidos numa escala. Exemplos do slide: peso e altura. No resumo: valor do colesterol, idade, peso e altura, escores."
     ],
     "p": 7,
     "oral": true
    },
    {
     "n": 8,
     "t": "O que é uma variável quantitativa discreta? Dê exemplos.",
     "r": [
      "Variável quantitativa obtida por contagem. Exemplos do slide: número de filhos ou irmãos, alunos em sala de aula e óbitos."
     ],
     "p": 8,
     "oral": true
    },
    {
     "n": 9,
     "t": "Resuma a classificação das variáveis com um exemplo de cada subcategoria.",
     "r": [],
     "p": 9,
     "tab": {
      "cab": [
       "Tipo",
       "Subtipo",
       "Exemplos"
      ],
      "linhas": [
       [
        "Qualitativa",
        "Nominal",
        "Grupo sanguíneo: A, B, AB, O"
       ],
       [
        "Qualitativa",
        "Ordinal",
        "Leve, moderado, severo (ex.: dor)"
       ],
       [
        "Quantitativa",
        "Discreta",
        "Filhos, irmãos, óbitos"
       ],
       [
        "Quantitativa",
        "Contínua",
        "Valor do colesterol, idade, peso, altura, escores"
       ]
      ]
     }
    },
    {
     "n": 10,
     "t": "Por que, além do tipo, é preciso uma nova categorização das variáveis?",
     "r": [
      "Para avaliar a relação entre variáveis, pois existem variáveis que exercem influência sobre outras."
     ],
     "p": 9,
     "oral": true
    },
    {
     "n": 11,
     "t": "Diferencie variável dependente e variável independente.",
     "r": [],
     "p": 10,
     "tab": {
      "cab": [
       "",
       "Dependente",
       "Independente"
      ],
      "linhas": [
       [
        "Papel",
        "Sofre influência de outra variável",
        "Influencia outra variável"
       ],
       [
        "Nome alternativo",
        "Variável de resposta",
        "Variável de grupamento"
       ],
       [
        "Característica",
        "Depende de uma variável de grupamento",
        "Divide os indivíduos da pesquisa em grupos"
       ]
      ]
     }
    },
    {
     "n": 12,
     "t": "Exemplo: um pesquisador quer investigar se existe diferença no salário médio entre homens e mulheres de um hospital público. Registrou o sexo e o salário mensal em reais. Qual a variável independente e qual a dependente?",
     "r": [
      "Variável independente: sexo (masculino ou feminino), que agrupa os funcionários.",
      "Variável dependente: salário mensal (em R$), a resposta que se compara entre os grupos."
     ],
     "p": 11,
     "oral": true
    },
    {
     "n": 13,
     "t": "Exemplo: a professora de Estatística quer verificar se o número de horas de estudo por semana influencia a nota final (0 a 10). Quais as variáveis independente e dependente?",
     "r": [
      "Variável independente: horas de estudo por semana.",
      "Variável dependente: nota final na disciplina (0 a 10), que sofre influência das horas de estudo."
     ],
     "p": 11,
     "oral": true
    },
    {
     "n": 14,
     "t": "Classifique o tipo de cada variável nos dois exemplos anteriores (sexo, salário, horas de estudo, nota).",
     "r": [
      "Sexo: qualitativa nominal.",
      "Salário mensal em R$: quantitativa contínua.",
      "Horas de estudo por semana: quantitativa contínua.",
      "Nota final de 0 a 10: quantitativa contínua (escore).",
      "Resolução montada com a aula; o slide não traz a classificação desses exemplos."
     ],
     "p": 11
    },
    {
     "n": 15,
     "t": "Por que é fundamental saber identificar o tipo de variável de uma investigação?",
     "r": [
      "Porque a classificação correta é necessária para a escolha dos testes estatísticos adequados e para registrar as variáveis no programa de estatística."
     ],
     "p": 12,
     "oral": true
    },
    {
     "n": 16,
     "t": "Como o tipo de variável é registrado no programa de estatística?",
     "r": [
      "O slide mostra a tela de variáveis do programa, em que se define o tipo de medida para cada variável (nominal, ordinal, contínua, entre as opções do menu). A tela é mostrada em imagem, sem texto explicativo."
     ],
     "p": 13
    }
   ]
  },
  {
   "id": "ES3",
   "titulo": "Variáveis de pesquisa: prática",
   "curto": "Var. prática",
   "base": [
    "A prática usa o artigo \"Ensino da pesquisa científica na graduação médica: há interesse e envolvimento dos estudantes?\" (Revista Brasileira de Educação Médica, 2022).",
    "No artigo foram registrados dados sociodemográficos (idade, sexo, renda familiar) e acadêmicos (ano em curso, natureza administrativa da instituição, graduação prévia, ligas, monitoria, grupos de pesquisa, publicação científica).",
    "Também foram coletados fatores que podem influenciar o interesse em pesquisa, como o elemento curricular, a pretensão de trabalhar com pesquisa e os títulos acadêmicos dos pais ou irmãos.",
    "Interesse, motivação e dificuldades foram medidos com escala Likert de cinco níveis, o que as torna qualitativas ordinais.",
    "A tarefa é classificar cada variável como qualitativa nominal, qualitativa ordinal, quantitativa discreta ou quantitativa contínua."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "No artigo, classifique como nominais ou ordinais as variáveis: sexo, graduação prévia, participação em ligas, monitoria e grupos de pesquisa, publicação científica, pretensão de trabalhar com pesquisa e elemento curricular.",
     "r": [
      "Todas são variáveis qualitativas nominais: sexo, graduação prévia, participação em ligas, participação em monitoria, participação em grupos de pesquisa, publicação científica, pretensão em trabalhar com pesquisa e elemento curricular.",
      "Respostas sim ou não e categorias sem ordem natural, por isso nominais."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 2,
     "t": "Quais variáveis do artigo são qualitativas ordinais?",
     "r": [
      "Renda familiar, ano em curso, natureza administrativa da IES, interesse, motivação e dificuldades (Likert) e títulos acadêmicos.",
      "Todas têm categorias com uma ordem."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 3,
     "t": "Qual variável do artigo é quantitativa discreta?",
     "r": [
      "Quantidade de publicações, pois é uma contagem."
     ],
     "p": 2
    },
    {
     "n": 4,
     "t": "Qual variável do artigo é quantitativa contínua?",
     "r": [
      "Idade."
     ],
     "p": 2
    },
    {
     "n": 5,
     "t": "Por que interesse, motivação e dificuldades são ordinais e não nominais?",
     "r": [
      "Foram avaliados com uma escala Likert de cinco níveis de resposta, e depois agrupados em três faixas de análise: para interesse, concordância (total ou parcial), indiferença e discordância (total ou parcial); para motivação, motivado (total ou parcial), indiferente e desmotivado (total ou parcial); para dificuldade, concordante (total ou parcial), indiferente e discordante (total ou parcial).",
      "Como as respostas têm ordem, são qualitativas ordinais."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 6,
     "t": "Resumo da prática: monte o quadro com a classificação de todas as variáveis do artigo.",
     "r": [],
     "p": 2,
     "tab": {
      "cab": [
       "Classificação",
       "Variáveis"
      ],
      "linhas": [
       [
        "Qualitativas nominais",
        "Sexo; graduação prévia; participação em ligas; participação em monitoria; participação em grupos de pesquisa; publicação científica; pretensão em trabalhar com pesquisa; elemento curricular"
       ],
       [
        "Qualitativas ordinais",
        "Renda familiar; ano em curso; natureza administrativa da IES; interesse, motivação e dificuldades (Likert); títulos acadêmicos"
       ],
       [
        "Quantitativas discretas",
        "Quantidade de publicações"
       ],
       [
        "Quantitativas contínuas",
        "Idade"
       ]
      ]
     }
    }
   ]
  },
  {
   "id": "ES4",
   "titulo": "População, amostra e métodos de amostragem",
   "curto": "Amostragem",
   "base": [
    "A pergunta de investigação define quem deve ser estudado: escolher bem os sujeitos garante que o resultado represente a população de interesse.",
    "População é o universo da pesquisa: a totalidade de elementos com as características definidas para o estudo, e é nela que os resultados serão inferidos.",
    "Amostra é a parte da população selecionada por uma regra, que deve ser representativa e atender aos critérios de elegibilidade (inclusão e exclusão).",
    "O caminho típico é população, elegíveis, incluídos e amostra final (descontadas as perdas, como questionários incompletos; o ideal é perder menos de 10%).",
    "Amostragem probabilística dá a todos a mesma chance de escolha: aleatória simples, sistemática, proporcional ou estratificada e por conglomerados.",
    "Amostragem não probabilística escolhe sem sorteio: conveniência, acidental, intencional, por cotas e bola de neve. É mais rápida e barata, mas limita a generalização.",
    "O cálculo amostral deve ser feito na elaboração do projeto e depende da variabilidade dos dados, da menor diferença detectável, dos erros tipo I (α) e tipo II (β) e do pareamento e tipo de análise.",
    "Quanto menor a diferença detectável entre os grupos, maior a amostra necessária. Margem de erro e tamanho da amostra são inversamente proporcionais."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "Qual é a relação entre a pergunta de investigação e a amostra da pesquisa?",
     "r": [
      "Escolher corretamente os elementos ou sujeitos do estudo é fundamental para garantir que os resultados representem fielmente o que ocorre na população de interesse.",
      "Ou seja, a pergunta de investigação orienta quem entra na amostra."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 2,
     "t": "O que é população em uma pesquisa científica? Resuma as ideias do slide.",
     "r": [
      "É o \"universo\" da investigação científica.",
      "É a totalidade de elementos que possuem as mesmas características definidas para o estudo.",
      "É a população na qual os resultados do estudo serão inferidos."
     ],
     "p": 7,
     "oral": true
    },
    {
     "n": 3,
     "t": "Quais são os quatro sentidos de \"população\" mostrados na aula e o que cada um representa?",
     "r": [],
     "p": 4,
     "tab": {
      "cab": [
       "Tipo de população",
       "O que é"
      ],
      "linhas": [
       [
        "Demográfica",
        "Conjunto de habitantes de uma região"
       ],
       [
        "Biológica",
        "Conjunto de indivíduos da mesma espécie em um local"
       ],
       [
        "Clínica",
        "Conjunto de pessoas com condição ou diagnóstico específico"
       ],
       [
        "Estatística",
        "Conjunto de elementos de interesse em uma pesquisa científica"
       ]
      ]
     }
    },
    {
     "n": 4,
     "t": "Na pesquisa de intenção de votos nas eleições no Brasil, qual é a população demográfica e qual é a população estatística?",
     "r": [
      "População demográfica: todos os brasileiros, cerca de 212 milhões de habitantes (2024).",
      "População estatística: todos os eleitores, cerca de 155 milhões (2024), porque são eles que votam e interessam à pergunta da pesquisa."
     ],
     "p": 4,
     "oral": true
    },
    {
     "n": 5,
     "t": "Do universo mais amplo até quem foi de fato pesquisado, quais são os níveis de população e amostra no exemplo dos estudantes de Farmácia?",
     "r": [],
     "p": 5,
     "tab": {
      "cab": [
       "Nível",
       "No exemplo"
      ],
      "linhas": [
       [
        "População estatística",
        "Todos os universitários do Brasil"
       ],
       [
        "População-alvo",
        "Todos os estudantes de Farmácia do Brasil"
       ],
       [
        "População acessível",
        "Estudantes de Farmácia de 3 universidades privadas de São Paulo"
       ],
       [
        "População amostral",
        "Estudantes elegíveis dessas universidades, conforme critérios pré-definidos"
       ],
       [
        "Amostra efetivamente pesquisada",
        "Alunos efetivamente pesquisados"
       ]
      ]
     }
    },
    {
     "n": 6,
     "t": "Como essas informações (população estatística, alvo, acessível, amostral e amostra pesquisada) aparecem descritas em um artigo científico?",
     "r": [
      "O texto do slide diz que a população estatística foi composta por todos os universitários do Brasil, pois o estudo se insere no contexto da educação superior.",
      "A população-alvo foi todos os estudantes de Farmácia do Brasil, alinhada à pergunta de investigação. A população acessível foi formada pelos estudantes de Farmácia regularmente matriculados em três universidades privadas do município de São Paulo.",
      "A população amostral foi composta pelos estudantes elegíveis dessas instituições, pelos critérios pré-definidos: estar regularmente matriculado, ter 18 anos ou mais e concordar em participar voluntariamente.",
      "Por fim, a amostra efetivamente pesquisada incluiu 600 estudantes de Farmácia, que responderam integralmente ao questionário."
     ],
     "p": 6
    },
    {
     "n": 7,
     "t": "O que é amostragem e o que ela permite fazer?",
     "r": [
      "Amostragem são técnicas para escolher membros de uma população de forma que seja possível realizar inferências sobre toda a população.",
      "Em vez de coletar informações sobre todas as unidades da população, coletam-se informações de uma parte dela. A amostragem permite concluir sobre o todo analisando apenas partes."
     ],
     "p": 8,
     "oral": true
    },
    {
     "n": 8,
     "t": "O que é amostra e quais são as três ideias-chave sobre ela?",
     "r": [
      "Amostra é a parte da população ou do universo selecionada de acordo com uma regra.",
      "Deve ser representativa da população e deve atender a critérios de elegibilidade."
     ],
     "p": 11,
     "oral": true
    },
    {
     "n": 9,
     "t": "O que são os critérios de inclusão na seleção da amostra?",
     "r": [
      "São os critérios de elegibilidade que definem os elementos representativos da população.",
      "Eles permitem que os resultados obtidos sejam extrapolados para a população."
     ],
     "p": 9
    },
    {
     "n": 10,
     "t": "O que são os critérios de exclusão? Que tipo de motivo justifica excluir alguém?",
     "r": [
      "São elementos que pertencem à população, mas são excluídos por questões metodológicas.",
      "Questões metodológicas são aquelas que prejudicam a qualidade dos dados ou a interpretação dos achados."
     ],
     "p": 10
    },
    {
     "n": 11,
     "t": "Quais são as etapas do processo de seleção da amostra, na ordem?",
     "r": [
      "População, elegíveis, incluídos e final."
     ],
     "p": 10,
     "oral": true
    },
    {
     "n": 12,
     "t": "Estudo de qualidade de vida de estudantes de Farmácia da FCMSCSP: população de 60 matriculados, 55 elegíveis (sem atividade laboral), 55 incluídos (aceitaram e preencheram o TCLE) e amostra final de 50. Qual foi a perda de dados (missing data) e ela está dentro do ideal?",
     "r": [
      "Elegíveis: apenas estudantes que não exercem atividade laboral, porque esse fator pode interferir na qualidade de vida (n = 55).",
      "Incluídos: 55. Amostra final: 50, após exclusão dos questionários incompletos.",
      "Conta: 55 − 50 = 5 questionários perdidos. 5 ÷ 55 = 0,09, ou seja, 9% de missing data.",
      "O ideal é perder menos de 10%, então 9% está dentro do esperado."
     ],
     "p": 11
    },
    {
     "n": 13,
     "t": "Quais são os dois grandes grupos de métodos de amostragem?",
     "r": [
      "Amostragem probabilística e amostragem não probabilística."
     ],
     "p": 12
    },
    {
     "n": 14,
     "t": "Compare vantagens e desvantagens da amostragem probabilística e da não probabilística.",
     "r": [],
     "p": 13,
     "oral": true,
     "tab": {
      "cab": [
       "Amostragem",
       "Vantagens",
       "Desvantagens"
      ],
      "linhas": [
       [
        "Probabilística",
        "Maior rigor científico; todos os elementos têm chance conhecida de seleção; permite generalizar para a população (validade externa); reduz viés de seleção; permite calcular erro amostral e intervalos de confiança",
        "Mais cara e trabalhosa; exige lista completa da população (nem sempre disponível); pode ser inviável em populações muito grandes ou de difícil acesso; mais tempo de coleta e planejamento"
       ],
       [
        "Não probabilística",
        "Mais rápida e prática; menor custo operacional; útil em pesquisas exploratórias ou quando a população é de difícil acesso; adequada quando não há lista da população",
        "Menor rigor científico; não permite cálculo confiável de erro amostral; maior risco de viés de seleção; não garante representatividade; limita a generalização dos resultados"
       ]
      ]
     }
    },
    {
     "n": 15,
     "t": "Qual amostragem probabilística seleciona de modo que cada indivíduo da população tenha a mesma probabilidade de ser escolhido? Dê os exemplos da aula.",
     "r": [
      "Amostragem aleatória simples ou casual.",
      "Exemplos do slide: sorteio em sala de aula para escolher 1 estudante de Farmácia para receber 1 livro de presente; sortear 20 alunos da lista."
     ],
     "p": 14,
     "oral": true
    },
    {
     "n": 16,
     "t": "Como funciona a amostragem sistemática? Cite as duas regras de exemplo da aula.",
     "r": [
      "A seleção ocorre de forma periódica, a partir de um ponto inicial aleatório.",
      "Regra 1: a cada 10 alunos na lista de chamada, selecionar 1. Regra 2: selecionar alunos cuja matrícula seja um número par."
     ],
     "p": 15,
     "oral": true
    },
    {
     "n": 17,
     "t": "Como funciona a amostragem proporcional ou estratificada? Dê o exemplo das pesquisas eleitorais.",
     "r": [
      "A seleção é aleatória e proporcional, considerando estratos homogêneos da população.",
      "No exemplo da matéria do g1: a população brasileira tem 53% de mulheres e 47% de homens, então a amostra também precisa seguir essa mesma divisão (e vale para religião, idade, renda, tipo de cidade, região etc.).",
      "A matéria diz que a pesquisa não precisa ouvir mais de 2 mil pessoas, desde que as entrevistas estejam distribuídas de forma proporcional."
     ],
     "p": 17
    },
    {
     "n": 18,
     "t": "Em uma pesquisa estratificada por sexo com 2.000 entrevistados, seguindo a proporção de 53% de mulheres e 47% de homens do slide, quantas mulheres e quantos homens entram na amostra?",
     "r": [
      "Mulheres: 2.000 × 0,53 = 1.060.",
      "Homens: 2.000 × 0,47 = 940.",
      "Conferência: 1.060 + 940 = 2.000.",
      "Resolução montada com a aula; o slide não traz a conta."
     ],
     "p": 17
    },
    {
     "n": 19,
     "t": "O que é a amostragem por agrupamento ou conglomerados e qual a diferença para as outras?",
     "r": [
      "A seleção é feita por grupos naturais (ex.: escolas, bairros, turmas) e não por indivíduos.",
      "No exemplo do slide, a cidade é dividida em bairros."
     ],
     "p": 18,
     "oral": true
    },
    {
     "n": 20,
     "t": "Compare os quatro tipos de amostragem probabilística.",
     "r": [],
     "p": 17,
     "tab": {
      "cab": [
       "Tipo",
       "Como seleciona"
      ],
      "linhas": [
       [
        "Aleatória simples ou casual",
        "Cada indivíduo tem a mesma probabilidade de ser escolhido"
       ],
       [
        "Sistemática",
        "Seleção periódica, a partir de um ponto inicial aleatório"
       ],
       [
        "Proporcional ou estratificada",
        "Seleção aleatória proporcional considerando estratos homogêneos da população"
       ],
       [
        "Por agrupamento ou conglomerados",
        "Seleção por grupos naturais (escolas, bairros, turmas) e não por indivíduos"
       ]
      ]
     }
    },
    {
     "n": 21,
     "t": "O que é a amostragem por conveniência? Qual é o exemplo da aula?",
     "r": [
      "Seleciona indivíduos mais fáceis de acessar.",
      "Exemplo: testar apenas alunos das turmas que leciono."
     ],
     "p": 19
    },
    {
     "n": 22,
     "t": "O que é a amostragem acidental? Qual é o exemplo da aula?",
     "r": [
      "Seleciona indivíduos que aparecem no momento do estudo.",
      "Exemplo: aplicar questionário apenas aos 10 primeiros clientes de um supermercado."
     ],
     "p": 20
    },
    {
     "n": 23,
     "t": "O que é a amostragem intencional (ou por julgamento)? Qual é o exemplo da aula?",
     "r": [
      "Seleciona indivíduos que o pesquisador considera representativos ou típicos.",
      "Exemplo: avaliar os professores do curso de Farmácia selecionando apenas entre os farmacêuticos."
     ],
     "p": 21,
     "oral": true
    },
    {
     "n": 24,
     "t": "Como funciona a amostragem por cotas? No exemplo dos alunos da FCMSCSP (Biomedicina 10%, Farmácia 10%, Medicina 40%, outros cursos 40%), quantos alunos coletar em uma amostra de 200?",
     "r": [
      "Na amostragem por cotas, a coleta de dados segue até preencher uma cota pré-definida, sem estratégias de aleatorização.",
      "Biomedicina: 10% de 200 = 20 alunos. Farmácia: 10% de 200 = 20 alunos.",
      "Medicina: 40% de 200 = 80 alunos. Outros cursos: 40% de 200 = 80 alunos.",
      "Total: 20 + 20 + 80 + 80 = 200."
     ],
     "p": 22
    },
    {
     "n": 25,
     "t": "O que é a amostragem por bola de neve? Dê o exemplo da aula.",
     "r": [
      "Os participantes selecionados indicam novos participantes.",
      "Exemplo: compartilhamento do estudo através das redes sociais."
     ],
     "p": 23,
     "oral": true
    },
    {
     "n": 26,
     "t": "Liste e compare os tipos de amostragem não probabilística.",
     "r": [],
     "p": 22,
     "tab": {
      "cab": [
       "Tipo",
       "Como seleciona"
      ],
      "linhas": [
       [
        "Por conveniência",
        "Indivíduos mais fáceis de acessar"
       ],
       [
        "Acidental",
        "Indivíduos que aparecem no momento do estudo"
       ],
       [
        "Intencional",
        "Indivíduos que o pesquisador considera representativos ou típicos"
       ],
       [
        "Por cotas",
        "Coleta até preencher uma cota pré-definida"
       ],
       [
        "Bola de neve",
        "Participantes selecionados indicam novos participantes"
       ]
      ]
     }
    },
    {
     "n": 27,
     "t": "Classifique cada situação: (a) sorteio em sala para um estudante ganhar um livro; (b) a cada 10 alunos da lista de chamada, 1 é selecionado; (c) testar apenas alunos das turmas em que o pesquisador leciona; (d) questionário aos 10 primeiros clientes de um supermercado; (e) compartilhar o estudo nas redes e os participantes indicarem outros.",
     "r": [],
     "p": 19,
     "oral": true,
     "tab": {
      "cab": [
       "Situação",
       "Tipo de amostragem"
      ],
      "linhas": [
       [
        "(a) Sorteio de 1 estudante",
        "Aleatória simples ou casual (probabilística)"
       ],
       [
        "(b) A cada 10 alunos da lista",
        "Sistemática (probabilística)"
       ],
       [
        "(c) Alunos das turmas que leciona",
        "Por conveniência (não probabilística)"
       ],
       [
        "(d) 10 primeiros clientes",
        "Acidental (não probabilística)"
       ],
       [
        "(e) Compartilhar nas redes",
        "Bola de neve (não probabilística)"
       ]
      ]
     }
    },
    {
     "n": 28,
     "t": "Quando o cálculo amostral deve ser feito e o que se recomenda para definir o tamanho da amostra?",
     "r": [
      "O cálculo amostral deve ser feito durante a elaboração do projeto de pesquisa.",
      "Recomenda-se a aplicação de cálculos estatísticos para definir o tamanho da amostra."
     ],
     "p": 24,
     "oral": true
    },
    {
     "n": 29,
     "t": "Quais fatores influenciam o tamanho da amostra para variáveis quantitativas?",
     "r": [
      "Tipo de variável e variabilidade dos dados.",
      "Menor diferença detectável entre os grupos (tamanho do efeito, erro amostral tolerável, precisão).",
      "Erro tipo 1 (α) e erro tipo 2 (β).",
      "Pareamento das análises e tipo de análise (uni ou bicaudal)."
     ],
     "p": 25,
     "oral": true
    },
    {
     "n": 30,
     "t": "Como a variabilidade dos dados afeta o tamanho da amostra? Use os exemplos de idade da aula.",
     "r": [
      "O slide compara 34,0 ± 12,0 anos com 34,0 ± 5,0 anos (mesma média, desvios-padrão diferentes).",
      "Maior variabilidade (dp maior, 12,0 anos) exige maior amostra. Menor variabilidade (dp menor, 5,0 anos) permite menor amostra."
     ],
     "p": 26
    },
    {
     "n": 31,
     "t": "Como a menor diferença detectável entre os grupos influencia o tamanho da amostra? Use o exemplo dos antitérmicos A e B.",
     "r": [
      "No exemplo, o antitérmico A reduz a temperatura em 1,20 °C (custo alto) e o B em 1,00 °C (custo baixo), ambos com 30 crianças. A diferença entre os grupos é de 0,20 °C.",
      "Regra do slide: quanto menor a diferença detectável entre os grupos, maior o tamanho necessário da amostra. Isso significa maior precisão e menor erro amostral."
     ],
     "p": 26
    },
    {
     "n": 32,
     "t": "No slide sobre diferença mínima detectável entre os grupos (GA e GB), o que acontece quando a diferença mínima é menor e quando é maior?",
     "r": [
      "Menor diferença mínima, maior amostra.",
      "Maior diferença mínima, menor amostra."
     ],
     "p": 27,
     "oral": true
    },
    {
     "n": 33,
     "t": "O que são o erro tipo I (α) e o erro tipo II (β) no teste de hipóteses?",
     "r": [
      "Erro tipo I (α): falso positivo.",
      "Erro tipo II (β): falso negativo.",
      "Os dois entram no cálculo do tamanho da amostra."
     ],
     "p": 27,
     "oral": true
    },
    {
     "n": 34,
     "t": "O que é margem de erro e qual a relação dela com o tamanho da amostra? E o que a aleatoriedade garante?",
     "r": [
      "Margem de erro é o índice de variação dos resultados de uma pesquisa.",
      "Há uma relação inversamente proporcional entre a margem de erro e o tamanho da amostra: quanto maior a amostra, menor a margem de erro.",
      "Aleatoriedade permite resultados mais próximos da população verdadeira."
     ],
     "p": 28,
     "oral": true
    },
    {
     "n": 35,
     "t": "O que é confiabilidade (nível de confiança) no cálculo amostral?",
     "r": [
      "Representa a probabilidade de uma pesquisa obter os mesmos resultados se outro grupo de indivíduos da mesma população fosse analisado.",
      "É o quanto a amostra poderá se desviar do valor verdadeiro, com um determinado grau de confiança."
     ],
     "p": 29,
     "oral": true
    },
    {
     "n": 36,
     "t": "Que ferramentas a aula indica para realizar o cálculo amostral?",
     "r": [
      "O G*Power (gpower.hhu.de) e a calculadora de cálculo amostral do site da USP de Bauru (calculoamostral.bauru.usp.br)."
     ],
     "p": 30
    },
    {
     "n": 37,
     "t": "No artigo sobre trabalho noturno e fadiga em pessoas vivendo com HIV, o universo era de 2.000 pessoas, com nível de significância de 5% e erro amostral de 0,05 (±5%), e o tamanho amostral calculado foi 292. Como se chegou ao número final de participantes, passo a passo?",
     "r": [
      "Com perda de 10% prevista, estimou-se um total de 322 pessoas a serem entrevistadas (292 mais 10% dá cerca de 321, arredondado para 322).",
      "Na coleta, foram excluídos 15 questionários incompletos ou inconsistentes: 322 − 15 = 307 pessoas.",
      "Dessas, as que atendiam aos critérios de inclusão (ambos os sexos, 18 anos ou mais e atividade remunerada) foram 122. Sete foram excluídas por não informarem o turno de trabalho: 122 − 7 = 115 participantes.",
      "O poder amostral calculado a posteriori foi de 82%, com referência às variáveis independentes do estudo (G*Power 3.1.4)."
     ],
     "p": 32
    }
   ]
  },
  {
   "id": "ES5",
   "titulo": "Tabelas de frequência e medidas de tendência central",
   "curto": "Tendência",
   "base": [
    "Variáveis qualitativas (nominal e ordinal) são resumidas em tabelas de frequência: absoluta (fi), relativa (fri), acumulada (Fi) e relativa acumulada (Fri).",
    "Medidas de tendência central são medidas de posição que se agrupam em torno dos valores centrais e representam a distribuição como um todo: média, mediana e moda.",
    "Moda é o valor de maior frequência. A série pode ser unimodal, bimodal, multimodal ou amodal (sem moda).",
    "Em classes, a moda bruta é a média dos limites da classe modal, e a estimativa da moda usa f0, f1 e f2: Mo = L + [(f1 − f0) ÷ (2f1 − f0 − f2)] × h.",
    "Média: soma dos valores dividida pelo total. Em dados agrupados, multiplica-se cada valor pela frequência; em classes, usa-se o ponto médio de cada classe.",
    "Mediana divide os dados ordenados em duas metades iguais. Ímpar: valor central; par: média dos dois centrais. Em classes: Md = L + [(n/2 − F) ÷ f] × h.",
    "Distribuição simétrica: média ≈ mediana ≈ moda. Assimétrica: as três diferem.",
    "Assimetria positiva (cauda à direita): moda < mediana < média. Assimetria negativa (cauda à esquerda): média < mediana < moda. Nas assimétricas, recomenda-se a mediana."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "Como se classificam as variáveis de pesquisa? Dê um exemplo de cada tipo, conforme a aula.",
     "r": [],
     "p": 2,
     "oral": true,
     "tab": {
      "cab": [
       "Tipo",
       "Subtipo",
       "Exemplos do slide"
      ],
      "linhas": [
       [
        "Qualitativa",
        "Nominal",
        "Grupo sanguíneo (A, B, AB, O)"
       ],
       [
        "Qualitativa",
        "Ordinal",
        "Leve, moderado, severo (ex.: dor)"
       ],
       [
        "Quantitativa",
        "Discreta",
        "Filhos, irmãos, óbitos"
       ],
       [
        "Quantitativa",
        "Contínua",
        "Valor do colesterol, idade, peso, altura, escores"
       ]
      ]
     }
    },
    {
     "n": 2,
     "t": "Você verificou a cor dos olhos de 20 colegas: verde 4, azul 3, preto 6 e castanho 7. Como organizar e apresentar esses resultados?",
     "r": [
      "Em uma tabela de frequências, com a cor dos olhos e a frequência absoluta (fi) de cada categoria.",
      "Verde 4, azul 3, preto 6, castanho 7. Total: 4 + 3 + 6 + 7 = 20."
     ],
     "p": 3
    },
    {
     "n": 3,
     "t": "Para que servem as medidas de frequência e quais são elas?",
     "r": [
      "Servem para representar a frequência de diferentes dados em variáveis qualitativas.",
      "São quatro: frequência absoluta (fi), frequência relativa (fri), frequência acumulada (Fi) e frequência relativa acumulada (Fri)."
     ],
     "p": 5,
     "oral": true
    },
    {
     "n": 4,
     "t": "Monte a tabela completa de frequências (fi, fri, Fi, Fri) para a cor dos olhos de 20 colegas.",
     "r": [
      "Cada frequência relativa é fi ÷ 20. A acumulada soma as anteriores.",
      "Verde: 4 ÷ 20 = 20%.",
      "Azul: 3 ÷ 20 = 15% (acumulada 7 e 35%).",
      "Preto: 6 ÷ 20 = 30% (acumulada 13 e 65%).",
      "Castanho: 7 ÷ 20 = 35% (acumulada 20 e 100%)."
     ],
     "p": 5,
     "tab": {
      "cab": [
       "Cor dos olhos",
       "fi",
       "fri",
       "Fi",
       "Fri"
      ],
      "linhas": [
       [
        "Verde",
        "4",
        "20%",
        "4",
        "20%"
       ],
       [
        "Azul",
        "3",
        "15%",
        "7",
        "35%"
       ],
       [
        "Preto",
        "6",
        "30%",
        "13",
        "65%"
       ],
       [
        "Castanho",
        "7",
        "35%",
        "20",
        "100%"
       ],
       [
        "Total",
        "20",
        "100%",
        "20",
        "100%"
       ]
      ]
     }
    },
    {
     "n": 5,
     "t": "Atividade: em uma turma de 25 estudantes, o lanche preferido na cantina foi hambúrguer (7 alunos), sanduíche natural (5), salgado assado (8), fruta (3) e salada (2). Monte a tabela e diga qual lanche é o mais preferido.",
     "r": [
      "Frequência relativa = fi ÷ 25: 7÷25 = 28%, 5÷25 = 20%, 8÷25 = 32%, 3÷25 = 12%, 2÷25 = 8%.",
      "O lanche mais preferido é o salgado assado (8 alunos, 32%)."
     ],
     "p": 6,
     "tab": {
      "cab": [
       "Lanche",
       "fi",
       "fri",
       "Fi",
       "Fri"
      ],
      "linhas": [
       [
        "Hambúrguer",
        "7",
        "28%",
        "7",
        "28%"
       ],
       [
        "Sanduíche natural",
        "5",
        "20%",
        "12",
        "48%"
       ],
       [
        "Salgado assado",
        "8",
        "32%",
        "20",
        "80%"
       ],
       [
        "Fruta",
        "3",
        "12%",
        "23",
        "92%"
       ],
       [
        "Salada",
        "2",
        "8%",
        "25",
        "100%"
       ],
       [
        "Total",
        "25",
        "100%",
        "25",
        "100%"
       ]
      ]
     }
    },
    {
     "n": 6,
     "t": "O que são medidas de tendência central e quais são?",
     "r": [
      "São medidas de posição que tendem a se agrupar em torno dos valores centrais de uma distribuição, com a capacidade de representá-la como um todo.",
      "Aplicam-se a variáveis quantitativas: média aritmética, mediana e moda. A moda também pode ser usada para variáveis qualitativas."
     ],
     "p": 8,
     "oral": true
    },
    {
     "n": 7,
     "t": "O que é a moda e como se classificam as séries quanto à moda?",
     "r": [
      "Moda é o valor que ocorre com maior frequência em uma distribuição.",
      "A série pode ser unimodal (uma moda), bimodal (duas), multimodal (mais de duas) ou amodal (nenhuma)."
     ],
     "p": 9,
     "oral": true
    },
    {
     "n": 8,
     "t": "Qual é a moda da série 2, 3, 4, 4, 5, 7, 7, 7, 7, 14, 14? Como classificá-la?",
     "r": [
      "O 7 aparece 4 vezes, mais que qualquer outro valor (o 4 e o 14 aparecem 2 vezes cada).",
      "Mo = 7. Série unimodal."
     ],
     "p": 9
    },
    {
     "n": 9,
     "t": "Determine a moda e classifique a série 2, 4, 4, 4, 5, 7, 8, 8, 8, 14, 14.",
     "r": [
      "O 4 aparece 3 vezes e o 8 aparece 3 vezes; os demais aparecem menos.",
      "Mo1 = 4 e Mo2 = 8. Série bimodal."
     ],
     "p": 10
    },
    {
     "n": 10,
     "t": "Determine a moda e classifique a série 3, 3, 3, 5, 6, 7, 8, 8, 8, 9, 9, 9.",
     "r": [
      "O 3, o 8 e o 9 aparecem 3 vezes cada.",
      "Mo1 = 3, Mo2 = 8 e Mo3 = 9. Série multimodal."
     ],
     "p": 10
    },
    {
     "n": 11,
     "t": "Qual é a moda da série 2, 3, 4, 5, 7, 9, 11, 13, 15, 17, 18? Como classificá-la?",
     "r": [
      "Nenhum valor se repete.",
      "Não há moda. Série amodal."
     ],
     "p": 11
    },
    {
     "n": 12,
     "t": "Cor dos olhos: verde 15, azul 5, preto 50, castanho 48. Qual é a moda?",
     "r": [
      "A categoria de maior frequência é preto, com 50.",
      "Mo = olhos pretos. Série unimodal."
     ],
     "p": 11
    },
    {
     "n": 13,
     "t": "Notas de alunos: 4,0 (4 alunos), 5,0 (10), 6,0 (12), 7,0 (5), 8,0 (12), 9,0 (8), 10,0 (3). Qual é a moda?",
     "r": [
      "As maiores frequências são 12 alunos, em duas notas: 6,0 e 8,0.",
      "Mo1 = nota 6,0 e Mo2 = nota 8,0. Série bimodal."
     ],
     "p": 12
    },
    {
     "n": 14,
     "t": "Como se obtém a moda em uma distribuição de frequência agrupada em intervalos? Diferencie moda bruta e estimativa da moda.",
     "r": [
      "Identifica-se a classe de maior frequência (classe modal): a moda está entre o limite inferior e o superior dessa classe. Só se aplica a distribuições com uma classe modal (unimodais).",
      "Moda bruta: média entre o limite inferior e o limite superior da classe modal.",
      "Estimativa da moda: Mo = L + [(f1 − f0) ÷ (2f1 − f0 − f2)] × h, em que L é o limite inferior da classe modal, f1 a frequência da classe modal, f0 a da classe anterior, f2 a da posterior e h a amplitude da classe."
     ],
     "p": 12,
     "oral": true
    },
    {
     "n": 15,
     "t": "Notas de 120 alunos: 2,0-3,0 (15), 4,0-5,0 (20), 6,0-7,0 (50), 7,0-8,0 (25), 9,0-10,0 (10). Calcule a moda bruta e a estimativa da moda.",
     "r": [
      "Classe modal: 6,0-7,0 (50 alunos). L = 6,0; f1 = 50; f0 = 20; f2 = 25; h = 7,0 − 6,0 = 1,0.",
      "Moda bruta: (6,0 + 7,0) ÷ 2 = 6,5 pontos. Estima-se que a maioria dos alunos tirou 6,5.",
      "Estimativa: Mo = 6,0 + [(50 − 20) ÷ (2×50 − 20 − 25)] × 1 = 6,0 + 30 ÷ 55 = 6,0 + 0,545 = 6,55 pontos."
     ],
     "p": 13
    },
    {
     "n": 16,
     "t": "Atividade: identifique a moda e classifique a série 3, 2, 3, 9, 6, 7, 8, 1, 8, 4, 9, 9.",
     "r": [
      "Organizando: 1, 2, 3, 3, 4, 6, 7, 8, 8, 9, 9, 9.",
      "O 9 aparece 3 vezes (3 e 8 aparecem 2 vezes). Mo = 9. Série unimodal."
     ],
     "p": 16
    },
    {
     "n": 17,
     "t": "Notas de 150 estudantes: 0,0-2,0 (10), 2,0-4,0 (25), 4,0-6,0 (40), 6,0-8,0 (55), 8,0-10,0 (20). Identifique a classe modal e calcule a moda bruta e a estimativa da moda.",
     "r": [
      "Classe modal: 6,0-8,0 (55 alunos). f1 = 55; f0 = 40; f2 = 20; L = 6; h = 2.",
      "Moda bruta: (6 + 8) ÷ 2 = 7,0 pontos.",
      "Estimativa: Mo = 6 + [(55 − 40) ÷ (2×55 − 40 − 20)] × 2 = 6 + (15 ÷ 50) × 2 = 6 + 0,6 = 6,6 pontos."
     ],
     "p": 17
    },
    {
     "n": 18,
     "t": "O que é a média aritmética e como se calcula?",
     "r": [
      "É o valor médio de uma distribuição de dados.",
      "Média = soma de todos os valores ÷ total de valores."
     ],
     "p": 17,
     "oral": true
    },
    {
     "n": 19,
     "t": "Como calcular a média em dados em ROL e em dados agrupados? Use os exemplos de crianças da aula.",
     "r": [
      "ROL (crianças de 6, 7 e 8 anos): X̄ = (6 + 7 + 8) ÷ 3 = 21 ÷ 3 = 7,0 anos.",
      "Agrupados (3 crianças com 5 anos e 2 com 6 anos): X̄ = (3×5 + 2×6) ÷ (3 + 2) = (15 + 12) ÷ 5 = 27 ÷ 5 = 5,4 anos."
     ],
     "p": 18,
     "oral": true
    },
    {
     "n": 20,
     "t": "Calcule a média das notas da 1ª avaliação de Estatística: 6,0; 7,5; 7,5; 5,5; 5,0; 8,0; 9,5; 9,0; 10,0; 7,0.",
     "r": [
      "Soma: 6,0 + 7,5 + 5,0 + 9,5 + 10,0 + 7,5 + 5,5 + 8,0 + 9,0 + 7,0 = 75,0.",
      "Média: 75,0 ÷ 10 = 7,5 pontos."
     ],
     "p": 19
    },
    {
     "n": 21,
     "t": "Notas de 40 alunos: 6,0 (10 alunos), 7,0 (5), 8,0 (10), 9,0 (5), 10,0 (10). Calcule a média.",
     "r": [
      "X̄ = (6×10 + 7×5 + 8×10 + 9×5 + 10×10) ÷ 40.",
      "X̄ = (60 + 35 + 80 + 45 + 100) ÷ 40 = 320 ÷ 40.",
      "X̄ = 8,0 pontos."
     ],
     "p": 20
    },
    {
     "n": 22,
     "t": "Quando os dados estão em classes, como calcular a média? Calcule para 150 alunos: 0,0-2,0 (10), 2,0-4,0 (25), 4,0-6,0 (40), 6,0-8,0 (55), 8,0-10,0 (20).",
     "r": [
      "Usa-se o ponto médio de cada classe como variável: 1,0; 3,0; 5,0; 7,0 e 9,0.",
      "X̄ = (1,0×10 + 3,0×25 + 5,0×40 + 7,0×55 + 9,0×20) ÷ 150.",
      "X̄ = (10 + 75 + 200 + 385 + 180) ÷ 150 = 850 ÷ 150 = 5,67 pontos."
     ],
     "p": 21,
     "oral": true
    },
    {
     "n": 23,
     "t": "Notas de 30 alunos em classes: 6,0-7,0 (10), 7,0-8,0 (5), 8,0-9,0 (10), 9,0-10,0 (5). Calcule a média.",
     "r": [
      "Pontos médios: 6,5; 7,5; 8,5 e 9,5.",
      "X̄ = (6,5×10 + 7,5×5 + 8,5×10 + 9,5×5) ÷ 30.",
      "X̄ = (65 + 37,5 + 85 + 47,5) ÷ 30 = 235 ÷ 30 = 7,8 pontos (arredondado)."
     ],
     "p": 22
    },
    {
     "n": 24,
     "t": "O que é a mediana e o que ela garante sobre os dados?",
     "r": [
      "É o valor central de um conjunto de dados ordenados.",
      "Divide o conjunto em duas partes iguais: 50% dos dados ficam abaixo dela e 50% acima."
     ],
     "p": 22,
     "oral": true
    },
    {
     "n": 25,
     "t": "Como calcular a mediana com número ímpar e com número par de dados? Calcule para 6,0; 7,5; 5,0; 10,0; 9,5 e para essas notas mais 8,0.",
     "r": [
      "Ímpar: a mediana é o valor da posição central. Dados ordenados: 5,0; 6,0; 7,5; 9,5; 10,0. Mediana = 7,5.",
      "Par: a mediana é a média aritmética dos dois valores centrais. Dados ordenados: 5,0; 6,0; 7,5; 8,0; 9,5; 10,0. Md = (7,5 + 8,0) ÷ 2 = 7,75."
     ],
     "p": 23,
     "oral": true
    },
    {
     "n": 26,
     "t": "Como achar a classe mediana em uma distribuição agrupada?",
     "r": [
      "É o intervalo de classe que contém a observação de ordem n/2 (o 50º percentil, p50), em que n é o número total de observações.",
      "Usa-se a frequência acumulada (FA) para localizar a classe onde está a posição n/2: é a primeira classe cuja FA é maior ou igual a n/2."
     ],
     "p": 24,
     "oral": true
    },
    {
     "n": 27,
     "t": "Qual é a fórmula da mediana para dados agrupados e o que significa cada letra?",
     "r": [
      "Md = L + [(n/2 − F) ÷ f] × h.",
      "L: limite inferior da classe mediana. n: número total de observações. F: frequência acumulada até a classe anterior. f: frequência da classe mediana. h: amplitude da classe."
     ],
     "p": 24,
     "oral": true
    },
    {
     "n": 28,
     "t": "Idades de 15 crianças: 0-1 ano (2), 1-2 anos (4), 2-3 anos (6), 3-4 anos (3). Calcule a mediana.",
     "r": [
      "Frequências acumuladas: 2, 6, 12, 15. n/2 = 15 ÷ 2 = 7,5.",
      "A primeira FA maior ou igual a 7,5 é 12, então a classe mediana é 2,0-3,0 anos.",
      "L = 2,0; F = 6; f = 6; h = 1.",
      "Md = 2,0 + [(7,5 − 6) ÷ 6] × 1 = 2,0 + 0,25 = 2,25 anos."
     ],
     "p": 25
    },
    {
     "n": 29,
     "t": "Notas de 25 alunos: 0-2 (1), 2-4 (3), 4-6 (7), 6-8 (9), 8-10 (5). Calcule a mediana.",
     "r": [
      "Frequências acumuladas: 1, 4, 11, 20, 25. n/2 = 12,5.",
      "A primeira FA maior ou igual a 12,5 é 20, então a classe mediana é 6,0-8,0.",
      "L = 6,0; F = 11; f = 9; h = 2.",
      "Md = 6,0 + [(12,5 − 11) ÷ 9] × 2 = 6,0 + 0,33 = 6,33 pontos."
     ],
     "p": 26
    },
    {
     "n": 30,
     "t": "Renda mensal de 30 famílias (em salários mínimos): até 2 (3), 2-4 (5), 4-6 (7), 6-8 (10), acima de 8 (5). Calcule a mediana.",
     "r": [
      "Frequências acumuladas: 3, 8, 15, 25, 30. n/2 = 15.",
      "A primeira FA maior ou igual a 15 é 15, então a classe mediana é 4-6.",
      "L = 4; F = 8 (acumulada da classe anterior); f = 7; h = 2.",
      "Md = 4,0 + [(15 − 8) ÷ 7] × 2 = 4,0 + 2 = 6 salários mínimos."
     ],
     "p": 27
    },
    {
     "n": 31,
     "t": "Diferencie dados simétricos e assimétricos quanto à média, mediana e moda.",
     "r": [],
     "p": 28,
     "oral": true,
     "tab": {
      "cab": [
       "Dados",
       "Como estão dispostos",
       "Medidas"
      ],
      "linhas": [
       [
        "Simétricos",
        "Distribuídos uniformemente em ambos os lados de um ponto central",
        "Média ≈ mediana ≈ moda"
       ],
       [
        "Assimétricos",
        "Concentrados em um dos lados da distribuição",
        "Média ≠ mediana ≠ moda"
       ]
      ]
     }
    },
    {
     "n": 32,
     "t": "Quais são as características de uma distribuição simétrica?",
     "r": [
      "Os dois lados da curva são exatamente iguais.",
      "Os dados estão concentrados no ponto central da curva (onde está a média).",
      "A frequência dos dados diminui à medida que nos afastamos da média."
     ],
     "p": 29
    },
    {
     "n": 33,
     "t": "Descreva a assimetria positiva (à direita): forma da curva, posição da média, onde se concentram os dados e a relação entre as medidas.",
     "r": [
      "A curva é alongada do lado direito.",
      "Valores extremos positivos deslocam a média para a direita.",
      "Os dados se concentram abaixo da média.",
      "Moda < mediana < média. Recomenda-se o uso da mediana."
     ],
     "p": 29,
     "oral": true
    },
    {
     "n": 34,
     "t": "Descreva a assimetria negativa (à esquerda): forma da curva, posição da média, onde se concentram os dados e qual medida usar.",
     "r": [
      "A curva é alongada do lado esquerdo.",
      "Valores extremos negativos deslocam a média para a esquerda.",
      "Os dados se concentram acima da média.",
      "Recomenda-se o uso da mediana (e a ordem é média < mediana < moda)."
     ],
     "p": 30,
     "oral": true
    }
   ]
  },
  {
   "id": "ES6",
   "titulo": "Medidas de variabilidade",
   "curto": "Variabilidade",
   "base": [
    "Medidas de variabilidade complementam as de tendência central e mostram o grau de homogeneidade da variável estudada.",
    "Amplitude (range) é o maior valor menos o menor: simples, mas muito sensível a valores extremos (outliers).",
    "Variância é a média dos quadrados das distâncias de cada valor à média (σ² na população, s² na amostra, em que se usa n − 1).",
    "Desvio-padrão é a raiz quadrada da variância e mede o espalhamento médio em relação à média (σ ou s); tem a mesma unidade dos dados.",
    "Regra empírica (só para distribuições simétricas): média ± 1 DP cobre 68% dos dados, ± 2 DP cobre 95% e ± 3 DP cobre 99,7%.",
    "Quartis dividem os dados ordenados em quatro partes de 25%: Q1 (P25), Q2 (mediana, P50) e Q3 (P75).",
    "Amplitude interquartil (IQR) = Q3 − Q1: largura dos 50% centrais, combina com a mediana. Intervalo interquartil é o trecho [Q1, Q3].",
    "Em distribuição assimétrica positiva, Mo < Md < média; na negativa, média < Md < Mo. Em gráficos, menor DP ou menor IQR indica grupo mais homogêneo."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "Qual o papel das medidas de variabilidade e para que são importantes?",
     "r": [
      "Complementam as medidas de tendência central, mostrando a variabilidade dos dados.",
      "São importantes para verificar o grau de homogeneidade da variável estudada."
     ],
     "p": 3,
     "oral": true
    },
    {
     "n": 2,
     "t": "Como ficam média, mediana e moda nas distribuições simétricas e nas assimétricas (positiva e negativa)?",
     "r": [],
     "p": 2,
     "oral": true,
     "tab": {
      "cab": [
       "Distribuição",
       "Relação entre as medidas"
      ],
      "linhas": [
       [
        "Simétrica",
        "Média, mediana e moda aproximadamente iguais"
       ],
       [
        "Assimétrica positiva (à direita)",
        "Moda < mediana < média"
       ],
       [
        "Assimétrica negativa (à esquerda)",
        "Média < mediana < moda"
       ]
      ]
     }
    },
    {
     "n": 3,
     "t": "Classifique cada distribuição e calcule média e mediana: (A) 11, 13, 15, 17, 19, 21; (B) 11, 13, 15, 17, 29, 50; (C) 1, 8, 11, 13, 15, 17.",
     "r": [
      "(A) Simétrica. Média = 96 ÷ 6 = 16. Mediana = (15 + 17) ÷ 2 = 16. Média igual à mediana.",
      "(B) Assimétrica à direita. Média = 135 ÷ 6 = 22,5. Mediana = (15 + 17) ÷ 2 = 16. Média maior que a mediana (valores extremos altos puxam a média).",
      "(C) Assimétrica à esquerda. Média = 65 ÷ 6 = 10,83. Mediana = (11 + 13) ÷ 2 = 12. Média menor que a mediana.",
      "Resolução montada com a aula; o slide traz só as classificações dos exemplos."
     ],
     "p": 3,
     "oral": true
    },
    {
     "n": 4,
     "t": "Dois times têm altura média de 1,90 m. Um tem jogadores de alturas parecidas e o outro tem jogadores muito altos e muito baixos. O que a média não mostra e qual conceito descreve a diferença?",
     "r": [
      "A média sozinha esconde a dispersão: ambos têm X̄ = 1,90 m.",
      "O time de alturas parecidas tem baixa dispersão (mais homogêneo). O time com jogadores muito altos e muito baixos tem alta dispersão (mais heterogêneo)."
     ],
     "p": 5,
     "oral": true
    },
    {
     "n": 5,
     "t": "Quais são as medidas de variabilidade apresentadas na aula?",
     "r": [
      "Amplitude, variância, desvio-padrão e quartis."
     ],
     "p": 5
    },
    {
     "n": 6,
     "t": "O que é a amplitude total, quais suas vantagens e sua principal limitação? Compare pacientes de 8 a 84 anos com pacientes de 25 a 35 anos.",
     "r": [
      "Amplitude é o tamanho do intervalo em que os dados se espalham (range). É simples e fácil de calcular, mas muito sensível a valores extremos (outliers).",
      "Pacientes de 8 a 84 anos: amplitude = 84 − 8 = 76 anos (perfil muito heterogêneo).",
      "Pacientes de 25 a 35 anos: amplitude = 35 − 25 = 10 anos (perfil mais homogêneo)."
     ],
     "p": 6,
     "oral": true
    },
    {
     "n": 7,
     "t": "Idades (em anos) de 10 crianças em uma UBS: 6, 2, 3, 9, 5, 7, 8, 1, 8, 4. Calcule a amplitude.",
     "r": [
      "1º passo: ordenar os dados: 1, 2, 3, 4, 5, 6, 7, 8, 8, 9.",
      "2º passo: R = maior − menor = 9 − 1 = 8 anos."
     ],
     "p": 7
    },
    {
     "n": 8,
     "t": "Calcule a amplitude de 4,5; 6,5; 7,0; 8,5; 9,0; 9,5.",
     "r": [
      "R = 9,5 − 4,5 = 5,0."
     ],
     "p": 7
    },
    {
     "n": 9,
     "t": "Como calcular a amplitude em dados agrupados em classes? Notas de 120 alunos: 2,0-3,0 (15), 4,0-5,0 (20), 6,0-7,0 (50), 7,0-8,0 (25), 9,0-10,0 (10).",
     "r": [
      "Usa-se o limite superior da última classe menos o limite inferior da primeira.",
      "R = 10,0 − 2,0 = 8,0 pontos."
     ],
     "p": 8
    },
    {
     "n": 10,
     "t": "O que é a variância? Quais são os símbolos e o que muda para amostras?",
     "r": [
      "É a média dos quadrados das distâncias de cada valor em relação à média (a distância ao quadrado de todos os elementos para a média).",
      "Símbolos: σ² para população e s² para amostra.",
      "Para amostras, usa-se n − 1 no denominador."
     ],
     "p": 9,
     "oral": true
    },
    {
     "n": 11,
     "t": "Alturas de 3 crianças: 1,10 m, 1,20 m e 1,60 m. Calcule a média e a variância (dividindo por n, como no slide).",
     "r": [
      "Média: X̄ = (1,10 + 1,20 + 1,60) ÷ 3 = 3,9 ÷ 3 = 1,30 m.",
      "Desvios: 1,10 − 1,30 = −0,20; 1,20 − 1,30 = −0,10; 1,60 − 1,30 = 0,30.",
      "Variância: σ² = [(−0,20)² + (−0,10)² + (0,30)²] ÷ 3 = (0,04 + 0,01 + 0,09) ÷ 3 = 0,14 ÷ 3 = 0,0467 ≈ 0,047 m²."
     ],
     "p": 10
    },
    {
     "n": 12,
     "t": "No controle de qualidade de fármacos, o teor de princípio ativo de 4 comprimidos foi 6%, 9%, 11% e 14%. Calcule a variância.",
     "r": [
      "1º passo, a média: X̄ = (6 + 9 + 11 + 14) ÷ 4 = 40 ÷ 4 = 10%.",
      "2º passo, a variância: σ² = [(6 − 10)² + (9 − 10)² + (11 − 10)² + (14 − 10)²] ÷ 4.",
      "σ² = [(−4)² + (−1)² + (1)² + (4)²] ÷ 4 = (16 + 1 + 1 + 16) ÷ 4 = 34 ÷ 4 = 8,5 %²."
     ],
     "p": 11
    },
    {
     "n": 13,
     "t": "O que é o desvio-padrão, como se relaciona com a variância e quais são seus símbolos?",
     "r": [
      "É uma medida do espalhamento médio dos dados em relação à média e considera todos os elementos do conjunto.",
      "É a raiz quadrada da variância. Símbolos: σ para população e s para amostra (para amostras, usa-se n − 1)."
     ],
     "p": 12,
     "oral": true
    },
    {
     "n": 14,
     "t": "Glicemias capilares (mg/dL) de 5 alunos de Farmácia após o lanche: 96, 98, 100, 102 e 104. Calcule o desvio-padrão.",
     "r": [
      "1º passo, a média: X̄ = (96 + 98 + 100 + 102 + 104) ÷ 5 = 500 ÷ 5 = 100 mg/dL.",
      "2º passo, a variância: σ² = [(−4)² + (−2)² + 0² + 2² + 4²] ÷ 5 = (16 + 4 + 0 + 4 + 16) ÷ 5 = 40 ÷ 5 = 8 mg/dL².",
      "3º passo, o desvio-padrão: σ = √8 = 2,828 ≈ 2,83 mg/dL."
     ],
     "p": 13
    },
    {
     "n": 15,
     "t": "Como interpretar o resultado 100,0 ± 2,83 mg/dL das glicemias?",
     "r": [
      "A média é 100,0 mg/dL e o desvio-padrão é 2,83 mg/dL.",
      "Um desvio-padrão para baixo e para cima da média dá o intervalo 100 − 2,83 = 97,17 a 100 + 2,83 = 102,83 mg/dL, que contém cerca de 68% dos dados (regra empírica)."
     ],
     "p": 14,
     "oral": true
    },
    {
     "n": 16,
     "t": "Qual é a regra empírica do desvio-padrão e quando ela vale?",
     "r": [
      "Média ± 1 desvio-padrão: cerca de 68% dos dados. Média ± 2 DP: cerca de 95%. Média ± 3 DP: cerca de 99,7%.",
      "A regra é válida apenas para distribuições simétricas."
     ],
     "p": 15,
     "oral": true
    },
    {
     "n": 17,
     "t": "Com média 100,0 mg/dL e desvio-padrão 2,83 mg/dL, quais são os intervalos de 2 e de 3 desvios-padrão pela regra empírica?",
     "r": [
      "2 DP (95%): 100 ± 2 × 2,83 = 100 ± 5,66, ou seja, de 94,34 a 105,66 mg/dL.",
      "3 DP (99,7%): 100 ± 3 × 2,83 = 100 ± 8,49, ou seja, de 91,51 a 108,49 mg/dL.",
      "Resolução montada com a aula; o slide traz só as porcentagens."
     ],
     "p": 15
    },
    {
     "n": 18,
     "t": "Um gráfico de barras mostra a média (altura da barra) e uma linha vertical acima dela. O que essa linha representa?",
     "r": [
      "No slide, a linha acima da barra representa o desvio-padrão, e a altura da barra representa a média.",
      "⚠ Confirme com o professor: o slide intitula esse gráfico de \"histograma\", mas o que aparece é um gráfico de barras com barra de erro (histograma mostra a distribuição de frequências)."
     ],
     "p": 15
    },
    {
     "n": 19,
     "t": "Ensaio de dissolução a 30 minutos (n = 12 por grupo), Grupo A (formulação de referência) e Grupo B (nova formulação), em gráfico de barras com desvio-padrão. Qual grupo tem a maior média e qual é mais homogêneo?",
     "r": [
      "Maior média: Grupo B (a barra de B é mais alta, cerca de 60%, contra cerca de 30% de A).",
      "Mais homogêneo: Grupo B, porque tem menor desvio-padrão (a linha de desvio de B é menor)."
     ],
     "p": 16
    },
    {
     "n": 20,
     "t": "O que são os quartis e como se dividem os dados?",
     "r": [
      "Quartis dividem os dados ordenados em quatro partes de 25% cada: Q1: 0 a 25%; Q2: 25 a 50%; Q3: 50 a 75%; Q4: 75 a 100%.",
      "1º quartil (Q1 ou P25): 25% das observações são menores ou iguais a Q1 e 75% são maiores ou iguais.",
      "2º quartil (Q2 ou P50) é a mediana: 50% das observações são menores ou iguais e 50% são maiores ou iguais.",
      "3º quartil (Q3 ou P75): 75% das observações são menores ou iguais a Q3 e 25% são maiores ou iguais.",
      "Os extremos são o valor mínimo e o valor máximo."
     ],
     "p": 17,
     "oral": true
    },
    {
     "n": 21,
     "t": "Qual é a amplitude interquartil (IQR) e o que ela mede? Calcule no exemplo da aula, em que Q1 = 8 e Q3 = 28.",
     "r": [
      "IQR (InterQuartile Range) = Q3 − Q1. É a largura dos 50% centrais dos dados e combina naturalmente com a mediana.",
      "Conta: IQR = 28 − 8 = 20."
     ],
     "p": 18,
     "oral": true
    },
    {
     "n": 22,
     "t": "O que é o intervalo interquartil (IIQ) e qual é o do exemplo (Q1 = 8, Q3 = 28)? Como difere do IQR?",
     "r": [
      "O intervalo interquartil é o trecho de valores entre o 1º e o 3º quartil: IIQ = [Q1, Q3].",
      "No exemplo: IIQ = [8, 28]. O IQR é um número (a largura, 20) e o IIQ é o intervalo de valores."
     ],
     "p": 18
    },
    {
     "n": 23,
     "t": "Em um boxplot de ensaio de dissolução (Grupo A e B), qual grupo tem a maior mediana, qual é mais homogêneo e há outliers?",
     "r": [
      "Maior mediana: Grupo B.",
      "Mais homogêneo: Grupo A, porque tem menor IQR (caixa menor).",
      "Há outliers: sim, no Grupo B, outliers baixos."
     ],
     "p": 20,
     "oral": true
    },
    {
     "n": 24,
     "t": "Qual medida de dispersão combina com a média e qual combina com a mediana?",
     "r": [
      "O desvio-padrão mede o espalhamento dos dados em relação à média.",
      "O IQR (amplitude interquartil) combina naturalmente com a mediana."
     ],
     "p": 18,
     "oral": true
    },
    {
     "n": 25,
     "t": "Qual a ressalva final da aula sobre medidas de variabilidade em saúde?",
     "r": [
      "São fundamentais na caracterização de dados em saúde, mas sua correta interpretação exige atenção às suas propriedades, pressupostos e limitações."
     ],
     "p": 21
    }
   ]
  },
  {
   "id": "ES7",
   "titulo": "Estatística inferencial",
   "curto": "Inferencial",
   "base": [
    "Os tipos de análise são descritivo (resume os dados), comparação (há diferença entre grupos?) e relação (há associação entre variáveis?).",
    "A escolha do teste depende do tipo de estudo, da distribuição normal, do número de grupos e do pareamento. Testes paramétricos têm maior poder, mas exigem pressupostos; os não paramétricos servem para dados assimétricos, ordinais, amostras pequenas ou com outliers.",
    "Grupos independentes não guardam relação (unidades diferentes). Grupos pareados são as mesmas unidades avaliadas mais de uma vez (antes e depois).",
    "Desfecho qualitativo nominal dicotômico: qui-quadrado (ou Fisher se esperado < 5) em grupos independentes; McNemar (2 momentos) ou Q de Cochran (3 ou mais) em pareados.",
    "Desfecho ordinal ou quantitativo não normal: Mann-Whitney (2 independentes), Wilcoxon (2 pareados), Kruskal-Wallis (3+ independentes) e Friedman (3+ pareados).",
    "Desfecho quantitativo normal: teste t não pareado, t pareado e ANOVA de uma via (com pós-hoc Tukey ou Games-Howell). Correlação: Pearson (paramétrica) ou Spearman.",
    "Pressupostos: Shapiro-Wilk testa normalidade e Levene testa homogeneidade das variâncias. Com p > 0,05 não rejeitamos o pressuposto; com p ≤ 0,05 ele é violado.",
    "Regra de decisão da aula: p ≤ 0,05 é significativo e p > 0,05 não é. Correlação não indica causalidade."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "Quais são os três tipos de análise estatística da classificação didática e a pergunta de cada um?",
     "r": [],
     "p": 1,
     "oral": true,
     "tab": {
      "cab": [
       "Tipo de análise",
       "O que faz",
       "Pergunta"
      ],
      "linhas": [
       [
        "Descritivo",
        "Resume os dados",
        "O que está acontecendo?"
       ],
       [
        "Comparação",
        "Verifica diferenças",
        "Há diferença entre grupos?"
       ],
       [
        "Relação",
        "Verifica associações",
        "Há relação entre variáveis?"
       ]
      ]
     }
    },
    {
     "n": 2,
     "t": "Quais fatores interferem na escolha do teste estatístico?",
     "r": [
      "O tipo de estudo.",
      "A distribuição normal dos dados.",
      "O número de grupos.",
      "O pareamento dos grupos."
     ],
     "p": 3,
     "oral": true
    },
    {
     "n": 3,
     "t": "Compare testes paramétricos e não paramétricos quanto a poder, dados, premissas e exemplos.",
     "r": [],
     "p": 4,
     "oral": true,
     "tab": {
      "cab": [
       "Característica",
       "Paramétricos",
       "Não paramétricos"
      ],
      "linhas": [
       [
        "Poder estatístico",
        "Maior",
        "Menor"
       ],
       [
        "Dados",
        "Numéricos contínuos",
        "Assimétricos ou ordinais"
       ],
       [
        "Premissas",
        "Amostras grandes (n > 30), distribuição normal, variâncias semelhantes entre os grupos",
        "Amostras pequenas, distribuição assimétrica ou com outliers"
       ],
       [
        "Exemplos",
        "t de Student independente, t pareado, ANOVA",
        "Mann-Whitney U, Wilcoxon, Kruskal-Wallis, Spearman"
       ]
      ]
     }
    },
    {
     "n": 4,
     "t": "A escolha entre teste paramétrico e não paramétrico depende apenas do tamanho da amostra?",
     "r": [
      "Não. A escolha depende do tipo de variável e da distribuição dos dados.",
      "Devem ser considerados o tipo de variável, o desenho do estudo, a distribuição dos dados e os pressupostos de cada teste."
     ],
     "p": 4,
     "oral": true
    },
    {
     "n": 5,
     "t": "Qual a diferença entre grupos independentes e grupos pareados?",
     "r": [],
     "p": 6,
     "oral": true,
     "tab": {
      "cab": [
       "Tipo",
       "Definição"
      ],
      "linhas": [
       [
        "Independentes",
        "Não guardam relação de dependência entre os grupos; não são as mesmas unidades amostrais avaliadas"
       ],
       [
        "Pareados",
        "Cada elemento de um grupo guarda relação de dependência com um elemento do outro; são as mesmas unidades amostrais avaliadas mais de uma vez"
       ]
      ]
     }
    },
    {
     "n": 6,
     "t": "Um pesquisador quer saber se o peso médio ao nascer difere entre bebês com doença cardíaca congênita e bebês sem a doença. Os grupos são independentes ou pareados?",
     "r": [
      "Independentes (amostras independentes): os dois grupos são formados por bebês diferentes, nascidos com e sem a doença."
     ],
     "p": 7
    },
    {
     "n": 7,
     "t": "Um pesquisador avalia a albumina sérica de pacientes em alimentação enteral antes e 14 dias após um suplemento nutricional. Os grupos são independentes ou pareados?",
     "r": [
      "Pareados (amostras dependentes): os mesmos pacientes são avaliados duas vezes, antes do suplemento (M1) e 14 dias após (M2)."
     ],
     "p": 7
    },
    {
     "n": 8,
     "t": "Por que precisamos diferenciar grupos pareados de independentes?",
     "r": [
      "Porque a escolha do teste estatístico depende disso."
     ],
     "p": 8,
     "oral": true
    },
    {
     "n": 9,
     "t": "Estudo sobre adesão a antibióticos: pacientes de sexo feminino e masculino respondem a um questionário de 8 itens (≥ 6 = aderente, < 6 = não aderente). Qual é a variável independente, qual é a dependente e de que tipo?",
     "r": [
      "Variável independente: sexo (masculino ou feminino), 2 grupos não pareados.",
      "Variável dependente: adesão (aderente ou não aderente), qualitativa nominal dicotômica."
     ],
     "p": 9
    },
    {
     "n": 10,
     "t": "No estudo sobre sexo e adesão a antibióticos, quais são as hipóteses nula e alternativa?",
     "r": [
      "H₀ (hipótese nula): não há diferença de adesão entre os sexos.",
      "H₁ (hipótese alternativa): existe diferença de adesão entre os sexos."
     ],
     "p": 10,
     "oral": true
    },
    {
     "n": 11,
     "t": "Qual teste usar para comparar duas variáveis nominais dicotômicas em grupos não pareados (sexo e adesão), e quando trocar de teste?",
     "r": [
      "Teste qui-quadrado (χ²), para variável independente com 2 grupos ou 3 ou mais grupos não pareados e dependente qualitativa nominal dicotômica.",
      "Usa-se o teste exato de Fisher no lugar dele quando o número esperado em alguma célula é menor que 5."
     ],
     "p": 10,
     "oral": true
    },
    {
     "n": 12,
     "t": "Quem foram Karl Pearson e Ronald Fisher na história da estatística, segundo a aula?",
     "r": [
      "Karl Pearson (1857 a 1936): estatística matemática; criou o 1º Departamento de Estatística (University College London). O teste qui-quadrado leva o nome dele.",
      "Ronald A. Fisher (1890 a 1962): estatística moderna; sistematização de métodos utilizados até hoje. O teste exato de Fisher leva o nome dele."
     ],
     "p": 11
    },
    {
     "n": 13,
     "t": "Como se monta a tabela 2x2 da associação entre sexo e adesão ao antibiótico?",
     "r": [
      "Linhas: feminino e masculino (variável independente). Colunas: aderente e não aderente (variável dependente).",
      "Células: a = feminino aderente, b = feminino não aderente, c = masculino aderente, d = masculino não aderente. Totais das colunas: a + c e b + d."
     ],
     "p": 12
    },
    {
     "n": 14,
     "t": "Antes de escolher entre qui-quadrado e Fisher na tabela de contingência, o que se confere?",
     "r": [
      "As contagens esperadas. No exemplo, todas as contagens esperadas foram maiores que 5, então se usa o qui-quadrado (χ²)."
     ],
     "p": 13
    },
    {
     "n": 15,
     "t": "No exemplo sexo e adesão, a adesão foi de 14,5% no sexo feminino e 8,4% no masculino, com p > 0,05. O que isso significa?",
     "r": [
      "O resultado é não significativo (p > 0,05).",
      "Embora a proporção de adesão pareça maior no sexo feminino (14,5%) do que no masculino (8,4%), não houve evidência estatística de associação entre sexo e adesão ao antibiótico neste conjunto de dados."
     ],
     "p": 14,
     "oral": true
    },
    {
     "n": 16,
     "t": "Após um ciclo de palestras de 30 dias, avalia-se a adesão (aderente ou não) dos pacientes antes e depois. Qual é o desenho (independentes ou pareados), as hipóteses e o teste?",
     "r": [
      "Variável independente: palestra (antes ou depois), 2 grupos pareados. Variável dependente: adesão, nominal dicotômica.",
      "H₀: não há diferença de adesão após palestras. H₁: existe diferença de adesão após palestras.",
      "Teste: McNemar."
     ],
     "p": 16
    },
    {
     "n": 17,
     "t": "Qual teste usar quando os grupos pareados são 3 ou mais e o desfecho é dicotômico?",
     "r": [
      "Q de Cochran (Cochran's Q), apenas para variáveis dicotômicas."
     ],
     "p": 16
    },
    {
     "n": 18,
     "t": "O teste de McNemar no estudo das palestras deu p ≤ 0,05. Como interpretar?",
     "r": [
      "Resultado significativo.",
      "O ciclo de palestras esteve associado a aumento significativo da adesão ao uso de antibióticos."
     ],
     "p": 18
    },
    {
     "n": 19,
     "t": "Resuma qual teste usar para desfecho qualitativo nominal dicotômico, conforme grupos pareados ou não.",
     "r": [],
     "p": 19,
     "oral": true,
     "tab": {
      "cab": [
       "Grupos",
       "Teste"
      ],
      "linhas": [
       [
        "Não pareados",
        "Qui-quadrado (χ²) ou exato de Fisher"
       ],
       [
        "Pareados, 2 momentos",
        "McNemar"
       ],
       [
        "Pareados, 3 ou mais momentos",
        "Q de Cochran"
       ]
      ]
     }
    },
    {
     "n": 20,
     "t": "Estudo com adesão classificada em alta (≥ 6), moderada (3 a 5) e baixa (< 3), comparando sexo feminino e masculino. De que tipo é a variável dependente e qual teste usar?",
     "r": [
      "Variável dependente: qualitativa ordinal (3 categorias ordinais). Variável independente: sexo, 2 grupos não pareados.",
      "H₀: não há diferença nos níveis de adesão entre homens e mulheres. H₁: há diferença.",
      "Teste: Mann-Whitney."
     ],
     "p": 21,
     "oral": true
    },
    {
     "n": 21,
     "t": "No estudo ordinal de adesão por sexo, o teste deu p ≤ 0,05. Como interpretar?",
     "r": [
      "Houve diferença estatisticamente significativa na distribuição dos níveis de adesão entre homens e mulheres."
     ],
     "p": 24
    },
    {
     "n": 22,
     "t": "Se o estudo ordinal de adesão (alta, moderada, baixa) comparar antes e depois do ciclo de palestras, qual teste usar?",
     "r": [
      "Os dados são ordinais e os grupos são pareados (2 grupos): teste de Wilcoxon.",
      "Resolução montada com a aula, a partir do quadro de testes do slide 25."
     ],
     "p": 25
    },
    {
     "n": 23,
     "t": "Monte o quadro dos testes para desfecho categórico conforme a ordenação das categorias seja considerada ou desconsiderada.",
     "r": [
      "Quando a ordenação das categorias é considerada na análise: Mann-Whitney (2 grupos não pareados), Wilcoxon (2 pareados), Kruskal-Wallis (3 ou mais não pareados) e Friedman (3 ou mais pareados).",
      "Quando a ordenação é desconsiderada e a variável é analisada por frequências: qui-quadrado ou Fisher (2 não pareados), McNemar (2 pareados), qui-quadrado (3 ou mais não pareados) e Q de Cochran (3 ou mais pareados).",
      "McNemar e Q de Cochran valem para desfechos com 2 categorias."
     ],
     "p": 25
    },
    {
     "n": 24,
     "t": "Compara-se a vitamina D (ng/mL) entre pacientes ativos (≥ 150 min de atividade por semana) e sedentários (< 150 min). Qual a variável dependente, as hipóteses e os testes possíveis?",
     "r": [
      "Variável independente: atividade física (ativos ou sedentários), 2 grupos não pareados. Variável dependente: níveis de vitamina D, quantitativa.",
      "H₀: não há diferença nos níveis séricos de vitamina D entre ativos e sedentários. H₁: há diferença.",
      "Teste t não pareado, para dados paramétricos, ou Mann-Whitney, para dados não paramétricos."
     ],
     "p": 27,
     "oral": true
    },
    {
     "n": 25,
     "t": "Como decidir entre teste paramétrico e não paramétrico? O que significa o teste de normalidade com p > 0,05?",
     "r": [
      "Verifica-se o pressuposto de normalidade (Shapiro-Wilk).",
      "p > 0,05 (não significativo): não há evidência de violação da normalidade, atende-se ao pressuposto para o uso de testes paramétricos.",
      "p ≤ 0,05 (significativo): há evidência de violação da normalidade, o pressuposto não foi atendido e se usa teste não paramétrico."
     ],
     "p": 29,
     "oral": true
    },
    {
     "n": 26,
     "t": "Na comparação de vitamina D entre ativos e sedentários, como interpretar o resultado com teste t não pareado significativo e com Mann-Whitney significativo?",
     "r": [
      "Teste t não pareado (normalidade atendida), p ≤ 0,05: a média dos níveis de vitamina D difere entre os grupos, com indivíduos ativos apresentando valores significativamente maiores que sedentários.",
      "Mann-Whitney (normalidade violada), p ≤ 0,05: a distribuição dos níveis de vitamina D diferiu significativamente entre os grupos, com valores mais elevados entre os indivíduos ativos."
     ],
     "p": 30
    },
    {
     "n": 27,
     "t": "Mede-se a vitamina D de cada participante antes e após 12 semanas de atividade física supervisionada. Qual o desenho, as hipóteses e os testes possíveis?",
     "r": [
      "Variável independente: atividade física (antes ou após), 2 grupos pareados. Variável dependente: níveis de vitamina D, quantitativa.",
      "H₀: não há diferença nos níveis séricos de vitamina D antes e após o programa. H₁: há diferença.",
      "Teste t pareado, para dados paramétricos, ou Wilcoxon, para dados não paramétricos."
     ],
     "p": 33,
     "oral": true
    },
    {
     "n": 28,
     "t": "No estudo antes e depois, o teste t pareado (ou Wilcoxon) deu p > 0,05. Como interpretar?",
     "r": [
      "Não houve diferença estatisticamente significativa nos níveis de vitamina D antes e depois do programa.",
      "Com normalidade atendida (p > 0,05 no teste de normalidade), usa-se t pareado; com normalidade violada (p ≤ 0,05), usa-se o não paramétrico Wilcoxon. Nos dois casos do slide o resultado foi não significativo."
     ],
     "p": 36
    },
    {
     "n": 29,
     "t": "Compara-se a pressão arterial sistólica (PAS) após 12 semanas de tratamento entre três anti-hipertensivos (losartana, amlodipina e hidroclorotiazida). Quais são as hipóteses e os testes?",
     "r": [
      "Variável independente: classe do fármaco, 3 grupos não pareados. Variável dependente: PAS (mmHg), quantitativa.",
      "H₀: a média da PAS é igual nos três grupos. H₁: pelo menos um grupo apresenta média de PAS diferente.",
      "Para dados paramétricos: ANOVA one-way com pós-hoc (Tukey ou Games-Howell). Para dados não paramétricos: Kruskal-Wallis com pós-hoc de Dunn."
     ],
     "p": 39,
     "oral": true
    },
    {
     "n": 30,
     "t": "A ANOVA da PAS deu p ≤ 0,05. O que isso diz e por que é preciso um pós-hoc?",
     "r": [
      "Existe diferença estatisticamente significativa na PAS média entre pelo menos dois dos grupos farmacológicos.",
      "O teste pós-hoc é necessário para identificar quais pares diferem significativamente. Os valores médios sugerem PAS mais baixa no grupo hidroclorotiazida e mais alta no grupo amlodipina."
     ],
     "p": 41,
     "oral": true
    },
    {
     "n": 31,
     "t": "Qual pós-hoc usar após a ANOVA: Tukey ou Games-Howell?",
     "r": [
      "Tukey quando as variâncias são homogêneas.",
      "Games-Howell quando as variâncias são heterogêneas."
     ],
     "p": 41
    },
    {
     "n": 32,
     "t": "Nos dados da PAS, a normalidade não foi violada (p > 0,05) mas o teste de homogeneidade das variâncias teve p ≤ 0,05. Qual pós-hoc e qual o resultado?",
     "r": [
      "Há violação da homogeneidade das variâncias: as variâncias são heterogêneas. Pós-hoc: Games-Howell.",
      "Apenas a comparação amlodipina versus hidroclorotiazida apresentou diferença estatisticamente significativa: a PAS difere entre esses dois fármacos."
     ],
     "p": 42
    },
    {
     "n": 33,
     "t": "Avalia-se a correlação entre o tempo semanal de exposição solar (horas) e a vitamina D (ng/mL). Qual teste usar e qual a ressalva?",
     "r": [
      "As duas variáveis são quantitativas. Correlação de Pearson para dados paramétricos e correlação de Spearman para dados não paramétricos.",
      "H₀: não há associação significativa entre exposição solar e vitamina D. H₁: há associação significativa.",
      "Ressalva: correlação não indica causalidade."
     ],
     "p": 44,
     "oral": true
    },
    {
     "n": 34,
     "t": "Como interpretar o valor de um coeficiente de correlação (sinal e valor absoluto)?",
     "r": [
      "O sinal positivo ou negativo indica a direção da associação. O valor absoluto indica a intensidade.",
      "0,00 a 0,29: fraca (relação fraca entre as variáveis). 0,30 a 0,49: moderada (associação clara, mas não forte). 0,50 a 0,69: forte (relação forte e consistente). 0,70 a 1,00: muito forte (relação muito forte entre as variáveis)."
     ],
     "p": 46,
     "oral": true,
     "tab": {
      "cab": [
       "Valor",
       "Intensidade",
       "Interpretação"
      ],
      "linhas": [
       [
        "0,00 a 0,29",
        "Fraca",
        "Relação fraca entre as variáveis"
       ],
       [
        "0,30 a 0,49",
        "Moderada",
        "Associação clara, mas não forte"
       ],
       [
        "0,50 a 0,69",
        "Forte",
        "Relação forte e consistente"
       ],
       [
        "0,70 a 1,00",
        "Muito forte",
        "Relação muito forte entre as variáveis"
       ]
      ]
     }
    },
    {
     "n": 35,
     "t": "A correlação entre exposição solar e vitamina D foi positiva muito forte e significativa (p ≤ 0,05). O que concluir?",
     "r": [
      "Há uma associação positiva muito forte entre o tempo semanal de exposição solar e os níveis séricos de vitamina D.",
      "Quanto maior a exposição ao sol, maior tende a ser o nível de vitamina D nos pacientes."
     ],
     "p": 46
    },
    {
     "n": 36,
     "t": "Monte o quadro para escolher o teste conforme variável explicativa, variável dependente e desenho.",
     "r": [],
     "p": 47,
     "tab": {
      "cab": [
       "Explicativa",
       "Dependente",
       "Desenho",
       "Paramétrica",
       "Não paramétrica"
      ],
      "linhas": [
       [
        "Categórica",
        "Categórica",
        "Grupos independentes",
        "Não se aplica",
        "Qui-quadrado ou Fisher"
       ],
       [
        "Categórica",
        "Categórica dicotômica",
        "2 momentos pareados",
        "Não se aplica",
        "McNemar"
       ],
       [
        "Categórica",
        "Categórica dicotômica",
        "3+ momentos pareados",
        "Não se aplica",
        "Q de Cochran"
       ],
       [
        "Categórica, 2 grupos",
        "Quantitativa",
        "Grupos independentes",
        "Teste t não pareado",
        "Mann-Whitney"
       ],
       [
        "Categórica, 2 momentos",
        "Quantitativa",
        "Dados pareados",
        "Teste t pareado",
        "Wilcoxon"
       ],
       [
        "Categórica, 3+ grupos",
        "Quantitativa",
        "Grupos independentes",
        "ANOVA de uma via",
        "Kruskal-Wallis"
       ],
       [
        "Categórica, 3+ momentos",
        "Quantitativa",
        "Dados pareados",
        "ANOVA de medidas repetidas",
        "Friedman"
       ],
       [
        "Quantitativa",
        "Quantitativa",
        "Associação",
        "Correlação de Pearson",
        "Correlação de Spearman"
       ],
       [
        "Quantitativa",
        "Quantitativa",
        "Predição",
        "Regressão linear",
        "-"
       ]
      ]
     }
    },
    {
     "n": 37,
     "t": "Como interpretar os testes de pressupostos (normalidade e homogeneidade de variâncias) quando o p é alto ou baixo?",
     "r": [],
     "p": 48,
     "oral": true,
     "tab": {
      "cab": [
       "Teste",
       "p alto (> 0,05)",
       "p baixo (≤ 0,05)"
      ],
      "linhas": [
       [
        "Normalidade (Shapiro-Wilk)",
        "Não rejeitamos a hipótese de normalidade (dados compatíveis com distribuição normal)",
        "Rejeitamos a hipótese de normalidade (dados compatíveis com distribuição assimétrica)"
       ],
       [
        "Homogeneidade das variâncias (Levene ou Fisher)",
        "Não rejeitamos a hipótese de igualdade das variâncias (variâncias homogêneas)",
        "Rejeitamos a hipótese de igualdade das variâncias (variâncias heterogêneas)"
       ]
      ]
     }
    }
   ]
  },
  {
   "id": "ES8",
   "titulo": "Interpretando resultados",
   "curto": "Resultados",
   "base": [
    "A aula apresenta os resultados da 1ª avaliação somativa de 2026.2 de quatro turmas (A, B, C e D), cada uma com histograma, boxplot e estatística descritiva.",
    "Cada turma é lida em quatro passos: o desempenho central (média, mediana e moda), os 50% centrais (Q1 a Q3), a dispersão (desvio-padrão) e a forma (simetria ou assimetria).",
    "Nas quatro turmas o desvio-padrão (1,68 a 1,96) indica dispersão moderada e o desempenho central ficou perto de 7 pontos (6,5 na turma C).",
    "Média abaixo da mediana, com cauda inferior mais longa, sugere assimetria à esquerda (turmas A e D). Média, mediana e moda próximas sugerem distribuição aproximadamente simétrica (turmas B e C).",
    "O IQR é Q3 − Q1 e a amplitude é máximo − mínimo: o IQR mostra onde estão os 50% centrais e a amplitude depende dos extremos.",
    "Os 50% centrais das notas ficam entre Q1 e Q3: A de 5,75 a 8,50; B de 6,00 a 8,00; C de 5,00 a 7,50; D de 5,50 a 8,00."
   ],
   "questoes": [
    {
     "n": 1,
     "t": "Turma A (N = 52): média 6,97, mediana 7,50, moda 7,00, desvio-padrão 1,96, mínimo 3,00, máximo 10,00, Q1 5,75 e Q3 8,50. Qual o desempenho central da turma?",
     "r": [
      "A turma apresentou desempenho central próximo de 7 pontos (média 6,97, moda 7,00 e mediana 7,50)."
     ],
     "p": 2
    },
    {
     "n": 2,
     "t": "Na turma A, o que indica um desvio-padrão de 1,96 ponto?",
     "r": [
      "O slide diz que o desvio-padrão de 1,96 ponto sugere dispersão moderada: as notas se espalham, em média, cerca de 2 pontos ao redor da média de 6,97.",
      "Pela regra empírica (válida para distribuições simétricas), a faixa de 1 DP vai de 6,97 − 1,96 = 5,01 a 6,97 + 1,96 = 8,93, e cerca de 68% das notas ficariam nela.",
      "A parte da regra empírica é resolução montada com a aula; o slide traz só a interpretação."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 3,
     "t": "Na turma A, o que significa dizer que os 50% centrais das notas estão entre 5,75 e 8,50 e qual é o IQR?",
     "r": [
      "São os valores de Q1 (5,75) e Q3 (8,50): a metade central dos alunos tirou notas nesse intervalo.",
      "IQR = Q3 − Q1 = 8,50 − 5,75 = 2,75 pontos (conferindo com a estatística descritiva do slide)."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 4,
     "t": "Na turma A, a média (6,97) é menor que a mediana (7,50). O que isso sugere sobre a forma da distribuição?",
     "r": [
      "A média abaixo da mediana, somada à cauda inferior mais longa, sugere leve assimetria à esquerda.",
      "Alguns valores baixos puxam a média para baixo, enquanto a maioria das notas fica acima dela."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 5,
     "t": "Calcule a amplitude da turma A (mínimo 3,00 e máximo 10,00) e diga o que ela mostra.",
     "r": [
      "Amplitude = máximo − mínimo = 10,00 − 3,00 = 7,00 pontos, igual ao valor da estatística descritiva do slide.",
      "Mostra o tamanho do intervalo em que as notas se espalham, mas depende só dos extremos."
     ],
     "p": 1
    },
    {
     "n": 6,
     "t": "Turma B (N = 52): média 6,77, mediana 7,00, moda 7,00, desvio-padrão 1,68, mínimo 4,00, máximo 9,50, Q1 6,00 e Q3 8,00. Interprete os 50% centrais e calcule o IQR.",
     "r": [
      "Os 50% centrais das notas estão entre 6 e 8 pontos.",
      "IQR = 8,00 − 6,00 = 2,00 pontos, igual ao do slide."
     ],
     "p": 3,
     "oral": true
    },
    {
     "n": 7,
     "t": "Na turma B, o desvio-padrão é 1,68. Como interpretar, e qual a forma da distribuição?",
     "r": [
      "O desvio-padrão de 1,68 ponto indica dispersão moderada.",
      "A proximidade entre média (6,77), mediana (7,00) e moda (7,00) sugere distribuição aproximadamente simétrica, embora a média ligeiramente inferior às demais e a cauda inferior indiquem discreta assimetria à esquerda."
     ],
     "p": 3,
     "oral": true
    },
    {
     "n": 8,
     "t": "Calcule a amplitude da turma B (mínimo 4,00 e máximo 9,50).",
     "r": [
      "Amplitude = 9,50 − 4,00 = 5,50 pontos, igual ao valor do slide.",
      "É a menor amplitude das quatro turmas (A: 7,00; C: 7,00; D: 8,00)."
     ],
     "p": 2
    },
    {
     "n": 9,
     "t": "Turma C (N = 60): média 6,34, mediana 6,50, moda 6,50, desvio-padrão 1,85, mínimo 3,00, máximo 10,00, Q1 5,00 e Q3 7,50. Qual o desempenho central e os 50% centrais?",
     "r": [
      "O desempenho central ficou próximo de 6,5 pontos (mediana e moda iguais a 6,50, média 6,34).",
      "Os 50% centrais das notas estão entre 5,00 e 7,50 pontos. IQR = 7,50 − 5,00 = 2,50."
     ],
     "p": 4
    },
    {
     "n": 10,
     "t": "Na turma C, qual a interpretação do desvio-padrão (1,85) e da forma da distribuição?",
     "r": [
      "O desvio-padrão de 1,85 ponto indica dispersão moderada.",
      "A proximidade entre média, mediana e moda, associada ao perfil do histograma, sugere distribuição aproximadamente simétrica."
     ],
     "p": 4,
     "oral": true
    },
    {
     "n": 11,
     "t": "Turma D (N = 69): média 6,80, mediana 7,00, moda 7,50, desvio-padrão 1,87, mínimo 2,00, máximo 10,00, Q1 5,50 e Q3 8,00. Interprete o desempenho central e os 50% centrais.",
     "r": [
      "O desempenho central ficou próximo de 7 pontos.",
      "Os 50% centrais das notas estão entre 5,50 e 8,00 pontos. IQR = 8,00 − 5,50 = 2,50."
     ],
     "p": 5
    },
    {
     "n": 12,
     "t": "Na turma D, o que a relação entre as medidas de tendência central (6,80, 7,00 e 7,50) sugere?",
     "r": [
      "A média (6,80) é inferior à mediana (7,00) e à moda (7,50), associada à cauda inferior mais longa: sugere leve assimetria à esquerda.",
      "Essa é a ordem esperada na assimetria negativa: média < mediana < moda."
     ],
     "p": 5,
     "oral": true
    },
    {
     "n": 13,
     "t": "Calcule a amplitude da turma D (mínimo 2,00 e máximo 10,00) e compare com as outras.",
     "r": [
      "Amplitude = 10,00 − 2,00 = 8,00 pontos, a maior das quatro turmas (A e C: 7,00; B: 5,50).",
      "A nota mínima mais baixa (2,00) é o que alarga a amplitude."
     ],
     "p": 4
    },
    {
     "n": 14,
     "t": "Compare as quatro turmas quanto ao N, média, mediana, moda e desvio-padrão.",
     "r": [],
     "p": 4,
     "tab": {
      "cab": [
       "Turma",
       "N",
       "Média",
       "Mediana",
       "Moda",
       "Desvio-padrão"
      ],
      "linhas": [
       [
        "A",
        "52",
        "6,97",
        "7,50",
        "7,00",
        "1,96"
       ],
       [
        "B",
        "52",
        "6,77",
        "7,00",
        "7,00",
        "1,68"
       ],
       [
        "C",
        "60",
        "6,34",
        "6,50",
        "6,50",
        "1,85"
       ],
       [
        "D",
        "69",
        "6,80",
        "7,00",
        "7,50",
        "1,87"
       ]
      ]
     }
    },
    {
     "n": 15,
     "t": "Qual turma teve as notas mais homogêneas e qual teve a maior dispersão, pelo desvio-padrão?",
     "r": [
      "Menor desvio-padrão: turma B (1,68), a mais homogênea.",
      "Maior desvio-padrão: turma A (1,96), a mais dispersa.",
      "Todas foram classificadas no slide como dispersão moderada.",
      "Resolução montada com a aula; o slide não compara as turmas diretamente."
     ],
     "p": 3
    },
    {
     "n": 16,
     "t": "Quais turmas o slide descreve como aproximadamente simétricas e quais como levemente assimétricas à esquerda?",
     "r": [],
     "p": 5,
     "oral": true,
     "tab": {
      "cab": [
       "Turma",
       "Forma segundo o slide",
       "Evidência"
      ],
      "linhas": [
       [
        "A",
        "Leve assimetria à esquerda",
        "Média abaixo da mediana e cauda inferior mais longa"
       ],
       [
        "B",
        "Aproximadamente simétrica, com discreta assimetria à esquerda",
        "Média, mediana e moda próximas; média ligeiramente menor e cauda inferior"
       ],
       [
        "C",
        "Aproximadamente simétrica",
        "Média, mediana e moda próximas e perfil do histograma"
       ],
       [
        "D",
        "Leve assimetria à esquerda",
        "Média inferior à mediana e à moda, com cauda inferior mais longa"
       ]
      ]
     }
    },
    {
     "n": 17,
     "t": "Se a distribuição de uma turma é assimétrica à esquerda, qual medida de tendência central e de dispersão convém usar para descrevê-la?",
     "r": [
      "Nas distribuições assimétricas recomenda-se a mediana, que não é puxada pelos valores extremos.",
      "A medida de dispersão que combina com a mediana é o IQR (amplitude interquartil), que mostra a largura dos 50% centrais.",
      "Resolução montada com a aula, juntando as aulas de tendência central e de variabilidade."
     ],
     "p": 2,
     "oral": true
    },
    {
     "n": 18,
     "t": "Em qual turma a mediana foi mais alta e em qual foi mais baixa?",
     "r": [
      "Mais alta: turma A (7,50).",
      "Mais baixa: turma C (6,50).",
      "As turmas B e D tiveram mediana 7,00.",
      "Resolução montada com a aula, lendo as estatísticas dos slides."
     ],
     "p": 4
    }
   ]
  }
 ]
});
