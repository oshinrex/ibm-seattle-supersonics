import ibmLogo from '../assets/IBM.svg'
import ssLogo  from '../assets/sslogo.png'
import highlightsVideo from '../assets/highlights.mov'
import mockVideo from '../assets/mock-recording.mov'
import { useState } from 'react'

/* ── Story bubble data ─────────────────────────────────── */
const STORIES = [
  { id: 1, label: 'GAME 1',    sub: 'Day 1 Live',           live: true,  green: true  },
  { id: 2, label: null,        sub: 'Payton vs. MJ',        live: true,  green: false, initials: 'GP' },
  { id: 3, label: 'ARENA',     sub: 'Around the Court',     live: false, green: false },
  { id: 4, label: null,        sub: 'Kemp Highlights',      live: false, green: false, initials: 'SK' },
  { id: 5, label: null,        sub: 'Sonics vs. Jazz',      live: false, green: false, initials: 'SJ' },
]

/* ── Featured cards ─────────────────────────────────────── */
const FEATURED = [
  { id: 1, title: 'Payton steals the show',     tag: 'GAME RECAP' },
  { id: 2, title: 'Kemp\'s monster dunk',       tag: 'HIGHLIGHTS' },
  { id: 3, title: 'KeyArena sold out tonight',  tag: 'NEWS' },
  { id: 4, title: 'AI match analysis: SEA 96',  tag: 'INSIGHTS' },
]

function StoryBubble({ story, onNavigate }) {
  return (
    <button
      onClick={() => onNavigate('experience')}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: '6px', background: 'none', border: 'none', cursor: 'pointer',
        padding: '0 4px', flexShrink: 0, width: '72px',
      }}
    >
      {/* Circle */}
      <div style={{
        width: '60px', height: '60px', borderRadius: '50%',
        border: `2.5px solid ${story.live ? '#dc2626' : story.green ? '#00843d' : '#e5e7eb'}`,
        padding: '2px', position: 'relative', flexShrink: 0,
      }}>
        <div style={{
          width: '100%', height: '100%', borderRadius: '50%',
          background: story.green
            ? 'linear-gradient(135deg, #00843d 0%, #003d1f 100%)'
            : 'linear-gradient(135deg, #3a3a3a 0%, #1a1a1a 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', position: 'relative',
        }}>
          {story.label ? (
            <span style={{ fontSize: '0.62rem', fontWeight: 900, color: '#fff', letterSpacing: '0.04em', textAlign: 'center', lineHeight: 1.1 }}>
              {story.label}
            </span>
          ) : (
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#fff' }}>{story.initials}</span>
          )}
          {/* LIVE badge */}
          {story.live && (
            <div style={{
              position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)',
              background: '#dc2626', borderRadius: '3px', padding: '1px 5px',
              fontSize: '0.48rem', fontWeight: 800, color: '#fff', letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
            }}>
              LIVE
            </div>
          )}
        </div>
      </div>
      {/* Label below */}
      <span style={{
        fontSize: '0.62rem', color: '#1f2328', fontWeight: 500,
        textAlign: 'center', lineHeight: 1.3, width: '68px',
        overflow: 'hidden', display: '-webkit-box',
        WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
      }}>
        {story.sub}
      </span>
    </button>
  )
}

