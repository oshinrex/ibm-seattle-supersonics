import { useState, useRef, useEffect } from 'react'
import './sonics.css'

// ---------------------------------------------------------------------------
// Hardcoded AI response map
// ---------------------------------------------------------------------------
const AI_RESPONSES = [
  {
    keywords: ['who', 'player', 'number', 'jersey'],
    reply:
      "That's Gary Payton — \"The Glove\" — one of the greatest defenders in NBA history. He was the engine of every Sonics possession.",
  },
  {
    keywords: ['good', 'great', 'best', 'finals', 'championship', 'team'],
    reply:
      'The 1995–96 SuperSonics finished 64–18 and reached the NBA Finals, losing to the Bulls in six. Still regarded as the finest team in franchise history.',
  },
  {
    keywords: ['shawn', 'kemp', 'reign man'],
    reply:
      "Shawn Kemp — \"The Reign Man\" — brought an unmatched ferocity to the paint. His alley-oop connection with Payton was pure electricity.",
  },
  {
    keywords: ['coach', 'head coach', 'george karl'],
    reply:
      "George Karl coached the '96 Sonics. His up-tempo, pressure-defense system turned Seattle into the Western Conference's most feared team.",
  },
  {
    keywords: ['arena', 'keyarena', 'seattle center'],
    reply:
      'The Sonics played at KeyArena (Seattle Center Coliseum). On big nights the crowd noise was deafening — one of the loudest buildings in the league.',
  },
  {
    keywords: ['seattle', 'city', 'northwest'],
    reply:
      "Seattle's basketball culture ran deep during the Sonics era. The city hasn't forgotten — there's still a passionate movement to bring the team back.",
  },
  {
    keywords: ['color', 'green', 'yellow', 'uniform'],
    reply:
      "Those iconic green-and-yellow uniforms are etched in NBA lore. The 1995–96 alternates with the bold SuperSonics wordmark are still collector's items.",
  },
]

function getAIReply(userText) {
  const lower = userText.toLowerCase()
  for (const { keywords, reply } of AI_RESPONSES) {
    if (keywords.some((k) => lower.includes(k))) return reply
  }
  return "Great question! The SuperSonics franchise has a rich history stretching from 1967 to 2008. Ask me about a specific player, season, or moment."
}

