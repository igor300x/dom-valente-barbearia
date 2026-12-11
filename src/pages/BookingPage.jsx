// PÁGINA DE AGENDAMENTO — "máquina de etapas" com 5 passos.
// Esta é a página que mais usa React. Conceitos presentes:
//  - useState (vários estados: etapa, serviços, data, horário, dados do cliente)
//  - useSearchParams (ler "?service=id" da URL)
//  - useNavigate (ir para outra página por código)
//  - ESTADO DERIVADO (total, duração e "pode continuar?" são calculados, não guardados)
//  - renderização condicional (mostra só o componente da etapa atual)

import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { SERVICES } from '../data/services'
import { useBooking } from '../context/BookingContext'
import { sumBy } from '../utils/format'
import BookingProgress from '../components/booking/BookingProgress'
import ServiceStep from '../components/booking/ServiceStep'
import DateStep from '../components/booking/DateStep'
import TimeStep from '../components/booking/TimeStep'
import ClientStep, { isNameValid, isPhoneValid } from '../components/booking/ClientStep'
import SummaryStep from '../components/booking/SummaryStep'
import { BookingSidebar, BookingMobileBar } from '../components/booking/BookingSidebar'
import { Button } from '../components/ui/Button'

// Constantes com nome: evitam "números mágicos" espalhados pelo código (Clean Code).
const FIRST_STEP = 1
const LAST_STEP = 5
const DEFAULT_SERVICE_ID = 'combo'
const EMPTY_CLIENT = { name: '', phone: '', barber: 'Sem preferência', notes: '' }

// Decide qual serviço começa marcado: o da URL (?service=fade) ou o padrão.
function getInitialServiceIds(serviceFromUrl) {
  const exists = SERVICES.some((service) => service.id === serviceFromUrl)
  return [exists ? serviceFromUrl : DEFAULT_SERVICE_ID]
}

export default function BookingPage() {
  const [searchParams] = useSearchParams() // lê os parâmetros da URL
  const navigate = useNavigate() // função para trocar de página
  const { setLastBooking } = useBooking() // pega do Context a função de salvar o agendamento

  // ---------- ESTADOS (tudo o que muda e precisa redesenhar a tela) ----------
  const [step, setStep] = useState(FIRST_STEP)
  // useState aceita uma FUNÇÃO inicial: ela só roda na primeira renderização.
  const [selectedIds, setSelectedIds] = useState(() => getInitialServiceIds(searchParams.get('service')))
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [client, setClient] = useState(EMPTY_CLIENT)

  // ---------- ESTADO DERIVADO (calculado a cada render, sem useState) ----------
  const selectedServices = SERVICES.filter((service) => selectedIds.includes(service.id))
  const summary = {
    serviceNames: selectedServices.map((service) => service.name).join(' + ') || 'Nenhum serviço',
    total: sumBy(selectedServices, 'price'),
    minutes: sumBy(selectedServices, 'duration'),
    date,
    time,
    ...client, // copia name, phone, barber e notes para dentro do resumo
  }

  // Cada etapa só libera o botão "Continuar" quando seus dados estão válidos.
  const stepIsValid = {
    1: selectedIds.length > 0,
    2: date !== '',
    3: time !== '',
    4: isNameValid(client.name) && isPhoneValid(client.phone),
    5: true,
  }

  // ---------- AÇÕES (funções que alteram o estado) ----------
  // Marca/desmarca um serviço. Nunca alteramos o array antigo: criamos um novo (imutabilidade).
  function toggleService(serviceId) {
    setSelectedIds((current) => (current.includes(serviceId) ? current.filter((id) => id !== serviceId) : [...current, serviceId]))
  }

  // Ao trocar a data, o horário antigo deixa de valer, então limpamos.
  function selectDate(isoDate) {
    setDate(isoDate)
    setTime('')
  }

  // Atualiza UM campo do cliente mantendo os outros: { ...client, [campo]: valor }.
  function updateClient(field, value) {
    setClient((current) => ({ ...current, [field]: value }))
  }

  function finishBooking() {
    setLastBooking(summary) // guarda no Context para a página de Confirmação ler
    navigate('/confirmacao') // vai para a outra página
  }

  const goBack = () => setStep(step - 1)
  const goNext = () => setStep(step + 1)

  return (
    <div className="site-page max-w-[1200px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl pb-32 lg:pb-gutter-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
          <BookingProgress currentStep={step} />

          {/* Renderização condicional: só UMA etapa aparece de cada vez. */}
          {step === 1 && <ServiceStep selectedIds={selectedIds} onToggle={toggleService} />}
          {step === 2 && <DateStep selectedDate={date} onSelectDate={selectDate} />}
          {step === 3 && <TimeStep date={date} selectedTime={time} onSelectTime={setTime} onSelectDate={selectDate} />}
          {step === 4 && <ClientStep client={client} onChange={updateClient} />}
          {step === 5 && <SummaryStep summary={summary} onEdit={() => setStep(FIRST_STEP)} onFinish={finishBooking} />}

          {/* Botões de navegação (na última etapa, o botão de finalizar está no resumo). */}
          <div className="flex items-center justify-between gap-gutter-md">
            <Button variant="outline" onClick={goBack} disabled={step === FIRST_STEP}>
              Voltar
            </Button>
            {step < LAST_STEP && (
              <Button onClick={goNext} disabled={!stepIsValid[step]}>
                Continuar
              </Button>
            )}
          </div>
        </div>

        <BookingSidebar summary={summary} />
      </div>

      <BookingMobileBar total={summary.total} step={step} totalSteps={LAST_STEP} />
    </div>
  )
}
