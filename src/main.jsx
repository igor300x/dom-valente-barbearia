// PONTO DE ENTRADA — é o primeiro arquivo JavaScript executado (carregado pelo index.html).

import { StrictMode } from 'react' // modo que ajuda a achar erros durante o desenvolvimento
import { createRoot } from 'react-dom/client' // liga o React ao HTML
import { BrowserRouter } from 'react-router-dom' // habilita rotas (/cortes, /agendar...) sem recarregar a página
import App from './App'
import { BookingProvider } from './context/BookingContext'
import './index.css' // importa o Tailwind e nossos estilos globais

// Encontra a <div id="root"> do index.html e manda o React desenhar o app dentro dela.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Ordem importa: o Router e o Provider envolvem o App para que todos os componentes os acessem. */}
    <BrowserRouter>
      <BookingProvider>
        <App />
      </BookingProvider>
    </BrowserRouter>
  </StrictMode>,
)
