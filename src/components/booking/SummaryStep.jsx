// ETAPA 5 — resumo final e botão de enviar.
// Este componente apenas MOSTRA dados que o pai já calculou (total, duração, nomes).

import { formatDateBR, formatPrice } from '../../utils/format'
import Icon from '../ui/Icon'
import { Button } from '../ui/Button'

// Pequeno componente interno para evitar repetir o par "rótulo + valor" 6 vezes.
function SummaryItem({ label, value, highlight = false }) {
  return (
    <div>
      <dt className="font-label text-label-md text-on-surface-variant">{label}</dt>
      <dd className={highlight ? 'font-headline text-headline-md text-primary tabular-nums' : 'font-title text-title-md text-on-surface'}>{value}</dd>
    </div>
  )
}

export default function SummaryStep({ summary, onEdit, onFinish }) {
  return (
    <section className="booking-panel p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
        <h2 className="font-headline text-headline-sm text-on-surface">Resumo do agendamento</h2>
        <button type="button" onClick={onEdit} className="font-label text-label-md text-primary underline min-h-[44px]">
          Editar agendamento
        </button>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md text-body-md">
        <SummaryItem label="Serviço(s)" value={summary.serviceNames} />
        <SummaryItem label="Profissional" value={summary.barber} />
        <SummaryItem label="Data e Horário" value={`${formatDateBR(summary.date)} às ${summary.time}`} />
        <SummaryItem label="Duração estimada" value={`${summary.minutes} min`} />
        <SummaryItem label="Cliente" value={`${summary.name} (${summary.phone})`} />
        <SummaryItem label="Valor Total" value={formatPrice(summary.total)} highlight />
      </dl>

      <Button variant="whatsapp" onClick={onFinish} className="w-full !min-h-[52px] !px-gutter-md">
        <Icon name="chat" size={22} />
        <span>Finalizar e enviar pelo WhatsApp</span>
      </Button>
    </section>
  )
}
