import { useState, useEffect } from 'react'
import FanProfile from '../components/FanProfile'

const GAMES = [
  {
    id: 1, match: 96,
    date: 'Sat, Nov 15 · 7:30 PM',
    home: 'Seattle SuperSonics', away: 'Chicago Bulls',
    venue: 'KeyArena, Seattle', price: '$89',
    label: 'Best Match', highlight: 'High-energy rivalry game',
  },
  {
    id: 2, match: 88,
    date: 'Thu, Nov 20 · 8:00 PM',
    home: 'Seattle SuperSonics', away: 'Portland Trail Blazers',
    venue: 'KeyArena, Seattle', price: '$62',
    label: 'Northwest Rival', highlight: 'Fast-paced divisional matchup',
  },
  {
    id: 3, match: 74,
    date: 'Fri, Nov 28 · 6:00 PM',
    home: 'Seattle SuperSonics', away: 'LA Lakers',
    venue: 'KeyArena, Seattle', price: '$115',
    label: 'Premium', highlight: 'High-profile West Coast showdown',
  },
  {
    id: 4, match: 68,
    date: 'Sat, Dec 6 · 7:00 PM',
    home: 'Seattle SuperSonics', away: 'Utah Jazz',
    venue: 'KeyArena, Seattle', price: '$55',
    label: 'Great Value', highlight: 'Defensive chess match',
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="ticket-label">{game.label}</div>
          <div className="ticket-title">{game.home} vs {game.away}</div>
          <div className="ticket-meta">{game.date}</div>
          <div className="ticket-meta">{game.venue}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="ticket-price">{game.price}</div>
          <div className="ticket-meta">from / ticket</div>
        </div>
      </div>

      <div style={{ marginTop: '0.6rem', fontSize: '0.67rem', color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>
        ⚡ {game.highlight}
      </div>

      <div style={{ marginTop: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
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
    <div
      className="page-scroll"
      style={{ background: 'var(--navy)', paddingBottom: '3rem' }}
    >
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '2rem 1.5rem 0' }}>

        {/* ── Fan profile banner ─────────────────────────── */}
        <div
          className="glass glass-green anim-fadeUp"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: '1.25rem', padding: '1.1rem 1.4rem', marginBottom: '1.75rem',
            flexWrap: 'wrap',
          }}
        >
          {/* Left: fan details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Avatar circle */}
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--green) 0%, #007a3d 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem', fontWeight: 900, color: '#000',
            }}>
              AC
            </div>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>Alex Chen</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '1px' }}>24 · Chicago, IL</div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                <span className="fan-badge">🎧 Concert-goer</span>
                <span className="fan-badge">⚡ High-energy games</span>
              </div>
            </div>
          </div>

          {/* Right: budget + AI note */}
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '3px' }}>
              Budget
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--yellow)', lineHeight: 1 }}>
              $120
            </div>
            <div style={{ fontSize: '0.63rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              AI matched 4 upcoming games
            </div>
          </div>
        </div>

        {/* ── Page heading ───────────────────────────────── */}
        <div style={{ marginBottom: '1.25rem' }} className="anim-fadeUp" style={{ animationDelay: '80ms' }}>
          <p style={{
            fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--green)', fontWeight: 700, marginBottom: '0.3rem'
          }}>
            AI-Curated For You
          </p>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff', lineHeight: 1.15, margin: 0 }}>
            Recommended Games
          </h2>
          <p style={{ marginTop: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Ranked by AI match score — high-energy, fast-paced matchups within Alex's $120 budget.
          </p>
        </div>

        {/* ── Ticket cards ───────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {GAMES.map((g, i) => <TicketCard key={g.id} game={g} delay={i * 80} />)}
        </div>

        {/* ── Bottom CTA ─────────────────────────────────── */}
        <div
          className="glass glass-green anim-fadeUp"
          style={{
            marginTop: '1.75rem', padding: '1.1rem 1.4rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: '1rem', flexWrap: 'wrap', animationDelay: '360ms'
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>
              Want something more specific?
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              Tell Sideline AI your preferred date, opponent, or budget.
            </div>
          </div>
          <button className="cta-tickets" style={{ whiteSpace: 'nowrap' }}>
            Ask Sideline AI →
          </button>
        </div>
      </div>
    </div>
  )
}
