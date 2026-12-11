// CARD DE SERVIÇO — usado no Catálogo (variant "catalog") e nos destaques da Home (variant "featured").
// Conceito: um componente, vários usos. A prop "variant" escolhe o visual; "onOpenDetails" é opcional.

import { formatPrice } from '../../utils/format'
import { ButtonLink } from '../ui/Button'
import SmartImage from '../ui/SmartImage'

export default function ServiceCard({ service, onOpenDetails, variant = 'catalog' }) {
  const isFeatured = variant === 'featured'
  const isClickable = Boolean(onOpenDetails)

  // Cada variante muda só o que é diferente no design do Stitch.
  const titleClass = isFeatured ? 'text-title-lg' : 'text-title-md'
  const imageClass = isFeatured ? 'h-44' : 'h-36 md:h-44'
  const subtitle = isFeatured ? `${service.duration} min · ${service.tag}` : `${service.duration} min`
  const description = isFeatured ? service.highlight : service.short

  return (
    <article className="site-surface-card site-service-card flex flex-col justify-between gap-gutter-md p-gutter-md h-full">
      <div className={`group flex flex-col ${isFeatured ? 'gap-gutter-md' : 'gap-gutter-sm'} ${isClickable ? 'cursor-pointer' : ''}`} onClick={isClickable ? () => onOpenDetails(service) : undefined}>
        <div className={`overflow-hidden rounded ${imageClass}`}>
          <SmartImage
            src={service.img}
            alt={service.name}
            fallbackIcon="content_cut"
            className="service-photo-hover w-full h-full object-cover"
          />
        </div>
        <header className="flex flex-col gap-gutter-xs">
          <div className="flex items-baseline justify-between gap-gutter-xs">
            <h3 className={`font-title ${titleClass} text-on-surface`}>{service.name}</h3>
            <span className="font-title text-title-md text-primary tabular-nums">{formatPrice(service.price)}</span>
          </div>
          <p className="font-label text-label-md text-on-surface-variant">{subtitle}</p>
        </header>
        <p className="font-body text-body-md text-on-surface-variant">{description}</p>
      </div>

      {/* "?service=id" é um parâmetro de URL: a página de agendamento lê e já seleciona o serviço. */}
      <ButtonLink to={`/agendar?service=${service.id}`} className="w-full">
        Agendar este corte
      </ButtonLink>
    </article>
  )
}
