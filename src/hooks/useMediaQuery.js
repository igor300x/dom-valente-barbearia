// HOOK PERSONALIZADO: diz se uma "media query" do CSS está ativa (ex.: tela larga).
// Conceitos: custom hook, useState + useEffect com limpeza.
// Por que usar? O design tem versões desktop e mobile com conteúdos diferentes;
// assim o React desenha SÓ a versão que combina com a tela atual.

import { useEffect, useState } from 'react'

export function useMediaQuery(query) {
  // O valor inicial já vem correto (evita "piscar" a versão errada).
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query)
    const update = () => setMatches(mediaQueryList.matches)
    update()
    mediaQueryList.addEventListener('change', update) // reage quando a janela muda de tamanho
    return () => mediaQueryList.removeEventListener('change', update) // limpeza
  }, [query])

  return matches
}

// Atalho com o mesmo ponto de corte "md" do Tailwind (768px).
export const useIsDesktop = () => useMediaQuery('(min-width: 768px)')
