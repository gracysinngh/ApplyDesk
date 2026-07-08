export default function Logo({ compact = false }) {
  return (
    <div className="app-logo">
      <div className="app-logo-icon" aria-hidden="true">
        <span className="logo-card logo-card-back" />
        <span className="logo-card logo-card-front">
          <span className="logo-check">✓</span>
        </span>
      </div>

      {!compact && (
        <span className="app-logo-name">
          Apply<span>Desk</span>
        </span>
      )}
    </div>
  )
}