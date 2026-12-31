// DADOS DA LOJA: para mudar preço, escola ou foto, mexa só neste arquivo.
const LOJA = {
  teste: true, // mude para false quando a página for para o ar
  whatsapp: '5512988319131',
  telefone: '(12) 98831-9131',
  endereco: 'Av. Eliane Maria Barbiere Soares, 459, Jd. Morumbi',
  tabela: '2026',
  parcelas: 3,
  parcelaAcimaDe: 150
};

// desc: texto que o cliente lê. precoDe: usa o preço dessa linha da tabela. exige: só aparece se a escola tiver essas peças.
// semBolso: nunca tem bolso.
// bolsoAdulto: bolso só nos tamanhos adultos (P em diante); até o 14 não tem.
// base: linha da tabela de preço, não aparece para o cliente. tecido: só aparece se a escola usar esse tecido.
// consulta: enquanto não tiver preço na tabela da escola, aparece como "valor sob consulta".
const PECAS = [
  { id: 'camiseta',        nome: 'Camiseta',             desc: 'Camiseta de manga curta do uniforme da escola.' },
  { id: 'regata',          nome: 'Regata',               desc: 'Camiseta sem mangas do uniforme da escola.', precoDe: 'camiseta', exige: ['camiseta'] },
  { id: 'camiseta-longa',  nome: 'Camiseta manga longa', desc: 'Camiseta de manga comprida do uniforme da escola.' },
  { id: 'bermuda', nome: 'Bermuda', base: true },
  { id: 'bermuda-tactel',  nome: 'Bermuda de tactel',    desc: 'Bermuda em tactel, tecido leve.', exige: ['bermuda'], tecido: 'tactel', forma: 'bermuda', bolsoAdulto: true },
  { id: 'bermuda-helanca', nome: 'Bermuda de helanca',   desc: 'Bermuda em helanca, sem flanela.', exige: ['bermuda'], tecido: 'helanca', forma: 'bermuda', bolsoAdulto: true },
  { id: 'short-saia',      nome: 'Short saia',           desc: 'Saia por fora com short por baixo.' },
  { id: 'short-ciclista',  nome: 'Short ciclista',       desc: 'Short justo em suplex, modelo feminino.', exige: ['bermuda', 'short-saia'], semBolso: true },
  { id: 'calca', nome: 'Calça', base: true },
  { id: 'calca-tactel',    nome: 'Calça de tactel',      desc: 'Calça em tactel, sem forro.', exige: ['calca'], tecido: 'tactel', forma: 'calca', bolsoAdulto: true },
  { id: 'calca-helanca',   nome: 'Calça de helanca',     desc: 'Calça em helanca, sem flanela por dentro.', exige: ['calca'], tecido: 'helanca', forma: 'calca', bolsoAdulto: true },
  { id: 'calca-flanelada', nome: 'Calça de helanca flanelada', desc: 'Flanelada por dentro, quentinha como um moletom.', forma: 'calca-frio', bolsoAdulto: true },
  { id: 'legging',         nome: 'Calça legging',        desc: 'Calça justa em suplex, modelo feminino.', consulta: true, exige: ['short-ciclista'], semBolso: true },
  { id: 'blusa-flanelada', nome: 'Blusa de helanca flanelada', desc: 'Flanelada por dentro, quentinha como um moletom.', forma: 'blusa' }
];

const CORES = {
  'vermelho':     { nome: 'vermelho',     hex: '#c8202b' },
  'azul-marinho': { nome: 'azul-marinho', hex: '#16264f' }
};

