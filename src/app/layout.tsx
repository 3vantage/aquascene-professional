import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Aquascene - Professional Aquascaping Services Bulgaria',
  description: 'Bulgaria\'s premier professional aquascaping company. Custom aquarium design, installation, and maintenance services in partnership with Green Aqua Hungary.',
  keywords: ['aquascaping', 'aquarium design', 'professional aquascaping', 'Bulgaria', 'Green Aqua', 'custom aquarium'],
  authors: [{ name: 'Aquascene Bulgaria' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Aquascene - Professional Aquascaping Services Bulgaria',
    description: 'Bulgaria\'s premier professional aquascaping company in partnership with Green Aqua Hungary.',
    type: 'website',
    locale: 'en_US',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-source text-gray-900 bg-white">
        {children}
      </body>
    </html>
  )
}