import { Mail, Download } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data'
import Frame from './Frame'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <div className="hero-id reveal">
            <img className="hero-photo" src="/assets/haris.jpg" alt="Haris Fahim Gaba" width="88" height="88" />
            <p className="status"><i aria-hidden="true" />Open to full-time roles and freelance work</p>
          </div>
          <h1 className="reveal">Haris<br />Fahim Gaba</h1>
          <p className="hero-lede reveal">
            <strong>Full-stack developer in Karachi.</strong> I build MERN and ASP.NET Core
            web applications and online stores, and I run social media pages for brands.
          </p>
          <div className="hero-actions reveal">
            <a href="#projects" className="btn btn-primary">View my projects</a>
            <a href={profile.resume} download className="btn btn-ghost"><Download aria-hidden="true" />Download resume</a>
          </div>
          <div className="hero-contacts reveal">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
          </div>
        </div>

        <figure className="hero-visual reveal">
          <div className="stackshots">
            <div className="stack-back">
              <Frame url="baitalmisk.com">
                <div className="frame-shot"><img src="/assets/baitalmisk.jpg" alt="Bait Al Misk Shopify store" /></div>
              </Frame>
            </div>
            <div className="stack-front">
              <Frame url="smartsociety.runasp.net">
                <div className="frame-shot"><img src="/assets/smartsociety-dashboard.jpg" alt="SmartSociety admin dashboard" /></div>
              </Frame>
            </div>
          </div>
          <figcaption className="hero-caption">
            <span>Recent work: <b>SmartSociety</b> and <b>Bait Al Misk</b></span>
            <a className="text-link" href="#smartsociety">See projects</a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
