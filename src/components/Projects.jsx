import { Github } from './BrandIcons'
import { Check, ExternalLink, LayoutDashboard, User, ShieldCheck, Wrench, Store } from 'lucide-react'
import { featured } from '../data'
import Frame from './Frame'

const portalIcons = { Admin: LayoutDashboard, Resident: User, Guard: ShieldCheck, Maintenance: Wrench, Storefront: Store, 'Admin panel': LayoutDashboard }

function SystemMap({ p }) {
  return (
    <div className="sysmap">
      <div className="sysmap-head">
        <b>{p.name}</b>
        <span>{p.map.length} parts of the system</span>
      </div>
      <div className={`sysmap-grid${p.map.length === 2 ? ' cols-2' : ''}`}>
        {p.map.map(part => {
          const Icon = portalIcons[part.title] || LayoutDashboard
          return (
            <div className="portal" key={part.title}>
              <div className="portal-title"><Icon aria-hidden="true" />{part.title}</div>
              <ul>{part.items.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head">
          <h2>Selected projects</h2>
          <p>Full applications I designed and built end to end, from the database to the screens people use.</p>
        </div>

        <div className="projects">
          {featured.map(p => (
            <article className="project" id={p.id} key={p.id}>
              <div className="project-visual">
                {p.img ? (
                  <Frame url={p.live ? p.live.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'localhost'}>
                    <div className="frame-shot"><img src={p.img} alt={`${p.name} screenshot`} loading="lazy" /></div>
                  </Frame>
                ) : <SystemMap p={p} />}
              </div>

              <div>
                <p className="project-kind">{p.kind}</p>
                <h3>{p.name}</h3>
                <p className="project-summary">{p.summary}</p>
                <ul className="points">
                  {p.points.map(pt => <li key={pt}><Check aria-hidden="true" />{pt}</li>)}
                </ul>
                <div className="stack" aria-label="Built with">
                  {p.stack.map(s => <span key={s}>{s}</span>)}
                </div>
                <div className="project-links">
                  {p.live && <a className="btn btn-primary" href={p.live} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" />Live demo</a>}
                  <a className="btn btn-ghost" href={p.code} target="_blank" rel="noreferrer"><Github aria-hidden="true" />Source code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
