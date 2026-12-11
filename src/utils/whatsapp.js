// Gera links do WhatsApp (wa.me). Centralizar isso evita repetir o número em vários arquivos.
import { BUSINESS } from '../data/business'
import { formatDateBR, formatPrice } from './format'

// Link simples para abrir uma conversa, sem mensagem pronta.
export function buildWhatsAppLink() {
  return `https://wa.me/${BUSINESS.whatsappNumber}`
}

// Link com a mensagem de agendamento já escrita.
export function buildBookingWhatsAppLink(booking) {
  const message = [
    `Olá! Gostaria de agendar na Barbearia ${BUSINESS.name}:`,
    `✂️ Serviço: ${booking.serviceNames}`,
    `📅 Data: ${formatDateBR(booking.date)}`,
    `⏰ Horário: ${booking.time}`,
    `💰 Valor: ${formatPrice(booking.total)}`,
    `👤 Nome: ${booking.name}`,
    `💈 Profissional: ${booking.barber}`,
    `Observação: ${booking.notes || 'Nenhuma'}`,
  ].join('\n')

  // encodeURIComponent troca espaços e acentos por códigos seguros para uso em URL.
  return `${buildWhatsAppLink()}?text=${encodeURIComponent(message)}`
}
