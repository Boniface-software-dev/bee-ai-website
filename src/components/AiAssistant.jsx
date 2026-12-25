import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X, Send, Mail, CheckCircle2 } from 'lucide-react'

const GREETING = {
  role: 'assistant',
  content:
    "Hi, I'm the BEE assistant. I can explain our AI automation services, suggest where automation could help your business, or send your details to our team. What would you like to know?",
}

const starters = [
  'What services do you offer?',
  'How could AI help my business?',
  'Do you work with clients outside Kenya?',
]

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

export default function AiAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [contact, setContact] = useState({ name: '', email: '', phone: '' })
  const [sendState, setSendState] = useState('idle') // idle | sending | sent | error
  const [enquiryError, setEnquiryError] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  async function sendMessage(text) {
    const content = text.trim()
    if (!content || loading) return

    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setError('')
    setLoading(true)

    try {
      // Skip the greeting, which is only shown in the interface
      const history = next.slice(1).map(({ role, content }) => ({ role, content }))
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      const text = await res.text()
      let data = {}
      try {
        data = text ? JSON.parse(text) : {}
      } catch {
        data = {}
      }
      if (!res.ok) {
        throw new Error(data.error || `The assistant returned an error (${res.status}). Please try again.`)
      }
      if (!data.reply) {
        throw new Error('The assistant sent an empty reply. Please try again.')
      }
      setMessages((m) => [...m, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function buildTranscript() {
    return messages
      .slice(1)
      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
      .join('\n\n')
  }

  async function sendEnquiry(e) {
    e.preventDefault()
    if (!contact.name.trim() || !isEmail(contact.email)) {
      setSendState('error')
      return
    }

  async function sendEnquiry(e) {
    e.preventDefault()
    if (!contact.name.trim() || !isEmail(contact.email)) {
      setEnquiryError('Please enter your name and a valid email address.')
      setSendState('error')
      return
    }

    setSendState('sending')
    setEnquiryError('')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, transcript: buildTranscript() }),
      })
      const text = await res.text()
      let data = {}
      try {
        data = text ? JSON.parse(text) : {}
      } catch {
        data = {}
      }
      if (!res.ok) {
        throw new Error(data.error || `Enquiry failed (${res.status}). Please try again.`)
      }
      setSendState('sent')
    } catch (err) {
      setEnquiryError(err.message || 'Could not send your details. Please try again.')
      setSendState('error')
    }
  }

  const fieldClass =
    'w-full rounded-lg border border-white/15 bg-navy-800 px-3 py-2 text-sm text-white placeholder-white/40 outline-none focus:border-electric'

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close assistant' : 'Open BEE assistant'}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-electric text-navy-900 shadow-[0_0_30px_rgba(255,214,10,0.45)] transition-transform hover:scale-105"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[560px] max-h-[75vh] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900 shadow-2xl">
          <header className="flex items-center gap-3 border-b border-white/10 bg-navy-800 px-5 py-4">
            <img src="/bee.svg" alt="" width="32" height="32" className="h-8 w-8" />
            <div>
              <p className="font-semibold">BEE Assistant</p>
              <p className="text-xs text-white/50">Ask about our AI automation services</p>
            </div>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user' ? 'ml-auto bg-electric text-navy-900' : 'bg-navy-800 text-white/90'
                }`}
              >
                {m.content}
              </div>
            ))}

            {loading && <p className="text-sm text-white/50">Typing…</p>}

            {messages.length === 1 && (
              <div className="flex flex-col gap-2 pt-2">
                {starters.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendMessage(s)}
                    className="rounded-xl border border-white/15 px-4 py-2 text-left text-sm text-white/80 transition-colors hover:border-electric hover:text-electric"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {error && <p className="px-5 pb-2 text-sm text-red-300">{error}</p>}

          {messages.length > 1 && (
            <div className="border-t border-white/10 px-5 py-3">
              {sendState === 'sent' ? (
                <p className="flex items-center gap-2 text-sm text-electric">
                  <CheckCircle2 size={18} /> Your details have been sent to the BEE team.
                </p>
              ) : showForm ? (
                <form onSubmit={sendEnquiry} className="space-y-2">
                  <input
                    className={fieldClass}
                    placeholder="Your name *"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  />
                  <input
                    className={fieldClass}
                    type="email"
                    placeholder="Your email *"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  />
                  <input
                    className={fieldClass}
                    placeholder="Phone (optional)"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={sendState === 'sending'}
                      className="flex-1 rounded-lg bg-electric px-3 py-2 text-sm font-semibold text-navy-900 disabled:opacity-60"
                    >
                      {sendState === 'sending' ? 'Sending…' : 'Send to BEE'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white/70"
                    >
                      Cancel
                    </button>
                  </div>
                  {sendState === 'error' && (
                    <p className="text-xs text-red-300">{enquiryError}</p>
                  )}
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-electric/50 px-3 py-2 text-sm font-semibold text-electric hover:bg-electric/10"
                >
                  <Mail size={16} /> Email my details to BEE
                </button>
              )}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="flex gap-2 border-t border-white/10 p-4"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Type your question…"
              className="min-w-0 flex-1 rounded-xl border border-white/15 bg-navy-800 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-electric"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric text-navy-900 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}