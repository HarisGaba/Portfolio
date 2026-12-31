import Image from 'next/image'
import { profile } from '@/lib/data'
import Ribbon from './Ribbon'
import Shot from './Shot'
import { ArrowDown } from './Icons'

export default function Hero() {
  return (
    <section className="hero">
      <Ribbon className="hero-ribbon" viewBox="0 0 1440 800" dot={[700, 660]}
        d="M700 660 H860 C1010 660 1010 520 900 440 S720 220 900 150 S1200 210 1290 330 S1400 560 1560 480 S1760 330 2300 400" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-id"><Image src={profile.photo} alt="Haris Fahim Gaba" width={64} height={64} /><p>Open to full-time roles<br />and freelance work</p></div>
          <h1><span><span>Haris</span></span><span><span>Fahim Gaba</span></span></h1>
          <p className="hero-lede">Full-stack developer in Karachi. I build web applications in MERN and ASP.NET Core, and online stores on Shopify and WordPress.</p>
          <div className="actions">
            <a className="btn" href="#projects">See my projects <ArrowDown /></a>
            {profile.resume ? <a className="btn btn-line" href={profile.resume} download>Download résumé</a> : <a className="btn btn-line" href="#contact">Contact me</a>}
          </div>
        </div>
        <div className="hero-art">
          <Shot src="/assets/smartsociety-dashboard.webp" url="smartsociety.runasp.net" alt="SmartSociety admin dashboard, an ASP.NET Core app built by Haris Gaba" sizes="(max-width: 900px) 92vw, 46vw" preload />
        </div>
      </div>
    </section>
  )
}
