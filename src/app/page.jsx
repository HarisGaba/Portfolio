import Image from 'next/image'
import ContactForm from '@/components/ContactForm'
import Hero from '@/components/Hero'
import Intro from '@/components/Intro'
import JsonLd from '@/components/JsonLd'
import Marquee from '@/components/Marquee'
import Stack from '@/components/Stack'
import Work from '@/components/Work'
import { ArrowUpRight, Doc, Github, Linkedin, Mail, Phone } from '@/components/Icons'
import { about, certifications, education, experience, featured, profile, services, skills, websites } from '@/lib/data'
import { SITE_DESCRIPTION, SITE_TITLE, homeSchema, projectPath } from '@/lib/seo'

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', url: '/', title: SITE_TITLE, description: SITE_DESCRIPTION, siteName: profile.name, firstName: 'Haris', lastName: 'Gaba' },
}

const work = [
  ...featured.map(p => ({
    name: p.name, kind: p.kind, summary: p.summary, tags: p.stack.slice(0, 4), href: projectPath(p),
    img: p.img, live: p.live, map: p.map, inset: p.id === 'smartsociety' ? '/assets/smartsociety-dashboard.webp' : undefined,
  })),
  ...websites.map(w => ({
    name: w.name, kind: w.note, tags: [w.type], href: w.url, live: w.url, img: w.img, external: true,
    summary: 'Client website, live now. Hover the preview to scroll through the full page.',
  })),
]

const skillCount = skills.reduce((n, s) => n + s.items.length, 0)
const stats = [[featured.length, 'Full applications'], [websites.length, 'Client websites'], [skillCount, 'Skills & tools'], [certifications.length, 'Certifications']]

const channels = [
  { label: 'Source code', name: 'GitHub', value: '@HarisGaba', href: profile.github, icon: Github, ext: true },
  { label: 'Career', name: 'LinkedIn', value: 'Haris Gaba', href: profile.linkedin, icon: Linkedin, ext: true },
  { label: 'Fastest reply', name: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Call', name: 'Phone', value: profile.phone, href: profile.phoneHref, icon: Phone },
  ...(profile.resume ? [{ label: 'Credentials', name: 'Résumé', value: 'PDF', href: profile.resume, icon: Doc, ext: true }] : []),
]

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Intro />
      <Hero />
      <Marquee />

      <section className="section wrap" id="projects">
        <h2 className="display" data-enter>Selected work.</h2>
        <Work items={work} />
      </section>

      <section className="band" id="about">
        <div className="wrap about">
          <div className="about-side">
            <h2 className="mono">About</h2>
            <Image src={profile.photo} alt="Haris Fahim Gaba" width={76} height={76} />
          </div>
          <div>
            <p className="about-lead" data-enter>{about.lead}</p>
            <p className="about-more" data-enter>{about.more}</p>
          </div>
        </div>
      </section>

      <section className="section wrap" id="services">
        <h2 className="title" data-enter>What I can <em>do for you.</em></h2>
        <div className="cards three">
          {services.map((s, i) => (
            <article className="card service" key={s.id} data-card style={{ '--s': i }}>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <ul className="dots">{s.items.map(x => <li key={x}>{x}</li>)}</ul>
              <a className="more" href="#contact">Discuss this<span className="sr-only">: {s.title}</span><i><ArrowUpRight size={14} /></i></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap ruled" id="skills">
        <div className="split">
          <h2 className="title" data-enter>Stack &amp; <em>tooling.</em></h2>
          <p data-enter>From the interface to the data underneath, plus the marketing work that gets a product found.</p>
        </div>
        <Stack />
      </section>

      <section className="section wrap ruled" id="experience">
        <h2 className="title" data-enter>Recent experience.</h2>
        <ol className="timeline">
          {experience.map(j => (
            <li key={j.title}>
              <article className="card" data-card>
                <div className="card-top">
                  <div><h3>{j.title}</h3><p className="mono">{j.org} · {j.where}</p></div>
                  <span className="date mono">{j.when}</span>
                </div>
                <ul className="dots">{j.points.map(p => <li key={p}>{p}</li>)}</ul>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap ruled" id="education">
        <h2 className="title" data-enter>Education &amp; certifications.</h2>
        <div className="cards three">
          {education.map((e, i) => (
            <article className="card edu" key={e.title} data-card style={{ '--s': i }}>
              <span className="date mono">{e.when}</span>
              <h3>{e.title}</h3>
              <p>{e.org}</p>
            </article>
          ))}
        </div>
        <ul className="certs" data-enter>{certifications.map(c => <li key={c}><span className="mono">Certificate</span>{c}</li>)}</ul>
      </section>

      <section className="section wrap ruled" aria-label="Quick snapshot">
        <dl className="cards four stats">
          {stats.map(([n, label], i) => (
            <div className="card" key={label} data-card style={{ '--s': i }}><dt className="mono">{label}</dt><dd>{n}</dd></div>
          ))}
        </dl>
      </section>

      <section className="section wrap ruled center" id="channels">
        <h2 className="shout" data-enter>Find me <em>elsewhere</em></h2>
        <ul className="fan">
          {channels.map((c, i) => (
            <li key={c.name} style={{ '--r': i - (channels.length - 1) / 2 }}>
              <a href={c.href} {...(c.ext && { target: '_blank', rel: 'me noreferrer' })}>
                <span className="micro">{c.label}<ArrowUpRight size={13} /></span>
                <strong><c.icon size={18} />{c.name}</strong>
                <span className="mono">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap ruled" id="contact">
        <h2 className="title" data-enter>Let’s <em>connect.</em></h2>
        <div className="contact">
          <div className="card" data-card>
            <h3>Have a role or a project in mind?</h3>
            <p>I’m looking for a full-stack or web developer role, and I take on freelance websites, stores and social media pages.</p>
            <a className="btn btn-light" href={`mailto:${profile.email}`}>Send an email <ArrowUpRight size={14} /></a>
          </div>
          <div className="card" data-card style={{ '--s': 1 }}><ContactForm /></div>
        </div>
      </section>
    </>
  )
}
