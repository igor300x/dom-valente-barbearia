// CHATBOT FLUTUANTE com respostas automáticas (FAQ).
// Conceitos usados aqui: useState (vários estados), useRef + useEffect (rolar o chat para baixo),
// formulário controlado (input ligado ao estado) e renderização de listas.

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS, IMAGES } from '../../data/business'
import { FAQ_ANSWERS, FAQ_BUTTONS, KEYWORDS } from '../../data/faq'
import { buildWhatsAppLink } from '../../utils/whatsapp'
import Icon from '../ui/Icon'
import SmartImage from '../ui/SmartImage'
import { ExternalButtonLink } from '../ui/Button'

const TYPING_DELAY_MS = 450 // tempo do "digitando…" antes da resposta

const WELCOME_MESSAGE = {
  id: 0,
  from: 'bot',
  text: 'Olá! Sou o assistente da Barbearia Dom Valente. Como posso ajudar hoje?',
}

// Descobre qual resposta usar a partir do texto digitado. Sem palavra-chave => "fallback".
function findAnswerKey(text) {
  const lower = text.toLowerCase()
  const match = KEYWORDS.find((item) => item.words.some((word) => lower.includes(word)))
  return match ? match.key : 'fallback'
}

// Botão de ação dentro de uma mensagem do bot (pode ser link interno ou WhatsApp).
function MessageAction({ cta }) {
  const classes = 'chatbot-message-action'

  if (cta.whatsapp) {
    return (
      <ExternalButtonLink href={buildWhatsAppLink()} variant="whatsapp" className="chatbot-message-action chatbot-message-action-whatsapp">
        {cta.label}
      </ExternalButtonLink>
    )
  }
  return (
    <Link to={cta.to} className={classes}>
      {cta.label}
    </Link>
  )
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false) // janela aberta ou fechada
  const [messages, setMessages] = useState([WELCOME_MESSAGE]) // histórico da conversa
  const [isTyping, setIsTyping] = useState(false) // mostra "digitando…"
  const [inputText, setInputText] = useState('') // texto do campo de digitação

  // useRef — conceito: guarda uma referência a um elemento da tela (sem causar nova renderização).
  const messagesEndRef = useRef(null)

  // Sempre que chegar mensagem nova (ou o "digitando"), rola o chat até o final.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  // Adiciona uma mensagem ao histórico.
  // Usamos a forma "(anteriores) => [...]" porque o novo estado depende do estado anterior.
  function addMessage(message) {
    setMessages((previous) => [...previous, { id: previous.length, ...message }])
  }

  // Fluxo completo de uma pergunta: mostra a do usuário, "digita" e responde.
  function ask(answerKey, userText) {
    addMessage({ from: 'user', text: userText })
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      addMessage({ from: 'bot', ...FAQ_ANSWERS[answerKey] })
    }, TYPING_DELAY_MS)
  }

  // Chamada ao enviar o formulário.
  function handleSubmit(event) {
    event.preventDefault() // impede o navegador de recarregar a página
    const text = inputText.trim()
    if (!text) return // ignora mensagem vazia
    setInputText('')
    ask(findAnswerKey(text), text)
  }

  return (
    <div className="chatbot-dock fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <section className="chatbot-panel flex flex-col" role="dialog" aria-label="Assistente Dom Valente">
          <header className="chatbot-header flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span className="chatbot-brandmark">
                <SmartImage
                  src={IMAGES.logo}
                  alt={`Brasão ${BUSINESS.name} Barbearia`}
                  eager
                  className="chatbot-brand-logo"
                />
              </span>
              <div className="min-w-0">
                <p className="chatbot-title">Dom Valente</p>
                <p className="chatbot-status">
                  <span className="chatbot-status-dot" /> Assistente virtual · Online
                </p>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Fechar assistente" className="chatbot-close">
              <Icon name="close" size={20} />
            </button>
          </header>

          <div className="chatbot-messages" aria-label="Conversa" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={message.from === 'user' ? 'chatbot-message chatbot-message-user' : 'chatbot-message chatbot-message-bot'}
              >
                <p>{message.text}</p>
                {message.cta && <MessageAction cta={message.cta} />}
              </div>
            ))}
            {isTyping && (
              <div className="chatbot-typing" role="status" aria-label="Assistente digitando">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-suggestions">
            <p className="chatbot-section-label">Perguntas frequentes</p>
            <div className="chatbot-quick-actions">
              {FAQ_BUTTONS.map((faq) => (
                <button key={faq.key} type="button" onClick={() => ask(faq.key, faq.label)} className="chatbot-chip">
                  {faq.label}
                </button>
              ))}
            </div>
            <ExternalButtonLink href={buildWhatsAppLink()} variant="whatsapp" className="chatbot-whatsapp">
              <Icon name="support_agent" size={16} />
              Falar com atendente
            </ExternalButtonLink>
          </div>

          <form onSubmit={handleSubmit} className="chatbot-composer">
            <input
              type="text"
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              placeholder="Digite sua dúvida..."
              aria-label="Digite sua dúvida"
              className="chatbot-input"
            />
            <button type="submit" aria-label="Enviar mensagem" className="chatbot-send">
              <Icon name="arrow_upward" size={21} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Fechar assistente' : 'Abrir assistente virtual'}
        aria-expanded={isOpen}
        className="chatbot-launcher"
      >
        <Icon name={isOpen ? 'close' : 'chat'} size={26} />
      </button>
    </div>
  )
}
