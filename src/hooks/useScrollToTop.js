// HOOK PERSONALIZADO — conceito: extrair lógica reutilizável para uma função que começa com "use".
// useEffect — conceito: executar um "efeito colateral" (algo fora da renderização) quando algo muda.
//
// Problema que resolve: ao navegar entre páginas num SPA, o navegador mantém a rolagem
// onde estava. Este hook sobe a página para o topo a cada troca de rota.

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useScrollToTop() {
  // useLocation devolve a rota atual (ex.: "/cortes"). Muda quando o usuário navega.
  const { pathname } = useLocation()

  // O efeito roda depois da renderização, toda vez que "pathname" mudar.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname]) // lista de dependências: só re-executa se pathname mudar
}
