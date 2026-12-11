// PÁGINA DE CONFIRMAÇÃO — mostra o resumo e abre o WhatsApp.
// Conceitos: Context (useBooking), useEffect com limpeza (abre o WhatsApp após alguns segundos),
// renderização condicional (sem agendamento = aviso).

import { useEffect } from 'react'
import { useBooking } from '../context/BookingContext'
import { buildBookingWhatsAppLink } from '../utils/whatsapp'
import { formatDateBR, formatPrice } from '../utils/format'
import { ButtonLink, ExternalButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'

const AUTO_OPEN_DELAY_MS = 2500 // tempo antes de abrir o WhatsApp sozinho

export default function ConfirmationPage() {
  const { lastBooking } = useBooking()

  // useEffect: depois que a tela aparece, agenda a abertura automática do WhatsApp.
  // A função de retorno cancela o agendamento se o usuário sair da página antes (limpeza).
  useEffect(() => {
    if (lastBooking === null) return
    const timerId = setTimeout(() => window.open(buildBookingWhatsAppLink(lastBooking), '_blank', 'noopener'), AUTO_OPEN_DELAY_MS)
    return () => clearTimeout(timerId)
  }, [lastBooking])

  // "Guard clause": trata o caso especial primeiro e sai cedo.
  if (lastBooking === null) {
    return (
      <div className="site-page max-w-xl mx-auto px-gutter-md py-16 text-center flex flex-col items-center gap-gutter-md">
        <Icon name="event_busy" size={40} className="text-primary" />
        <h1 className="font-headline text-headline-lg-mobile text-on-surface">Nenhum agendamento encontrado</h1>
        <p className="font-body text-body-md text-on-surface-variant">Faça um novo agendamento para ver o resumo aqui.</p>
        <ButtonLink to="/agendar">Agendar horário</ButtonLink>
      </div>
    )
  }

  const whatsappLink = buildBookingWhatsAppLink(lastBooking)
  const dateTime = `${formatDateBR(lastBooking.date)} · ${lastBooking.time}`

  return (
    <div className="site-page py-10 md:py-24 flex items-center justify-center">
      <div className="max-w-xl w-full mx-auto px-gutter-md md:px-gutter-lg">
        <div className="confirmation-card p-gutter-lg md:p-gutter-xl flex flex-col items-center text-center gap-gutter-md md:gap-gutter-lg">
          <span className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-whatsapp/20 border border-whatsapp flex items-center justify-center text-whatsapp">
            <Icon name="check_circle" size={36} />
          </span>

          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface text-balance">Quase lá! Estamos abrindo o WhatsApp para confirmar seu horário</h1>
            <p className="hidden md:block font-body text-body-md text-on-surface-variant">Caso o redirecionamento automático não ocorra em alguns segundos, toque no botão abaixo.</p>
          </div>

          <dl className="w-full p-gutter-md rounded bg-surface border border-outline-variant text-left flex flex-col gap-gutter-sm">
            <Row label="Serviço" value={lastBooking.serviceNames} />
            <Row label="Data e Horário" value={dateTime} />
            <Row label="Cliente" value={lastBooking.name} />
            <div className="flex items-center justify-between pt-gutter-xs border-t border-outline-variant">
              <dt className="font-label text-label-lg text-on-surface">Valor</dt>
              <dd className="font-headline text-headline-sm text-primary tabular-nums">{formatPrice(lastBooking.total)}</dd>
            </div>
          </dl>

          <div className="w-full flex flex-col gap-gutter-sm">
            <ExternalButtonLink href={whatsappLink} variant="whatsapp" className="w-full !min-h-[52px] !px-gutter-md">
              <Icon name="chat" size={22} />
              <span>Abrir WhatsApp</span>
            </ExternalButtonLink>
            <ButtonLink to="/" variant="outline" className="!border-0 !bg-transparent !shadow-none !text-primary !min-h-[44px] !text-label-md hover:underline">
              Voltar para a página inicial
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  )
}

// Linha "rótulo — valor" repetida no resumo.
function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-gutter-md">
      <dt className="font-label text-label-md text-on-surface-variant">{label}</dt>
      <dd className="font-title text-title-md text-on-surface text-right tabular-nums">{value}</dd>
    </div>
  )
}