// Cada preço fica na mesma ordem dos grupos de tamanho. 0 = não vende nesse tamanho. false = não vende a peça.
// Peça que não está na lista e tem consulta aparece como "valor sob consulta".
const TABELAS = {
  fundamental: {
    grupos: [['6','8'], ['10','12','14'], ['P','M','G','GG'], ['G1','G2','G3']],
    precos: {
      'camiseta':        [30, 35, 40, 45],
      'camiseta-longa':  [35, 40, 45, 50],
      'bermuda-tactel':  [35, 40, 48, 58],
      'bermuda-helanca': [35, 40, 48, 58],
      'short-saia':      [35, 45, 0, 0],
      'short-ciclista':  [35, 40, 48, 58],
      'calca-tactel':    [38, 48, 58, 68],
      'calca-helanca':   [38, 48, 58, 68],
      'calca-flanelada': [48, 58, 68, 78],
      'legging':         [48, 58, 68, 78],
      'blusa-flanelada': [60, 75, 85, 95]
    }
  },
  // Candelária, Matarazzo, Naked e Sesi: só do 12 para cima
  a_partir_do_12: {
    grupos: [['12','14'], ['P','M','G','GG'], ['G1','G2','G3']],
    precos: {
      'camiseta':        [35, 40, 45],
      'camiseta-longa':  [40, 45, 50],
      'bermuda-tactel':  [45, 50, 60],
      'bermuda-helanca': [45, 50, 60],
      'short-ciclista':  [45, 55, 65],
      'calca-tactel':    [55, 65, 75],
      'calca-helanca':   [55, 65, 75],
      'calca-flanelada': [65, 75, 85],
      'legging':         [65, 75, 85]
    }
  },
  homera_ildete: {
    grupos: [['6','8'], ['10','12','14'], ['P','M','G','GG'], ['G1','G2','G3']],
    precos: {
      'camiseta':        [30, 35, 40, 45],
      'camiseta-longa':  [35, 40, 45, 50],
      'bermuda-tactel':  [40, 45, 50, 60],
      'bermuda-helanca': [40, 45, 50, 60],
      'short-saia':      [50, 55, 0, 0],
      'short-ciclista':  [40, 45, 55, 65],
      'calca-tactel':    [50, 55, 65, 75],
      'calca-helanca':   [50, 55, 65, 75],
      'calca-flanelada': [60, 65, 75, 85],
      'legging':         [60, 65, 75, 85],
      'blusa-flanelada': [75, 80, 95, 105]
    }
  },
  pre: {
    grupos: [['1','2'], ['3','4','6'], ['8','10','12']],
    precos: {
      'camiseta':        [20, 25, 30], // 1 e 2 a R$ 20 por causa do panfleto "a partir de R$ 20"
      'camiseta-longa':  [30, 30, 35],
      'bermuda-tactel':  [30, 30, 40],
      'bermuda-helanca': [30, 30, 40],
      'short-saia':      [35, 35, 45],
      'short-ciclista':  [30, 30, 40],
      'calca-tactel':    [38, 38, 48],
      'calca-helanca':   [38, 38, 48],
      'calca-flanelada': [48, 48, 58],
      'legging':         false,
      'blusa-flanelada': [60, 60, 75]
    }
  }
};

