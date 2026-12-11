// FUNÇÕES UTILITÁRIAS DE FORMATAÇÃO (funções puras: mesma entrada = mesma saída, sem efeitos colaterais).
// Clean Code: cada função faz UMA coisa e tem um nome que explica o que ela faz.

// Transforma 190 em "R$ 190".
export function formatPrice(value) {
  return `R$ ${value}`
}

// Soma uma propriedade numérica (ex.: "price" ou "duration") de uma lista de serviços.
export function sumBy(items, property) {
  return items.reduce((total, item) => total + item[property], 0)
}

// Mantém só os dígitos de um texto: "(11) 99999-9999" -> "11999999999".
export function onlyDigits(text) {
  return text.replace(/\D/g, '')
}

// Máscara de telefone brasileiro: vai formatando enquanto a pessoa digita.
export function maskPhone(text) {
  const digits = onlyDigits(text).slice(0, 11) // no máximo DDD + 9 dígitos
  if (digits.length > 6) return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
  if (digits.length > 2) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return digits
}

// Converte a data interna "2026-12-12" para o formato brasileiro "12/12/2026".
export function formatDateBR(isoDate) {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-')
  return `${day}/${month}/${year}`
}
