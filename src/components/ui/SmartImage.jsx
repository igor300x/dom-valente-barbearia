// IMAGEM "INTELIGENTE": tenta várias fontes e, se todas falharem, mostra um quadro elegante no lugar.
// Conceitos: useState (qual tentativa estamos), evento onError, renderização condicional.

import { useEffect, useState } from 'react'
import { getImageSources } from '../../data/images'
import Icon from './Icon'

export default function SmartImage({ src, alt, className = '', eager = false, fallbackIcon = 'image' }) {
  const sources = getImageSources(src)
  const [attempt, setAttempt] = useState(0) // 0 = arquivo local, 1 = link remoto

  // Se a imagem pedida mudar (outra src), recomeça pelas tentativas.
  useEffect(() => setAttempt(0), [src])

  // Acabaram as tentativas: mostra um quadro no mesmo tamanho, sem quebrar o layout.
  if (attempt >= sources.length) {
    return (
      <div role="img" aria-label={alt} className={`${className} image-fallback flex items-center justify-center`}>
        <span className="image-fallback-mark">
          <Icon name={fallbackIcon} size={32} />
        </span>
      </div>
    )
  }

  return (
    <img
      src={sources[attempt]}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer" // alguns servidores de imagem recusam pedidos com "referrer" de localhost
      onError={() => setAttempt(attempt + 1)} // falhou? tenta a próxima fonte
    />
  )
}
