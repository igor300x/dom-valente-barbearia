// PÁGINA SOBRE NÓS — versões desktop e mobile do design do Stitch.
// Conceitos: listas com .map() + key, custom hook (useIsDesktop) e renderização condicional.

import { TEAM, TESTIMONIALS } from '../data/team'
import { useIsDesktop } from '../hooks/useMediaQuery'
import SmartImage from '../components/ui/SmartImage'
import { ButtonLink } from '../components/ui/Button'

function AboutStory() {
  return (
    <section className="about-story-section border-b border-outline-variant py-10 md:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-gutter-lg px-gutter-md md:px-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md lg:col-span-5">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">Nossa história</span>
          <h1 className="font-headline text-[clamp(2.4rem,4vw,3.6rem)] leading-tight text-on-surface">Estilo é a sua assinatura.</h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty md:text-body-lg">
            Fundada em 2019 no Jardim Paulistano, a Barbearia Dom Valente nasceu com o propósito de resgatar a barbearia clássica em um formato contemporâneo, silencioso e pontual. Ao lado do
            Shopping Iguatemi, oferecemos um refúgio discreto entre reuniões e compromissos.
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Nossa missão é simples: entregar cortes com caimento duradouro, toalha quente de verdade e respeito absoluto ao seu horário.
          </p>
          <ButtonLink to="/agendar" className="about-story-cta">
            Agendar horário
          </ButtonLink>
        </div>
        <figure className="about-story-figure lg:col-span-7">
          <SmartImage
            src="/images/about-story.jpg"
            alt="Interior acolhedor da Barbearia Dom Valente, com cadeiras de barbeiro e estações de atendimento"
            eager
            fallbackIcon="storefront"
            className="about-story-image h-[300px] w-full object-cover md:h-[420px] lg:h-[480px]"
          />
          <figcaption className="about-story-caption">
            <span className="about-story-caption-title">Um espaço feito para desacelerar</span>
            <span className="about-story-caption-location">Jardim Paulistano · Faria Lima</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function AboutDesktop() {
  return (
    <div className="site-page site-page-about">
      <AboutStory />

      <section className="py-24 border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Especialistas</span>
            <h2 className="font-headline text-headline-lg text-on-surface">Nossa equipe</h2>
          </div>
          <div className="grid grid-cols-3 gap-gutter-lg">
            {TEAM.map((member) => (
              <article key={member.name} className="site-surface-card about-team-card group overflow-hidden flex flex-col">
                <SmartImage src={member.img} alt={member.name} fallbackIcon="person" className="about-team-photo w-full h-72 object-cover object-top" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-on-surface">{member.name}</h3>
                  <p className="font-label text-label-md text-primary">{member.role}</p>
                  <p className="font-body text-body-md text-on-surface-variant">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">Clientes</span>
            <h2 className="font-headline text-headline-lg text-on-surface">O que dizem por aqui</h2>
          </div>
          <div className="grid grid-cols-3 gap-gutter-lg">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.author} className="site-surface-card about-testimonial-card p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <p className="font-body text-body-md text-on-surface text-pretty">“{item.text}”</p>
                <footer className="font-label text-label-md text-primary">{item.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function AboutMobile() {
  return (
    <div className="site-page site-page-about px-gutter-md py-8 flex flex-col gap-gutter-xl">
      <div className="-mx-gutter-md">
        <AboutStory />
      </div>

      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-lg-mobile text-on-surface">Nossa equipe</h2>
        <div className="flex flex-col gap-gutter-md">
          {TEAM.map((member) => (
            <article key={member.name} className="site-surface-card about-team-card group p-gutter-md flex items-center gap-gutter-md">
              <SmartImage src={member.img} alt={member.name} fallbackIcon="person" className="about-team-photo w-20 h-24 object-cover object-top rounded" />
              <div>
                <h3 className="font-title text-title-md text-on-surface">{member.name}</h3>
                <p className="font-label text-label-md text-primary">{member.shortRole}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default function AboutPage() {
  const isDesktop = useIsDesktop()
  return isDesktop ? <AboutDesktop /> : <AboutMobile />
}
