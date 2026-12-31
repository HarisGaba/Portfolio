'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { profile } from '@/lib/data'
import mark from '@/app/icon.png'
import { ArrowUpRight, Close } from './Icons'

const links = [
  ['Projects', '/#projects'],
  ['About', '/#about'],
  ['Services', '/#services'],
  ['Skills', '/#skills'],
  ['Experience', '/#experience'],
  ['Contact', '/#contact'],
]

const Brand = () => (
  <><Image src={mark} alt="" width={30} height={30} /><span>Haris <b>GABA</b></span></>
)

export default function Header() {
  const menu = useRef(null)
  const close = () => menu.current.close()

  return (
    <>
      <header className="header">
        <Link href="/" className="brand" aria-label="Haris Gaba, home"><Brand /></Link>
        <div className="header-actions">
          <Link href="/#contact" className="btn btn-light">Let’s talk <ArrowUpRight size={14} /></Link>
          <button type="button" className="burger" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current.showModal()}><i /><i /></button>
        </div>
      </header>

      <dialog className="menu" ref={menu} aria-label="Menu" data-lenis-prevent>
        <div className="menu-top">
          <span className="brand"><Brand /></span>
          <span className="micro menu-tag">Full-stack developer · Karachi, PK</span>
          <button type="button" className="burger" aria-label="Close menu" onClick={close}><Close /></button>
        </div>
        <div className="menu-body">
          <div className="menu-pitch">
            <p className="micro">Directory</p>
            <p className="menu-title">Clear ideas.<br /><em>Solid builds.</em></p>
            <a className="menu-mail" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={13} /></a>
          </div>
          <nav aria-label="Main">
            <ol className="menu-links">
              {links.map(([label, href], i) => (
                <li key={href} style={{ '--i': i }}>
                  <Link href={href} onClick={close}>
                    <span className="mono">0{i + 1}</span><span className="roll" data-text={label}><span>{label}</span></span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div className="menu-foot micro">
          <span>Open to full-time roles and freelance work</span>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
        </div>
      </dialog>
    </>
  )
}
