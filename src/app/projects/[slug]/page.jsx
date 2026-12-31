import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import Shot from '@/components/Shot'
import SystemMap from '@/components/SystemMap'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from '@/components/Icons'
import { featured, profile } from '@/lib/data'
import { projectPath, projectSchema } from '@/lib/seo'

export const dynamicParams = false
export const generateStaticParams = () => featured.map(p => ({ slug: p.slug }))
const find = slug => featured.find(p => p.slug === slug)

export async function generateMetadata({ params }) {
  const p = find((await params).slug)
  if (!p) return {}
  return {
    title: p.seoTitle,
    description: p.seoDescription,
    alternates: { canonical: projectPath(p) },
    openGraph: { type: 'article', url: projectPath(p), title: p.seoTitle, description: p.seoDescription, siteName: profile.name },
  }
}

export default async function ProjectPage({ params }) {
  const p = find((await params).slug)
  if (!p) notFound()
  const next = featured[(featured.indexOf(p) + 1) % featured.length]

  return (
    <article className="case">
      <JsonLd data={projectSchema(p)} />
      <header className="wrap case-head">
        <nav aria-label="Breadcrumb"><Link className="mono back" href="/#projects"><ArrowLeft size={13} /> All projects</Link></nav>
        <h1 className="case-title">{p.name}</h1>
        <div className="split">
          <p className="mono">{p.kind}</p>
          <div>
            <p className="case-lead">{p.summary}</p>
            <div className="case-actions">
              {p.live && <a className="btn btn-light" href={p.live} target="_blank" rel="noreferrer">View live site <ArrowUpRight size={14} /></a>}
              <a className="btn btn-line" href={p.code} target="_blank" rel="noreferrer"><Github /> Source code</a>
            </div>
          </div>
        </div>
      </header>

      {p.img && (
        <div className="wrap case-shot" data-stretch>
          <Shot src={p.img} url={p.live} alt={`${p.name}, ${p.kind.toLowerCase()}: home page`} sizes="(max-width: 1240px) 94vw, 1160px" preload />
        </div>
      )}

      <section className="section wrap split">
        <h2 className="title" data-enter>What it <em>does.</em></h2>
        <ol className="feature-list">{p.points.map((x, i) => <li key={x} data-enter><span className="mono">0{i + 1}</span>{x}</li>)}</ol>
      </section>

      {p.map && (
        <section className="section wrap ruled">
          <h2 className="title" data-enter>Who uses <em>which part.</em></h2>
          <div data-zoom><SystemMap map={p.map} /></div>
        </section>
      )}

      <section className="section wrap ruled split">
        <h2 className="title" data-enter>Built <em>with.</em></h2>
        <ul className="chips" data-enter>{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
      </section>

      <Link className="case-next" href={projectPath(next)}>
        <span className="wrap"><span className="mono">Next project</span><strong>{next.name} <ArrowRight size={40} /></strong></span>
      </Link>
    </article>
  )
}
