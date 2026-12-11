// RESPOSTAS AUTOMÁTICAS DO CHATBOT (dados puros).
// "cta" (call to action) é um botão opcional que aparece junto da resposta.

export const FAQ_BUTTONS = [
  { key: 'agendar', label: 'Como agendar?' },
  { key: 'valores', label: 'Quais os valores?' },
  { key: 'horarios', label: 'Horário de funcionamento' },
  { key: 'cancelar', label: 'Como cancelar ou remarcar?' },
]

export const FAQ_ANSWERS = {
  agendar: {
    text: 'É bem rápido: escolha o corte, selecione o dia e horário no calendário e confirme enviando o resumo pelo WhatsApp.',
    cta: { label: 'Agendar agora', to: '/agendar' },
  },
  valores: {
    text: 'Nossos principais serviços: Corte Clássico (R$ 110), Degradê Fade (R$ 120), Barba Completa (R$ 95) e Combo Corte + Barba (R$ 190).',
    cta: { label: 'Ver catálogo completo', to: '/cortes' },
  },
  horarios: {
    text: 'Funcionamos de Segunda a Sexta das 09h às 21h, e aos Sábados das 09h às 19h. Dias em cinza no calendário estão indisponíveis.',
  },
  cancelar: {
    text: 'Para remarcar ou cancelar sem custo, avise nossa recepção pelo WhatsApp com até 2 horas de antecedência.',
    cta: { label: 'Falar com atendente no WhatsApp', whatsapp: true },
  },
  fallback: {
    text: 'Posso encaminhar sua dúvida diretamente para nossa recepção no WhatsApp.',
    cta: { label: 'Falar com atendente no WhatsApp', whatsapp: true },
  },
}

// Palavras-chave que o chatbot reconhece quando o usuário digita algo.
export const KEYWORDS = [
  { key: 'valores', words: ['preço', 'preco', 'valor', 'custa'] },
  { key: 'horarios', words: ['horário', 'horario', 'abre', 'fecha'] },
  { key: 'agendar', words: ['agendar', 'marcar'] },
  { key: 'cancelar', words: ['cancelar', 'remarcar'] },
]
