import { useState, useEffect } from 'react'

const STATS = [
  { val: '47',   unit: 'mph',  label: 'Avg Shot Speed',      pct: 74 },
  { val: '18.2', unit: 'mph',  label: 'Peak Player Speed',   pct: 91 },
  { val: '19',   unit: 'ft',   label: 'Avg Shot Distance',   pct: 58 },
  { val: '3.1',  unit: 'sec',  label: 'Avg Transition Time', pct: 46 },
  { val: '64',   unit: 'pts',  label: 'Pts in the Paint',    pct: 68 },
  { val: '22',   unit: 'TO',   label: 'Turnovers Forced',    pct: 82 },
]

const TIMELINE = [
  { time: '4:38', event: 'Payton forces turnover → fast break', type: 'turnover' },
  { time: '3:52', event: 'Kemp alley-oop finish off lob pass', type: 'score' },
  { time: '3:14', event: 'Bulls timeout — momentum shift', type: 'timeout' },
  { time: '2:47', event: 'Pippen mid-range jumper — 88', type: 'score' },
  { time: '2:14', event: 'SEA 96–88 · Sonics lead by 8', type: 'current' },
]

function StatCard({ stat, delay }) {
  const [fill, setFill] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setFill(stat.pct), 400 + delay)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="stat-card anim-fadeUp" style={{ animationDelay: `${delay}ms` }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
        <span className="stat-val">{stat.val}</span>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stat.unit}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
      <div className="stat-bar">
        <div className="stat-bar-fill" style={{ width: `${fill}%`, transition: 'width 1.1s cubic-bezier(0.16,1,0.3,1)' }} />
      </div>
    </div>
  )
}

const typeColors = {
  turnover: 'var(--yellow)',
  score:    'var(--green)',
  timeout:  'rgba(255,255,255,0.4)',
  current:  'var(--green)',
}

export default function InsightsPage() {
  return (
    <div
      className="page-scroll"
      style={{ background: 'var(--navy)', paddingBottom: '3rem' }}
    >
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '2.5rem 1.5rem 0' }}>
        {/* Header */}
        <div style={{ marginBottom: '1.75rem' }} className="anim-fadeUp">
          <p style={{
            fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--green)', fontWeight: 700, marginBottom: '0.35rem'
          }}>
            Real-Time Tracking
          </p>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#fff', lineHeight: 1.15, margin: 0 }}>
            Game Insights
          </h2>
          <p style={{ marginTop: '0.4rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            AI-computed motion analytics — shot speeds, player velocities, and play-type breakdowns.
          </p>
        </div>

        {/* Stat grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '0.85rem',
          marginBottom: '2rem'
        }}>
          {STATS.map((s, i) => <StatCard key={s.label} stat={s} delay={i * 70} />)}
        </div>

        {/* Play timeline */}
        <div className="anim-fadeUp" style={{ animationDelay: '420ms' }}>
          <p style={{
            fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.85rem'
          }}>
            4th Quarter · Play Timeline
          </p>

          <div style={{
            background: 'rgba(4,12,28,0.75)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '14px', overflow: 'hidden'
          }}>
            {TIMELINE.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '0.75rem 1.2rem',
                  borderBottom: i < TIMELINE.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  background: item.type === 'current' ? 'rgba(0,212,110,0.05)' : 'transparent',
                }}
              >
                <span style={{
                  fontSize: '0.68rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)',
                  minWidth: '36px', fontVariantNumeric: 'tabular-nums'
                }}>{item.time}</span>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0, background: typeColors[item.type] }} />
                <span style={{ fontSize: '0.78rem', color: item.type === 'current' ? '#fff' : 'rgba(255,255,255,0.7)' }}>
                  {item.event}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Player spotlight */}
        <div
          className="glass glass-green anim-fadeUp"
          style={{ marginTop: '1.75rem', padding: '1.2rem 1.4rem', animationDelay: '500ms' }}
        >
          <p style={{
            fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--green)', fontWeight: 700, marginBottom: '0.6rem'
          }}>
            AI Player Spotlight
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            {[
              { name: 'Gary Payton', stat: '18 pts · 8 ast · 4 stl', note: 'Highest defensive pressure rating' },
              { name: 'Shawn Kemp',  stat: '22 pts · 11 reb · 3 blk', note: 'Most explosive rim finisher' },
            ].map(p => (
              <div key={p.name} style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '10px', padding: '0.75rem 0.9rem'
              }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>{p.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--green)', fontWeight: 600, marginTop: '2px' }}>{p.stat}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '3px' }}>{p.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
