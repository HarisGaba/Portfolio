'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { profile } from '@/lib/data'
import Shot from './Shot'
import { ArrowDown, ArrowUpRight } from './Icons'

export default function Hero() {
  const stage = useRef(null)
  const tilt = e => {
    if (e.pointerType !== 'mouse') return
    stage.current.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3))
    stage.current.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3))
  }

  return (
    <section className="hero" id="home" onPointerMove={tilt}>
      <div className="hero-meta mono">
        <span>{profile.location}</span>
        <span className="live">Open to work · Full-time / Freelance</span>
      </div>
      <h1 className="hero-name">Haris <span className="sr-only">Fahim </span>Gaba</h1>
      <div className="hero-stage" ref={stage}>
        {profile.portrait ? (
          <Image className="hero-portrait" src={profile.portrait} alt={profile.name} width={900} height={1200} preload />
        ) : (
          <div className="hero-screens">
            <Shot className="screen-back" src="/assets/baitalmisk.webp" url="baitalmisk.com" alt="Bait Al Misk, a Shopify fragrance store built by Haris Gaba" sizes="(max-width: 760px) 40vw, 20vw" eager />
            <Shot className="screen-front" src="/assets/smartsociety-dashboard.webp" url="smartsociety.runasp.net" alt="SmartSociety admin dashboard, an ASP.NET Core app built by Haris Gaba" sizes="(max-width: 760px) 80vw, 38vw" preload />
          </div>
        )}
      </div>
      <div className="hero-bottom">
        <div>
          <p className="mono">Full-stack developer</p>
          <p className="hero-lede">MERN and ASP.NET Core web apps, online stores and business websites.</p>
        </div>
        <div className="hero-links mono">
          <a href="#projects">Selected work <ArrowDown size={13} /></a>
          {profile.resume
            ? <a href={profile.resume} download>Résumé <ArrowUpRight size={13} /></a>
            : <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>}
        </div>
      </div>
    </section>
  )
}