export default function HomePage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('latest')

  return (
    <div style={{
      height: 'calc(100svh - 60px)', overflow: 'hidden auto',
      background: '#fff', paddingTop: '56px', marginBottom: '60px',
    }}>

      {/* ══════════════════════════════════════════════════════
          DATE / SEASON STRIP  (below fixed top-header)
          ══════════════════════════════════════════════════════ */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.7rem 1.1rem 0.5rem',
        borderBottom: '1px solid var(--border-soft)',
        background: '#fff',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src={ssLogo} alt="Seattle SuperSonics" style={{ height: '30px', width: 'auto', display: 'block' }} />
          <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text)', letterSpacing: '-0.01em' }}>
            Oct 28 – Apr 13 · 2025–26
          </span>
        </div>
        <img src={ibmLogo} alt="IBM" style={{ height: '14px', opacity: 0.75 }} />
      </div>

      {/* ══════════════════════════════════════════════════════
          LATEST / LIVE TAB STRIP
          ══════════════════════════════════════════════════════ */}
      <div style={{
        display: 'flex', alignItems: 'center',
        gap: '0', paddingLeft: '1.1rem',
        borderBottom: '1px solid var(--border)',
        background: '#fff',
      }}>
        {/* Latest tab */}
        <button
          onClick={() => setActiveTab('latest')}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '0.75rem 0.2rem',
            marginRight: '1.25rem',
            fontSize: '1rem', fontWeight: 700,
            color: activeTab === 'latest' ? 'var(--green)' : 'var(--text-muted)',
            borderBottom: activeTab === 'latest' ? '2.5px solid var(--green)' : '2.5px solid transparent',
            transition: 'color 0.15s',
            letterSpacing: '-0.01em',
          }}
        >
          Latest
        </button>

        {/* ● LIVE pill + Video and Radio */}
        <button
          onClick={() => setActiveTab('live')}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '0.75rem 0',
            borderBottom: activeTab === 'live' ? '2.5px solid var(--green)' : '2.5px solid transparent',
          }}
        >
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            background: '#00843d', borderRadius: '20px',
            padding: '2px 8px 2px 5px',
            fontSize: '0.72rem', fontWeight: 700, color: '#fff',
            letterSpacing: '0.04em',
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#fff', flexShrink: 0 }} />
            LIVE
          </span>
          <span style={{
            fontSize: '1rem', fontWeight: activeTab === 'live' ? 700 : 500,
            color: activeTab === 'live' ? 'var(--green)' : 'var(--text-muted)',
            letterSpacing: '-0.01em',
          }}>
            Video and Radio
          </span>
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════
          STORY BUBBLES — horizontal scroll
          ══════════════════════════════════════════════════════ */}
      <div style={{
        background: '#f7f8fa',
        borderBottom: '1px solid var(--border)',
        padding: '0.85rem 1.1rem',
        overflowX: 'auto', overflowY: 'hidden',
        display: 'flex', gap: '0.25rem',
        scrollbarWidth: 'none',
        WebkitOverflowScrolling: 'touch',
      }}>
        {STORIES.map(s => (
          <StoryBubble key={s.id} story={s} onNavigate={onNavigate} />
        ))}
      </div>

      {/* ══════════════════════════════════════════════════════
          DARK GREEN FEATURED SECTION
          ══════════════════════════════════════════════════════ */}
      <div style={{
        background: '#0d2b1a',
        padding: '2rem 0 1.25rem',
        position: 'relative',
      }}>
        {/* Decorative four-point star — top */}
        <div style={{ textAlign: 'center', marginBottom: '0.6rem' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#f0b429" style={{ opacity: 0.9 }}>
            <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"/>
          </svg>
        </div>

        <h2 style={{
          textAlign: 'center', color: '#fff',
          fontSize: '2rem', fontWeight: 900,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          margin: '0 0 0.6rem',
        }}>
          Featured
        </h2>

        {/* Decorative star — bottom */}
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#f0b429" style={{ opacity: 0.9 }}>
            <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"/>
          </svg>
        </div>

        {/* 2-col photo-style card grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '2px', margin: '0',
        }}>
          {FEATURED.map((card, i) => (
            <button
              key={card.id}
              onClick={() => onNavigate(i % 2 === 0 ? 'experience' : 'insights')}
              style={{
                position: 'relative', overflow: 'hidden',
                aspectRatio: '1 / 1.05',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}
            >
              {/* Video/image background */}
              {i === 0 ? (
                <video
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  src={highlightsVideo} autoPlay muted loop playsInline
                />
              ) : i === 1 ? (
                <video
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  src={mockVideo} autoPlay muted loop playsInline
                />
              ) : (
                <div style={{
                  width: '100%', height: '100%',
                  background: i === 2
                    ? 'linear-gradient(135deg, #1a4a2a 0%, #0d2b1a 100%)'
                    : 'linear-gradient(135deg, #0d3320 0%, #061809 100%)',
                }} />
              )}

              {/* Gradient overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.08) 60%)',
              }} />

              {/* Text */}
              <div style={{
                position: 'absolute', bottom: '0.7rem', left: '0.7rem', right: '0.7rem',
              }}>
                <div style={{
                  fontSize: '0.52rem', fontWeight: 700, color: '#4ade80',
                  letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '3px',
                }}>
                  {card.tag}
                </div>
                <div style={{
                  fontSize: '0.8rem', fontWeight: 700, color: '#fff', lineHeight: 1.25,
                }}>
                  {card.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          TONIGHT'S GAME STRIP
          ══════════════════════════════════════════════════════ */}
      <div style={{
        background: '#fff',
        borderTop: '1px solid var(--border)',
        padding: '0.9rem 1.1rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: '0.75rem', flexWrap: 'wrap',
      }}>
        <div>
          <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--green)', marginBottom: '2px' }}>
            Tonight
          </div>
          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text)' }}>
            SuperSonics vs Chicago Bulls
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '1px' }}>
            7:30 PM PT · KeyArena
          </div>
        </div>
        <button
          onClick={() => onNavigate('experience')}
          style={{
            background: 'var(--green)', color: '#fff', border: 'none',
            borderRadius: '8px', padding: '0.55rem 1.1rem',
            fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,132,61,0.3)',
            whiteSpace: 'nowrap', transition: 'box-shadow 0.15s, transform 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,132,61,0.4)'; e.currentTarget.style.transform = 'scale(1.03)' }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,132,61,0.3)'; e.currentTarget.style.transform = 'scale(1)' }}
        >
          Watch Live →
        </button>
      </div>

      {/* Powered by IBM */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '6px', padding: '1rem 0 1.25rem', opacity: 0.5,
        background: '#fff',
      }}>
        <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 500 }}>Powered by</span>
        <img src={ibmLogo} alt="IBM" style={{ height: '11px' }} />
      </div>
    </div>
  )
}
