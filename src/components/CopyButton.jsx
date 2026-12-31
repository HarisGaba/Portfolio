'use client'

import { useState } from 'react'
import { Check, Copy } from './Icons'

export default function CopyButton({ value, label }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setDone(true)
      setTimeout(() => setDone(false), 1600)
    } catch { /* clipboard blocked: the value is visible beside the button */ }
  }
  return <button type="button" className="copy" onClick={copy} aria-label={done ? 'Copied' : `Copy ${label}`}>{done ? <Check /> : <Copy />}</button>
}
