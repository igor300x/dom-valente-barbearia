// EQUIPE, DEPOIMENTOS E PROFISSIONAIS DO AGENDAMENTO (dados puros).

export const TEAM = [
  {
    name: 'Rafael Mendes',
    shortRole: 'Master Barber · Visagismo', // versão curta do cargo, usada no mobile
    role: 'Master Barber · Visagismo & Tesoura',
    bio: '12 anos de experiência em cortes clássicos e consultoria de estilo masculino.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBIjIIgxCvWBll2IlYCyQsogKf3IKRxlb-BbaZJzsiOw7aaktl7y5A82n9AJr1Vc42yVDE4BZhNo0Wq2UJD2r1KbjqSM2vuGPxSFHYhTChEqTiOpYQFmLUHZwuhtzp23pRUGFj0lIKUitlleLd95Uz9Au_kkxYuz6jDc52t0JBpuKjSjuG_KwyglrACnFADvNzrALdCquPOmHD_39_bYR8nnYG9Mb_pjSGVcvMfc5p-CEqQ0QWlq90',
  },
  {
    name: 'Lucas Almeida',
    shortRole: 'Degradê & Navalhado', // versão curta do cargo, usada no mobile
    role: 'Especialista em Degradê & Navalhado',
    bio: 'Referência em transições limpas, fade zero e texturização moderna.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD2xkQlqEuPNbaLuvIv8KWY7IH6KCIHkFhACx99UPb1SwHkOzzq3ugU7VFEezsUlX5cZitci6bWmlZlLEc5w8j1m2-odxmmOXoPjHt6qTR24cUXkZp78Lqx0moFnVhmLp1qG0xNNTJ8CttuCSEdnMDSLebJoG_agqzLOLglO5Zdok8PZkjF7AGB1qn-dystbQI6EPRBIQM9lS5tVLGnqecPpL6DYUPMB74B1v9YJaeXWgZ4LY91',
  },
  {
    name: 'Thiago Costa',
    shortRole: 'Barba & Toalha Quente', // versão curta do cargo, usada no mobile
    role: 'Barba Tradicional & Toalha Quente',
    bio: 'Especialista em desenho de barba na navalha e cuidados com a pele.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCM1_3GcK9qJgOGnzdE2OYNFu4B1vN6B_gAv-ciX4swhizyciwggw8dCqgDvWLTTdMrUxIAnRhtbqLxsO4YvJxz3hE4_V0HEBO0KJ7u88C-bGNrGXAzbF_v5mAuSVWGiQlsIV9Cf_ieiH3ZEKkkH-v-6RuGqyURgS1o-K2k5eLsKn02aN1X2VCMLBoL3_Yss4Ft0wc4p1VEkWQbsJ-EdJhpJAtChY1Axajcb9Wg5VcpZil2hkp5ElXX',
  },
]

export const TESTIMONIALS = [
  {
    text: 'Pontualidade impecável. Agendo pelo site em segundos antes de sair do escritório na Faria Lima e nunca espero.',
    author: 'Eduardo Vasconcelos · Diretor Financeiro',
  },
  {
    text: 'O combo corte e barba com toalha quente virou meu ritual de sexta-feira. Ambiente discreto e café excelente.',
    author: 'Henrique Bastos · Arquiteto',
  },
  {
    text: 'Melhor degradê da região do Iguatemi. O corte cresce mantendo o caimento certo por semanas.',
    author: 'Gabriel Nogueira · Advogado',
  },
]

// Opções do <select> de profissional na etapa 4 do agendamento.
export const BARBER_OPTIONS = [
  { value: 'Sem preferência', label: 'Sem preferência (mais rápido)' },
  { value: 'Rafael Mendes', label: 'Rafael Mendes — Master Barber' },
  { value: 'Lucas Almeida', label: 'Lucas Almeida — Degradê & Navalhado' },
  { value: 'Thiago Costa', label: 'Thiago Costa — Barba & Toalha Quente' },
]

// Destaques da seção "Sobre nós" na Home.
export const HIGHLIGHTS = [
  { icon: 'workspace_premium', title: 'Master Barbers', text: 'Equipe sênior em visagismo.' },
  { icon: 'local_cafe', title: 'Ambiente exclusivo', text: 'Lounge privado e café especial.' },
  { icon: 'schedule', title: 'Pontualidade', text: 'Zero espera na recepção.' },
]

// Passos da seção "Como funciona" na Home.
export const HOW_IT_WORKS = [
  { icon: 'content_cut', title: '1. Escolha o corte', text: 'Selecione o corte, barba ou combo e veja imediatamente o valor e a duração.', mobileText: 'Veja valor e duração na hora.' },
  { icon: 'calendar_today', title: '2. Escolha dia e horário', text: 'Consulte a agenda em tempo real e reserve o horário ideal para a sua rotina.', mobileText: 'Agenda em tempo real.' },
  { icon: 'check_circle', title: '3. Confirme pelo WhatsApp', text: 'Seu resumo vai pronto para o nosso WhatsApp com um clique, sem cadastros longos.', mobileText: 'Resumo pronto em 1 clique.' },
]
