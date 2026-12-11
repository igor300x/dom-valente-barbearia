// COMPONENTE RAIZ — define quais páginas existem e qual URL mostra cada uma.
// Componente = função que devolve JSX (a "tela" ou um pedaço dela). O nome começa com maiúscula.

import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import BookingPage from './pages/BookingPage'
import ConfirmationPage from './pages/ConfirmationPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      {/* Rota "pai" com Layout: Header, Footer e Chatbot aparecem em TODAS as páginas filhas.
          O Layout usa <Outlet /> para mostrar a página filha no meio. */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cortes" element={<CatalogPage />} />
        <Route path="/agendar" element={<BookingPage />} />
        <Route path="/confirmacao" element={<ConfirmationPage />} />
        <Route path="/sobre" element={<AboutPage />} />
        {/* "*" captura qualquer URL que não existe. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
