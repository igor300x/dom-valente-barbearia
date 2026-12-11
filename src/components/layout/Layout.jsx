// LAYOUT — a "moldura" comum a todas as páginas: Header no topo, Footer embaixo e Chatbot flutuante.
// Conceito: <Outlet /> do React Router é o "buraco" onde a página da rota atual aparece.

import { Outlet } from 'react-router-dom'
import { useScrollToTop } from '../../hooks/useScrollToTop'
import Header from './Header'
import Footer from './Footer'
import Chatbot from '../chatbot/Chatbot'

export default function Layout() {
  useScrollToTop() // sobe a página ao trocar de rota

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {/* flex-1 faz o conteúdo ocupar o espaço livre, empurrando o Footer para baixo. */}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
