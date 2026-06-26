export default function LiveInsight({ data }) {
  if (!data) return null
  return (
    <div className="glass glass-green insight-card anim-fadeIn">
      <div className="insight-title">
        <span className="insight-dot" />
        Live Insight
      </div>
      <div className="insight-row">
        <span className="insight-label">Shot Distance</span>
        <span className="insight-val">{data.distance}</span>
      </div>
      <div className="insight-row">
        <span className="insight-label">Est. Speed</span>
        <span className="insight-val">{data.speed}</span>
      </div>
      <div className="insight-row">
        <span className="insight-label">Play Type</span>
        <span className="insight-val">{data.type}</span>
      </div>
    </div>
  )
}
