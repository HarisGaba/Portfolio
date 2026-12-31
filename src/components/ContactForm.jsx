'use client'

import { profile } from '@/lib/data'
import { ArrowUpRight } from './Icons'

// No server or third-party form service: this opens the visitor's own email
// app with the message filled in.
export default function ContactForm() {
  const submit = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n${f.get('name')}`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`
  }
  return (
    <form className="form" onSubmit={submit}>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
        <label>Subject<input name="subject" placeholder="Role, website, store or social media" required /></label>
      </div>
      <label>Message<textarea name="message" rows={6} placeholder="What you need, the scope and your timeline." required /></label>
      <button className="btn btn-light" type="submit">Write the email <ArrowUpRight size={14} /></button>
      <p className="form-note">This opens your email app with the message ready to send.</p>
    </form>
  )
}
