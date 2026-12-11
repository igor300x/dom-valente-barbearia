// RODAPÉ — presente em todas as páginas (por estar dentro do Layout).
// Todos os textos vêm do arquivo data/business.js: nada de número de telefone "solto" no JSX.

import { Link } from 'react-router-dom'
import { BUSINESS } from '../../data/business'
import { buildWhatsAppLink } from '../../utils/whatsapp'
import BrandLogo from '../ui/BrandLogo'
import Icon from '../ui/Icon'
import { useIsDesktop } from '../../hooks/useMediaQuery'
import { ButtonLink, ExternalButtonLink } from '../ui/Button'

// Rodapé simplificado do design mobile.
function FooterMobile({ year }) {
  return (
    <footer id="contato" className="site-footer px-gutter-md py-12 border-t border-outline-variant flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <Link to="/" aria-label="Ir para a página inicial" className="inline-flex w-fit">
          <BrandLogo />
        </Link>
        <p className="font-body text-body-md text-on-surface-variant italic">&quot;{BUSINESS.slogan}&quot;</p>
      </div>
      <div className="flex flex-col gap-gutter-xs text-body-md text-on-surface-variant">
        <p>Av. Brig. Faria Lima, 2232 — Jardim Paulistano, SP</p>
        <p>Seg a Sex: 09h–21h · Sáb: 09h–19h</p>
      </div>
      <div className="flex flex-col items-start gap-gutter-md">
        <ExternalButtonLink href={buildWhatsAppLink()} variant="whatsapp" className="!border-0 !w-fit !min-h-[48px] !px-gutter-sm">
          <Icon name="chat" size={18} /> {BUSINESS.whatsappLabel}
        </ExternalButtonLink>
        <ExternalButtonLink
          href="https://instagram.com"
          variant="outline"
          className="!w-fit !border-0 !bg-[rgba(33,39,48,0.72)] !bg-none !shadow-none !text-primary !min-h-[48px] !px-gutter-sm"
        >
          <Icon name="photo_camera" size={18} />
          <span>{BUSINESS.instagram}</span>
        </ExternalButtonLink>
        <ButtonLink
          to="/sobre"
          variant="secondary"
          className="!border-[#d5a33f] !bg-[rgba(5,15,29,0.5)] !bg-none !text-white !shadow-none"
        >
          Sobre nós
        </ButtonLink>
      </div>
      <p className="font-body text-label-sm text-on-surface-variant">© {year} Barbearia {BUSINESS.name}.</p>
    </footer>
  )
}

export default function Footer() {
  const year = new Date().getFullYear() // o ano do copyright se atualiza sozinho
  const isDesktop = useIsDesktop()
  if (!isDesktop) return <FooterMobile year={year} />

  return (
    // id="contato" é o alvo do link "Contato" do menu.
    <footer id="contato" className="site-footer border-t border-outline-variant py-16">
      <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-4 flex flex-col gap-gutter-md">
          <BrandLogo />
          <p className="font-body text-body-md text-on-surface-variant italic">&quot;{BUSINESS.slogan}&quot;</p>
          <div className="flex flex-col items-start gap-gutter-md pt-gutter-xs">
            <ExternalButtonLink href={buildWhatsAppLink()} variant="whatsapp" className="!border-0 !w-fit !min-h-[48px] !px-gutter-sm">
              <Icon name="chat" size={18} />
              <span>{BUSINESS.whatsappLabel}</span>
            </ExternalButtonLink>
            <ExternalButtonLink
              href="https://instagram.com"
              variant="outline"
              className="!w-fit !border-0 !bg-[rgba(33,39,48,0.72)] !bg-none !shadow-none !text-primary !min-h-[48px] !px-gutter-sm"
            >
              <Icon name="photo_camera" size={18} />
              <span>{BUSINESS.instagram}</span>
            </ExternalButtonLink>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-surface">Endereço e Horários</h3>
          <p className="font-body text-body-md text-on-surface-variant">
            {BUSINESS.addressLine1}
            <br />
            {BUSINESS.addressLine2}
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            {BUSINESS.hours.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs min-h-[44px] text-label-md font-label text-primary hover:underline"
            >
              <Icon name="map" size={18} />
              <span>Ver no mapa</span>
            </a>
            <ButtonLink
              to="/sobre"
              variant="secondary"
              className="!border-[#d5a33f] !bg-[rgba(5,15,29,0.5)] !bg-none !text-white !shadow-none"
            >
              Sobre nós
            </ButtonLink>
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="footer-map-card rounded-md border border-outline-variant bg-surface-container p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface">Jardim Paulistano · Faria Lima</span>
              <span className="font-label text-label-sm text-primary">Valet no local</span>
            </div>
            <div className="h-28 rounded bg-surface-container-high border border-outline-variant flex items-center justify-center">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface border border-primary text-on-surface hover:border-primary"
              >
                <Icon name="location_on" size={18} className="text-primary" />
                <span className="font-label text-label-sm">Dom Valente · Iguatemi</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-gutter-lg mt-12 pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <p className="font-body text-label-md text-on-surface-variant">© {year} Barbearia {BUSINESS.name}. Todos os direitos reservados.</p>
        <p className="font-body text-label-md text-on-surface-variant">{BUSINESS.slogan}</p>
      </div>
    </footer>
  )
}
