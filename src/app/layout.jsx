import './globals.css'
import Chatbot from '@/components/Chatbot'
import LiquidGlassFilter from '@/components/LiquidGlassFilter'

export const metadata = {
  title: 'Uzo | Full Stack Developer',
  description: 'Industrial minimalism portfolio.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-[#121212] text-white font-sans antialiased">
        <LiquidGlassFilter />
        {children}
        <Chatbot />
      </body>
    </html>
  )
}
