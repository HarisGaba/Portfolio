'use client'

import { useRef, useState } from 'react'
import { skills } from '@/lib/data'
import { ArrowLeft, ArrowRight } from './Icons'

export default function Stack() {
  const [active, setActive] = useState(0)
  const model = useRef(null)
  const drag = useRef(null)
  const turn = useRef(-38)
  const step = d => setActive(a => (a + d + skills.length) % skills.length)

  return (
    <div className="stack-grid">
      <div className="stack-model" data-zoom>
        <div className="model-view" aria-hidden="true"
          onPointerDown={e => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }}
          onPointerMove={e => {
            if (drag.current === null) return
            turn.current += (e.clientX - drag.current) * 0.4
            drag.current = e.clientX
            model.current.style.setProperty('--turn', `${turn.current}deg`)
          }}
          onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
          <div className="model" ref={model}>
            {skills.map((s, i) => (
              <div className="slab" key={s.group} data-on={i === active || undefined} style={{ '--n': (skills.length - 1) / 2 - i }}>
                <i className="top">{s.items.map(x => <u key={x} />)}</i><i className="s1" /><i className="s2" /><i className="s3" /><i className="s4" />
              </div>
            ))}
          </div>
        </div>
        <div className="model-nav">
          <span className="micro" aria-live="polite">{skills[active].group}</span>
          <div>
            <button type="button" aria-label="Previous layer" onClick={() => step(-1)}><ArrowLeft /></button>
            <button type="button" aria-label="Next layer" onClick={() => step(1)}><ArrowRight /></button>
          </div>
        </div>
      </div>

      <div className="layers">
        {skills.map((s, i) => (
          <div className="layer" key={s.group} data-open={i === active || undefined}>
            <h3><button type="button" aria-expanded={i === active} aria-controls={`layer-${i}`} onClick={() => setActive(i)}>{s.group}<span>{s.items.length}</span></button></h3>
            <div className="layer-body" id={`layer-${i}`}>
              <div>
                <p>{s.note}</p>
                <ul>{s.items.map((x, n) => <li key={x} style={{ '--i': n }}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
