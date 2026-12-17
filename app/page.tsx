import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import CredentialsMarquee from '@/components/CredentialsMarquee'
import ContactFooter from '@/components/ContactFooter'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#F5F5F5] overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <CredentialsMarquee />
      <ContactFooter />
    </main>
  )
}
