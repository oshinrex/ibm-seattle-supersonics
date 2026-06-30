import ibmLogo from '../assets/IBM.svg'
import ssLogo  from '../assets/sslogo.png'

const TABS = [
  {
    id: 'home',
    label: 'Home',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#00843d' : '#6e7781'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/>
        <path d="M9 21V12h6v9"/>
      </svg>
    ),
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#00843d' : '#6e7781'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polygon points="10 8 16 12 10 16 10 8" fill={active ? '#00843d' : '#6e7781'} stroke="none"/>
      </svg>
    ),
  },
  {
    id: 'tickets',
    label: 'Tickets',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#00843d' : '#6e7781'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v2a2 2 0 0 0 0 4v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a2 2 0 0 0 0-4V9z"/>
      </svg>
    ),
  },
  {
    id: 'insights',
    label: 'Insights',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#00843d' : '#6e7781'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6"  y1="20" x2="6"  y2="14"/>
      </svg>
    ),
  },
  {
    id: 'more',
    label: 'More',
    icon: (active) => (
      /* Three vertical dots — exactly like Wimbledon "More" */
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#00843d' : '#6e7781'}>
        <circle cx="12" cy="5"  r="1.5"/>
        <circle cx="12" cy="12" r="1.5"/>
        <circle cx="12" cy="19" r="1.5"/>
      </svg>
    ),
  },
]

export default function NavBar({ active, onNavigate }) {
  return (
    <>
      {/* ── Top header bar ─────────────────────────────────── */}
      <header className="top-header">
        {/* Left: SuperSonics logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src={ssLogo} alt="Seattle SuperSonics" style={{ height: '36px', width: 'auto', display: 'block' }} />
          <div style={{ lineHeight: 1.15 }}>
            <div style={{ fontSize: '0.58rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Seattle · 2025–26
            </div>
          </div>
        </div>

        {/* Right: IBM logo */}
        <img
          src={ibmLogo}
          alt="IBM"
          style={{ height: '14px', display: 'block', opacity: 0.75 }}
        />
      </header>

      {/* ── Bottom tab bar ──────────────────────────────────── */}
      <nav className="bottom-nav">
        {TABS.map(tab => {
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              className={`bottom-nav-tab${isActive ? ' active' : ''}`}
              onClick={() => onNavigate(tab.id)}
              aria-label={tab.label}
            >
              <span className="bottom-nav-icon">{tab.icon(isActive)}</span>
              <span className="bottom-nav-label" style={{ color: isActive ? '#00843d' : '#6e7781' }}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
