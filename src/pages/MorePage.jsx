import ibmLogo from '../assets/IBM.svg'

const TILE_ROWS = [
  [
    {
      title: 'News',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      ),
      tab: 'insights',
    },
    {
      title: 'Video',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <polygon points="10 9 15 12 10 15 10 9" fill="var(--green)" stroke="none"/>
        </svg>
      ),
      tab: 'experience',
    },
  ],
  [
    {
      title: 'Player Profiles',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
      ),
      tab: 'insights',
    },
    {
      title: 'Shop',
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      ),
      tab: 'tickets',
    },
  ],
]

const LIST_ROWS = [
  {
    title: 'Tickets',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v2a2 2 0 0 0 0 4v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a2 2 0 0 0 0-4V9z"/>
      </svg>
    ),
    tab: 'tickets',
  },
  {
    title: 'Game Insights',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    tab: 'insights',
  },
  {
    title: 'Experience',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polygon points="10 8 16 12 10 16 10 8" fill="var(--green)" stroke="none"/>
      </svg>
    ),
    tab: 'experience',
  },
]

export default function MorePage({ onNavigate }) {
  return (
    <div className="page-scroll" style={{ paddingBottom: '2rem' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '1.5rem 1rem 0' }}>

        {/* Section eyebrow */}
        <div style={{ marginBottom: '1rem' }}>
          <p className="section-eyebrow">SuperSonics App</p>
          <h2 className="section-title" style={{ fontSize: '1.4rem' }}>More</h2>
        </div>

        {/* Sign-in row — Wimbledon style */}
        <button
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '0.9rem',
            background: 'var(--bg)', border: '1px solid var(--border)',
            borderRadius: '14px', padding: '1rem 1.1rem',
            cursor: 'pointer', marginBottom: '1.25rem',
            boxShadow: 'var(--shadow-sm)', transition: 'border-color 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green-border)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
        >
          <div style={{
            width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, var(--green) 0%, #005f2b 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: '0.7rem', fontWeight: 800,
          }}>AC</div>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)' }}>Alex Chen</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>View profile & preferences</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>

        {/* 2×2 tile grid */}
        {TILE_ROWS.map((row, ri) => (
          <div key={ri} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
            {row.map(tile => (
              <button
                key={tile.title}
                onClick={() => onNavigate(tile.tab)}
                style={{
                  background: 'var(--bg)', border: '1px solid var(--border)',
                  borderRadius: '14px', padding: '1.25rem 1.1rem 1rem',
                  cursor: 'pointer', textAlign: 'left',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'flex-start', justifyContent: 'space-between',
                  gap: '0.85rem', boxShadow: 'var(--shadow-sm)',
                  transition: 'border-color 0.15s, box-shadow 0.15s',
                  minHeight: '100px',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green-border)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,132,61,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
              >
                {tile.icon}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)' }}>{tile.title}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        ))}

        {/* List rows */}
        <div style={{
          background: 'var(--bg)', border: '1px solid var(--border)',
          borderRadius: '14px', overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)', marginBottom: '1.25rem',
        }}>
          {LIST_ROWS.map((row, i) => (
            <button
              key={row.title}
              onClick={() => onNavigate(row.tab)}
              style={{
                width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                padding: '0.85rem 1.1rem',
                borderBottom: i < LIST_ROWS.length - 1 ? '1px solid var(--border-soft)' : 'none',
                display: 'flex', alignItems: 'center', gap: '0.85rem',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none' }}
            >
              <span style={{ color: 'var(--green)', display: 'flex', flexShrink: 0 }}>{row.icon}</span>
              <span style={{ flex: 1, fontSize: '0.9rem', fontWeight: 600, color: 'var(--text)', textAlign: 'left' }}>{row.title}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          ))}
        </div>

        {/* IBM attribution */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '6px', paddingTop: '0.25rem', paddingBottom: '0.5rem', opacity: 0.5,
        }}>
          <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 500 }}>Powered by</span>
          <img src={ibmLogo} alt="IBM" style={{ height: '11px' }} />
        </div>
      </div>
    </div>
  )
}
