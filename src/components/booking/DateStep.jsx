// ETAPA 2 — calendário mensal.
// Conceitos: estado local (qual mês está sendo exibido) + estado do pai (data escolhida).
// Regra: guarde estado no componente que realmente precisa dele. O mês exibido só importa aqui,
// então fica aqui. A data escolhida importa para outras etapas, então fica na BookingPage.

import { useState } from 'react'
import { MAX_MONTH_OFFSET, buildMonth } from '../../utils/schedule'
import Icon from '../ui/Icon'

const WEEK_DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export default function DateStep({ selectedDate, onSelectDate }) {
  const [monthOffset, setMonthOffset] = useState(0) // 0 = mês atual, 1 = próximo

  // Dado derivado: o mês é calculado a partir do estado.
  const month = buildMonth(monthOffset)

  const arrowClasses =
    'w-[44px] h-[44px] rounded-full border border-outline-variant bg-surface-container-high text-on-surface inline-flex items-center justify-center hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-outline-variant'

  return (
    <section className="booking-panel p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Mês anterior" disabled={monthOffset === 0} onClick={() => setMonthOffset(monthOffset - 1)} className={arrowClasses}>
          <Icon name="chevron_left" size={20} />
        </button>
        <h2 className="font-headline text-headline-sm text-on-surface">{month.label}</h2>
        <button type="button" aria-label="Próximo mês" disabled={monthOffset === MAX_MONTH_OFFSET} onClick={() => setMonthOffset(monthOffset + 1)} className={arrowClasses}>
          <Icon name="chevron_right" size={20} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-gutter-xs text-center font-label text-label-sm text-on-surface-variant">
        {WEEK_DAYS.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-gutter-xs">
        {/* Cria N células vazias antes do dia 1. Array.from({ length: N }) gera uma lista de tamanho N. */}
        {Array.from({ length: month.leadingBlanks }).map((_, index) => (
          <div key={`blank-${index}`} />
        ))}

        {month.days.map((day) => {
          const isSelected = day.iso === selectedDate
          if (!day.available) {
            return (
            <button key={day.iso} type="button" disabled aria-label={`Dia ${day.day} indisponível`} className="booking-date min-h-[44px] rounded bg-surface-container-high text-on-surface-variant opacity-40 cursor-not-allowed text-label-md tabular-nums">
                {day.day}
              </button>
            )
          }
          return (
            <button
              key={day.iso}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectDate(day.iso)}
              className={`booking-date min-h-[44px] rounded text-label-md tabular-nums transition-colors ${
                isSelected ? 'border border-[#F6DE9E] bg-[#A9822B] text-on-primary font-semibold btn-3d-primary' : 'bg-surface-container-high border border-primary/40 text-on-surface hover:border-primary'
              }`}
            >
              {day.day}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-outline-variant text-label-sm font-label">
        <span className="inline-flex items-center gap-gutter-xs text-on-surface">
          <span className="w-3 h-3 rounded-sm border border-primary bg-surface-container-high" /> Disponível
        </span>
        <span className="inline-flex items-center gap-gutter-xs text-primary">
          <span className="w-3 h-3 rounded-sm bg-primary" /> Selecionado
        </span>
        <span className="inline-flex items-center gap-gutter-xs text-on-surface-variant">
          <span className="w-3 h-3 rounded-sm bg-surface-container-high opacity-40" /> Indisponível (lotado/fechado)
        </span>
      </div>
    </section>
  )
}
