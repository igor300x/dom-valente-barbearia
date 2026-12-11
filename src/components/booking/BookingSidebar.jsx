// RESUMO LATERAL (desktop) e BARRA INFERIOR (celular).
// Os dois mostram os mesmos números. Eles recebem tudo pronto por props: não recalculam nada.
// Conceito: UMA fonte de verdade (a BookingPage) e vários lugares que apenas exibem.

import { formatDateBR, formatPrice } from '../../utils/format'

// Aside visível somente em telas grandes ("hidden lg:flex").
export function BookingSidebar({ summary }) {
  const dateTime = summary.date && summary.time ? `${formatDateBR(summary.date)} às ${summary.time}` : summary.date ? formatDateBR(summary.date) : 'A definir'

  return (
    <aside className="booking-summary-panel hidden lg:flex lg:col-span-4 flex-col gap-gutter-md p-gutter-lg sticky top-24">
      <h2 className="font-headline text-headline-sm text-on-surface border-b border-outline-variant pb-gutter-sm">Seu agendamento</h2>
      <div className="flex flex-col gap-gutter-sm text-body-md">
        <div>
          <span className="font-label text-label-sm text-on-surface-variant uppercase">Serviços</span>
          <p className="text-on-surface font-title text-title-md">{summary.serviceNames}</p>
        </div>
        <div>
          <span className="font-label text-label-sm text-on-surface-variant uppercase">Data e Horário</span>
          <p className="text-on-surface tabular-nums">{dateTime}</p>
        </div>
        <div>
          <span className="font-label text-label-sm text-on-surface-variant uppercase">Duração</span>
          <p className="text-on-surface tabular-nums">{summary.minutes} min</p>
        </div>
      </div>
      <div className="pt-gutter-md border-t border-outline-variant flex items-baseline justify-between">
        <span className="font-label text-label-lg text-on-surface">Total</span>
        <span className="font-headline text-headline-md text-primary tabular-nums">{formatPrice(summary.total)}</span>
      </div>
    </aside>
  )
}

// Barra fixa no rodapé, só no celular ("lg:hidden").
export function BookingMobileBar({ total, step, totalSteps }) {
  return (
    <div className="booking-mobile-bar lg:hidden fixed bottom-0 inset-x-0 z-40 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
      <div className="flex flex-col">
        <span className="font-label text-label-sm text-on-surface-variant">Total estimado</span>
        <span className="font-title text-title-lg text-primary tabular-nums">{formatPrice(total)}</span>
      </div>
      <span className="font-label text-label-md text-on-surface">
        Etapa {step}/{totalSteps}
      </span>
    </div>
  )
}
