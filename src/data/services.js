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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAxBFIQI_zNkPUAfoRVImRvPzeFdZiu4MckxynP2QKVTcaIcHP2fNwSatdy0o_UHH2CJwZ8kVyWXaJ0-bFZQOVziwtdd6AQf_jRb6SzD1e9n4HQvgE2YVNdxa9nV5HLr606l2k9mEAL2yN-H1-b5Fgxtuz-3yAtEYn8S_sw_bJnJxK8QU2NaZN9qppIv8r-Ji-MdicR55AKIHSWjHkyBksq7U9NB6IpeMZD1Zg6bVllG701lqyz7A',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrB418PjP4fYec6jupVVkL4pEWL76uawn1FZxptrj9T_uXLVvvWBMZM-NSwMJOWJ3r7lY_g27MXUn14xFM0JIfgJoWPBQEwgUwUqztzg7CtjG-vgZNqksuSwiPxwznIZuQjSvwIKY-m57v21IC0QS-PT1Ak970NDdNoNMDJP6OPYYv1rIED1AhetT8V25VKqVBLxjCadCp3cs4uI_8cplWzS_RQyr_GiU0o778kZlOoI2ddM',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDbL-Vny31N_o_CB7ZIENZT2SN2qmbIpK-in9bZnXOPCZcstKpOUU_dRowcPjnwTm3fzEfGblqs9677hzzYTRHvJGchN0OJUxIuIxP-UHirOZeknwJ9ghGp_TKB_Ad2gK7z4mc7gUa-z2CHgfQkU5pqT2MM9gZD2EdPcvpH2G5-kZeQiA1R7zFtoByx0moEWy2vbJyqN3pwPN3yYleKuJjeOiRFdZGUtwrNCG2o7lc2oh96FQ',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDK6fuFzW61UUrcTDsjrJTDpl7EwASoMjoYX58E3lBV2tYnUMciEXNtSMo5rDMJhH1Py2f3xBtJgfnujrVwbRzKnGPR5rPmi8rXgfdI59dHKB1bI9PBJ2RfSoIhcU4yv4bXkCvh9gQEiMHpLZ3gFMePkV2tNfYefscTLpyAMRvzWdCjwzyilU3GhVk_aINGeKyijQzOUaL4itrYoHDP8GxdU6UP_l1u9eWmNRPzIT_HpYEVPU8TBdM',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDzk3KLr8EFqXDfaRdi8a-mOr-bVB1T8wMOII9iJ4RuRK_p0FIH9AtbqDWiMCkou3wcN4IeFSgoz_hjIdDiGD_jiI_EHwP4WJFFFPRWQFYvyI-VDfHQ6xcB1Q76Adjiq9trjj6ZroROniPH173zCqKBbPcYUkkLPaONwPlfWIQ33Z1Ba14blcKel2i6D2LXHA_7ruOo4_GPJz3mziF0c2zXfPhi8v76WBJr8LeuzpBaWknahA',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCTsxk0EkNvo649h9R7q6bSul4DOZkZuTE84VZeUVpRaJGQLHS_Sbira0zG2QPb4TACWbWVO6bm0BAVy0EQx9fmqbJst7bBsbtyRkYHblj3mZeZ7skTNWXdA53JVONC2BKr5u4pqag3oM4htL_oNyPWOLofsJu83ndoXCCWj0dXkYoX0m1SS8J0N8k2GTO_k8iodWYXB7VDlSTPfqmcG4VcP0xCvxmTWtIlDxhXFOPY-DqUnw',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA8nNTanselmtBBqkyz0Rzap8eTlZBQzJgYCIO-thbPHmcu7wxQ-A6IZ8GLqNfP3IP5LtrujS-nF8D7E0cQWlW1POSYWBfacNuFN54WRpIlLT2kfwCRZ_hCd2tYr3IIpaMHFF2RM4rRuv9hzwgAsGcav_mjtkiJTUoYblFBt_4eNwEaxAgG6mHtvIH2v2K7_qgH5x43RliE0mAxkLwMNgJNoEHj2_PIP8iLoQuASprZTabWCmI',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBW9lvLqx0YNTPKzy0Wlx3aKFog5cuEIZf5Px-9Q6acywCyONr72S3TXjIBdfHqpEtbmWT6Ax3WhJ0FddrDoKlOr5_xrSls-oL8-vFbUJSL9UD0LydlAbpjdcv0-e3ziA-ePMHwc7bAbg9RWukdIJB9eoxJYcN3YPpZBTTIhm3qdcWYXpsTQf2fYhHvBs6046pfOwTIIexPoTzK1rD_MllThtFMQ9xfrI5yOtcKXcGWIO8eSTM3q-0',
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
