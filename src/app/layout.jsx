import { Bodoni_Moda, Mona_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Motion from '@/components/Motion'
import { profile } from '@/lib/data'
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/seo'
import './globals.css'

const sans = Mona_Sans({ subsets: ['latin'], axes: ['wdth'], variable: '--sans' })
const serif = Bodoni_Moda({ subsets: ['latin'], style: 'italic', weight: '400', variable: '--serif', preload: false })

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s | Haris Gaba' },
  description: SITE_DESCRIPTION,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  openGraph: { type: 'website', siteName: profile.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
  // Search Console: add GOOGLE_SITE_VERIFICATION in Vercel to verify the site.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
}

export const viewport = { themeColor: '#101010', colorScheme: 'dark' }

// Runs before first paint: the intro plays once per browser session.
const introScript = `try{var s=sessionStorage;if(s.getItem('intro')||location.hash)document.documentElement.dataset.intro='seen';s.setItem('intro','1')}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: introScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <span className="progress" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <Analytics />
      </body>
    </html>
  )
}
