// COMPONENTE REUTILIZÁVEL DE ÍCONE.
// Conceito: PROPS — são os "parâmetros" de um componente. Quem usa o componente decide os valores.
// Exemplo de uso: <Icon name="chat" size={20} />

export default function Icon({ name, size = 24, className = '' }) {
  return (
    // aria-hidden esconde o ícone de leitores de tela (ele é só decorativo).
    // style com fontSize define o tamanho; o nome do ícone vai como texto (a fonte transforma em desenho).
    <span className={`material-symbols-outlined ${className}`} style={{ fontSize: size }} aria-hidden="true">
      {name}
    </span>
  )
}
