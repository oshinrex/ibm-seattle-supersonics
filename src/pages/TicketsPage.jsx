import { useState, useEffect } from 'react'

const PACKAGES = [
  {
    id: 1, match: 96,
    label: 'Best Match',
    title: 'SuperSonics vs Chicago Bulls',
    desc: 'High-energy rivalry game — the matchup you have been waiting for.',
    date: 'Sat, Nov 15 · 7:30 PM',
    venue: 'KeyArena, Seattle',
    price: '$89',
    priceNote: 'from / ticket',
  },
  {
    id: 2, match: 88,
    label: 'Northwest Rival',
    title: 'SuperSonics vs Portland Trail Blazers',
    desc: 'Fast-paced divisional matchup — always competitive.',
    date: 'Thu, Nov 20 · 8:00 PM',
    venue: 'KeyArena, Seattle',
    price: '$62',
    priceNote: 'from / ticket',
  },
  {
    id: 3, match: 74,
    label: 'Premium',
    title: 'SuperSonics vs LA Lakers',
    desc: 'High-profile West Coast showdown — premium seating available.',
    date: 'Fri, Nov 28 · 6:00 PM',
    venue: 'KeyArena, Seattle',
    price: '$115',
    priceNote: 'from / ticket',
  },
  {
    id: 4, match: 68,
    label: 'Great Value',
    title: 'SuperSonics vs Utah Jazz',
    desc: 'Defensive chess match — perfect family night out.',
    date: 'Sat, Dec 6 · 7:00 PM',
    venue: 'KeyArena, Seattle',
    price: '$55',
    priceNote: 'from / ticket',
  },
]

function TicketCard({ game, delay }) {
  const [barWidth, setBarWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setBarWidth(game.match), 300 + delay)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="ticket-card anim-fadeUp" style={{ animationDelay: `${delay}ms` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="ticket-label">{game.label}</div>
          <div className="ticket-title">{game.title}</div>
          <div className="ticket-meta" style={{ marginTop: '3px' }}>{game.date}</div>
          <div className="ticket-meta">{game.venue}</div>
          <div style={{ marginTop: '0.55rem', fontSize: '0.72rem', color: 'var(--text-muted)', fontStyle: 'italic', lineHeight: 1.5 }}>
            {game.desc}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div className="ticket-price" style={{ color: 'var(--green)' }}>{game.price}</div>
          <div className="ticket-meta">{game.priceNote}</div>
        </div>
      </div>

      <div style={{ marginTop: '0.9rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
          <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            AI Match Score
          </span>
          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--green)' }}>
            {game.match}%
          </span>
        </div>
        <div className="ticket-match-bar">
          <div className="ticket-match-fill" style={{ width: `${barWidth}%` }} />
        </div>
      </div>

      <button className="ticket-btn">Get Tickets →</button>
    </div>
  )
}

export default function TicketsPage() {
  return (
    <div className="page-scroll" style={{ paddingBottom: '3rem' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '2rem 1.5rem 0' }}>

        {/* ── Fan Profile Card ───────────────────────────── */}
        <div
          className="anim-fadeUp"
          style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            padding: '1.25rem 1.4rem',
            marginBottom: '1.75rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
            gap: '1.25rem', flexWrap: 'wrap',
          }}
        >
          {/* Left: avatar + details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '50px', height: '50px', borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--green) 0%, #005f2b 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', fontWeight: 900, color: '#fff',
              boxShadow: '0 2px 8px rgba(0,132,61,0.3)',
            }}>
              AC
            </div>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.2 }}>Alex Chen</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>24 · Chicago, IL</div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
                <span className="fan-badge">Weekend Games</span>
                <span className="fan-badge">Family Buyer</span>
                <span className="fan-badge">Mid-tier Pricing</span>
              </div>
            </div>
          </div>

          {/* Right: budget */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border-soft)',
            borderRadius: '10px', padding: '0.75rem 1rem',
            textAlign: 'right',
          }}>
            <div style={{ fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '3px' }}>
              Budget
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--text)', lineHeight: 1 }}>
              $120
            </div>
            <div style={{ fontSize: '0.63rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              AI matched 4 games
            </div>
          </div>
        </div>

        {/* ── Page heading ───────────────────────────────── */}
        <div style={{ marginBottom: '1.25rem' }} className="anim-fadeUp">
          <p className="section-eyebrow">AI-Curated For You</p>
          <h2 className="section-title">Recommended Packages</h2>
          <p className="section-sub">
            Ranked by AI match score — high-energy matchups within Alex's $120 budget.
          </p>
        </div>

        {/* ── Ticket cards ───────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {PACKAGES.map((g, i) => <TicketCard key={g.id} game={g} delay={i * 80} />)}
        </div>

        {/* ── Suggested offers banner ─────────────────────── */}
        <div
          className="anim-fadeUp"
          style={{
            marginTop: '1.75rem',
            background: 'var(--green-light)',
            border: '1px solid var(--green-border)',
            borderRadius: '14px',
            padding: '1.1rem 1.4rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: '1rem', flexWrap: 'wrap',
            animationDelay: '360ms',
          }}
        >
          <div>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--green)', marginBottom: '3px' }}>
              Based on your preferences
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              Want something more specific?
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              Tell Sideline AI your preferred date, opponent, or budget.
            </div>
          </div>
          <button
            className="cta-tickets"
            style={{ whiteSpace: 'nowrap' }}
          >
            Ask Sideline AI →
          </button>
        </div>
      </div>
    </div>
  )
}
