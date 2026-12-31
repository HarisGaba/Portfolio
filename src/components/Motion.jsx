'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

// Smooth scrolling, plus a reveal fallback for browsers without CSS
// scroll-driven animations (globals.css handles every other browser).
export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ lerp: 0.1, autoRaf: true, anchors: true, stopInertiaOnNavigate: true })

    let io
    if (!CSS.supports('animation-timeline: view()')) {
      io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.remove('io-wait')
          io.unobserve(e.target)
        }
      }, { rootMargin: '0px 0px -8% 0px' })
      document.querySelectorAll('[data-enter],[data-zoom],[data-card],[data-stretch]').forEach(el => {
        if (el.getBoundingClientRect().top < innerHeight) return
        el.classList.add('io-wait')
        io.observe(el)
      })
    }
    return () => { lenis.destroy(); io?.disconnect() }
  }, [])
  return null
}
