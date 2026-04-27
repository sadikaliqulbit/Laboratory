import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/lib/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sehat Laboratory - Accurate Testing, Trusted Results',
  description: 'Sehat Laboratory provides accurate medical testing services including blood tests, X-rays, MRI, and full body checkups with trusted results.',
  keywords: ['laboratory', 'medical testing', 'blood test', 'X-ray', 'MRI', 'health checkup'],
  authors: [{ name: 'Sehat Laboratory' }],
  openGraph: {
    title: 'Sehat Laboratory - Accurate Testing, Trusted Results',
    description: 'Sehat Laboratory provides accurate medical testing services with trusted results.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
