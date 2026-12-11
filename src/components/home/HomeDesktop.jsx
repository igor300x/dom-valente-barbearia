// HOME — versão DESKTOP (telas a partir de 768px), igual ao design do Stitch.

import { Link } from 'react-router-dom'
import { BUSINESS, IMAGES } from '../../data/business'
import { SERVICES, FEATURED_SERVICE_IDS } from '../../data/services'
import { HIGHLIGHTS, HOW_IT_WORKS } from '../../data/team'
import Icon from '../ui/Icon'
import SmartImage from '../ui/SmartImage'
import { ButtonLink } from '../ui/Button'
import ServiceCard from '../catalog/ServiceCard'

export default function HomeDesktop() {
  const featuredServices = SERVICES.filter((service) => FEATURED_SERVICE_IDS.includes(service.id))

  return (
    <div className="home-page">
      <section className="home-hero relative flex min-h-[100svh] items-center overflow-hidden border-b border-outline-variant">
        <div className="absolute inset-0">
          <SmartImage src={IMAGES.hero} alt="Interior sofisticado da Barbearia Dom Valente" eager className="h-full w-full object-cover object-center" />
          <div className="home-hero-overlay absolute inset-0" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="home-hero-corner home-hero-corner-top" />
          <span className="home-hero-corner home-hero-corner-bottom" />
        </div>
        <div className="relative mx-auto w-full max-w-[1440px] -translate-y-16 px-[5vw] pb-10 pt-28 md:pt-32">
          <div className="home-hero-content flex max-w-[760px] flex-col">
            <div className="home-location inline-flex items-center gap-2 self-start rounded-full border border-[#d6ae5b]/50 bg-[#07101e]/70 px-4 py-2">
              <Icon name="location_on" size={19} className="text-primary" />
              <span className="font-label text-label-md text-on-surface">Ao lado do Shopping Iguatemi - Faria Lima</span>
            </div>
            <div className="home-copy flex flex-col">
              <div className="home-eyebrow flex items-center gap-4">
                <p className="shrink-0 font-label text-lg font-semibold uppercase tracking-wide text-primary">Barbearia {BUSINESS.name}</p>
                <span aria-hidden="true" className="h-px w-full max-w-52 bg-gradient-to-r from-primary/80 to-transparent" />
              </div>
              <h1 className="home-headline font-display text-[clamp(4.5rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.025em] text-on-surface">
                <span className="block">Estilo é a sua</span>
                <span className="block text-primary">assinatura.</span>
              </h1>
              <p className="home-description max-w-[700px] font-body text-[clamp(1rem,1.4vw,1.25rem)] leading-relaxed text-on-surface-variant">
                Agende seu horário em menos de 1 minuto. Precisão no corte, atendimento pontual e ambiente reservado no coração do Jardim Paulistano.
              </p>
            </div>
            <div className="home-actions flex flex-wrap items-center">
              <ButtonLink to="/agendar" className="home-action-button home-action-primary">
                <Icon name="calendar_month" size={21} />
                <span>Agendar agora</span>
                <Icon name="arrow_forward" size={26} />
              </ButtonLink>
              <ButtonLink to="/cortes" variant="secondary" className="home-action-button home-action-secondary">
                Ver cortes
                <Icon name="play_arrow" size={16} className="text-primary" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE NÓS */}
      <section className="py-24 border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">Sobre nós</span>
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">Tradição masculina com discrição contemporânea.</h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Nascida para homens que valorizam o próprio tempo e a própria imagem, a Dom Valente une técnicas clássicas de tesoura e navalha a um lounge reservado ao lado do Shopping Iguatemi.
                Aqui, cada atendimento começa no horário exato e termina com acabamento impecável.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title} className="p-gutter-md rounded-md bg-surface-container border border-outline-variant flex flex-col gap-gutter-xs">
                  <Icon name={item.icon} size={24} className="text-primary" />
                  <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{item.text}</p>
                </div>
              ))}
            </div>
            <div>
              <ButtonLinkText to="/sobre">Conhecer nossa história e equipe</ButtonLinkText>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container">
              <SmartImage src={IMAGES.lounge} alt="Lounge exclusivo da Barbearia Dom Valente" className="w-full h-[380px] object-cover img-3d-frame" />
            </div>
          </div>
        </div>
      </section>

      {/* CORTES EM DESTAQUE */}
      <section className="py-24 border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-row items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">Menu de serviços</span>
              <h2 className="font-headline text-headline-lg text-on-surface">Cortes em destaque</h2>
            </div>
            <ButtonLink to="/cortes" variant="outline" className="!rounded !py-gutter-sm">
              <span>Ver todos os cortes</span>
              <Icon name="arrow_forward" size={18} />
            </ButtonLink>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="py-24 border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-xl">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Sem burocracia</span>
            <h2 className="font-headline text-headline-lg text-on-surface">Como funciona</h2>
          </div>
          <div className="grid grid-cols-3 gap-gutter-lg">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.title} className="p-gutter-lg rounded-md bg-surface-container border border-outline-variant flex flex-col gap-gutter-md">
                <span className="w-12 h-12 rounded bg-surface-container-high border border-primary/40 flex items-center justify-center text-primary">
                  <Icon name={step.icon} size={24} />
                </span>
                <h3 className="font-title text-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="py-24 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-row items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-xl">
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">Pronto para reservar seu horário?</h2>
            <p className="font-body text-body-lg text-on-surface-variant">Garanta atendimento pontual hoje mesmo na Dom Valente.</p>
          </div>
          <ButtonLink to="/agendar" className="!min-h-[48px] !px-gutter-md">
            <Icon name="calendar_month" size={20} />
            <span>Agendar horário</span>
          </ButtonLink>
        </div>
      </section>
    </div>
  )
}

// Link de texto com seta (usado só aqui, por isso fica no mesmo arquivo).
function ButtonLinkText({ to, children }) {
  return (
    <Link to={to} className="inline-flex items-center gap-gutter-xs min-h-[44px] text-label-lg font-label text-primary hover:underline">
      <span>{children}</span>
      <Icon name="arrow_forward" size={18} />
    </Link>
  )
}
