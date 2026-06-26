import highlightsVideo from '../assets/highlights.mov'

export default function HomePage({ onNavigate }) {
  return (
    <div style={{ height: '100svh', overflow: 'hidden auto', background: '#000' }}>

      {/* ════════════════════════════════════════════════════
          HERO — full-screen highlights video
          ════════════════════════════════════════════════════ */}
      <section style={{
        position: 'relative', height: '100svh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', overflow: 'hidden',
      }}>

        {/* Video background */}
        <video
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          src={highlightsVideo}
          autoPlay muted loop playsInline
        />

        {/* Layered overlay: dark top for nav, lighter mid, dark bottom for text */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.88) 100%)',
        }} />

        {/* Subtle green tint at bottom */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%', pointerEvents: 'none',
          background: 'linear-gradient(to top, rgba(0,30,15,0.55) 0%, transparent 100%)',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, padding: '0 1.5rem', maxWidth: '720px' }}>

          {/* Season badge */}
          <div className="anim-fadeUp" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(0,212,110,0.12)', border: '1px solid rgba(0,212,110,0.35)',
            borderRadius: '20px', padding: '5px 14px', marginBottom: '1.5rem',
            animationDelay: '0ms',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', animation: 'insightBlink 1.2s ease infinite', display: 'inline-block' }} />
            <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', color: 'var(--green)', textTransform: 'uppercase' }}>
              Seattle SuperSonics · 2025–26 Season
            </span>
          </div>

          {/* Headline */}
          <h1 className="anim-fadeUp" style={{
            fontSize: 'clamp(2.8rem, 9vw, 6rem)',
            fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.95,
            color: '#fff', margin: '0 0 1.4rem',
            textShadow: '0 4px 40px rgba(0,0,0,0.6)',
            animationDelay: '70ms',
          }}>
            The Sonics<br />
            <span style={{ color: 'var(--green)' }}>Are Back.</span>
          </h1>

          {/* Sub-headline */}
          <p className="anim-fadeUp" style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
            color: 'rgba(255,255,255,0.75)', maxWidth: '500px',
            lineHeight: 1.7, margin: '0 auto 2.25rem',
            animationDelay: '140ms',
          }}>
            Seattle basketball is back — and it's smarter than ever.
            Watch live games, ask Sideline AI anything, and get tickets
            tailored to you in real time.
          </p>

          {/* CTAs */}
          <div className="anim-fadeUp" style={{
            display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center',
            animationDelay: '200ms',
          }}>
            <button
              onClick={() => onNavigate('experience')}
              style={{
                background: 'var(--green)', color: '#000',
                border: 'none', borderRadius: '10px',
                padding: '0.75rem 1.75rem',
                fontSize: '0.88rem', fontWeight: 800, cursor: 'pointer',
                boxShadow: '0 0 24px rgba(0,212,110,0.5)',
                transition: 'transform 0.15s, box-shadow 0.2s',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 0 36px rgba(0,212,110,0.7)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 0 24px rgba(0,212,110,0.5)' }}
            >
              Watch Live Game →
            </button>
            <button
              onClick={() => onNavigate('tickets')}
              style={{
                background: 'rgba(255,255,255,0.08)', color: '#fff',
                border: '1px solid rgba(255,255,255,0.22)', borderRadius: '10px',
                padding: '0.75rem 1.75rem',
                fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,212,110,0.5)'; e.currentTarget.style.background = 'rgba(0,212,110,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
            >
              Get Tickets
            </button>
          </div>
        </div>

        {/* Scroll chevron */}
        <div style={{
          position: 'absolute', bottom: '1.75rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
          color: 'rgba(255,255,255,0.35)', zIndex: 2,
        }}>
          <span style={{ fontSize: '0.58rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Scroll</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            style={{ animation: 'fadeUp 1.3s ease infinite alternate' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FEATURE SECTION
          ════════════════════════════════════════════════════ */}
      <section style={{
        background: 'var(--navy)',
        padding: '4rem 1.5rem',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>

          {/* Section header */}
          <div className="anim-fadeUp" style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <p style={{
              fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase',
              color: 'var(--green)', fontWeight: 700, marginBottom: '0.5rem',
            }}>
              Built for Sonics fans
            </p>
            <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 900, color: '#fff', margin: 0, lineHeight: 1.1 }}>
              A new way to experience<br />Seattle basketball
            </h2>
          </div>

          {/* Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
          }}>
            {[
              {
                icon: '🎥',
                title: 'Watch & Ask Live',
                desc: 'Stream live Sonics games and chat with Sideline AI in real time — play breakdowns, player reads, and momentum shifts as they happen.',
                tab: 'experience',
                cta: 'Open Game View',
              },
              {
                icon: '🎟️',
                title: 'Your Tickets, Matched',
                desc: 'AI learns your vibe — budget, energy level, location — and surfaces the right seats for the right game. No hunting required.',
                tab: 'tickets',
                cta: 'Find My Tickets',
              },
              {
                icon: '📊',
                title: 'Next-Gen Insights',
                desc: "Shot tracking, player speed, play-type classification. The same analytics powering the league's top broadcast teams — right in your pocket.",
                tab: 'insights',
                cta: 'See the Data',
              },
            ].map((f, i) => (
              <div
                key={f.title}
                className="anim-fadeUp"
                onClick={() => onNavigate(f.tab)}
                style={{
                  background: 'rgba(4,12,28,0.85)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '14px', padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.15s',
                  animationDelay: `${i * 80}ms`,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,212,110,0.3)'; e.currentTarget.style.boxShadow = '0 0 24px rgba(0,212,110,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <div style={{ fontSize: '1.65rem', marginBottom: '0.85rem' }}>{f.icon}</div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#fff', marginBottom: '0.45rem' }}>{f.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1.1rem' }}>{f.desc}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--green)', fontWeight: 700 }}>{f.cta} →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          ROSTER STRIP
          ════════════════════════════════════════════════════ */}
      <section style={{
        background: 'rgba(0,0,0,0.6)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '1.1rem 1.5rem',
      }}>
        <div style={{
          maxWidth: '900px', margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '0.75rem',
        }}>
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--green)', fontWeight: 700 }}>
            Tonight · vs Chicago Bulls · 7:30 PM PT
          </span>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[
              { name: 'Gary Payton', role: 'PG · #20' },
              { name: 'Shawn Kemp', role: 'PF · #40' },
              { name: 'Detlef Schrempf', role: 'SF · #11' },
              { name: 'Hersey Hawkins', role: 'SG · #33' },
            ].map(p => (
              <div key={p.name} style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff' }}>{p.name}</span>
                <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{p.role}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => onNavigate('experience')}
            style={{
              background: 'var(--green)', color: '#000', border: 'none',
              borderRadius: '7px', padding: '0.45rem 1rem',
              fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer',
              boxShadow: '0 0 12px rgba(0,212,110,0.4)',
              transition: 'box-shadow 0.2s, transform 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 20px rgba(0,212,110,0.65)'; e.currentTarget.style.transform = 'scale(1.04)' }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 12px rgba(0,212,110,0.4)'; e.currentTarget.style.transform = 'scale(1)' }}
          >
            Watch Live →
          </button>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          TICKER BAR
          ════════════════════════════════════════════════════ */}
      <div style={{
        background: 'rgba(1,8,20,0.95)',
        padding: '0.65rem 1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '2rem', flexWrap: 'wrap',
      }}>
        {[
          '🟢 SEA leads 96–88 · 4th QTR 2:14',
          'G. Payton — 18 pts · 8 ast · 4 stl',
          'S. Kemp — 22 pts · 11 reb',
          'Crowd: KeyArena sellout',
          'Next: SEA @ CHI · Nov 20',
        ].map(item => (
          <span key={item} style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
