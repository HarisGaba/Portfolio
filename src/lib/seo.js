import { profile, featured, websites, services, skills } from './data'

// Set NEXT_PUBLIC_SITE_URL in Vercel when a custom domain is connected.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-763t-eight.vercel.app').replace(/\/$/, '')

export const SITE_TITLE = 'Haris Fahim Gaba | Full-Stack Developer in Karachi'
export const SITE_DESCRIPTION =
  'Haris Gaba is a full-stack developer in Karachi, Pakistan, building MERN and ASP.NET Core web apps, Shopify and WordPress stores, and business websites.'

const abs = path => SITE_URL + path
const personId = abs('/#person')
const siteId = abs('/#website')

export const projectPath = p => `/projects/${p.slug}`

const person = {
  '@type': 'Person',
  '@id': personId,
  name: profile.name,
  alternateName: ['Haris Gaba', 'HarisGaba'],
  url: abs('/'),
  image: abs(profile.photo),
  jobTitle: 'Full-Stack Developer',
  description: SITE_DESCRIPTION,
  email: `mailto:${profile.email}`,
  telephone: profile.phoneHref.replace('tel:', ''),
  address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
  worksFor: { '@type': 'Organization', name: 'Appsware Technologies', url: 'https://appswaretech.com/' },
  knowsAbout: skills.flatMap(s => s.items),
  sameAs: [profile.linkedin, profile.github],
}

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    { '@type': 'WebSite', '@id': siteId, url: abs('/'), name: profile.name, inLanguage: 'en', publisher: { '@id': personId } },
    {
      '@type': 'ProfilePage',
      '@id': abs('/#webpage'),
      url: abs('/'),
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { '@id': siteId },
      mainEntity: { '@id': personId },
    },
    ...services.map(s => ({
      '@type': 'Service',
      name: s.title,
      description: s.summary,
      provider: { '@id': personId },
    })),
    {
      '@type': 'ItemList',
      name: 'Projects and client websites',
      itemListElement: [
        ...featured.map(p => ({ name: p.name, url: abs(projectPath(p)) })),
        ...websites.map(w => ({ name: w.name, url: w.url })),
      ].map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })),
    },
  ],
}

export function projectSchema(p) {
  const url = abs(projectPath(p))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        name: p.name,
        headline: p.seoTitle,
        description: p.seoDescription,
        url,
        ...(p.img && { image: abs(p.img) }),
        ...(p.live && { sameAs: p.live }),
        keywords: p.stack.join(', '),
        creator: { '@type': 'Person', '@id': personId, name: profile.name, url: abs('/') },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
          { '@type': 'ListItem', position: 2, name: p.name, item: url },
        ],
      },
    ],
  }
}
