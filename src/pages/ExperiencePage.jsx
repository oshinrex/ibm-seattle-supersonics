import Scoreboard from '../components/Scoreboard'
import ChatPanel from '../components/ChatPanel'
import mockVideo from '../assets/mock-recording.mov'

export default function ExperiencePage({ onNavigateToTickets }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: 'calc(100svh - 60px)', background: 'var(--surface)',
      paddingTop: '56px', overflow: 'hidden',
    }}>

      {/* ── Header bar: LIVE GAME EXPERIENCE label + Scoreboard ── */}
      <div style={{
        flexShrink: 0,
        background: 'var(--bg)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.55rem 1.25rem',
        gap: '1rem', flexWrap: 'wrap',
      }}>
        {/* Left: live label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: '#fff0f0', border: '1px solid #fecaca',
            borderRadius: '6px', padding: '3px 10px',
          }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%', background: '#ef4444',
              display: 'inline-block', animation: 'livePulse 1.2s ease infinite',
            }} />
            <span style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', color: '#dc2626', textTransform: 'uppercase' }}>
              Live
            </span>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Live Game Experience
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>KeyArena · Seattle · 2025–26</div>
          </div>
        </div>

        {/* Centre: Scoreboard */}
        <Scoreboard />

        {/* Right: quarter info */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Quarter</div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--text)' }}>4th · 2:14</div>
        </div>
      </div>

      {/* ── Main split: video left, chat right ──────────────────── */}
      <div className="exp-split" style={{
        flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden',
      }}>

        {/* Video pane */}
        <div className="exp-video" style={{
          flex: 1, position: 'relative', background: '#000', minWidth: 0,
        }}>
          <video
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            autoPlay muted loop playsInline
            src={mockVideo}
            poster="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80"
          />

          {/* Subtle right-edge vignette for readability */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'linear-gradient(to right, transparent 70%, rgba(0,0,0,0.35) 100%)',
          }} />

          {/* Game label overlay — bottom left */}
          <div className="exp-game-label" style={{
            position: 'absolute', bottom: '1rem', left: '1rem', pointerEvents: 'none',
          }}>
            <div className="glass" style={{ padding: '0.65rem 1rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#4ade80', fontWeight: 700, opacity: 0.9 }}>
                Seattle SuperSonics
              </div>
              <div style={{ fontSize: 'clamp(0.82rem, 2vw, 1.1rem)', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginTop: '2px', textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}>
                1995 – 96 Season
              </div>
            </div>
          </div>
        </div>

        {/* Chat sidebar */}
        <div className="exp-chat" style={{
          width: '360px', flexShrink: 0, display: 'flex', flexDirection: 'column',
          borderLeft: '1px solid var(--border)',
          background: 'var(--bg)', overflow: 'hidden',
        }}>
          <ChatPanel onNavigateToTickets={onNavigateToTickets} inSidebar />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-split { flex-direction: column !important; }
          .exp-video { flex: none !important; height: 40% !important; width: 100% !important; }
          .exp-chat { flex: 1 !important; width: 100% !important; border-left: none !important; border-top: 1px solid var(--border) !important; min-height: 0; }
          .exp-game-label { display: none !important; }
        }
      `}</style>
    </div>
  )
}
