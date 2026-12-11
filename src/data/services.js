// CATÁLOGO DE SERVIÇOS (dados puros, sem React).
// Um array de objetos: cada objeto é um serviço. As telas fazem .map() nessa lista para gerar os cards.

export const SERVICES = [
  {
    id: 'classico',
    name: 'Corte Clássico',
    category: 'cabelo',
    duration: 45, // minutos (número, para podermos somar na tela de agendamento)
    price: 110, // reais
    tag: 'Tesoura', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Caimento natural e acabamento preciso com pomada matte.', // descrição curta usada nos cards em destaque da Home
    short: 'Tesoura e caimento natural com finalização matte.',
    full: 'Corte executado majoritariamente na tesoura respeitando o caimento natural dos fios, com lavagem relaxante, secagem dirigida e finalização com pomada matte.',
    img: '/images/corte-classico-masculino.png',
  },
  {
    id: 'fade',
    name: 'Degradê (Fade)',
    category: 'cabelo',
    duration: 45,
    price: 120,
    tag: 'Máquina & Navalha', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Transição milimétrica nas laterais com topo texturizado.', // descrição curta usada nos cards em destaque da Home
    short: 'Transição suave nas laterais com máquina e navalha.',
    full: 'Degradê de alta precisão (low, mid ou high fade) com transição limpa, topo texturizado e acabamento perfeito na nuca.',
    img: '/images/degrade-fade-masculino.png',
  },
  {
    id: 'social',
    name: 'Social',
    category: 'cabelo',
    duration: 40,
    price: 100,
    tag: 'Executivo', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Visual alinhado e discreto para o dia a dia.', // descrição curta usada nos cards em destaque da Home
    short: 'Visual alinhado e discreto para o dia a dia executivo.',
    full: 'Corte clássico executivo com laterais aparadas na medida certa e divisão limpa, ideal para quem busca praticidade e elegância.',
    img: '/images/corte-social-masculino.png',
  },
  {
    id: 'navalhado',
    name: 'Navalhado',
    category: 'cabelo',
    duration: 50,
    price: 130,
    tag: 'Navalha', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Contornos marcados com degradê zero.', // descrição curta usada nos cards em destaque da Home
    short: 'Contornos marcados na navalha com degradê zero.',
    full: 'Fade iniciado na navalha para contraste limpo e durabilidade prolongada, finalizado com loção pós-barba calmante.',
    img: '/images/corte-navalhado-masculino.png',
  },
  {
    id: 'combo',
    name: 'Corte + Barba',
    category: 'combo',
    duration: 75,
    price: 190,
    tag: 'Combo Completo', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Corte sob medida aliado ao ritual de toalha quente na barba.', // descrição curta usada nos cards em destaque da Home
    short: 'Experiência completa de cabelo e barba com toalha quente.',
    full: 'Nosso combo mais procurado: corte personalizado + barba tradicional com ritual de toalha quente, esfoliação suave e óleo hidratante.',
    img: '/images/corte-e-barba-masculino.png',
  },
  {
    id: 'barba',
    name: 'Barba Completa',
    category: 'barba',
    duration: 40,
    price: 95,
    tag: 'Toalha Quente', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Alinhamento na navalha, vapor quente e hidratação com óleo.', // descrição curta usada nos cards em destaque da Home
    short: 'Modelagem na navalha, vapor quente e óleos essenciais.',
    full: 'Desenho e alinhamento da barba com toalha quente aromática, espuma cremosa, navalha de precisão e balm hidratante.',
    img: '/images/barba-completa-masculina.png',
  },
  {
    id: 'pezinho',
    name: 'Pezinho / Acabamento',
    category: 'barba',
    duration: 20,
    price: 50,
    tag: 'Acabamento', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Manutenção rápida de nuca e costeletas.', // descrição curta usada nos cards em destaque da Home
    short: 'Manutenção rápida de contornos de nuca e costeletas.',
    full: 'Serviço expresso para manter o alinhamento do contorno entre um corte e outro, com acabamento na navalha.',
    img: '/images/pezinho-acabamento-masculino.png',
  },
  {
    id: 'platinado',
    name: 'Platinado / Coloração',
    category: 'combo',
    duration: 120,
    price: 260,
    tag: 'Coloração', // rótulo curto mostrado nos cards em destaque da Home
    highlight: 'Descoloração controlada com tratamento reconstrutor.', // descrição curta usada nos cards em destaque da Home
    short: 'Descoloração controlada com tratamento reconstrutor.',
    full: 'Processo cuidadoso de platinado ou camuflagem de fios brancos com proteção capilar, matização e corte incluso.',
    img: '/images/coloracao-masculina.png',
  },
]

// Os 4 serviços mostrados na Home (ids). A Home usa esses ids para buscar os dados completos acima.
export const FEATURED_SERVICE_IDS = ['classico', 'fade', 'combo', 'barba']

// Filtros do catálogo: "value" é comparado com service.category.
export const CATEGORY_FILTERS = [
  { value: 'todos', label: 'Todos' },
  { value: 'cabelo', label: 'Cabelo' },
  { value: 'barba', label: 'Barba' },
  { value: 'combo', label: 'Combo' },
]
