// The ribbon from the logo: starts at a coral dot and draws itself in.
export default function Ribbon({ d, dot, viewBox, className, arrow }) {
  return (
    <svg className={`ribbon ${className}`} viewBox={viewBox} fill="none" aria-hidden="true">
      <path className="ribbon-base" d={d} pathLength="1" />
      <path className="ribbon-core" d={d} pathLength="1" />
      {arrow && <path className="ribbon-arrow" d={arrow} />}
      <circle className="ribbon-ring" cx={dot[0]} cy={dot[1]} r="42" /><circle className="ribbon-dot" cx={dot[0]} cy={dot[1]} r="22" />
    </svg>
  )
}
