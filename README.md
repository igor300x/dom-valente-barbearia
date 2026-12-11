# Barbearia Dom Valente

Site responsivo para a Barbearia Dom Valente, criado para apresentar os serviços e a equipe, facilitar o agendamento e divulgar as informações de contato.

**Acesse o site:** [dom-valente-barbearia.vercel.app](https://dom-valente-barbearia.vercel.app)

## Prévia

![Página inicial da Barbearia Dom Valente em um computador e em um celular](docs/screenshots/showcase.png)

## Sobre o projeto

A experiência inclui uma página inicial adaptada para desktop e celular, catálogo de cortes e serviços com fotos locais, apresentação da equipe e um fluxo de agendamento em etapas. O site também oferece informações de contato, acesso ao WhatsApp, localização no mapa e um assistente virtual com respostas para dúvidas frequentes.

## Tecnologias

- **React 18** — interface composta por componentes reutilizáveis.
- **Vite 5** — servidor de desenvolvimento e geração da versão de produção.
- **JavaScript (ES modules)** — lógica e dados do projeto.
- **React Router 6** — navegação entre as páginas.
- **Context API e Hooks do React** — estado compartilhado do agendamento e comportamento da interface.
- **Tailwind CSS 3** — estilos utilitários e layout responsivo.
- **PostCSS e Autoprefixer** — processamento e compatibilidade do CSS.
- **Vercel** — hospedagem e publicação do site.

## Funcionalidades

- Página inicial responsiva com chamadas para agendamento e catálogo.
- Catálogo de serviços com categorias, preços, duração e imagens locais.
- Agendamento em cinco etapas, com seleção de serviços, data, horário e dados do cliente.
- Página de confirmação e opção de contato pelo WhatsApp.
- Páginas com informações da barbearia e da equipe.
- Assistente virtual com respostas para perguntas frequentes.
- Links para Instagram, WhatsApp e localização no Google Maps.

## Como executar localmente

Requisitos: Node.js e npm.

```bash
npm install
npm run dev
```

O Vite informa no terminal o endereço local para abrir no navegador, normalmente `http://localhost:5173`.

Para validar e gerar os arquivos de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
src/
  components/   componentes de layout, catálogo, agendamento e assistente
  context/      estado compartilhado do agendamento
  data/         serviços, equipe, negócio e perguntas frequentes
  pages/        páginas e rotas do site
  utils/        formatação, calendário e links de contato
  App.jsx       configuração das rotas
  main.jsx      ponto de entrada do React
public/images/  imagens locais do catálogo e da equipe
docs/screenshots/ capturas de tela e prévia para este README
```

## Personalização

- Dados do negócio e links: `src/data/business.js`
- Serviços e preços: `src/data/services.js`
- Equipe: `src/data/team.js`
- Cores e tema: `tailwind.config.js`
