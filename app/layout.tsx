import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://jyotsna-chaudhary.vercel.app'),
  title: 'Jyotsna Chaudhary — Full Stack Developer & Data Analyst',
  description: 'Full Stack Developer & Data Analyst | Futuristic Sky City Portfolio. Explore my journey, projects, and tech arsenal.',
  keywords: ['Jyotsna Chaudhary', 'Portfolio', 'Full Stack Developer', 'Data Analyst', 'Next.js', 'Python', 'AI'],
  openGraph: {
    title: 'Jyotsna Chaudhary — Portfolio',
    description: 'Full Stack Developer & Data Analyst | Futuristic Sky City Portfolio',
    url: 'https://jyotsna-chaudhary.vercel.app',
    siteName: 'Jyotsna Chaudhary Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jyotsna Chaudhary — Portfolio',
    description: 'Full Stack Developer & Data Analyst | Futuristic Sky City Portfolio',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
