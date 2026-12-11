// HOME — versão MOBILE (telas menores que 768px), igual ao design do Stitch.

import { Link } from 'react-router-dom'
import { IMAGES } from '../../data/business'
import { SERVICES, FEATURED_SERVICE_IDS } from '../../data/services'
import { HIGHLIGHTS, HOW_IT_WORKS } from '../../data/team'
import { formatPrice } from '../../utils/format'
import Icon from '../ui/Icon'
import SmartImage from '../ui/SmartImage'
import { ButtonLink } from '../ui/Button'

export default function HomeMobile() {
  const featuredServices = SERVICES.filter((service) => FEATURED_SERVICE_IDS.includes(service.id))

  return (
    <div className="home-page">
      <section className="home-hero relative flex min-h-[calc(100svh-5.5rem)] items-center overflow-hidden border-b border-outline-variant">
        <div className="absolute inset-0">
          <SmartImage src={IMAGES.hero} alt="Interior Barbearia Dom Valente" eager className="h-full w-full object-cover object-[58%_center]" />
          <div className="home-hero-overlay home-hero-overlay-mobile absolute inset-0" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="home-hero-corner home-hero-corner-mobile" />
        </div>
        <div className="relative w-full px-[5vw] py-12">
          <div className="home-hero-content flex max-w-[600px] flex-col">
            <div className="home-location inline-flex items-center gap-2 self-start rounded-full border border-primary px-4 py-2 shadow-[0_0_12px_rgba(201,162,75,0.24)]">
              <Icon name="location_on" size={20} className="text-primary" />
              <span className="font-label text-sm text-on-surface">Ao lado do Shopping Iguatemi - Faria Lima</span>
            </div>
            <div className="home-copy flex flex-col">
              <div className="home-eyebrow flex items-center gap-3">
                <p className="shrink-0 font-label text-base font-semibold uppercase tracking-wide text-primary">Barbearia Dom Valente</p>
                <span aria-hidden="true" className="h-px w-full bg-gradient-to-r from-primary to-transparent" />
              </div>
              <h1 className="home-headline font-display text-[clamp(2.8rem,11vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.025em] text-on-surface">
                <span className="block">Estilo é a sua</span>
                <span className="block text-primary">assinatura.</span>
              </h1>
              <p className="home-description font-body text-[clamp(1rem,4vw,1.25rem)] leading-relaxed text-on-surface-variant">
                Agende seu horário em menos de 1 minuto. Precisão no corte, atendimento pontual e ambiente reservado no coração do Jardim Paulistano.
              </p>
            </div>
            <div className="home-actions flex max-w-[330px] flex-col items-start">
              <ButtonLink to="/agendar" className="home-action-button home-action-primary">
                <Icon name="calendar_month" size={20} />
                <span>Agendar agora</span>
                <Icon name="arrow_forward" size={25} />
              </ButtonLink>
              <ButtonLink to="/cortes" variant="secondary" className="home-action-button home-action-secondary">
                <span>Ver cortes</span>
                <Icon name="play_arrow" size={14} className="text-primary" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="px-gutter-md py-12 border-b border-outline-variant flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-primary uppercase">Sobre nós</span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface">Tradição com discrição.</h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Ao lado do Shopping Iguatemi, unimos técnicas clássicas de tesoura e navalha a um lounge reservado e atendimento sem espera.
          </p>
        </div>
        <SmartImage src={IMAGES.lounge} alt="Lounge Dom Valente" className="w-full h-48 object-cover rounded-md border border-outline-variant img-3d-frame" />
        <div className="grid grid-cols-1 gap-gutter-sm">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="p-gutter-md rounded-md bg-surface-container border border-outline-variant flex items-center gap-gutter-md">
              <Icon name={item.icon} size={24} className="text-primary" />
              <div>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-gutter-md py-12 bg-surface-container-low border-b border-outline-variant flex flex-col gap-gutter-lg">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-headline-lg-mobile text-on-surface">Destaques</h2>
          <Link to="/cortes" className="font-label text-label-md text-primary min-h-[44px] inline-flex items-center">
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-gutter-sm">
          {featuredServices.map((service) => (
            <Link key={service.id} to={`/agendar?service=${service.id}`} className="group p-gutter-sm rounded-md bg-surface-container border border-outline-variant flex flex-col gap-gutter-xs">
              <div className="overflow-hidden rounded">
                <SmartImage src={service.img} alt={service.name} className="service-photo-hover w-full h-28 object-cover" />
              </div>
              <p className="font-title text-label-lg text-on-surface">{service.name}</p>
              <p className="font-label text-label-md text-primary tabular-nums">
                {formatPrice(service.price)} · {service.duration}m
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-gutter-md py-12 border-b border-outline-variant flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-lg-mobile text-on-surface">Como funciona</h2>
        <div className="flex flex-col gap-gutter-sm">
          {HOW_IT_WORKS.map((step) => (
            <div key={step.title} className="p-gutter-md rounded-md bg-surface-container border border-outline-variant flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded bg-surface-container-high text-primary flex items-center justify-center shrink-0">
                <Icon name={step.icon} size={20} />
              </span>
              <div>
                <p className="font-title text-title-md text-on-surface">{step.title}</p>
                <p className="font-body text-body-md text-on-surface-variant">{step.mobileText}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
