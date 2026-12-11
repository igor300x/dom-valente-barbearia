// ETAPA 3 — escolher o horário do dia selecionado.
// Conceito: renderização condicional com "estado vazio" (empty state) quando não há horários.

import { findNextFreeDate, getSlotsForDate } from '../../utils/schedule'
import { formatDateBR } from '../../utils/format'
import Icon from '../ui/Icon'
import { Button } from '../ui/Button'

export default function TimeStep({ date, selectedTime, onSelectTime, onSelectDate }) {
  const periods = getSlotsForDate(date) // dado derivado da data escolhida
  const nextFreeDate = findNextFreeDate(date)

  // Estado vazio: dia lotado.
  if (periods.length === 0) {
    return (
      <section className="booking-panel p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
        <Icon name="event_busy" size={36} className="text-primary" />
        <h2 className="font-headline text-headline-sm text-on-surface">Sem horários disponíveis neste dia</h2>
        <p className="font-body text-body-md text-on-surface-variant">Todos os horários foram reservados. Que tal o próximo dia livre?</p>
        {nextFreeDate && <Button onClick={() => onSelectDate(nextFreeDate)}>Ir para o próximo dia livre ({formatDateBR(nextFreeDate).slice(0, 5)})</Button>}
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-gutter-lg">
      <p className="font-body text-body-md text-on-surface-variant">Horários para {formatDateBR(date)}:</p>
      {periods.map((period) => (
        <div key={period.name} className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-surface">{period.name}</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-gutter-sm">
            {period.slots.map((slot) =>
              slot.free ? (
                <button
                  key={slot.time}
                  type="button"
                  aria-pressed={slot.time === selectedTime}
                  onClick={() => onSelectTime(slot.time)}
                  className={`booking-slot min-h-[44px] rounded font-label text-label-md font-semibold tabular-nums transition-colors ${
                    slot.time === selectedTime ? 'border border-[#F6DE9E] bg-[#A9822B] text-on-primary font-semibold btn-3d-primary' : 'bg-surface-container border border-primary/30 text-on-surface hover:border-primary hover:bg-primary/10'
                  }`}
                >
                  {slot.time}
                </button>
              ) : (
                <button key={slot.time} type="button" disabled className="booking-slot min-h-[44px] rounded bg-surface-container border border-outline-variant text-on-surface-variant opacity-40 line-through cursor-not-allowed font-label text-label-md tabular-nums">
                  {slot.time}
                </button>
              ),
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
