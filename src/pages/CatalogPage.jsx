// PÁGINA DO CATÁLOGO — lista os serviços, permite filtrar por categoria e abrir detalhes.
// Conceitos: useState (filtro e item selecionado), lista filtrada (dado derivado) e passagem de funções por props.

import { useState } from 'react'
import { CATEGORY_FILTERS, SERVICES } from '../data/services'
import ServiceCard from '../components/catalog/ServiceCard'
import ServiceModal from '../components/catalog/ServiceModal'

export default function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState('todos') // categoria escolhida
  const [selectedService, setSelectedService] = useState(null) // serviço aberto no modal

  // DADO DERIVADO: a lista filtrada é calculada a partir do estado. Não precisa de outro useState!
  // Regra de ouro do React: se você consegue calcular, não guarde em estado.
  const visibleServices = activeFilter === 'todos' ? SERVICES : SERVICES.filter((service) => service.category === activeFilter)

  return (
    <div className="site-page py-8 md:py-16">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="site-page-intro flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-primary uppercase tracking-wider"><span className="md:hidden">Catálogo</span><span className="hidden md:inline">Catálogo completo</span></span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Cortes e Serviços</h1>
            <p className="hidden md:block font-body text-body-lg text-on-surface-variant">Toque em qualquer serviço para ver detalhes ou iniciar seu agendamento.</p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filtrar serviços">
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = filter.value === activeFilter
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`site-filter-button inline-flex items-center justify-center min-h-[44px] px-gutter-md py-gutter-xs rounded-full font-label text-label-md font-semibold transition-colors ${
                    isActive ? 'border border-[#F6DE9E] bg-[#A9822B] text-on-primary btn-3d-primary' : 'bg-surface-container border border-primary/40 text-on-surface hover:border-primary hover:bg-primary/10'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-lg items-stretch">
          {visibleServices.map((service) => (
            // Passamos a função setSelectedService como prop: o card avisa o pai qual serviço foi clicado.
            <ServiceCard key={service.id} service={service} onOpenDetails={setSelectedService} />
          ))}
        </div>
      </div>

      {/* O modal só aparece quando há um serviço selecionado. */}
      {selectedService && <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />}
    </div>
  )
}
