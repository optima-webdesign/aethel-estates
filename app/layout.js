// File: app/layout.js
import './globals.css'
import { Montserrat } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata = {
  title: 'Aethel Estates | Ultra-Luxury Real Estate',
  description: 'Redefining the standard of luxury property management. Find, buy, and manage elite properties worldwide with Aethel Estates.',
  icons: {
    icon: '/idara-icon.svg', 
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${montserrat.className} antialiased bg-brand-light text-brand-dark overflow-x-hidden w-full relative min-h-screen flex flex-col`}>
        <Navbar />
        <div className="relative w-full flex flex-col grow">
          {children}
        </div>
        <Footer /> 
        <WhatsAppButton />
      </body>
    </html>
  )
}