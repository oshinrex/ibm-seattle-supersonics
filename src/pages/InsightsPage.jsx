import { useState, useEffect } from 'react'

const STATS = [
  { val: '58',   unit: '%',   label: 'Possession',        pct: 58 },
  { val: '47',   unit: '%',   label: 'Shot Accuracy',     pct: 47 },
  { val: '18.2', unit: 'mph', label: 'Peak Player Speed', pct: 91 },
  { val: '19',   unit: 'ft',  label: 'Avg Shot Distance', pct: 58 },
  { val: '64',   unit: 'pts', label: 'Pts in the Paint',  pct: 68 },
  { val: '22',   unit: 'TO',  label: 'Turnovers Forced',  pct: 82 },
]

const TIMELINE = [
  { time: '4:38', event: 'Payton forces turnover → fast break',  type: 'turnover' },
  { time: '3:52', event: 'Kemp alley-oop finish off lob pass',   type: 'score'    },
  { time: '3:14', event: 'Bulls timeout — momentum shift',       type: 'timeout'  },
  { time: '2:47', event: 'Pippen mid-range jumper — 88',        type: 'score'    },
  { time: '2:14', event: 'SEA 96–88 · Sonics lead by 8',        type: 'current'  },
]

const AI_INSIGHTS = [
  'Team A has increased scoring efficiency by 15% in the last quarter.',
  "Gary Payton's defensive pressure is generating a turnover every 3.2 minutes — league high tonight.",
  "Seattle's fast-break points (28) outpace Chicago's (9) by the largest margin this season.",
]

const typeColors = {
  turnover: 'var(--yellow)',
  score:    'var(--green)',
  timeout:  'var(--text-sub)',
  current:  'var(--green)',
}

const typeDotColors = {
  turnover: '#f0b429',
  score:    'var(--green)',
  timeout:  '#d0d7de',
  current:  'var(--green)',
}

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

export default function InsightsPage() {
  return (
    <div className="page-scroll" style={{ paddingBottom: '3rem' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '2.5rem 1.5rem 0' }}>

        {/* ── Header ──────────────────────────────────────── */}
        <div style={{ marginBottom: '1.75rem' }} className="anim-fadeUp">
          <p className="section-eyebrow">Real-Time Tracking</p>
          <h2 className="section-title" style={{ fontSize: '1.75rem', fontWeight: 900 }}>
            Game Insights
          </h2>
          <p className="section-sub">
            AI-computed motion analytics — possession, shot accuracy, player velocities, and play-type breakdowns.
          </p>
        </div>

        {/* ── Stat grid ───────────────────────────────────── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '0.85rem',
          marginBottom: '2rem',
        }}>
          {STATS.map((s, i) => <StatCard key={s.label} stat={s} delay={i * 70} />)}
        </div>

        {/* ── Player comparison ───────────────────────────── */}
        <div
          className="anim-fadeUp"
          style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            padding: '1.2rem 1.4rem',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
            animationDelay: '360ms',
          }}
        >
          <p style={{
            fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--green)', fontWeight: 700, marginBottom: '0.75rem'
          }}>
            Player Comparison
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {[
              { name: 'Gary Payton',  stat: '18 pts · 8 ast · 4 stl',  note: 'Highest defensive pressure rating', pct: 88 },
              { name: 'Shawn Kemp',   stat: '22 pts · 11 reb · 3 blk', note: 'Most explosive rim finisher',       pct: 94 },
            ].map(p => (
              <div key={p.name} style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-soft)',
                borderRadius: '10px', padding: '0.85rem 1rem',
              }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>{p.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--green)', fontWeight: 600, marginTop: '2px' }}>{p.stat}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '3px', lineHeight: 1.4 }}>{p.note}</div>
                <div className="stat-bar" style={{ marginTop: '0.6rem' }}>
                  <div className="stat-bar-fill" style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Play timeline ────────────────────────────────── */}
        <div className="anim-fadeUp" style={{ animationDelay: '420ms', marginBottom: '1.5rem' }}>
          <p style={{
            fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.75rem',
          }}>
            4th Quarter · Play Timeline
          </p>
          <div style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: '14px', overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
          }}>
            {TIMELINE.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '0.75rem 1.2rem',
                  borderBottom: i < TIMELINE.length - 1 ? '1px solid var(--border-soft)' : 'none',
                  background: item.type === 'current' ? 'var(--green-light)' : 'transparent',
                }}
              >
                <span style={{
                  fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)',
                  minWidth: '36px', fontVariantNumeric: 'tabular-nums',
                }}>{item.time}</span>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0, background: typeDotColors[item.type] }} />
                <span style={{
                  fontSize: '0.78rem',
                  color: item.type === 'current' ? 'var(--green)' : 'var(--text)',
                  fontWeight: item.type === 'current' ? 700 : 400,
                }}>
                  {item.event}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── AI-Generated Insights ────────────────────────── */}
        <div
          className="anim-fadeUp"
          style={{ animationDelay: '500ms' }}
        >
          <p style={{
            fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--green)', fontWeight: 700, marginBottom: '0.75rem'
          }}>
            AI-Generated Insights
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {AI_INSIGHTS.map((insight, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderLeft: '3px solid var(--green)',
                borderRadius: '10px',
                padding: '0.85rem 1rem',
                boxShadow: 'var(--shadow-sm)',
              }}>
                <div style={{
                  flexShrink: 0, width: '22px', height: '22px', borderRadius: '50%',
                  background: 'var(--green-light)', color: 'var(--green)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.6rem', fontWeight: 800, marginTop: '1px',
                }}>
                  AI
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text)', lineHeight: 1.6 }}>
                  {insight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
