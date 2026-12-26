import { experience, education, certifications } from '../data'

export default function Background() {
  return (
    <section className="section section-white" id="background">
      <div className="wrap">
        <div className="section-head">
          <h2>Background</h2>
          <p>Where I work now and where I'm studying.</p>
        </div>
        <div className="bg-grid">
          <div className="bg-col">
            <h3>Experience</h3>
            {experience.map(j => (
              <div className="job" key={j.title}>
                <div className="job-top">
                  <div>
                    <h4>{j.title}</h4>
                    <span className="org">{j.org}</span>
                  </div>
                  <div className="when">{j.when}<br />{j.where}</div>
                </div>
                <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="bg-col">
            <h3>Education</h3>
            <ul className="edu">
              {education.map(e => (
                <li key={e.title}><b>{e.title}</b><span>{e.org}</span><em>{e.when}</em></li>
              ))}
            </ul>
            <p className="certs"><b>Certifications:</b> {certifications.join(', ')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
