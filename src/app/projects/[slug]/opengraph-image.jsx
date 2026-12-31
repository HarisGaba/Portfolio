import { featured } from '@/lib/data'
import { ogImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Project case study by Haris Gaba'
export const generateStaticParams = () => featured.map(p => ({ slug: p.slug }))

export default async function Image({ params }) {
  const { slug } = await params
  const p = featured.find(x => x.slug === slug)
  return ogImage(p.name, `${p.kind} · by Haris Gaba`)
}
