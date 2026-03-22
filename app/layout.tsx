import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jyotsna Chaudhary — Portfolio',
  description: 'Full Stack Developer & Data Analyst | Futuristic Sky City Portfolio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
