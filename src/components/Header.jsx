'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import mark from '@/app/icon.png'

const links = [['Projects', '/#projects'], ['Websites', '/#websites'], ['Services', '/#services'], ['Skills', '/#skills'], ['Background', '/#background']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header" onKeyDown={e => e.key === 'Escape' && close()}>
      <div className="wrap header-in">
        <Link href="/" className="brand"><Image src={mark} alt="" width={44} height={44} />Haris Gaba</Link>
        <button type="button" className="toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(o => !o)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="nav" aria-label="Main" data-open={open || undefined}>
          {links.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
          <Link className="btn btn-small" href="/#contact" onClick={close}>Contact me</Link>
        </nav>
      </div>
    </header>
  )
}
