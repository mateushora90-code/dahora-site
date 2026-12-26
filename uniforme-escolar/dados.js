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
// base: linha da tabela de preço, não aparece para o cliente. tecido: só aparece se a escola usar esse tecido.
// consulta: enquanto não tiver preço na tabela da escola, aparece como "valor sob consulta".
const PECAS = [
  { id: 'camiseta',        nome: 'Camiseta',             desc: 'Camiseta de manga curta do uniforme da escola.' },
  { id: 'regata',          nome: 'Regata',               desc: 'Camiseta sem mangas do uniforme da escola.', precoDe: 'camiseta', exige: ['camiseta'] },
  { id: 'camiseta-longa',  nome: 'Camiseta manga longa', desc: 'Camiseta de manga comprida do uniforme da escola.' },
  { id: 'bermuda', nome: 'Bermuda', base: true },
  { id: 'bermuda-tactel',  nome: 'Bermuda de tactel',    desc: 'Bermuda em tactel, tecido leve.', exige: ['bermuda'], tecido: 'tactel', forma: 'bermuda' },
  { id: 'bermuda-helanca', nome: 'Bermuda de helanca',   desc: 'Bermuda em helanca, sem flanela.', exige: ['bermuda'], tecido: 'helanca', forma: 'bermuda' },
  { id: 'short-saia',      nome: 'Short saia',           desc: 'Saia por fora com short por baixo.' },
  { id: 'short-ciclista',  nome: 'Short ciclista',       desc: 'Short justo em suplex, modelo feminino.', exige: ['bermuda', 'short-saia'], suplex: true },
  { id: 'calca', nome: 'Calça', base: true },
  { id: 'calca-tactel',    nome: 'Calça de tactel',      desc: 'Calça em tactel, sem forro.', exige: ['calca'], tecido: 'tactel', forma: 'calca' },
  { id: 'calca-helanca',   nome: 'Calça de helanca',     desc: 'Calça em helanca, sem flanela por dentro.', exige: ['calca'], tecido: 'helanca', forma: 'calca' },
  { id: 'calca-flanelada', nome: 'Calça de helanca flanelada', desc: 'Flanelada por dentro, quentinha como um moletom.', forma: 'calca-frio' },
  { id: 'calca-moletom',   nome: 'Calça de moletom',     desc: 'Calça em moletom, só por encomenda.', consulta: true, exige: ['calca-flanelada'], forma: 'calca-frio' },
  { id: 'legging',         nome: 'Calça legging',        desc: 'Calça justa em suplex, modelo feminino.', consulta: true, exige: ['short-ciclista'], suplex: true },
  { id: 'blusa-flanelada', nome: 'Blusa de helanca flanelada', desc: 'Flanelada por dentro, quentinha como um moletom.', forma: 'blusa' },
  { id: 'blusa-moletom',   nome: 'Blusa de moletom',     desc: 'Blusa em moletom, só por encomenda.', consulta: true, exige: ['blusa-flanelada'], forma: 'blusa' }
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
      'calca-moletom':   [58, 68, 78, 88],
      'legging':         [48, 58, 68, 78],
      'blusa-flanelada': [60, 75, 85, 95],
      'blusa-moletom':   [70, 85, 95, 105]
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
      'calca-moletom':   false,
      'legging':         [65, 75, 85],
      'blusa-moletom':   false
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
      'calca-moletom':   [70, 75, 85, 100],
      'legging':         [60, 65, 75, 85],
      'blusa-flanelada': [75, 80, 95, 105],
      'blusa-moletom':   [85, 90, 105, 120]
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
      'calca-moletom':   false,
      'legging':         false,
      'blusa-flanelada': [60, 60, 75],
      'blusa-moletom':   false
    }
  }
};