// ---------------------------------------------------------------------------
// TypingBubble — animates the AI reply character by character
// ---------------------------------------------------------------------------
function TypingBubble({ text, onDone }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    setDisplayed('')
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        onDone?.()
      }
    }, 18)
    return () => clearInterval(interval)
  }, [text]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex items-end gap-2 self-start max-w-[82%] animate-fadeSlideUp">
      {/* avatar */}
      <div className="shrink-0 w-7 h-7 rounded-full bg-sonics-green flex items-center justify-center text-black text-xs font-bold">
        AI
      </div>
      <div className="ai-bubble">
        {displayed}
        {displayed.length < text.length && (
          <span className="inline-block w-1 h-3.5 bg-sonics-green ml-0.5 animate-pulse rounded-sm" />
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// ChatMessage — static rendered bubble
// ---------------------------------------------------------------------------
function ChatMessage({ msg }) {
  if (msg.role === 'user') {
    return (
      <div className="flex justify-end max-w-[82%] self-end animate-fadeSlideUp">
        <div className="user-bubble">{msg.text}</div>
      </div>
    )
  }
  // Static AI bubble (already typed out)
  return (
    <div className="flex items-end gap-2 self-start max-w-[82%] animate-fadeSlideUp">
      <div className="shrink-0 w-7 h-7 rounded-full bg-sonics-green flex items-center justify-center text-black text-xs font-bold">
        AI
      </div>
      <div className="ai-bubble">{msg.text}</div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Scoreboard
// ---------------------------------------------------------------------------
function Scoreboard() {
  return (
    <div className="scoreboard">
      {/* left team */}
      <div className="score-team">
        <span className="score-city">SEA</span>
        <span className="score-name">SuperSonics</span>
      </div>

      <div className="score-center">
        <div className="score-numbers">
          <span className="score-val">96</span>
          <span className="score-sep">–</span>
          <span className="score-val">88</span>
        </div>
        <div className="score-meta">
          <span className="score-period">4th QTR</span>
          <span className="score-dot" />
          <span className="score-clock">2:14</span>
        </div>
      </div>

      <div className="score-team score-team--right">
        <span className="score-city">CHI</span>
        <span className="score-name">Bulls</span>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main Page
// ---------------------------------------------------------------------------
export default function SonicsExperience() {
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: 'ai',
      text: "Welcome to the Sideline AI. I'm your real-time guide to the 1995–96 Seattle SuperSonics. Ask me anything about the game, the players, or the franchise.",
      typed: true,
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [pendingAI, setPendingAI] = useState(null)
  const [chatOpen, setChatOpen] = useState(true)
  const messagesEndRef = useRef(null)

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  function handleSend() {
    const text = inputValue.trim()
    if (!text || isTyping) return

    const userMsg = { id: Date.now(), role: 'user', text, typed: true }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setIsTyping(true)

    // Simulate network delay
    setTimeout(() => {
      const reply = getAIReply(text)
      setPendingAI({ id: Date.now() + 1, text: reply })
    }, 600)
  }

  function handleTypingDone() {
    if (!pendingAI) return
    setMessages((prev) => [
      ...prev,
      { ...pendingAI, role: 'ai', typed: true },
    ])
    setPendingAI(null)
    setIsTyping(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black font-sans">
      {/* ------------------------------------------------------------------ */}
      {/* Background video                                                    */}
      {/* ------------------------------------------------------------------ */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80"
      >
        {/* No actual video src — poster image acts as fallback */}
      </video>

      {/* Cinematic dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />

      {/* ------------------------------------------------------------------ */}
      {/* Scoreboard                                                          */}
      {/* ------------------------------------------------------------------ */}
      <div className="absolute top-0 left-0 right-0 flex justify-center px-4 pt-5 z-20">
        <Scoreboard />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Centre court branding                                               */}
      {/* ------------------------------------------------------------------ */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none select-none">
        <p className="text-sonics-green text-xs tracking-[0.35em] uppercase font-semibold mb-3 opacity-80">
          Live · KeyArena · Seattle
        </p>
        <h1 className="text-white text-5xl sm:text-7xl font-black tracking-tight leading-none text-center drop-shadow-2xl">
          SEATTLE
          <br />
          <span className="text-sonics-green">SUPERSONICS</span>
        </h1>
        <p className="mt-4 text-white/50 text-sm tracking-widest uppercase">
          1995 – 96 Season
        </p>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Chat toggle button (mobile / minimised state)                       */}
      {/* ------------------------------------------------------------------ */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="absolute bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-sonics-green text-black font-bold text-xs flex items-center justify-center shadow-[0_0_20px_rgba(0,212,110,0.6)] hover:scale-105 transition-transform"
          aria-label="Open Sideline AI"
        >
          AI
        </button>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Chat panel                                                          */}
      {/* ------------------------------------------------------------------ */}
      {chatOpen && (
        <div className="chat-panel absolute bottom-6 right-6 z-30 flex flex-col w-[360px] sm:w-[400px] max-h-[520px]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sonics-green animate-pulse" />
              <span className="text-white font-semibold text-sm tracking-wide">
                Sideline AI
              </span>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-white/40 hover:text-white/80 transition-colors text-lg leading-none"
              aria-label="Minimise chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-3 min-h-0">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} msg={msg} />
            ))}

            {/* Typing bubble */}
            {isTyping && pendingAI && (
              <TypingBubble
                key={pendingAI.id}
                text={pendingAI.text}
                onDone={handleTypingDone}
              />
            )}

            {/* Thinking dots (while waiting for response) */}
            {isTyping && !pendingAI && (
              <div className="flex items-end gap-2 self-start animate-fadeSlideUp">
                <div className="shrink-0 w-7 h-7 rounded-full bg-sonics-green flex items-center justify-center text-black text-xs font-bold">
                  AI
                </div>
                <div className="ai-bubble flex gap-1 items-center py-3">
                  <span className="dot-pulse" />
                  <span className="dot-pulse" style={{ animationDelay: '0.15s' }} />
                  <span className="dot-pulse" style={{ animationDelay: '0.3s' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div className="px-3 pb-3 pt-2 border-t border-white/10">
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about the game…"
                disabled={isTyping}
                className="chat-input flex-1"
                autoComplete="off"
              />
              <button
                onClick={handleSend}
                disabled={isTyping || !inputValue.trim()}
                className="send-btn"
                aria-label="Send"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
