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
    <article className="case wrap">
      <JsonLd data={projectSchema(p)} />
      <nav aria-label="Breadcrumb"><Link className="link" href="/#projects"><ArrowLeft /> All projects</Link></nav>
      <header className="case-head">
        <div><p className="kind">{p.kind}</p><h1>{p.name}</h1></div>
        <div>
          <p className="lead">{p.summary}</p>
          <div className="actions">
            {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">View live site <ArrowUpRight /></a>}
            {p.code && <a className="btn btn-line" href={p.code} target="_blank" rel="noreferrer"><Github /> Source code</a>}
          </div>
        </div>
      </header>
      <div className="case-art">
        {p.img ? <Shot src={p.img} url={p.live} alt={`${p.name}, ${p.kind.toLowerCase()}: home page`} sizes="(max-width: 1240px) 92vw, 1100px" preload /> : <SystemMap map={p.map} />}
      </div>
      <section className="row"><h2>What it does</h2><ul className="ticks big">{p.points.map(x => <li key={x}>{x}</li>)}</ul></section>
      {p.more && (
        <section className="case-more">
          <h2>{p.more.title}</h2>
          <div className="case-art"><Shot className="shot-wide" src={p.more.img} url={p.more.url} alt={p.more.alt} sizes="(max-width: 1240px) 92vw, 1100px" /></div>
        </section>
      )}
      {p.img && p.map && <section className="row"><h2>Who uses which part</h2><SystemMap map={p.map} /></section>}
      <section className="row"><h2>Built with</h2><p className="lead">{p.stack.join(', ')}</p></section>
      <Link className="next" href={projectPath(next)}><span>Next project</span><strong>{next.name} <ArrowRight size={36} /></strong></Link>
    </article>
  )
}
