const items = ['React', 'Node.js', 'Express', 'MongoDB', 'ASP.NET Core', 'C#', 'SQL Server', 'EF Core', 'PHP', 'MySQL', 'Tailwind CSS', 'Shopify', 'WordPress', 'Elementor']

export default function Marquee() {
  return (
    <div className="marquee" data-stretch aria-hidden="true">
      <span className="marquee-tag mono">Daily stack</span>
      <div className="marquee-track">
        {[0, 1].map(n => (
          <div key={n}>{items.map(i => <span key={i}>{i}<i>{'///'}</i></span>)}</div>
        ))}
      </div>
    </div>
  )
}
