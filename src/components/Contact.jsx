import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data'

const items = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: Linkedin, label: 'LinkedIn', value: 'Haris Gaba', href: profile.linkedin, ext: true },
  { icon: Github, label: 'GitHub', value: 'HarisGaba', href: profile.github, ext: true },
]

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Have a role or a project in mind?</h2>
          <p>I'm looking for a full-stack or web developer role, and I take on freelance websites and stores. Email is the fastest way to reach me.</p>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}><Mail aria-hidden="true" />Email me</a>
        </div>
        <ul className="contact-list">
          {items.map(({ icon: Icon, label, value, href, ext }) => (
            <li key={label}>
              <a href={href} target={ext ? '_blank' : undefined} rel="noreferrer">
                <Icon aria-hidden="true" />
                <div><small>{label}</small><span>{value}</span></div>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
