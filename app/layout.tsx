import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono, Oswald } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CookieBanner } from '@/components/cookie-banner'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const oswald = Oswald({
  variable: '--font-oswald',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://hungarytestepites.com'),
  title: {
    default: 'HUNGARY TESTÉPÍTÉS — Erő, fegyelem, forma',
    template: '%s — HUNGARY TESTÉPÍTÉS',
  },
  description:
    'Prémium magyar testépítés magazin: edzéselvek, izomfejlesztés, táplálkozás, technika, versenykategóriák és a magyar testépítés története. Kizárólag oktató jellegű tartalom.',
  keywords: [
    'testépítés',
    'erőedzés',
    'izomfejlesztés',
    'edzésterv',
    'táplálkozás',
    'regeneráció',
    'magyar testépítés',
  ],
  openGraph: {
    title: 'HUNGARY TESTÉPÍTÉS',
    description:
      'Prémium magyar testépítés magazin: erő, fegyelem és forma egy helyen.',
    locale: 'hu_HU',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#1a1714',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="hu"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${oswald.variable} bg-background`}
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <SiteHeader />
        {children}
        <SiteFooter />
        <CookieBanner />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
