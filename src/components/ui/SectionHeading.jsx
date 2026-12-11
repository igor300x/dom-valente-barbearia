// CABEÇALHO DE SEÇÃO: um "eyebrow" dourado + título grande. Aparece em várias páginas.
// Conceito: PROPS e reaproveitamento de componente.

export default function SectionHeading({ eyebrow, title, className = '' }) {
  return (
    <div className={`flex flex-col gap-gutter-xs ${className}`}>
      <span className="font-label text-label-md text-primary uppercase tracking-wider">{eyebrow}</span>
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">{title}</h2>
    </div>
  )
}
