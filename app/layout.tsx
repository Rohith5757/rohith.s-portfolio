import type { Metadata } from 'next'
import { Anton, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import ScrollProgress from '@/components/ScrollProgress'
import SmoothScroll from '@/components/SmoothScroll'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Rohith S — AI Developer & Full-Stack Builder',
  description:
    'Portfolio of Rohith S — AI Developer, Full-Stack Web Developer, Chatbot Creator & Automation Specialist from Bangalore, India. Currently pursuing MCA at Chanakya University.',
  keywords: [
    'Rohith S',
    'AI Developer',
    'Full-Stack Developer',
    'Chatbot Development',
    'Machine Learning',
    'Generative AI',
    'Chanakya University',
    'Bangalore',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${jakarta.variable} ${mono.variable}`}>
      <body className="font-sans bg-[#050505] text-[#F5F5F5] antialiased selection:bg-[#B5179E] selection:text-white">
        <ScrollProgress />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
