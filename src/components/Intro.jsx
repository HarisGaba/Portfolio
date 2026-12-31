'use client'

import { useRef } from 'react'
import { profile } from '@/lib/data'
import { ArrowUpRight } from './Icons'

// Pure CSS timeline over server-rendered content, so it also finishes without
// JavaScript. The inline script in layout.jsx skips it on repeat views.
export default function Intro() {
  const ref = useRef(null)
  return (
    <div className="intro" ref={ref}>
      <div className="intro-paper" aria-hidden="true">
        <p className="intro-line">
          <span>Good software is built</span><span>piece</span><span>by</span><span>piece.</span>
        </p>
        <p className="intro-by">{profile.name}<br />{profile.role}</p>
      </div>
      <div className="intro-name" aria-hidden="true">HARIS GABA</div>
      <div className="intro-band" aria-hidden="true">Until it simply works.</div>
      <button type="button" className="intro-skip" onClick={() => ref.current.classList.add('skipped')}>
        Skip intro <ArrowUpRight size={12} />
      </button>
    </div>
  )
}
