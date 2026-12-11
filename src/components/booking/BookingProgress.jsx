// BARRA DE PROGRESSO das 5 etapas do agendamento.
// Conceito: componente "de apresentação" — não tem estado próprio, só recebe props e desenha.
// Isso o torna simples de entender e de testar.

const STEP_LABELS = ['1. Corte', '2. Data', '3. Horário', '4. Seus dados', '5. Resumo']
const STEP_TITLES = ['Escolha seu serviço', 'Escolha a data', 'Escolha o horário', 'Seus dados', 'Revise e finalize']
const TOTAL_STEPS = STEP_LABELS.length

export default function BookingProgress({ currentStep }) {
  const percentage = (currentStep / TOTAL_STEPS) * 100

  return (
    <div className="booking-progress flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-md">
        <div>
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            Etapa {currentStep} de {TOTAL_STEPS}
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">{STEP_TITLES[currentStep - 1]}</h1>
        </div>
        <span className="font-label text-label-md text-on-surface-variant tabular-nums">{percentage}%</span>
      </div>

      {/* role="progressbar" e aria-* ajudam leitores de tela a anunciar o progresso. */}
      <div className="grid grid-cols-5 gap-gutter-xs" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL_STEPS} aria-valuenow={currentStep}>
        {STEP_LABELS.map((label, index) => (
          // A barra fica dourada se a etapa já foi alcançada (index + 1 <= etapa atual).
          <div key={label} className={`booking-progress-segment h-2 rounded-full ${index + 1 <= currentStep ? 'is-complete bg-primary' : 'bg-surface-container-high'}`} />
        ))}
      </div>

      <div className="hidden sm:grid grid-cols-5 gap-gutter-xs text-label-sm font-label text-on-surface-variant">
        {STEP_LABELS.map((label, index) => (
          <span key={label} className={index + 1 <= currentStep ? 'text-primary' : ''}>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
