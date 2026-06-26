export default function NavBar({ active, onNavigate }) {
  const tabs = [
    { id: 'home',       label: 'Home'       },
    { id: 'experience', label: 'Experience' },
    { id: 'tickets',    label: 'Tickets'    },
    { id: 'insights',   label: 'Insights'   },
  ]
  return (
    <nav className="nav-bar">
      <div className="nav-tabs">
        {tabs.map(t => (
          <button
            key={t.id}
            className={`nav-tab${active === t.id ? ' active' : ''}`}
            onClick={() => onNavigate(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
