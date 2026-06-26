export default function FanProfile() {
  return (
    <div className="glass glass-green fan-card anim-fadeIn">
      <div className="fan-name">Alex Chen</div>
      <div className="fan-meta">24 · Chicago, IL</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '0.55rem' }}>
        <span className="fan-badge">🎧 Concert-goer</span>
        <span className="fan-badge">⚡ High-energy games</span>
      </div>

      <div className="fan-budget">
        Budget <strong>$120</strong>
      </div>
    </div>
  )
}
