import highlightsVideo from '../assets/highlights.mov'
import ibmLogo from '../assets/IBM.svg'
import ssLogo  from '../assets/sslogo.png'

export default function SplashPage({ onEnter }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#000',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
      zIndex: 100,
    }}>
      {/* Background video */}
      <video
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        src={highlightsVideo}
        autoPlay muted loop playsInline
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.75) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Subtle green bottom tint */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
        background: 'linear-gradient(to top, rgba(0,30,15,0.6) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* SuperSonics logo — top left */}
      <div style={{
        position: 'absolute', top: '1.1rem', left: '1.1rem', zIndex: 2,
      }}>
        <img src={ssLogo} alt="Seattle SuperSonics" style={{ height: '52px', width: 'auto', display: 'block', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.45))' }} />
      </div>

      {/* Centre content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 2rem', maxWidth: '480px' }}>
        {/* Thin rule — like myWimbledon */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '1.1rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.35)', maxWidth: '50px' }} />
          <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>
            Seattle SuperSonics
          </span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.35)', maxWidth: '50px' }} />
        </div>

        <h1 style={{
          fontSize: 'clamp(2.4rem, 11vw, 5rem)',
          fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 0.95,
          color: '#fff', margin: '0 0 0.3rem',
          textTransform: 'uppercase',
          textShadow: '0 4px 32px rgba(0,0,0,0.5)',
        }}>
          Unlock the Full<br />
          <span style={{ color: '#4ade80' }}>Experience</span>
        </h1>

        <p style={{
          fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)',
          lineHeight: 1.6, margin: '1rem auto 2rem', maxWidth: '340px',
        }}>
          Live games. Real-time AI. Tickets made for you.
        </p>

        {/* Enter CTA */}
        <button
          onClick={onEnter}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: '#fff', color: '#1f2328',
            border: 'none', borderRadius: '12px',
            padding: '0.85rem 2.25rem',
            fontSize: '0.95rem', fontWeight: 800, cursor: 'pointer',
            letterSpacing: '0.01em',
            boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
            transition: 'transform 0.15s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 6px 32px rgba(0,0,0,0.4)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.3)' }}
        >
          Enter App
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>

        {/* Ghost secondary link */}
        <div style={{ marginTop: '1.1rem' }}>
          <button
            onClick={onEnter}
            style={{
              background: 'none', border: '1px solid rgba(255,255,255,0.35)',
              borderRadius: '10px', padding: '0.55rem 1.5rem',
              fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)',
              cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: '7px',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(74,222,128,0.55)'; e.currentTarget.style.color = '#fff' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)' }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
            Sign in or create an account
          </button>
        </div>
      </div>

      {/* IBM logo — bottom right */}
      <div style={{
        position: 'absolute', bottom: '1.5rem', right: '1.5rem', zIndex: 2,
        display: 'flex', alignItems: 'center', gap: '6px', opacity: 0.8,
      }}>
        <span style={{ fontSize: '0.58rem', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
          Powered by
        </span>
        <img src={ibmLogo} alt="IBM" style={{ height: '14px', filter: 'brightness(0) invert(1)', opacity: 0.75 }} />
      </div>
    </div>
  )
}
