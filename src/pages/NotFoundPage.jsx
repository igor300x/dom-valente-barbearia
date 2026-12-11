// PÁGINA 404 — aparece para qualquer endereço que não existe (rota "*" no App.jsx).

import { ButtonLink } from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="site-page max-w-xl mx-auto px-gutter-md py-gutter-xl text-center flex flex-col items-center gap-gutter-md">
      <span className="font-headline text-display-lg text-primary">404</span>
      <h1 className="font-headline text-headline-lg-mobile text-on-surface">Página não encontrada</h1>
      <p className="font-body text-body-md text-on-surface-variant">O endereço que você tentou abrir não existe.</p>
      <ButtonLink to="/">Voltar ao início</ButtonLink>
    </div>
  )
}
