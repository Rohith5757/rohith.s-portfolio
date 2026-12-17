'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'ABOUT', href: 'about' },
  { label: 'SERVICES', href: 'services' },
  { label: 'PROJECTS', href: 'projects' },
  { label: 'CONTACT', href: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/10 py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <nav className="max-w-[1380px] mx-auto px-5 sm:px-10 flex items-center justify-between md:justify-center">
        {/* Mobile Brand mark */}
        <motion.button
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
          className="md:hidden font-display text-xl tracking-wider text-white"
        >
          ROHITH S
        </motion.button>

        {/* Desktop Links — evenly spaced across the full width matching reference video */}
        <ul className="hidden md:flex items-center justify-between w-full max-w-[1080px]">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <motion.button
                onClick={() => scrollToSection(item.href)}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="text-[11px] font-semibold tracking-[0.26em] text-white/85 hover:text-white transition-colors relative group py-1 uppercase"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#6320EE] via-[#F72585] to-[#FF7B00] transition-all duration-300 group-hover:w-full" />
              </motion.button>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <motion.button
          onClick={() => setMobileOpen((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-full border border-white/20 text-white"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#08080A]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <motion.button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="text-left text-xs font-semibold tracking-[0.22em] text-white/85 hover:text-white py-2 border-b border-white/5 uppercase"
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                onClick={() => scrollToSection('contact')}
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="btn-gradient-pill mt-2 w-full py-3 rounded-full text-xs font-bold tracking-[0.2em] text-white uppercase"
              >
                CONTACT ME
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
