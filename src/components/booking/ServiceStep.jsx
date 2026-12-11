// ETAPA 1 — escolher um ou mais serviços.
// Conceito: "levantar o estado" (lifting state up). Quem guarda a seleção é a BookingPage (pai);
// este componente só mostra e avisa o pai quando o usuário clica (onToggle).

import { SERVICES } from '../../data/services'
import { formatPrice } from '../../utils/format'
import Icon from '../ui/Icon'

export default function ServiceStep({ selectedIds, onToggle }) {
  return (
    <section className="flex flex-col gap-gutter-md">
      <p className="font-body text-body-md text-on-surface-variant">Você pode selecionar um ou mais serviços. O valor total é atualizado automaticamente.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        {SERVICES.map((service) => {
          const isSelected = selectedIds.includes(service.id)
          return (
            <button
              key={service.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggle(service.id)}
              className={`booking-option text-left p-gutter-md rounded-md bg-surface-container flex items-center justify-between gap-gutter-sm transition-colors ${
                isSelected ? 'border-2 border-[#F6DE9E] bg-primary/10 shadow-[0_0_18px_rgba(201,162,75,0.22)]' : 'border border-primary/30 hover:border-primary hover:bg-primary/5'
              }`}
            >
              <div>
                <p className="font-title text-title-md text-on-surface">{service.name}</p>
                <p className="font-label text-label-md text-on-surface-variant tabular-nums">
                  {service.duration} min · {formatPrice(service.price)}
                </p>
              </div>
              <Icon name={isSelected ? 'check_circle' : 'radio_button_unchecked'} size={22} className={isSelected ? 'text-primary' : 'text-on-surface-variant'} />
            </button>
          )
        })}
      </div>
    </section>
  )
}
