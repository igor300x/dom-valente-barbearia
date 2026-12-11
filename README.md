# Barbearia Dom Valente

Site responsivo para a Barbearia Dom Valente, com catálogo de serviços, agendamento online e contato direto pelo WhatsApp.

<p align="center">
  <a href="https://dom-valente-barbearia.vercel.app/">
    <strong>Acessar o site publicado</strong>
  </a>
</p>

<p align="center">
  <a href="#sobre-o-projeto">Sobre o projeto</a> |
  <a href="#tecnologias">Tecnologias</a> |
  <a href="#telas">Telas</a> |
  <a href="#como-executar">Como executar</a> |
  <a href="#estrutura">Estrutura</a>
</p>

## Sobre o projeto

A aplicação apresenta a barbearia, seus profissionais e serviços em uma experiência visual inspirada em um lounge clássico, com navegação adaptada para desktop e dispositivos móveis.

Entre os principais recursos:

- Catálogo de cortes, barba e combos, com filtros e detalhes dos serviços.
- Agendamento guiado para escolher serviço, data, horário e informar os dados do cliente.
- Resumo do agendamento e confirmação pelo WhatsApp.
- Chatbot com respostas para dúvidas frequentes.
- Páginas de apresentação da barbearia, da equipe e de informações para contato.

## Tecnologias

- React 18
- React Router 6
- Vite 5
- Tailwind CSS 3
- PostCSS e Autoprefixer
- JavaScript (ES modules)
- Vercel para hospedagem e deploy

## Telas

As imagens abaixo mostram a página inicial em diferentes tamanhos de tela.

<table>
  <tr>
    <th>Desktop</th>
    <th>Mobile</th>
  </tr>
  <tr>
    <td>
      <img src="docs/screenshots/desktop.png" alt="Página inicial da Barbearia Dom Valente em desktop" width="100%" />
    </td>
    <td>
      <img src="docs/screenshots/mobile.png" alt="Página inicial da Barbearia Dom Valente em um celular" width="260" />
    </td>
  </tr>
</table>

## Como executar

É necessário ter Node.js 18 ou superior instalado.

```bash
# Clone o repositório
git clone https://github.com/igor300x/dom-valente-barbearia.git
cd dom-valente-barbearia

# Instale as dependências
npm ci

# Inicie o servidor local
npm run dev
```

O Vite informa no terminal o endereço local, normalmente `http://localhost:5173`.

Para validar ou pré-visualizar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```text
src/
├── components/   Componentes de layout, catálogo, agendamento e chatbot
├── context/      Estado compartilhado do agendamento
├── data/         Informações do negócio, serviços, equipe e FAQ
├── hooks/        Hooks reutilizáveis
├── pages/        Páginas e rotas da aplicação
└── utils/        Formatação, agenda e links de WhatsApp
public/images/    Imagens e favicon
```

## Deploy

O site está publicado em [dom-valente-barbearia.vercel.app](https://dom-valente-barbearia.vercel.app/). As rotas da aplicação são direcionadas ao app pelo arquivo `vercel.json`.

## Criado por

[Igor Jorge](https://github.com/igor300x)
