import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat, Yellowtail } from 'next/font/google'
import { PageTransitionLoader } from '@/components/PageTransitionLoader'
import './globals.css'

const sans = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans-brand',
})

const script = Yellowtail({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script-brand',
})

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: '500',
  style: 'italic',
  variable: '--font-serif-brand',
})

export const metadata: Metadata = {
  title: 'Pagani Automobili — Utopia Roadster',
  description:
    'Act three, scene two: Pagani Utopia Roadster. Discover the latest hypercar from Pagani Automobili.',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${script.variable} ${serif.variable} snap-y snap-mandatory scroll-smooth bg-black`}>
      <body className="font-brand antialiased bg-black text-white">
        <PageTransitionLoader>{children}</PageTransitionLoader>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
