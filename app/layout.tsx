import './globals.css'
import { ReactNode } from 'react'
import { site } from './config/site'

export const metadata = {
  title: site.name + ' – Portfolio',
  description: site.hero.subheadline,
  openGraph: {
    title: site.name,
    description: site.hero.subheadline,
    images: ['/preview.jpg']
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className='antialiased'>{children}</body>
    </html>
  )
}
