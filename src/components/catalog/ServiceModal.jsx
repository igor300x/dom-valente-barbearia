// MODAL (janela sobreposta) com os detalhes de um serviço.
// Conceitos: renderização condicional, useEffect com "limpeza" (cleanup) e eventos do teclado.

import { useEffect } from 'react'
import { formatPrice } from '../../utils/format'
import Icon from '../ui/Icon'
import SmartImage from '../ui/SmartImage'
import { ButtonLink } from '../ui/Button'

export default function ServiceModal({ service, onClose }) {
  // Fecha o modal ao apertar a tecla Esc.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    // A função retornada é a "limpeza": roda quando o modal sai da tela.
    // Sem ela, o ouvinte de teclado ficaria ativo para sempre (vazamento de memória).
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // Se nenhum serviço está selecionado, não desenha nada.
  if (!service) return null

  return (
    // Clicar no fundo escuro fecha o modal.
    <div className="service-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-gutter-md" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={onClose}>
      {/* stopPropagation impede que o clique DENTRO do modal "suba" e feche a janela. */}
      <div className="service-modal-card w-full max-w-lg overflow-hidden flex flex-col" onClick={(event) => event.stopPropagation()}>
        <div className="relative h-60">
          <SmartImage src={service.img} alt={service.name} className="w-full h-full object-cover" />
          <button type="button" onClick={onClose} aria-label="Fechar detalhes" className="absolute top-3 right-3 w-[44px] h-[44px] rounded-full bg-surface/90 border border-outline-variant text-on-surface inline-flex items-center justify-center hover:border-primary">
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between gap-gutter-md">
            <h2 id="modal-title" className="font-headline text-headline-md text-on-surface">{service.name}</h2>
            <span className="font-title text-title-lg text-primary tabular-nums">{formatPrice(service.price)}</span>
          </div>
          <p className="font-label text-label-md text-on-surface-variant">Duração estimada: {service.duration} min</p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{service.full}</p>
          <ButtonLink to={`/agendar?service=${service.id}`} className="w-full">
            Agendar este corte
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
