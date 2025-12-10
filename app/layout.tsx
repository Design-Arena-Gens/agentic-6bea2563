import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Voice AI Platform',
  description: 'AI-Powered Voice Communication Platform with CRM and Analytics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
