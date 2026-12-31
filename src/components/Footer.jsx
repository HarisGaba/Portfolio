import Link from 'next/link'
import { featured, profile } from '@/lib/data'
import { projectPath } from '@/lib/seo'
import CopyButton from './CopyButton'
import { ArrowUp, ArrowUpRight } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-panel wrap">
        <div className="footer-top micro">
          <span>Next up / your idea</span>
          <a href="#top">Back to top <ArrowUp size={14} /></a>
        </div>
        <div className="footer-cta">
          <h2>Have something<br />in <em>mind?</em></h2>
          <a className="btn btn-light btn-lg" href={`mailto:${profile.email}`}>Let’s build it <ArrowUpRight size={16} /></a>
        </div>
        <div className="footer-cols">
          <div><b>{profile.name}</b><p>{profile.role}<br />{profile.location}</p></div>
          <nav aria-label="Case studies"><p className="micro">Case studies</p>{featured.map(p => <Link key={p.id} href={projectPath(p)}>{p.name}</Link>)}</nav>
          <div className="footer-links"><p className="micro">Elsewhere</p>
            <a href={profile.github} target="_blank" rel="me noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="me noreferrer">LinkedIn</a>
            {profile.resume && <a href={profile.resume} download>Résumé</a>}
          </div>
          <div className="footer-hello"><p className="micro">Say hello</p>
            <span><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyButton value={profile.email} label="email address" /></span>
            <span><a href={profile.phoneHref}>{profile.phone}</a><CopyButton value={profile.phoneHref.replace('tel:', '')} label="phone number" /></span>
          </div>
        </div>
        <div className="footer-end"><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed and built in Karachi</span></div>
      </div>
    </footer>
  )
}
