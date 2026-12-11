// REGRAS DA AGENDA: calendário do mês e horários livres.
// Aqui não há React: são apenas funções que calculam dados. Os componentes só mostram o resultado.
// (Numa versão real, estes dados viriam de uma API/banco de dados.)

const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

// Feriados em que a barbearia fecha (formato "mês-dia").
const CLOSED_HOLIDAYS = ['12-25', '1-1']

// Horários de início dos atendimentos, agrupados por período do dia.
const DAY_PERIODS = [
  { name: 'Manhã', times: ['09:00', '09:45', '10:30', '11:15'] },
  { name: 'Tarde', times: ['13:30', '14:15', '15:00', '16:30'] },
  { name: 'Noite', times: ['18:00', '18:45', '19:30', '20:15'] },
]

const SATURDAY = 6
const SUNDAY = 0
const SATURDAY_LAST_HOUR = 19 // sábado fecha às 19h

// Monta uma string "2026-12-12" a partir de ano, mês (1-12) e dia.
export function toIsoDate(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

// Quantos meses à frente o cliente pode navegar (mês atual + 1).
export const MAX_MONTH_OFFSET = 1

// Cria um objeto Date "limpo" (sem horas) para comparar apenas as datas.
function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

// Devolve tudo que o calendário precisa para desenhar um mês.
// monthOffset: 0 = mês atual, 1 = próximo mês.
export function buildMonth(monthOffset, today = new Date()) {
  const base = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1)
  const year = base.getFullYear()
  const month = base.getMonth() + 1
  const daysInMonth = new Date(year, month, 0).getDate()
  const tomorrow = startOfDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))

  const days = []
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day)
    const isPast = date < tomorrow // só agenda a partir de amanhã
    const isClosed = date.getDay() === SUNDAY || CLOSED_HOLIDAYS.includes(`${month}-${day}`)
    days.push({ day, iso: toIsoDate(year, month, day), available: !isPast && !isClosed })
  }

  return {
    label: `${MONTH_NAMES[month - 1]} ${year}`,
    leadingBlanks: base.getDay(), // espaços vazios antes do dia 1 (0 = domingo)
    days,
  }
}

// Um dia "lotado" de mentira, só para demonstrar o estado vazio da tela de horários.
function isFullyBooked(day) {
  return day % 9 === 0
}

// Devolve os períodos com os horários de um dia, indicando se cada um está livre.
// Retorna uma lista vazia quando o dia está lotado.
export function getSlotsForDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  if (isFullyBooked(day)) return []

  const isSaturday = new Date(year, month - 1, day).getDay() === SATURDAY

  return DAY_PERIODS.map((period, periodIndex) => ({
    name: period.name,
    slots: period.times
      .filter((time) => !isSaturday || Number(time.slice(0, 2)) < SATURDAY_LAST_HOUR)
      .map((time, slotIndex) => ({
        time,
        // Regra simples e previsível para "ocupar" alguns horários.
        free: (day + periodIndex + slotIndex) % 4 !== 0,
      })),
  })).filter((period) => period.slots.length > 0)
}

// Procura o próximo dia disponível (e com horários livres) depois da data informada.
export function findNextFreeDate(isoDate, today = new Date()) {
  for (let offset = 0; offset <= MAX_MONTH_OFFSET; offset++) {
    const month = buildMonth(offset, today)
    const next = month.days.find((d) => d.available && d.iso > isoDate && getSlotsForDate(d.iso).length > 0)
    if (next) return next.iso
  }
  return null
}
