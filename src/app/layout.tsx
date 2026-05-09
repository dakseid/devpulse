import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import ReactQueryProvider from '@/components/providers/ReactQueryProvider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import BackToTop from '@/components/ui/BackToTop'

const inter = Inter({ subsets:['latin'], variable:'--font-inter', display:'swap' })
const mono  = JetBrains_Mono({ subsets:['latin'], variable:'--font-mono', display:'swap' })

export const metadata: Metadata = {
  title: 'DevPulse — GitHub Profile Analytics',
  description: 'Visualise any GitHub profile. Stats, repos, language breakdown, and activity at a glance.',
  openGraph: {
    title: 'DevPulse — GitHub Profile Analytics',
    description: 'Visualise any GitHub profile instantly.',
    url: 'https://devpulse.esaias.dev',
    siteName: 'DevPulse',
    locale: 'en_GB',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <ReactQueryProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </ReactQueryProvider>
      </body>
    </html>
  )
}
