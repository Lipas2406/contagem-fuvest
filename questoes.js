// Guia de Química: as 54 questões das 4 listas, cada uma com a resposta pronta para falar ou escrever.
// Fórmulas conferidas nas páginas renderizadas dos PDFs (a extração de texto perdia índices e cargas).
// A lista de ácidos NÃO tem gabarito do professor: as respostas dela são calculadas aqui e conferidas duas vezes,
// de forma independente (02/12/2026). As outras três seguem o gabarito da própria lista.
window.GUIA = {
  versao: '2026-12-02',
  assuntos: [
  { id: 'A', titulo: 'Ácidos, bases, sais e óxidos', sub: 'pH, titulação, tampão, sais e óxidos', listas: [
  {
    id: 'AB', titulo: 'Ácidos, bases, pH, titulação e tampões', semGabarito: true,
    base: [
      'pH = −log[H⁺] · pOH = −log[OH⁻] · pH + pOH = 14 (25 °C)',
      'Ácido forte ioniza tudo (→): [H⁺] = concentração. Fraco ioniza pouco (⇌): [H⁺] ≈ √(Ka·C)',
      'Maior Ka = mais forte · pKa = −log Ka · menor pKa = mais forte',
      'Titulação 1:1: C·V do ácido = C·V da base (V em litros)',
      'Tampão = ácido fraco + base conjugada · pH = pKa + log([A⁻]/[HA])'
    ],
    questoes: [
    { n: 1, t: 'Arrhenius: o que caracteriza um ácido e uma base em água? Por que HCl é ácido e NaOH é base?', oral: true,
      r: ['Ácido: em água libera íons H⁺ (H₃O⁺).', 'Base: em água libera íons OH⁻.', 'HCl + H₂O → H₃O⁺ + Cl⁻ (libera H⁺); NaOH → Na⁺ + OH⁻ (libera OH⁻).'] },
    { n: 2, t: 'Complete a tabela (nome e classificação) e diga como reconhecer ácidos e bases pela fórmula.',
      tab: { cab: ['Fórmula', 'Nome', 'Classificação'], linhas: [
        ['HCl', 'ácido clorídrico', 'ácido forte'], ['HNO₃', 'ácido nítrico', 'ácido forte'], ['H₂SO₄', 'ácido sulfúrico', 'ácido forte'],
        ['NaOH', 'hidróxido de sódio', 'base forte'], ['KOH', 'hidróxido de potássio', 'base forte'], ['Ca(OH)₂', 'hidróxido de cálcio', 'base forte'],
        ['H₃PO₄', 'ácido fosfórico', 'ácido fraco'], ['CH₃COOH', 'ácido acético', 'ácido fraco'], ['NH₃', 'amônia', 'base fraca'] ] },
      r: ['Reconhecer: ácido começa com H (ou tem o grupo COOH); base tem um metal ligado a OH. A amônia (NH₃) é a exceção: é base sem OH, porque tira H⁺ da água.'] },
    { n: 3, t: 'Diferença entre ionização e dissociação. Classifique: I) HCl + H₂O → H₃O⁺ + Cl⁻; II) NaOH → Na⁺ + OH⁻.', oral: true,
      r: ['Ionização: o composto é molecular e os íons NASCEM na reação com a água.', 'Dissociação: o composto já é iônico e a água só SEPARA os íons que já existiam.', 'I é ionização (HCl é molecular). II é dissociação (NaOH é iônico).'] },
    { n: 4, t: 'Compare HCl → H⁺ + Cl⁻ e CH₃COOH ⇌ H⁺ + CH₃COO⁻. a) O que as setas representam? b) Qual tem maior grau de ionização? c) HCl 0,10 e CH₃COOH 0,10 mol/L têm o mesmo pH?',
      r: ['a) Seta simples: ionização total (ácido forte). Seta dupla: equilíbrio, ionização parcial (ácido fraco).', 'b) O HCl.', 'c) Não. O HCl ioniza tudo: [H⁺] = 0,10, pH 1. O ácido acético ioniza só cerca de 1,3%: pH ≈ 2,87.'] },
    { n: 5, t: 'Classifique: HCl, HNO₃, CH₃COOH, NaOH, KOH, NH₃, HCN, HClO₄. Um ácido fraco concentrado pode ter concentração maior que um forte diluído?', oral: true,
      r: ['Ácidos fortes: HCl, HNO₃, HClO₄. Ácidos fracos: CH₃COOH, HCN. Bases fortes: NaOH, KOH. Base fraca: NH₃.', 'Sim. Força é quanto o ácido ioniza (propriedade da substância); concentração é quanto ácido há por litro (depende do preparo). São coisas diferentes.'],
      cuidado: 'É HClO₄ (perclórico, FORTE), não HClO (hipocloroso, fraco).' },
    { n: 6, t: 'Ka(A) = 1,0 × 10⁻² e Ka(B) = 1,0 × 10⁻⁶. a) Mais forte? b) Maior tendência a ionizar? c) Menor pKa? d) Relação entre Ka, pKa e força.',
      r: ['a) A. b) A. c) A (pKa 2 contra 6).', 'd) Quanto maior o Ka, mais o ácido ioniza e mais forte ele é. pKa = −log Ka, então quanto menor o pKa, mais forte.'] },
    { n: 7, t: 'pH de: a) HCl 0,10 mol/L; b) HCl 0,0010 mol/L; c) HNO₃ 2,0 × 10⁻⁴ mol/L. Ordene em acidez crescente.',
      r: ['a) pH = 1,00. b) pH = 3,00. c) pH = −log(2,0 × 10⁻⁴) = 4 − 0,30 = 3,70.', 'Acidez crescente (da menos ácida para a mais ácida): c < b < a.'] },
    { n: 8, t: '[H⁺] = 3,2 × 10⁻⁵ mol/L. a) pH? b) Ácida, básica ou neutra?',
      r: ['a) pH = 5 − log 3,2 = 5 − 0,51 = 4,49.', 'b) Ácida (pH < 7).'] },
    { n: 9, t: 'pH de: a) NaOH 0,010 mol/L; b) NaOH 1,0 × 10⁻⁴ mol/L. Mostre [OH⁻] → pOH → pH.',
      r: ['a) [OH⁻] = 0,010 → pOH = 2 → pH = 12.', 'b) [OH⁻] = 1,0 × 10⁻⁴ → pOH = 4 → pH = 10.'] },
    { n: 10, t: 'Ca(OH)₂ 0,010 mol/L (Ca(OH)₂ → Ca²⁺ + 2 OH⁻): a) [OH⁻]; b) pOH; c) pH. Por que não é [OH⁻] = 0,010?',
      r: ['a) [OH⁻] = 2 × 0,010 = 0,020 mol/L.', 'b) pOH = −log 0,020 = 2 − 0,30 = 1,70.', 'c) pH = 14 − 1,70 = 12,30.', 'Porque cada Ca(OH)₂ libera DOIS OH⁻.'] },
    { n: 11, t: 'Defina titulante, analito, ponto de equivalência, indicador e ponto final. Diferença entre ponto final e ponto de equivalência?', oral: true,
      r: ['Titulante: solução de concentração conhecida, na bureta.', 'Analito: a amostra de concentração desconhecida.', 'Ponto de equivalência: quando os mols de titulante e analito estão na proporção exata da reação (teórico).', 'Indicador: substância que muda de cor conforme o pH.', 'Ponto final: quando o indicador muda de cor e a titulação para (experimental).', 'Diferença: equivalência é o ponto teórico da conta; ponto final é o que se observa. O bom indicador faz os dois ficarem próximos.'] },
    { n: 12, t: '25,00 mL de HCl titulados com 20,00 mL de NaOH 0,100 mol/L (HCl + NaOH → NaCl + H₂O). Concentração do HCl?',
      r: ['Proporção 1:1.', 'n(NaOH) = 0,100 × 0,02000 = 2,00 × 10⁻³ mol = n(HCl).', 'C(HCl) = 2,00 × 10⁻³ ÷ 0,02500 = 0,0800 mol/L.'] },
    { n: 13, t: 'Titulação de ácido forte com base forte: pH antes, durante, na equivalência, depois, e o esboço da curva.',
      r: ['a) Antes: pH baixo (ácido forte).', 'b) Durante: sobe devagar.', 'c) Na equivalência: salto brusco de pH, e o pH é 7 (só sobra NaCl, neutro, e água).', 'd) Depois: o excesso de OH⁻ do titulante define o pH, que fica alto.', 'e) Curva em forma de "S": baixa, sobe devagar, salto vertical em torno de pH 7, platô alto.'] },
    { n: 14, t: 'HA + H₂O ⇌ H₃O⁺ + A⁻: escreva Ka e explique Ka pequeno, Ka elevado, pKa pequeno e pKa elevado.',
      r: ['Ka = [H₃O⁺][A⁻] / [HA].', 'Ka pequeno: ioniza pouco, ácido fraco.', 'Ka elevado: ioniza muito, ácido forte.', 'pKa pequeno: ácido forte.', 'pKa elevado: ácido fraco.'] },
    { n: 15, t: 'Ácido acético 0,10 mol/L, Ka = 1,8 × 10⁻⁵: expressão de Ka, tabela de equilíbrio, [H⁺], pH, comparação com HCl 0,10 mol/L.',
      tab: { cab: ['', 'CH₃COOH', 'H⁺', 'CH₃COO⁻'], linhas: [['Início', '0,10', '0', '0'], ['Variação', '−x', '+x', '+x'], ['Equilíbrio', '0,10 − x', 'x', 'x']] },
      r: ['a) Ka = [H⁺][CH₃COO⁻] / [CH₃COOH] = x² / (0,10 − x).', 'c) Ácido fraco: 0,10 − x ≈ 0,10. x² = 1,8 × 10⁻⁶ → [H⁺] ≈ 1,34 × 10⁻³ mol/L.', 'd) pH ≈ 2,87.', 'e) HCl 0,10 mol/L tem pH 1.', 'f) O ácido acético é fraco e ioniza só cerca de 1,3%, então libera muito menos H⁺ que o HCl, que ioniza tudo.'] },
    { n: 16, t: 'Tampão: HA/A⁻ ou B/BH⁺. Por que ácido fraco + base conjugada resiste à mudança de pH?', oral: true,
      r: ['Porque tem um componente para cada ameaça: a base conjugada (A⁻) neutraliza o H⁺ que entra, e o ácido fraco (HA) neutraliza o OH⁻. O ácido ou a base forte adicionada vira uma espécie fraca, a razão [A⁻]/[HA] muda pouco e o pH quase não varia.'] },
    { n: 17, t: 'Tampão CH₃COOH/CH₃COO⁻. A) Adiciona-se HCl: quem reage? B) Adiciona-se NaOH: quem reage? Por que o pH muda pouco?', oral: true,
      r: ['A) O acetato: CH₃COO⁻ + H⁺ → CH₃COOH.', 'B) O ácido acético: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O.', 'O H⁺ e o OH⁻ fortes são consumidos e trocados por espécies fracas; as quantidades de ácido e base conjugada mudam pouco, então o pH muda pouco.'] },
    { n: 18, t: 'Ácido acético e acetato em concentrações iguais, pKa = 4,76: pH? Por que [A⁻] = [HA] dá pH = pKa?',
      r: ['pH = 4,76.', 'Pela Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA]) = pKa + log 1 = pKa + 0.'] },
    { n: 19, t: '[CH₃COO⁻] = 0,20 e [CH₃COOH] = 0,10 mol/L, pKa = 4,76: pH? Aumentar base/ácido aumenta ou diminui o pH?',
      r: ['pH = 4,76 + log(0,20/0,10) = 4,76 + log 2 = 4,76 + 0,30 = 5,06.', 'Aumenta: com mais base conjugada, o log fica positivo e o pH sobe (a solução fica menos ácida).'] },
    { n: 20, t: 'Tampão A: [HA] = [A⁻] = 0,01 mol/L. Tampão B: [HA] = [A⁻] = 0,50 mol/L. Compare pH e capacidade tamponante.', oral: true,
      r: ['a) Mesmo pH: nos dois a razão é 1, então pH = pKa.', 'b) Não têm a mesma capacidade.', 'c) O B, que tem 50 vezes mais ácido e base conjugada para consumir o que entra.', 'd) O pH depende da RAZÃO [A⁻]/[HA]; a capacidade depende da QUANTIDADE dos componentes.'] },
    { n: 21, t: 'Formulação farmacêutica cujo fármaco depende de pH estável: por que o pH importa, para que o tampão, por que olhar o pKa, por que não basta ajustar com ácido ou base forte?', oral: true,
      r: ['a) Fora da faixa, o fármaco pode degradar, perder efeito, precipitar ou irritar o local de aplicação.', 'b) O tampão mantém o pH estável durante o uso e a validade.', 'c) O tampão funciona melhor quando o pH desejado está perto do pKa (faixa pKa ± 1).', 'd) Ácido ou base forte só acerta o pH naquele momento: sem par conjugado, nada neutraliza o que entrar depois.'] },
    { n: 22, t: 'Com HCl, CH₃COOH, NaOH e CH₃COONa (todos 0,10 mol/L), monte um tampão ácido.',
      r: ['a) CH₃COOH + CH₃COONa.', 'b) O par CH₃COOH / CH₃COO⁻.', 'c) O acetato (CH₃COO⁻) neutraliza o H⁺.', 'd) O ácido acético neutraliza o OH⁻.', 'e) Concentrações iguais: pH = pKa.'] },
    { n: 23, t: 'Diferencie com suas palavras: forte x fraco; forte x concentrado; ionização x dissociação; ponto de equivalência x ponto final; pH x pKa; tampão x pH só ajustado.', oral: true,
      r: ['Forte x fraco: o forte ioniza quase tudo; o fraco, só uma parte (equilíbrio).', 'Forte x concentrado: força é quanto ioniza; concentração é quanto há por litro.', 'Ionização x dissociação: na ionização os íons se formam (molecular); na dissociação eles se separam (iônico).', 'Equivalência x ponto final: o teórico da conta x o que o indicador mostra.', 'pH x pKa: o pH é da solução e muda com a concentração; o pKa é constante do ácido e mede a força.', 'Tampão x ajustado: o tampão tem o par conjugado que neutraliza; o ajustado só tem o pH certo naquele momento.'] },
    { n: 24, t: '"Se duas soluções têm o mesmo pH, respondem igual à adição de HCl." Concorda? Compare água ajustada e tampão no mesmo pH.', oral: true,
      r: ['Discordo.', 'Na água ajustada não há nada para consumir o H⁺: ele fica livre e o pH cai muito.', 'No tampão, a base conjugada consome o H⁺ e forma o ácido fraco, que quase não ioniza (equilíbrio). A razão [A⁻]/[HA] muda pouco e o pH muda pouco.', 'Mesmo pH não é mesma resistência: o que importa é a capacidade tamponante.'] }
    ]
  },
  {
    id: 'SO', titulo: 'Sais e óxidos',
    base: [
      'Terminação do ânion: -ídrico → -eto · -oso → -ito · -ico → -ato. Cargas se cruzam até somar zero.',
      'Sal normal (sem H nem OH) · sal ácido/hidrogenossal (tem H) · sal básico/hidroxissal (tem OH)',
      'Óxido básico (metal 1A/2A) · ácido (ametal) · anfótero (Al₂O₃, ZnO) · neutro (CO, NO, N₂O)',
      'NOX do O: −2 no óxido comum · −1 no peróxido · −½ no superóxido'
    ],
    questoes: [
    { n: 1, t: 'Fórmula do nitrito de cálcio e do sulfeto de ferro(III).', gab: 'C',
      r: ['Ca(NO₂)₂ e Fe₂S₃.', 'Nitrito = NO₂⁻ (do HNO₂). Ca²⁺ precisa de dois nitritos.', 'Sulfeto = S²⁻; ferro(III) = Fe³⁺. Cruzando as cargas: Fe₂S₃.'] },
    { n: 2, t: 'Um sal normal, um sal ácido e um sal básico, nessa ordem.', gab: 'B',
      r: ['CaSO₄ (normal: neutralização total), NaHSO₄ (ácido: sobrou H do H₂SO₄), Mg(OH)Cl (básico: sobrou OH do Mg(OH)₂).'] },
    { n: 3, t: 'Sobre NaHCO₃ e NaHSO₄: classificação estrutural e pH.', gab: 'C', oral: true,
      r: ['O NaHSO₄ é sal ácido e gera solução ácida (pH < 7).', 'A classificação é da estrutura, não do pH: o NaHCO₃ também é sal ácido, mas deixa a solução BÁSICA, porque o HCO₃⁻ sofre hidrólise.'] },
    { n: 4, t: 'Nomes de CaO, Fe₂O₃ e N₂O₅.', gab: 'B',
      r: ['Óxido de cálcio, óxido de ferro(III) e pentóxido de dinitrogênio.', 'No Fe₂O₃: 2x + 3(−2) = 0 → Fe = +3. Óxido molecular leva prefixos.'] },
    { n: 5, t: 'Um óxido básico, um ácido e um anfótero.', gab: 'A',
      r: ['Na₂O (básico: com água dá NaOH), SO₃ (ácido: com água dá H₂SO₄), Al₂O₃ (anfótero: reage com ácido e com base).'] },
    { n: 6, t: 'Exemplos de óxidos neutros.', gab: 'C', oral: true,
      r: ['CO, NO e N₂O: não reagem com água, ácidos nem bases.'] },
    { n: 7, t: 'NOX do oxigênio em MgO, Na₂O₂ e KO₂.', gab: 'A',
      r: ['−2 (óxido comum), −1 (peróxido, O₂²⁻) e −½ (superóxido, O₂⁻).'] },
    { n: 8, t: 'CaCO₃ aquecido dá o sólido A e o gás B; A + água dá C, básico. Quem são A, B e C?', gab: 'B',
      r: ['A = CaO (cal virgem), B = CO₂, C = Ca(OH)₂ (cal apagada).', 'CaCO₃ → CaO + CO₂; CaO + H₂O → Ca(OH)₂.'] },
    { n: 9, t: 'CO₂ e SiO₂ têm a mesma proporção, mas CO₂ é gás e SiO₂ é sólido duríssimo. Por quê?', gab: 'C', oral: true,
      r: ['O CO₂ forma moléculas separadas, presas por forças fracas: gás.', 'O SiO₂ forma uma rede covalente gigante e contínua (quartzo): sólido muito duro, de fusão altíssima.'] },
    { n: 10, t: 'H₂O₂: a) decomposição balanceada; b) por que é oxidante e redutor?', oral: true,
      r: ['a) 2 H₂O₂ → 2 H₂O + O₂.', 'b) O oxigênio tem NOX −1, intermediário. Indo para −2 (na água) ele se reduz: age como oxidante. Indo para 0 (no O₂) ele se oxida: age como redutor.'] }
    ]
  }
  ]},
  { id: 'B', titulo: 'Reações em solução', sub: 'Precipitação e oxirredução', listas: [
  {
    id: 'PR', titulo: 'Reações de precipitação',
    base: [
      'Sempre solúveis: Na⁺, K⁺, NH₄⁺, nitratos, acetatos',
      'Cloretos/brometos/iodetos solúveis, menos Ag⁺, Pb²⁺, Hg₂²⁺ · sulfatos solúveis, menos Ba²⁺, Sr²⁺, Pb²⁺',
      'Carbonatos, fosfatos, sulfetos e hidróxidos: INsolúveis, menos 1A e NH₄⁺ (hidróxidos de Ca, Sr, Ba: parcialmente)',
      'Molecular → iônica completa → iônica simplificada (sem os espectadores)',
      'Contas: n = C·V e n = m/M · use a proporção da equação balanceada'
    ],
    questoes: [
    { n: 1, t: 'Nutrição parenteral: CaCl₂ + K₃PO₄. Precipita? Equação molecular, iônica simplificada e espectadores.', oral: true,
      r: ['Sim: fosfatos são insolúveis (exceto de 1A e NH₄⁺), então forma Ca₃(PO₄)₂. KCl é solúvel.', 'Molecular: 3 CaCl₂ + 2 K₃PO₄ → Ca₃(PO₄)₂(s) + 6 KCl.', 'Simplificada: 3 Ca²⁺ + 2 PO₄³⁻ → Ca₃(PO₄)₂(s).', 'Espectadores: K⁺ e Cl⁻.'] },
    { n: 2, t: 'Teste de chumbo: KI + Pb(NO₃)₂. Sólido formado, equações iônicas, por que K⁺ e NO₃⁻ são espectadores.',
      r: ['a) PbI₂, iodeto de chumbo(II), amarelo intenso.', 'b) Completa: Pb²⁺ + 2 NO₃⁻ + 2 K⁺ + 2 I⁻ → PbI₂(s) + 2 K⁺ + 2 NO₃⁻. Simplificada: Pb²⁺ + 2 I⁻ → PbI₂(s).', 'c) Aparecem iguais dos dois lados: sais de K⁺ e nitratos são sempre solúveis, então não participam.'] },
    { n: 3, t: 'Excesso de AgNO₃ na pele, lavado com soro (NaCl 0,9%). Mostre por equação e explique a exceção dos haletos de prata.', oral: true,
      r: ['a) Ag⁺ + Cl⁻ → AgCl(s): o cloreto do soro prende a prata num sólido insolúvel e inerte, e a cauterização para.', 'b) A ligação Ag–Cl tem caráter covalente e o sólido tem energia de rede alta, maior que a força de hidratação da água. Por isso AgCl (e os de Pb²⁺ e Hg₂²⁺) não dissolve.'] },
    { n: 4, t: '20,0 mL de soro reagem com 30,8 mL de AgNO₃ 0,100 mol/L. Equação simplificada e massa de AgCl (M = 143,32).',
      r: ['a) Ag⁺ + Cl⁻ → AgCl(s).', 'b) n(Ag⁺) = 0,100 × 0,0308 = 3,08 × 10⁻³ mol = n(AgCl).', 'm = 3,08 × 10⁻³ × 143,32 = 0,441 g.'] },
    { n: 5, t: 'BaSO₄ (contraste): BaCl₂ + K₂SO₄. Regra de solubilidade e equações.', oral: true,
      r: ['a) Sulfatos são solúveis, mas Ba²⁺ é exceção: BaSO₄ precipita. KCl é solúvel (sais de K⁺ sempre são).', 'b) BaCl₂ + K₂SO₄ → BaSO₄(s) + 2 KCl. Simplificada: Ba²⁺ + SO₄²⁻ → BaSO₄(s).', 'Por que é seguro engolir: é tão insolúvel que não libera o Ba²⁺, que é tóxico.'] },
    { n: 6, t: '500 mL de água com Ca²⁺ 0,020 mol/L + excesso de Na₂CO₃. Massa de CaCO₃ (M = 100,09) e espectadores.',
      r: ['a) n(Ca²⁺) = 0,500 × 0,020 = 0,010 mol = n(CaCO₃). m = 0,010 × 100,09 = 1,00 g.', 'b) Ficam em solução o Na⁺ e o CO₃²⁻ que sobrou (excesso).'] },
    { n: 7, t: 'Leite de magnésia: Mg(NO₃)₂ + NaOH. Por que precipita, equação e íons do líquido.',
      r: ['a) Hidróxidos são insolúveis, exceto 1A e (parcialmente) Ca, Sr, Ba. O Mg é alcalino-terroso leve: Mg(OH)₂ precipita.', 'b) Mg(NO₃)₂ + 2 NaOH → Mg(OH)₂(s) + 2 NaNO₃.', 'c) No líquido ficam Na⁺ e NO₃⁻.'] },
    { n: 8, t: 'Amostra testada com HBr, H₂SO₄ e NaOH: só precipitou com H₂SO₄. K⁺, Pb²⁺ ou Ba²⁺?',
      r: ['a) Ba²⁺. O K⁺ não precipitaria com nada. O Pb²⁺ precipitaria também com HBr (PbBr₂) e com NaOH (Pb(OH)₂). O Ba²⁺ só precipita como BaSO₄ (BaBr₂ e Ba(OH)₂ são solúveis).', 'b) Ba²⁺ + SO₄²⁻ → BaSO₄(s).'],
      cuidado: 'O título da lista diz "ânion desconhecido", mas a pergunta é sobre o CÁTION. A resposta é o cátion Ba²⁺.' },
    { n: 9, t: '70,5 mg de K₃PO₄ (M = 212,3) + 15,0 mL de AgNO₃ 0,050 mol/L. Equação, limitante e massa de Ag₃PO₄ (M = 418,7).',
      r: ['a) K₃PO₄ + 3 AgNO₃ → Ag₃PO₄(s) + 3 KNO₃.', 'b) n(K₃PO₄) = 0,0705 ÷ 212,3 = 3,32 × 10⁻⁴ mol. n(AgNO₃) = 0,0150 × 0,050 = 7,50 × 10⁻⁴ mol. Seriam precisos 3 × 3,32 × 10⁻⁴ = 9,96 × 10⁻⁴ mol de AgNO₃: não há. O AgNO₃ é o limitante.', 'c) n(Ag₃PO₄) = 7,50 × 10⁻⁴ ÷ 3 = 2,50 × 10⁻⁴ mol. m = 2,50 × 10⁻⁴ × 418,7 ≈ 0,105 g.'] },
    { n: 10, t: 'Efluente com Cd²⁺ e Cu²⁺ tratado com Na₂S. Por que os sulfetos precipitam, equação do Cd²⁺, por que Na⁺ e NO₃⁻ ficam no líquido.',
      r: ['a) Na₂S é solúvel (sal de 1A). Sulfetos de metais de transição têm caráter covalente e energia de rede alta: insolúveis.', 'b) Cd²⁺ + S²⁻ → CdS(s).', 'c) São espectadores: sais de Na⁺ e nitratos são sempre solúveis, então passam pelo filtro dissolvidos.'] }
    ]
  },
  {
    id: 'OX', titulo: 'Reações de oxirredução',
    base: [
      'Oxidação: perde e⁻, NOX sobe · Redução: ganha e⁻, NOX desce',
      'Agente oxidante SE REDUZ · agente redutor SE OXIDA',
      'NOX: substância simples 0 · 1A +1 · 2A +2 · H +1 · O −2 · soma = 0 (ou = carga do íon)',
      'Série: Al > Zn > Fe > H > Cu > Ag > Au · halogênios F₂ > Cl₂ > Br₂ > I₂',
      'Meio ácido: O com H₂O, H com H⁺, carga com e⁻'
    ],
    questoes: [
    { n: 1, t: 'NOX de: Mn no KMnO₄ e no MnO₂; Cl no NaClO e no HClO₄; S no Na₂S₂O₃ e no SO₄²⁻; O no H₂O₂.',
      r: ['Mn: +7 no KMnO₄ (1 + x − 8 = 0) e +4 no MnO₂.', 'Cl: +1 no NaClO e +7 no HClO₄.', 'S: +2 no Na₂S₂O₃ (2 + 2x − 6 = 0) e +6 no SO₄²⁻ (x − 8 = −2).', 'O: −1 no H₂O₂ (peróxido).'] },
    { n: 2, t: 'Para cada reação, quem oxida, quem reduz, agente oxidante e redutor: a) Zn + 2 HCl → ZnCl₂ + H₂; b) Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂ + 2 H₂O; c) Cl₂ + 2 NaI → 2 NaCl + I₂.', oral: true,
      tab: { cab: ['', 'Oxida', 'Reduz', 'Ag. oxidante', 'Ag. redutor'], linhas: [
        ['a', 'Zn (0 → +2)', 'H (+1 → 0)', 'HCl (H⁺)', 'Zn'],
        ['b', 'Cu (0 → +2)', 'N (+5 → +4)', 'HNO₃', 'Cu'],
        ['c', 'I (−1 → 0)', 'Cl (0 → −1)', 'Cl₂', 'NaI (I⁻)'] ] },
      r: ['O agente oxidante é sempre quem se reduz; o redutor, quem se oxida.'] },
    { n: 3, t: 'Preparar CuSO₄: espátula de Al ou de Ag? Série Al > Zn > Fe > H > Cu > Ag.', oral: true,
      r: ['a) O alumínio reage: está acima do cobre e o desloca.', 'b) 2 Al + 3 CuSO₄ → Al₂(SO₄)₃ + 3 Cu. Simplificada: 2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu.', 'c) No recipiente de prata, que está abaixo do cobre e não reage.'] },
    { n: 4, t: 'Por que ouro e titânio em implantes, e não ferro ou zinco? Por que Zn reage com HCl e Cu não?', oral: true,
      r: ['a) Ouro e platina são metais nobres, quase não oxidam nos fluidos do corpo; ferro e zinco são ativos e corroem. (O titânio resiste porque forma uma camada protetora de óxido.)', 'b) Só metal acima do H na série reduz o H⁺ a H₂. O Zn está acima: Zn + 2 H⁺ → Zn²⁺ + H₂ (efervescência). O Cu está abaixo: não reage.'] },
    { n: 5, t: 'Balanceie Cr₂O₇²⁻ + Fe²⁺ → Cr³⁺ + Fe³⁺ em meio ácido, pelo íon-elétron.',
      r: ['a) Oxidação: Fe²⁺ → Fe³⁺ + e⁻. Redução: Cr₂O₇²⁻ → 2 Cr³⁺.', 'b) Redução balanceada: Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O (O com 7 H₂O, H com 14 H⁺, carga com 6 e⁻).', 'c) Oxidação × 6 e soma: Cr₂O₇²⁻ + 6 Fe²⁺ + 14 H⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 7 H₂O.', 'Conferência: carga +24 dos dois lados.'] },
    { n: 6, t: '10,00 mL de xarope de FeSO₄ gastaram 18,50 mL de KMnO₄ 0,0200 mol/L (1 MnO₄⁻ : 5 Fe²⁺). Mols de Fe²⁺ e concentração.',
      r: ['a) n(MnO₄⁻) = 0,0200 × 0,01850 = 3,70 × 10⁻⁴ mol. n(Fe²⁺) = 5 × 3,70 × 10⁻⁴ = 1,85 × 10⁻³ mol.', 'b) C = 1,85 × 10⁻³ ÷ 0,01000 = 0,185 mol/L.'] },
    { n: 7, t: '1) H₂O₂ + 2 Fe²⁺ + 2 H⁺ → 2 Fe³⁺ + 2 H₂O; 2) 5 H₂O₂ + 2 MnO₄⁻ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O. Onde o H₂O₂ é oxidante e onde é redutor?', oral: true,
      r: ['a) Oxidante na reação 1: o O vai de −1 para −2 (na água), ganhou elétrons, se reduziu.', 'b) Redutor na reação 2: o O vai de −1 para 0 (no O₂), perdeu elétrons, se oxidou.'] },
    { n: 8, t: 'a) Cl₂ borbulhado em KI: equação. b) I₂ em NaCl: o que acontece?',
      r: ['a) Cl₂ + 2 I⁻ → 2 Cl⁻ + I₂ (o cloro é oxidante mais forte e arranca os elétrons do iodeto).', 'b) Nada: o iodo é oxidante mais fraco que o cloro e não consegue oxidar o Cl⁻.'] },
    { n: 9, t: 'Comprimido de 500 mg de vitamina C (M = 176,12) gastou 56,80 mL de I₂ 0,0500 mol/L (1:1). Massa e conformidade.',
      r: ['a) n(I₂) = 0,0500 × 0,05680 = 2,84 × 10⁻³ mol = n(vitamina C). m = 2,84 × 10⁻³ × 176,12 = 0,500 g = 500 mg.', 'b) Conforme: bate com os 500 mg do rótulo.'] },
    { n: 10, t: '2,00 mL de água oxigenada gastaram 17,60 mL de KMnO₄ 0,100 mol/L (2 MnO₄⁻ : 5 H₂O₂). Mols, concentração e se atende a 10 volumes (≈ 0,88 mol/L).',
      r: ['a) n(MnO₄⁻) = 0,100 × 0,01760 = 1,76 × 10⁻³ mol. n(H₂O₂) = 1,76 × 10⁻³ × 5/2 = 4,40 × 10⁻³ mol.', 'b) C = 4,40 × 10⁻³ ÷ 0,00200 = 2,20 mol/L.', 'c) Não atende: 2,20 mol/L dá cerca de 25 volumes (2,20 × 11,2), bem mais concentrada que 10 volumes.'] }
    ]
  }
  ]}
  ]
};
