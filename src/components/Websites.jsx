import { useState } from 'react'
import { siteFilters, websites } from '../data'

export default function Websites() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? websites : websites.filter(w => w.type === filter)

  return (
    <section className="section section-white" id="websites">
      <div className="wrap">
        <div className="section-head">
          <h2>Client websites</h2>
          <p>Live sites for real businesses, built on Shopify, WordPress, React and plain HTML. Hover a preview to scroll the full page.</p>
        </div>

        <div className="filters" role="group" aria-label="Filter websites">
          {siteFilters.map(f => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        <div className="sites">
          {shown.map(w => (
            <article className="site" key={w.name}>
              <a className="shot" href={w.url} target="_blank" rel="noreferrer" aria-label={`Open ${w.name}`}>
                <div className="shot-inner"><img src={w.img} alt="" loading="lazy" /></div>
              </a>
              <div className="site-meta">
                <div>
                  <h3>{w.name}</h3>
                  <p>{w.note}</p>
                </div>
                <div className="site-links">
                  {w.code && <a href={w.code} target="_blank" rel="noreferrer">Code</a>}
                  <a href={w.url} target="_blank" rel="noreferrer">Visit</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
