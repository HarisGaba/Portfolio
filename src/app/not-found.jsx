import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="lost wrap">
      <h1>This page isn’t here</h1>
      <p>The link may be old, or the page may have moved.</p>
      <div className="actions"><Link className="btn" href="/">Go home</Link><Link className="btn btn-line" href="/#projects">View projects</Link></div>
    </section>
  )
}
