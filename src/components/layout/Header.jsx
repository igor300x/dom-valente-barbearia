// CABEÇALHO FIXO com navegação. No celular, mostra um botão de menu que abre/fecha a lista de links.

import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../../data/business'
import BrandLogo from '../ui/BrandLogo'
import Icon from '../ui/Icon'
import { ButtonLink } from '../ui/Button'

// Função que devolve as classes de um link conforme ele estar ativo ou não.
// O NavLink do React Router avisa (isActive) quando a URL atual é a do link.
function navLinkClass({ isActive }, isHome) {
  const color = isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
  const activeMarker = isHome && isActive ? 'relative after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:bg-primary after:shadow-[0_0_10px_rgba(201,162,75,0.8)]' : ''
  return `site-nav-link font-label text-label-lg min-h-[44px] inline-flex items-center transition-colors ${color} ${activeMarker}`
}

export default function Header() {
  // useState — conceito central do React: guarda um valor que, ao mudar, redesenha o componente.
  // [valorAtual, funçãoParaAlterar] = useState(valorInicial)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isHome = useLocation().pathname === '/'

  // Alterna entre aberto/fechado. "!isMenuOpen" inverte o valor atual.
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const closeMenu = () => setIsMenuOpen(false)
  const headerClass = isHome
    ? 'home-header relative z-40 w-full border-b border-primary/60 bg-[#030913] md:absolute md:inset-x-0 md:top-0 md:bg-[#030913]/55 md:backdrop-blur-sm'
    : 'sticky top-0 z-40 border-b border-outline-variant bg-surface/95'

  return (
    <header className={headerClass}>
      <div className="mx-auto flex h-[5.5rem] max-w-[1440px] items-center justify-between gap-4 px-[5vw] md:h-[82px]">
        <Link to="/" onClick={closeMenu} aria-label="Ir para a página inicial">
          <BrandLogo variant="header" />
        </Link>

        {/* "hidden md:flex" = escondido no celular, visível a partir de telas médias. */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-gutter-lg md:flex">
          {/* .map() transforma cada item da lista num elemento. "key" ajuda o React a identificar cada item. */}
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end className={(state) => navLinkClass(state, isHome)}>
              {link.label}
            </NavLink>
          ))}
          {/* "#contato" rola até o Footer, que tem id="contato". */}
          <a href="#contato" className="font-label text-label-lg min-h-[44px] inline-flex items-center text-on-surface-variant hover:text-on-surface">
            Contato
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {/* Celular: botão curto "Agendar". Desktop: "Agendar horário" (como no design do Stitch). */}
          <ButtonLink to="/agendar" className={`${isHome ? 'hidden' : 'md:hidden'} header-booking-button`}>
            Agendar
          </ButtonLink>
          <ButtonLink to="/agendar" className="header-booking-button hidden md:inline-flex">
            <Icon name="calendar_month" size={isHome ? 21 : 18} />
            Agendar horário
          </ButtonLink>
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            className={`inline-flex h-[44px] w-[44px] items-center justify-center md:hidden ${isHome ? 'border-0 bg-transparent text-primary' : 'rounded-full border border-outline-variant bg-surface-container text-on-surface'}`}
          >
            {/* Renderização condicional: troca o ícone conforme o estado. */}
            <Icon name={isMenuOpen ? 'close' : 'menu'} size={34} />
          </button>
        </div>
      </div>

      {/* Menu mobile: só existe na tela quando isMenuOpen é verdadeiro ("&&" = "se true, mostre"). */}
      {isMenuOpen && (
        <nav aria-label="Menu mobile" className="md:hidden border-t border-outline-variant bg-surface-container px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end onClick={closeMenu} className={(state) => navLinkClass(state, isHome)}>
              {link.label}
            </NavLink>
          ))}
          <a href="#contato" onClick={closeMenu} className="font-label text-label-lg min-h-[44px] flex items-center text-on-surface-variant">
            Contato
          </a>
        </nav>
      )}
    </header>
  )
}
