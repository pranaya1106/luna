import type { Metadata } from 'next'
import localFont from 'next/font/local'
import SmoothScroll from '@/components/SmoothScroll'
import './globals.css'

const drukWide = localFont({
  src: [
    { path: '../public/fonts/DrukWide-Heavy.woff2', weight: '900', style: 'normal' },
    { path: '../public/fonts/DrukWide-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-druk',
  display: 'swap',
})

const n27 = localFont({
  src: '../public/fonts/N27-Medium.woff2',
  weight: '500',
  style: 'normal',
  variable: '--font-n27',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pranaya Sri — Frontend Engineer & UI/UX Designer',
  description: 'B.Tech CS student building responsive, component-based web applications with React, Next.js, and thoughtful UI/UX design.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${drukWide.variable} ${n27.variable}`}>
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
