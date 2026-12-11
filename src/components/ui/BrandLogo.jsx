// LOGO DA MARCA (usado no Header e no Footer).
// Conceito: renderização condicional — "showImage" decide se mostramos a foto ou o ícone da tesoura.

import { BUSINESS, IMAGES } from '../../data/business'
import Icon from './Icon'
import SmartImage from './SmartImage'

export default function BrandLogo({ showImage = true, variant = 'default' }) {
  const isHeader = variant === 'header'

  return (
    <div className={`brand-logo-lockup flex items-center ${isHeader ? 'gap-1.5 md:gap-2.5' : 'gap-gutter-sm'}`}>
      {showImage ? (
        <SmartImage
          src={IMAGES.logo}
          alt={`Brasão ${BUSINESS.name} Barbearia`}
          eager
          fallbackIcon="shield"
          className={isHeader ? 'brand-logo-image h-[40px] w-[40px] object-contain drop-shadow-[0_0_8px_rgba(213,157,48,0.28)] md:h-[48px] md:w-[48px]' : 'brand-logo-image h-12 w-12 rounded-md object-cover img-3d-frame'}
        />
      ) : (
        <span className="w-10 h-10 rounded bg-surface-container border border-primary/40 flex items-center justify-center text-primary">
          <Icon name="content_cut" size={22} />
        </span>
      )}
      <div className="flex flex-col">
        <span className={`font-headline text-on-surface tracking-wide ${isHeader ? 'text-[1rem] leading-tight md:text-[1.2rem]' : 'text-title-md'}`}>{BUSINESS.name.toUpperCase()}</span>
        <span className={`font-label text-primary uppercase ${isHeader ? 'text-[0.58rem] tracking-[0.2em] md:text-[0.7rem]' : 'text-label-sm'}`}>Barbearia</span>
      </div>
    </div>
  )
}
