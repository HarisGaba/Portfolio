import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="lost">
      <p className="mono">Error 404</p>
      <h1 className="title">This page isn’t <em>here.</em></h1>
      <p>The link may be old, or the page may have moved.</p>
      <div className="case-actions"><Link className="btn btn-light" href="/">Go home</Link><Link className="btn btn-line" href="/#projects">View projects</Link></div>
    </section>
  )
}
