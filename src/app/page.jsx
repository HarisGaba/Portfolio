import Link from 'next/link'
import CopyButton from '@/components/CopyButton'
import Hero from '@/components/Hero'
import JsonLd from '@/components/JsonLd'
import Ribbon from '@/components/Ribbon'
import Shot from '@/components/Shot'
import SystemMap from '@/components/SystemMap'
import { ArrowRight, ArrowUpRight, Doc, Github, Linkedin } from '@/components/Icons'
import { about, certifications, education, experience, featured, profile, services, skills, websites } from '@/lib/data'
import { SITE_DESCRIPTION, SITE_TITLE, homeSchema, projectPath } from '@/lib/seo'

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', url: '/', title: SITE_TITLE, description: SITE_DESCRIPTION, siteName: profile.name, firstName: 'Haris', lastName: 'Gaba' },
}

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />

      <section className="section wrap" id="projects">
        <div className="head" data-rise>
          <h2>Five systems, built end to end</h2>
          <p>From the database to the screens people use every day.</p>
        </div>
        <div className="deck">
          {featured.map((p, i) => (
            <article className="panel" key={p.id} style={{ '--i': i }}>
              <div className="panel-copy">
                <p className="kind">{p.kind}</p>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <p className="uses">{p.stack.slice(0, 4).join(', ')}</p>
                <div className="actions">
                  <Link className="btn" href={projectPath(p)}>Read case study<span className="sr-only">: {p.name}</span> <ArrowRight /></Link>
                  {p.live && <a className="link" href={p.live} target="_blank" rel="noreferrer">Live site<span className="sr-only">: {p.name}</span> <ArrowUpRight /></a>}
                </div>
              </div>
              <div className="panel-art">
                {p.img ? <Shot src={p.img} url={p.live} alt={`${p.name} home page`} sizes="(max-width: 900px) 90vw, 55vw" /> : <SystemMap map={p.map} />}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="websites">
        <div className="head" data-rise>
          <h2>Client websites, live today</h2>
          <p>Stores and business sites for real companies.</p>
        </div>
        <div className="sites">
          {websites.map(w => (
            <a className="site" key={w.name} href={w.url} target="_blank" rel="noreferrer">
              <Shot src={w.img} url={w.url} sizes="(max-width: 700px) 92vw, 30vw" />
              <h3>{w.name} <ArrowUpRight /></h3>
              <p>{w.note}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="tint" id="services">
        <div className="section wrap">
          <div className="head" data-rise>
            <h2>What you can hire me for</h2>
            <p>One of these, or all three: build the site, then bring people to it.</p>
          </div>
          {services.map(s => (
            <article className="row" key={s.id} data-rise>
              <h3>{s.title}</h3>
              <div><p>{s.summary}</p><ul className="ticks">{s.items.map(x => <li key={x}>{x}</li>)}</ul></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="skills">
        <div className="head" data-rise><h2>Skills</h2><p>The tools I use, plus the marketing and ASO work I do at Appsware Technologies.</p></div>
        <dl className="skills">
          {skills.map(s => <div key={s.group} data-rise><dt>{s.group}</dt><dd>{s.items.join(', ')}</dd></div>)}
        </dl>
      </section>

      <section className="section wrap back" id="background">
        <div data-rise>
          <h2>Background</h2>
          <p className="lead">{about.more}</p>
        </div>
        <div>
          {experience.map(j => (
            <article className="job" key={j.title} data-rise>
              <p className="kind">{j.when}</p>
              <h3>{j.title}</h3>
              <p>{j.org}, {j.where}</p>
              <ul className="ticks">{j.points.map(x => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
          <ul className="study" data-rise>
            {education.map(e => <li key={e.title}><b>{e.title}</b><span>{e.org}</span><span>{e.when}</span></li>)}
            <li><b>Certifications</b><span>{certifications.join(', ')}</span></li>
          </ul>
        </div>
      </section>

      <section className="wrap" id="contact">
        <div className="contact">
          <Ribbon className="contact-ribbon" viewBox="0 0 1200 520" dot={[640, 430]}
            d="M640 430 H760 C900 430 880 290 800 240 S760 90 900 90 S1000 210 1090 210" arrow="M1080 130 1180 210 1080 290Z" />
          <h2>Have a role or a project in mind?</h2>
          <p>Email is the fastest way to reach me.</p>
          <div className="mail"><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyButton value={profile.email} label="email address" /></div>
          <ul>
            <li><a href={profile.phoneHref}>{profile.phone}</a></li>
            {profile.resume && <li><a href={profile.resume} download><Doc /> Résumé (PDF)</a></li>}
            <li><a href={profile.linkedin} target="_blank" rel="me noreferrer"><Linkedin /> LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="me noreferrer"><Github /> GitHub</a></li>
          </ul>
        </div>
      </section>
    </>
  )
}
