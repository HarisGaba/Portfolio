import { Schibsted_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Motion from '@/components/Motion'
import { profile } from '@/lib/data'
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/seo'
import './globals.css'

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--sans' })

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

export const viewport = { themeColor: '#f4f7fb', colorScheme: 'light' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top" className={sans.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <Analytics />
      </body>
    </html>
  )
}
