import { useState, useRef, useEffect } from 'react'
import { getAIReply, FIND_TICKETS_TRIGGER, PERSONALIZATION_PHRASES } from '../data/aiResponses'
import LiveInsight from './LiveInsight'

/* ── Typing bubble: character-by-character reveal ──────── */
function TypingBubble({ text, onDone }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    setDisplayed('')
    let i = 0
    const iv = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) { clearInterval(iv); onDone?.() }
    }, 16)
    return () => clearInterval(iv)
  }, [text]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="bubble-ai-wrap anim-fadeUp">
      <div className="bubble-avatar">AI</div>
      <div className="bubble-ai">
        {displayed}
        {displayed.length < text.length && (
          <span style={{
            display: 'inline-block', width: '2px', height: '13px',
            background: 'var(--green)', marginLeft: '2px',
            verticalAlign: 'middle', animation: 'insightBlink 0.6s ease infinite',
            borderRadius: '1px'
          }} />
        )}
      </div>
    </div>
  )
}

/* ── Static rendered message ──────────────────────────── */
function ChatMessage({ msg, onFindTickets }) {
  if (msg.role === 'user') {
    return <div className="bubble-user anim-fadeUp">{msg.text}</div>
  }
  return (
    <div className="bubble-ai-wrap anim-fadeUp">
      <div className="bubble-avatar">AI</div>
      <div>
        <div className="bubble-ai">{msg.text}</div>
        {msg.showCTA && (
          <button className="cta-tickets" onClick={onFindTickets}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 12V22H4V12" /><path d="M22 7H2v5h20V7z" /><path d="M12 22V7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
            </svg>
            Find Tickets
          </button>
        )}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────
   Main chat panel
   inSidebar=true  → fills its flex parent, no minimize, no border-radius
   inSidebar=false → floating card with minimize button (legacy)
   ───────────────────────────────────────────────────────── */
export default function ChatPanel({ onNavigateToTickets, inSidebar = false }) {
  const [messages, setMessages] = useState([
    {
      id: 0, role: 'ai',
      text: "I'm watching the game with you in real time. Ask me what just happened, how fast that shot was, or who's on the court.",
      showCTA: false,
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [pendingAI, setPendingAI] = useState(null)
  const [insight, setInsight] = useState(null)
  const [aiMsgCount, setAiMsgCount] = useState(0)
  const [open, setOpen] = useState(true)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  function send() {
    const text = inputValue.trim()
    if (!text || isTyping) return

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text }])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const result = getAIReply(text)
      const nextCount = aiMsgCount + 1
      const showCTA = nextCount >= FIND_TICKETS_TRIGGER

      let reply = result.reply
      if (nextCount === 2) reply += ' ' + PERSONALIZATION_PHRASES[0]
      if (nextCount === FIND_TICKETS_TRIGGER) reply += ' Want me to find a game like this for you?'

      if (result.insight) setInsight(result.insight)
      setPendingAI({ id: Date.now() + 1, text: reply, showCTA, nextCount })
    }, 550)
  }

  function handleTypingDone() {
    if (!pendingAI) return
    setMessages(prev => [...prev, {
      id: pendingAI.id, role: 'ai',
      text: pendingAI.text, showCTA: pendingAI.showCTA
    }])
    setAiMsgCount(pendingAI.nextCount)
    setPendingAI(null)
    setIsTyping(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  /* ── Floating / minimisable mode (Experience page overlay) ── */
  if (!inSidebar) {
    if (!open) {
      return (
        <button
          onClick={() => setOpen(true)}
          style={{
            position: 'relative', width: '56px', height: '56px', borderRadius: '9999px',
            background: 'var(--green)', border: 'none', cursor: 'pointer',
            boxShadow: '0 0 20px rgba(0,212,110,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.04em', color: '#000'
          }}
          aria-label="Open Sideline AI"
        >AI</button>
      )
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
        {insight && <LiveInsight data={insight} />}
        <div className="glass glass-green chat-panel">
          <div className="chat-header">
            <div className="chat-header-left">
              <span className="chat-live-dot" />
              <span className="chat-title">Sideline AI</span>
            </div>
            <button onClick={() => setOpen(false)}
              style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1 }}
              aria-label="Minimise"
            >×</button>
          </div>
          <div className="chat-messages">
            {messages.map(msg => <ChatMessage key={msg.id} msg={msg} onFindTickets={onNavigateToTickets} />)}
            {isTyping && pendingAI && <TypingBubble key={pendingAI.id} text={pendingAI.text} onDone={handleTypingDone} />}
            {isTyping && !pendingAI && (
              <div className="bubble-ai-wrap anim-fadeUp">
                <div className="bubble-avatar">AI</div>
                <div className="bubble-ai"><div className="thinking-dots"><span className="td" /><span className="td" style={{ animationDelay: '0.15s' }} /><span className="td" style={{ animationDelay: '0.3s' }} /></div></div>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="chat-input-bar">
            <input type="text" value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyDown={handleKey} placeholder="Ask about the game…" disabled={isTyping} className="chat-input" autoComplete="off" />
            <button onClick={send} disabled={isTyping || !inputValue.trim()} className="send-btn" aria-label="Send">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ── Sidebar mode: fills parent flex column completely ── */
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>

      {/* Header */}
      <div className="chat-header" style={{ flexShrink: 0 }}>
        <div className="chat-header-left">
          <span className="chat-live-dot" />
          <span className="chat-title">Sideline AI</span>
        </div>
        {insight && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'rgba(0,212,110,0.08)', border: '1px solid rgba(0,212,110,0.2)',
            borderRadius: '6px', padding: '3px 8px',
          }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--green)', animation: 'insightBlink 1.2s ease infinite', display: 'inline-block' }} />
            <span style={{ fontSize: '0.6rem', color: 'var(--green)', fontWeight: 700 }}>
              {insight.type} · {insight.speed}
            </span>
          </div>
        )}
      </div>

      {/* Live insight strip — compact inline version for sidebar */}
      {insight && (
        <div style={{
          flexShrink: 0,
          display: 'flex', gap: '0', overflow: 'hidden',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(0,212,110,0.04)',
        }}>
          {[
            ['Shot Dist.', insight.distance],
            ['Speed', insight.speed],
            ['Play', insight.type],
          ].map(([label, val]) => (
            <div key={label} style={{
              flex: 1, padding: '0.4rem 0.6rem',
              borderRight: '1px solid rgba(255,255,255,0.05)',
              display: 'flex', flexDirection: 'column', gap: '1px'
            }}>
              <span style={{ fontSize: '0.56rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff' }}>{val}</span>
            </div>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="chat-messages" style={{ flex: 1, minHeight: 0 }}>
        {messages.map(msg => (
          <ChatMessage key={msg.id} msg={msg} onFindTickets={onNavigateToTickets} />
        ))}
        {isTyping && pendingAI && (
          <TypingBubble key={pendingAI.id} text={pendingAI.text} onDone={handleTypingDone} />
        )}
        {isTyping && !pendingAI && (
          <div className="bubble-ai-wrap anim-fadeUp">
            <div className="bubble-avatar">AI</div>
            <div className="bubble-ai">
              <div className="thinking-dots">
                <span className="td" />
                <span className="td" style={{ animationDelay: '0.15s' }} />
                <span className="td" style={{ animationDelay: '0.3s' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input bar */}
      <div className="chat-input-bar" style={{ flexShrink: 0 }}>
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask about the game…"
          disabled={isTyping}
          className="chat-input"
          autoComplete="off"
        />
        <button
          onClick={send}
          disabled={isTyping || !inputValue.trim()}
          className="send-btn"
          aria-label="Send"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
  )
}
