export default function Scoreboard() {
  return (
    <div className="scoreboard">
      {/* Left team */}
      <div className="sb-team">
        <span className="sb-city">SEA</span>
        <span className="sb-name">SuperSonics</span>
      </div>

      {/* Centre: score + meta */}
      <div className="sb-center">
        <div className="sb-score">
          <span className="sb-num">96</span>
          <span className="sb-dash">–</span>
          <span className="sb-num">88</span>
        </div>
        <div className="sb-meta">
          <span className="sb-qtr">4th Qtr</span>
          <span className="sb-dot" />
          <span className="sb-clock">2:14</span>
        </div>
      </div>

      {/* Right team */}
      <div className="sb-team sb-team-r">
        <span className="sb-city" style={{ color: 'var(--text-muted)' }}>CHI</span>
        <span className="sb-name">Bulls</span>
      </div>
    </div>
  )
}
