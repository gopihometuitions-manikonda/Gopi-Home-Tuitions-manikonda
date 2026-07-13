import { FloatingActions } from '@/components/floating-actions'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gopi Home Tuitions – Manikonda | Trusted Home Tutors for All Classes',
  description:
    'Gopi Home Tuitions provides experienced, verified home tutors in Manikonda, Hyderabad for all classes (LKG to Degree), all subjects and all boards (CBSE, ICSE, State, IB, IGCSE). Book a free demo class today. Call 7997930423.',
  keywords: [
    'home tuition Manikonda',
    'home tutors Manikonda',
    'CBSE home tutor',
    'ICSE tutor Hyderabad',
    'private tutor Gachibowli',
    'Gopi Home Tuitions',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Gopi Home Tuitions – Manikonda',
    description:
      'Experienced home tutors for all classes, all subjects & all boards in Manikonda and nearby areas. Book a free demo class.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} bg-background`}>
      <body className="antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingActions />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
