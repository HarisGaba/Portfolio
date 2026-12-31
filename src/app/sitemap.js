import { featured } from '@/lib/data'
import { SITE_URL, projectPath } from '@/lib/seo'

export default function sitemap() {
  return [
    { url: `${SITE_URL}/` },
    ...featured.map(p => ({
      url: SITE_URL + projectPath(p),
      ...(p.img && { images: [SITE_URL + p.img] }),
    })),
  ]
}
