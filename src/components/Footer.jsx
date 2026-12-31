import Link from 'next/link'
import { featured, profile } from '@/lib/data'
import { projectPath } from '@/lib/seo'

export default function Footer() {
  return (
    <footer className="footer wrap">
      <p>© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
      <nav aria-label="Case studies">{featured.map(p => <Link key={p.id} href={projectPath(p)}>{p.name}</Link>)}</nav>
    </footer>
  )
}
