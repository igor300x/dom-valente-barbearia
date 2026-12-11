# Barbearia Dom Valente — site em React (Vite)

Projeto de estudo: site de barbearia com catálogo, agendamento em 5 etapas, confirmação via WhatsApp e chatbot.
Todo o código tem comentários simples explicando **o que cada trecho faz** e **qual conceito de React ele usa**.

## Como rodar

```bash
npm install     # instala as dependências (só na primeira vez)
npm run dev     # abre o site em http://localhost:5173
npm run build   # gera a versão final na pasta dist
```

## Estrutura de pastas

```
src/
  data/        dados puros (serviços, equipe, FAQ, negócio)
  utils/       funções puras (formatar preço, calendário, link do WhatsApp)
  context/     BookingContext: passa o agendamento de uma página para outra
  hooks/       hooks personalizados (useScrollToTop)
  components/  peças reutilizáveis (ui, layout, catalog, booking, chatbot)
  pages/       uma página por rota (Home, Catálogo, Agendar, Confirmação, Sobre, 404)
  App.jsx      tabela de rotas
  main.jsx     ponto de entrada
```

## Onde ver cada conceito de React

| Conceito | Onde olhar |
| --- | --- |
| Componentes e props | `components/ui/Button.jsx`, `ServiceCard.jsx` |
| `children` e composição | `Button.jsx`, `Layout.jsx` |
| `useState` | `pages/BookingPage.jsx`, `Header.jsx` |
| `useEffect` (com limpeza) | `ServiceModal.jsx`, `hooks/useScrollToTop.js` |
| `useRef` | `chatbot/Chatbot.jsx` |
| Context API | `context/BookingContext.jsx` |
| Hook personalizado | `useBooking`, `useScrollToTop` |
| Listas com `.map()` e `key` | `HomePage.jsx`, `AboutPage.jsx` |
| Renderização condicional | `BookingPage.jsx`, `TimeStep.jsx` |
| Formulário controlado | `booking/ClientStep.jsx` |
| Estado derivado | `BookingPage.jsx` (total, duração), `CatalogPage.jsx` (filtro) |
| Levantar estado (lifting state up) | `booking/*Step.jsx` + `BookingPage.jsx` |
| Rotas (react-router) | `App.jsx`, `Header.jsx` (NavLink), `BookingPage.jsx` (`?service=`) |

## Personalizando

- Telefone, endereço e horários: `src/data/business.js`
- Serviços e preços: `src/data/services.js`
- Cores e fontes: `tailwind.config.js`
