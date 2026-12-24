import type { Metadata, Viewport } from 'next'
import { Karla, Syne } from 'next/font/google'
import '@/styles/globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Backdrop from '@/components/Backdrop'
import { site } from '@/data/site'

const head = Syne({ subsets: ['latin'], weight: '700', variable: '--font-head', display: 'swap' })
const body = Karla({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

const title = `${site.name} | Software Engineer and AI & Automation Engineer`
const description =
  'Ashley is a software engineer and AI and automation engineer in Kigali who builds AI tools and automations that take slow, manual work off people’s plates.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  openGraph: { title, description, url: site.url, siteName: site.name, type: 'website', locale: 'en_GB' },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = { themeColor: '#f7eee4' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: ['Software Engineer', 'AI and Automation Engineer'],
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Buea' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">Skip to content</a>
        <Backdrop />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
