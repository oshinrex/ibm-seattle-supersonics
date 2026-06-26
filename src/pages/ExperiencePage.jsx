import Scoreboard from '../components/Scoreboard'
import ChatPanel from '../components/ChatPanel'
import mockVideo from '../assets/mock-recording.mov'

export default function ExperiencePage({ onNavigateToTickets }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100svh', background: '#000',
      paddingTop: '52px', overflow: 'hidden',
    }}>

      {/* ── Scoreboard bar ──────────────────────────────────── */}
      <div style={{
        flexShrink: 0, display: 'flex', justifyContent: 'center', alignItems: 'center',
        padding: '0.5rem 1rem',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(1,8,20,0.95)',
      }}>
        <Scoreboard />
      </div>

      {/* ── Main split ──────────────────────────────────────── */}
      <div className="exp-split" style={{
        flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden',
      }}>

        {/* Video — takes remaining width on desktop, fixed height on mobile */}
        <div className="exp-video" style={{
          flex: 1, position: 'relative', background: '#000', minWidth: 0,
        }}>
          <video
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            autoPlay muted loop playsInline
            src={mockVideo}
            poster="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80"
          />

          {/* Right-side vignette for desktop readability */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'linear-gradient(to right, rgba(0,0,0,0.12) 0%, transparent 25%, transparent 65%, rgba(0,0,0,0.5) 100%)',
          }} />

          {/* Live badge */}
          <div style={{
            position: 'absolute', top: '0.75rem', left: '0.75rem',
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(0,212,110,0.3)',
            borderRadius: '6px', padding: '4px 10px',
          }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%', background: '#ff3b3b',
              display: 'inline-block', animation: 'insightBlink 1s ease infinite',
            }} />
            <span style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', color: '#fff', textTransform: 'uppercase' }}>
              Live
            </span>
          </div>

          {/* Game label — bottom-left, hidden on mobile to save space */}
          <div className="exp-game-label" style={{
            position: 'absolute', bottom: '0.9rem', left: '0.9rem', pointerEvents: 'none',
          }}>
            <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--green)', fontWeight: 700, opacity: 0.85 }}>
              KeyArena · Seattle
            </div>
            <div style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.4rem)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginTop: '2px', textShadow: '0 2px 16px rgba(0,0,0,0.8)' }}>
              Seattle SuperSonics<br />
              <span style={{ color: 'var(--green)' }}>1995 – 96 Season</span>
            </div>
          </div>
        </div>

        {/* Chat sidebar */}
        <div className="exp-chat" style={{
          width: '360px', flexShrink: 0, display: 'flex', flexDirection: 'column',
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(1,8,20,0.97)', overflow: 'hidden',
        }}>
          <ChatPanel onNavigateToTickets={onNavigateToTickets} inSidebar />
        </div>
      </div>

      <style>{`
        /* ── Mobile: video on top (40%), chat below (60%) ── */
        @media (max-width: 768px) {
          .exp-split {
            flex-direction: column !important;
          }
          .exp-video {
            flex: none !important;
            height: 38% !important;
            width: 100% !important;
          }
          .exp-chat {
            flex: 1 !important;
            width: 100% !important;
            border-left: none !important;
            border-top: 1px solid rgba(255,255,255,0.07) !important;
            min-height: 0;
          }
          .exp-game-label {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
