import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Flowspace - Where great teams ship faster',
  description: 'Flowspace unifies your team\'s work in one place. From docs to tasks, everything flows together.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}