// CONTEXT API — conceito do React para compartilhar dados entre componentes distantes
// sem precisar passar "props" por todos os níveis (esse problema se chama "prop drilling").
//
// Problema que resolvemos aqui: a página de Agendamento precisa entregar o resumo
// do pedido para a página de Confirmação. Como são páginas diferentes, usamos um Context.
// (No site original isso era feito com sessionStorage; no React o jeito idiomático é Context.)

import { createContext, useContext, useState } from 'react'

// 1) Cria o "canal" de dados. O valor padrão (null) só é usado se esquecermos o Provider.
const BookingContext = createContext(null)

// 2) O Provider "envolve" o app e fornece os dados para quem estiver dentro dele.
//    "children" é tudo que for colocado dentro da tag <BookingProvider>...</BookingProvider>.
export function BookingProvider({ children }) {
  // useState guarda o último agendamento finalizado. null = ainda não existe nenhum.
  const [lastBooking, setLastBooking] = useState(null)

  // "value" é o que os componentes consumidores conseguem ler.
  const value = { lastBooking, setLastBooking }

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

// 3) Hook personalizado: facilita o uso do contexto e protege contra uso fora do Provider.
//    Hooks personalizados sempre começam com "use".
export function useBooking() {
  const context = useContext(BookingContext) // lê o valor do Provider mais próximo
  if (context === null) {
    throw new Error('useBooking precisa ser usado dentro de <BookingProvider>')
  }
  return context
}
