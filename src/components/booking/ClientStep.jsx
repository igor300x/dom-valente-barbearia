// ETAPA 4 — dados do cliente (formulário).
// Conceito: COMPONENTES CONTROLADOS — o valor de cada campo vem do estado (value) e cada digitação
// atualiza o estado (onChange). Assim o React é a "fonte da verdade" do que está escrito.

import { BARBER_OPTIONS } from '../../data/team'
import { maskPhone, onlyDigits } from '../../utils/format'

const MIN_NAME_LENGTH = 3
const MIN_PHONE_DIGITS = 10

// Regras de validação exportadas para a página reutilizar (um único lugar para a regra).
export const isNameValid = (name) => name.trim().length >= MIN_NAME_LENGTH
export const isPhoneValid = (phone) => onlyDigits(phone).length >= MIN_PHONE_DIGITS

const INPUT_CLASSES =
  'booking-input w-full min-h-[44px] px-gutter-md rounded bg-surface border border-outline text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none'

// "client" = objeto com os dados; "onChange(campo, valor)" = função do pai para atualizar um campo.
export default function ClientStep({ client, onChange }) {
  // Só mostramos o erro depois que o usuário começou a digitar (evita tela "já com erro").
  const showNameError = client.name !== '' && !isNameValid(client.name)
  const showPhoneError = client.phone !== '' && !isPhoneValid(client.phone)

  return (
    <section className="booking-panel p-gutter-lg flex flex-col gap-gutter-md">
      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-on-surface">Nome completo *</span>
        <input type="text" value={client.name} onChange={(event) => onChange('name', event.target.value)} placeholder="Ex.: Marcelo Henrique" className={INPUT_CLASSES} />
        {showNameError && (
          <span role="alert" className="font-label text-label-md text-error">
            Informe seu nome completo (mínimo 3 letras).
          </span>
        )}
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-on-surface">WhatsApp *</span>
        <input
          type="tel"
          inputMode="numeric"
          maxLength={15}
          value={client.phone}
          onChange={(event) => onChange('phone', maskPhone(event.target.value))} // aplica a máscara ao digitar
          placeholder="(11) 99999-9999"
          className={INPUT_CLASSES}
        />
        {showPhoneError && (
          <span role="alert" className="font-label text-label-md text-error">
            Informe um WhatsApp válido com DDD.
          </span>
        )}
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-on-surface">Profissional de preferência</span>
        <select value={client.barber} onChange={(event) => onChange('barber', event.target.value)} className={INPUT_CLASSES}>
          {BARBER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-on-surface">Observação (opcional)</span>
        <textarea rows={2} value={client.notes} onChange={(event) => onChange('notes', event.target.value)} placeholder="Ex.: Preferência por máquina 1 na lateral..." className={`${INPUT_CLASSES} p-gutter-md`} />
      </label>
    </section>
  )
}