// cor: cor das bermudas, shorts, calças e blusas da escola ('vermelho' ou 'azul-marinho').
// Com a cor marcada, a escola usa as mesmas fotos da tabela daquela cor.
// propria: true quando bermudas, shorts, calças e blusas são personalizadas, só daquela escola.
// tem: peça que a escola tem mesmo fugindo da regra 'exige'.
// malha: 'PV' ou 'PP'. estampa: 'silk', 'DTF', 'sublimação' ou 'bordado'.
// tom: cor do desenho provisório. visual: cor e listras. blusa: texto só da blusa, quando é diferente.
// logoCoxa: peças com logo na coxa. logoPeito: blusa com logo no peito.
// tecidos: tecidos da bermuda e da calça. As escolas com cor usam os da tabela daquela cor.
// semTam: tamanhos que a escola não vende em uma peça. bolsoTodos: bolso em todos os tamanhos.
// naoTem: peças que a escola não usa. Exemplo: naoTem: ['short-saia']
const BAIXO = ['bermuda-tactel', 'bermuda-helanca', 'short-saia', 'short-ciclista', 'calca-tactel', 'calca-helanca', 'calca-flanelada', 'legging'];
const ESCOLAS = [
  { id: 'candelaria', nome: 'Candelária', tabela: 'a_partir_do_12', cor: null, propria: true, malha: 'PV', estampa: 'silk', tom: '#16264f', visual: 'Azul-marinho com uma listra laranja', logoCoxa: BAIXO, bolsoTodos: true, tecidos: ['tactel', 'helanca'], naoTem: ['short-saia', 'blusa-flanelada'], tem: ['short-ciclista'] },
  { id: 'homera', nome: 'Homera', tabela: 'homera_ildete', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com faixa azul-céu e duas listras brancas', logoCoxa: BAIXO.filter(p => p !== 'calca-flanelada'), blusa: 'Azul-marinho com parte branca e faixa azul-céu, estampa no peito e nas costas', tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'ildete', nome: 'Ildete', tabela: 'homera_ildete', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com uma listra vermelha', logoCoxa: BAIXO, blusa: 'Azul-marinho com uma listra vermelha e logo', tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'luzia-levina', nome: 'Luzia Levina', tabela: 'fundamental', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com uma listra branca', logoCoxa: BAIXO, logoPeito: true, tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'malba', nome: 'Malba', tabela: 'fundamental', cor: null, propria: true, malha: 'PV', estampa: 'DTF', tom: '#6b1a2b', visual: 'Bordô com listra branca', tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'maria-de-melo', nome: 'Maria de Melo', tabela: 'fundamental', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com listra branca', logoCoxa: BAIXO, logoPeito: true, tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'maria-gomide', nome: 'Maria Gomide', tabela: 'fundamental', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com listra branca', tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'matarazzo',      nome: 'Matarazzo',          tabela: 'a_partir_do_12',   cor: null, malha: 'PV', estampa: 'silk', naoTem: ['bermuda', 'short-saia', 'calca', 'calca-flanelada', 'blusa-flanelada'] },
  { id: 'naked',          nome: 'Naked',              tabela: 'a_partir_do_12',   cor: null, malha: 'PV', estampa: 'DTF', naoTem: ['bermuda', 'short-saia', 'calca', 'calca-flanelada', 'blusa-flanelada'] },
  { id: 'norma',          nome: 'Norma',              tabela: 'fundamental',   cor: 'azul-marinho', malha: 'PP', estampa: 'sublimação', semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'sesi', nome: 'Sesi', tabela: 'homera_ildete', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#1c1c1c', visual: 'Preto com uma listra vermelha', logoCoxa: BAIXO, logoPeito: true, tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: [] },
  { id: 'angela-castro',  nome: 'Angela de Castro',   tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'anjela-maria',   nome: 'Anjela Maria',       tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'cecoi-ame',      nome: 'Cecoi Ame',          tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'joao-lopes',     nome: 'João Lopes',         tabela: 'pre',           cor: 'azul-marinho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'maria-clara',    nome: 'Maria Clara',        tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'marilda',        nome: 'Marilda Montemor',   tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'mei-mei', nome: 'Mei Mei', tabela: 'pre', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#1f3fae', visual: 'Azul royal com listra branca', tecidos: ['helanca'], naoTem: [] },
  { id: 'sodero',         nome: 'Sodéro Bitencourt',  tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'torataro',       nome: 'Torataro Takitani',  tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  { id: 'valeria',        nome: 'Valéria Aparecida',  tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: ['short-ciclista'] },
  // Tabelas por cor, que valem para várias escolas
  { id: 'pre-vermelho',      nome: 'Vermelhinho do pré-escolar', curto: 'Vermelhinho',  tabela: 'pre',         cor: 'vermelho',     linha: true, tecidos: ['helanca'], naoTem: ['camiseta', 'camiseta-longa', 'short-ciclista'] },
  { id: 'pre-azul-marinho',  nome: 'Azul-marinho do pré-escolar', curto: 'Azul-marinho', tabela: 'pre',         cor: 'azul-marinho', linha: true, tecidos: ['tactel', 'helanca'], naoTem: ['camiseta', 'camiseta-longa', 'short-ciclista'] },
  { id: 'fund-azul-marinho', nome: 'Azul-marinho do fundamental', curto: 'Azul-marinho', tabela: 'fundamental', cor: 'azul-marinho', linha: true, tecidos: ['tactel', 'helanca'], semTam: { 'short-saia': ['14'] }, naoTem: ['camiseta', 'camiseta-longa'] }
];

// Fotos: 'escola/peça' ou 'tabela de cor/peça', como 'pre-vermelho/bermuda'. Exemplo: 'homera/camiseta': 'fotos/homera-camiseta.jpg'
const FOTOS = {};

// Medidas em cm, por peça. nomes: o que cada número quer dizer, na ordem das setas do desenho.
// Para outra peça, repita o bloco. Bermuda, shorts e calças usam nomes: ['Cintura', 'Comprimento'].
const MEDIDAS = {
  'camiseta': { nomes: ['Largura', 'Altura'], tam: {
  '1':[25,35], '2':[30,38], '3':[34,40], '4':[35,42], '6':[38,48], '8':[40,52], '10':[45,57],
  '12':[47,61], '14':[48,65], 'P':[50,68], 'M':[54,72], 'G':[57,74], 'GG':[61,77],
  'G1':[66,81], 'G2':[70,84], 'G3':[74,87]
  } }
};
// A medida da camiseta vale também para a regata e a manga longa.
MEDIDAS['regata'] = MEDIDAS['camiseta'];
MEDIDAS['camiseta-longa'] = MEDIDAS['camiseta'];
