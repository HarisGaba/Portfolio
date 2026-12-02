import { skills } from '../data'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-head">
          <h2>Skills</h2>
          <p>The tools I use day to day, plus the marketing and ASO work I do at Appsware Technologies.</p>
        </div>
        <div className="skills">
          {skills.map(s => (
            <div className="skill" key={s.group}>
              <h3>{s.group}</h3>
              <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