// cor: cor das bermudas, shorts, calças e blusas da escola ('vermelho' ou 'azul-marinho').
// Com a cor marcada, a escola usa as mesmas fotos da tabela daquela cor.
// propria: true quando bermudas, shorts, calças e blusas são personalizadas, só daquela escola.
// tem: peça que a escola tem mesmo fugindo da regra 'exige'.
// malha: 'PV' ou 'PP'. estampa: 'silk', 'DTF', 'sublimação' ou 'bordado'.
// tom: cor do desenho provisório. visual: cor e listras. tactel, helanca, suplex: como é a peça em cada tecido ('' = tem o tecido, sem detalhe).
// As escolas com cor usam os tecidos da tabela daquela cor.
// naoTem: peças que a escola não usa. Exemplo: naoTem: ['short-saia']
const ESCOLAS = [
  { id: 'candelaria',     nome: 'Candelária',         tabela: 'a_partir_do_12',   cor: null, propria: true, malha: 'PV', estampa: 'silk', tom: '#16264f', visual: 'Azul-marinho', tactel: 'azul-marinho com uma listra laranja, dois bolsos e logo na coxa', helanca: 'logo na coxa, sem listra', suplex: 'logo na coxa, sem listra', naoTem: ['short-saia', 'blusa-flanelada'], tem: ['short-ciclista'] },
  { id: 'homera',         nome: 'Homera',             tabela: 'homera_ildete', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com faixa azul-céu e duas listras brancas', tactel: 'azul-marinho com faixa azul-céu e duas listras brancas, logo na coxa e dois bolsos', helanca: 'azul-marinho com faixa azul-céu e duas listras brancas, logo na coxa e dois bolsos', suplex: 'faixa azul-céu e duas listras brancas, logo na coxa, sem bolso', naoTem: [] },
  { id: 'ildete',         nome: 'Ildete',             tabela: 'homera_ildete', cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com uma listra vermelha', tactel: 'azul-marinho com uma listra vermelha, logo na coxa e dois bolsos', helanca: 'azul-marinho com uma listra vermelha, logo na coxa e dois bolsos', suplex: 'listra vermelha, logo na coxa, sem bolso', naoTem: [] },
  { id: 'luzia-levina',   nome: 'Luzia Levina',       tabela: 'fundamental',   cor: 'azul-marinho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'malba',          nome: 'Malba',              tabela: 'fundamental',   cor: null, propria: true, malha: 'PV', estampa: 'DTF', tom: '#6b1a2b', visual: 'Bordô com listra branca', tactel: 'bordô com listra branca e dois bolsos', helanca: 'bordô com listra branca e dois bolsos', suplex: 'bordô com listra branca, sem bolso', naoTem: [] },
  { id: 'maria-de-melo',  nome: 'Maria de Melo',      tabela: 'fundamental',   cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com listra branca', tactel: 'azul-marinho com listra branca e logo', helanca: 'azul-marinho com listra branca e logo', naoTem: [] },
  { id: 'maria-gomide',   nome: 'Maria Gomide',       tabela: 'fundamental',   cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#16264f', visual: 'Azul-marinho com listra branca', tactel: 'azul-marinho com listra branca e dois bolsos', helanca: 'azul-marinho com listra branca e dois bolsos', naoTem: [] },
  { id: 'matarazzo',      nome: 'Matarazzo',          tabela: 'a_partir_do_12',   cor: null, malha: 'PV', estampa: 'silk', naoTem: ['bermuda', 'short-saia', 'calca', 'calca-flanelada', 'blusa-flanelada'] },
  { id: 'naked',          nome: 'Naked',              tabela: 'a_partir_do_12',   cor: null, malha: 'PV', estampa: 'DTF', naoTem: ['bermuda', 'short-saia', 'calca', 'calca-flanelada', 'blusa-flanelada'] },
  { id: 'norma',          nome: 'Norma',              tabela: 'fundamental',   cor: 'azul-marinho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'sesi',           nome: 'Sesi',               tabela: 'a_partir_do_12',   cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tactel: '', helanca: '', naoTem: ['short-saia', 'blusa-flanelada'], tem: ['short-ciclista'] },
  { id: 'angela-castro',  nome: 'Angela de Castro',   tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'anjela-maria',   nome: 'Anjela Maria',       tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'cecoi-ame',      nome: 'Cecoi Ame',          tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'joao-lopes',     nome: 'João Lopes',         tabela: 'pre',           cor: 'azul-marinho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'maria-clara',    nome: 'Maria Clara',        tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'marilda',        nome: 'Marilda Montemor',   tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'mei-mei',        nome: 'Mei Mei',            tabela: 'pre',           cor: null, propria: true, malha: 'PP', estampa: 'sublimação', tom: '#1f3fae', visual: 'Azul royal com listra branca', helanca: 'azul royal com listra branca', naoTem: [] },
  { id: 'sodero',         nome: 'Sodéro Bitencourt',  tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'torataro',       nome: 'Torataro Takitani',  tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  { id: 'valeria',        nome: 'Valéria Aparecida',  tabela: 'pre',           cor: 'vermelho', malha: 'PP', estampa: 'sublimação', naoTem: [] },
  // Tabelas por cor, que valem para várias escolas
  { id: 'pre-vermelho',      nome: 'Vermelhinho do pré-escolar', curto: 'Vermelhinho',  tabela: 'pre',         cor: 'vermelho',     linha: true, helanca: '', naoTem: ['camiseta', 'camiseta-longa'] },
  { id: 'pre-azul-marinho',  nome: 'Azul-marinho do pré-escolar', curto: 'Azul-marinho', tabela: 'pre',         cor: 'azul-marinho', linha: true, tactel: '', helanca: '', naoTem: ['camiseta', 'camiseta-longa'] },
  { id: 'fund-azul-marinho', nome: 'Azul-marinho do fundamental', curto: 'Azul-marinho', tabela: 'fundamental', cor: 'azul-marinho', linha: true, tactel: '', helanca: '', naoTem: ['camiseta', 'camiseta-longa'] }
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
