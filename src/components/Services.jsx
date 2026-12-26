import { services } from '../data'

export default function Services() {
  return (
    <section className="section section-white" id="services">
      <div className="wrap">
        <div className="section-head">
          <h2>Services</h2>
          <p>Hire me for one of these, or for all three: build the website, then keep your pages busy with content that brings customers to it.</p>
        </div>
        <div className="services">
          {services.map(s => (
            <article className={`service${s.id === 'social' ? ' service-wide' : ''}`} key={s.id} id={`service-${s.id}`}>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
              <a className="text-link" href="#contact">Discuss {s.id === 'social' ? 'your pages' : 'a project'}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
