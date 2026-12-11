// BOTÃO REUTILIZÁVEL com variações visuais (primary, secondary, whatsapp).
// Conceito: COMPOSIÇÃO — um componente genérico evita copiar e colar as mesmas classes em 30 lugares.
// Se o design do botão mudar, você altera só aqui.

import { Link } from 'react-router-dom'

// Classes comuns a todos os botões.
const BASE =
  'inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-md py-gutter-sm font-label text-label-lg font-bold transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE6A3] focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed'

// Classes específicas de cada variação. Objeto usado como "dicionário": variants['primary'].
const VARIANTS = {
  primary:
    'rounded-full border border-[#F6DE9E] bg-[#A9822B] text-on-primary btn-3d-primary btn-site-primary disabled:bg-surface-container-high disabled:text-on-surface-variant disabled:opacity-50 disabled:shadow-none',
  secondary:
    'rounded-full border border-[#F6DE9E] bg-[#A9822B] text-on-primary btn-3d-secondary disabled:opacity-50 disabled:shadow-none',
  outline:
    'rounded-full border border-[#F6DE9E] bg-[#A9822B] text-on-primary btn-3d-secondary disabled:opacity-50 disabled:shadow-none',
  whatsapp: 'rounded-full border border-[#9AF5B4] bg-whatsapp text-on-whatsapp btn-3d-whatsapp',
}

// Monta a string final de classes a partir da variação escolhida.
function buildClasses(variant, className) {
  return `${BASE} ${VARIANTS[variant]} ${className}`
}

// <Button> = <button> de verdade (para ações: clicar, enviar formulário...).
export function Button({ variant = 'primary', className = '', children, ...rest }) {
  // "...rest" repassa todas as outras props (onClick, disabled, type...) direto para o <button>.
  return (
    <button type="button" className={buildClasses(variant, className)} {...rest}>
      {children}
    </button>
  )
}

// <ButtonLink> = link que parece botão. Usa <Link> para navegar sem recarregar a página.
export function ButtonLink({ to, variant = 'primary', className = '', children, ...rest }) {
  return (
    <Link to={to} className={buildClasses(variant, className)} {...rest}>
      {children}
    </Link>
  )
}

// <ExternalButtonLink> = link para fora do site (WhatsApp, Instagram...). Abre em nova aba.
export function ExternalButtonLink({ href, variant = 'primary', className = '', children, ...rest }) {
  return (
    // rel="noopener noreferrer" é uma boa prática de segurança ao abrir links externos.
    <a href={href} target="_blank" rel="noopener noreferrer" className={buildClasses(variant, className)} {...rest}>
      {children}
    </a>
  )
}
