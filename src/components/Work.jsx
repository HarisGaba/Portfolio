'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Shot from './Shot'
import SystemMap from './SystemMap'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from './Icons'

const PER_PAGE = 5
const pad = n => String(n).padStart(2, '0')

function ItemLink({ item, children, ...props }) {
  return item.external
    ? <a href={item.href} target="_blank" rel="noreferrer" {...props}>{children}</a>
    : <Link href={item.href} {...props}>{children}</Link>
}

export default function Work({ items }) {
  const [active, setActive] = useState(0)
  const [page, setPage] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const [visible, setVisible] = useState(false)
  const root = useRef(null)
  const drag = useRef({ x: null, moved: false })
  const pages = Math.ceil(items.length / PER_PAGE)

  const go = i => {
    const next = (i + items.length) % items.length
    setActive(next)
    setPage(Math.floor(next / PER_PAGE))
  }

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  const running = playing && visible && !held
  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => go(active + 1), 5000)
    return () => clearTimeout(t)
  })

  const end = e => {
    const { x } = drag.current
    if (x === null) return
    drag.current.x = null
    root.current.style.removeProperty('--drag')
    const d = e.clientX - x
    if (e.type === 'pointerup' && Math.abs(d) > 50) go(active + (d < 0 ? 1 : -1))
  }

  return (
    <div className="work" ref={root}
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="work-bar">
        <p className="mono"><b>{pad(active + 1)}</b> / {pad(items.length)} <span className="work-hint">Drag to browse</span></p>
        <div>
          <button type="button" className="round" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(p => !p)}>{playing ? <Pause /> : <Play />}</button>
          <button type="button" className="round" aria-label="Previous project" onClick={() => go(active - 1)}><ArrowLeft /></button>
          <button type="button" className="round solid" aria-label="Next project" onClick={() => go(active + 1)}><ArrowRight /></button>
        </div>
      </div>

      <div className="work-grid">
        <div className="slides" data-zoom
          onPointerDown={e => { if (e.button === 0) drag.current = { x: e.clientX, moved: false } }}
          onPointerMove={e => {
            if (drag.current.x === null) return
            const d = e.clientX - drag.current.x
            if (Math.abs(d) > 6) drag.current.moved = true
            root.current.style.setProperty('--drag', `${d * 0.35}px`)
          }}
          onPointerUp={end} onPointerLeave={end} onPointerCancel={end}
          onDragStart={e => e.preventDefault()}
          onClickCapture={e => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false } }}>
          {items.map((p, i) => (
            <article key={p.name} className="slide" data-state={i === active ? 'on' : i < active ? 'past' : 'next'} inert={i !== active}>
              <ItemLink item={p} className="slide-art" tabIndex={-1} aria-hidden="true">
                {p.img
                  ? <><Shot className="art-main" src={p.img} url={p.live} sizes="(max-width: 900px) 90vw, 45vw" />
                      <Shot className="art-inset" src={p.inset || p.img} url={p.live} sizes="260px" /></>
                  : <SystemMap map={p.map} />}
              </ItemLink>
              <p className="mono slide-kind">{p.kind}</p>
              <h3>{p.name}</h3>
              <p className="slide-text">{p.summary}</p>
              <p className="mono slide-stack">{p.tags.join(' / ')}</p>
              <ItemLink item={p} className="more">{p.external ? 'Visit website' : 'Read case study'}<span className="sr-only">: {p.name}</span><i><ArrowUpRight size={14} /></i></ItemLink>
            </article>
          ))}
        </div>

        <div className="index" data-zoom>
          <ol>
            {items.map((p, i) => (
              <li key={p.name} hidden={Math.floor(i / PER_PAGE) !== page} data-active={i === active || undefined}>
                <ItemLink item={p} onPointerEnter={e => e.pointerType === 'mouse' && setActive(i)} onFocus={() => setActive(i)}>
                  <span className="mono">{pad(i + 1)}</span><b>{p.name}</b><span className="mono kind">{p.kind}</span><ArrowUpRight size={14} />
                </ItemLink>
              </li>
            ))}
          </ol>
          <div className="pager mono">
            <span>Showing {pad(page * PER_PAGE + 1)}–{pad(Math.min(items.length, (page + 1) * PER_PAGE))} of {items.length}</span>
            <div>
              {Array.from({ length: pages }, (_, n) => (
                <button type="button" key={n} aria-label={`Page ${pad(n + 1)}`} aria-current={n === page || undefined} onClick={() => go(n * PER_PAGE)}>{pad(n + 1)}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
