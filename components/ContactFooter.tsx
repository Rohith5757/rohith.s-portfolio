'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PERSONAL_INFO, SERVICES } from './portfolioData'
import { GoldBolt, VioletHandAccent } from './FloatingShapes'
import ScrollReveal from './ScrollReveal'
import MagneticButton from './MagneticButton'

const GEOMETRIC_BLOCKS = [
  { char: 'R', bg: '#6320EE', fg: '#FFFFFF', shape: 'rounded-tl-[32px] rounded-br-[32px]' },
  { char: 'O', bg: '#FF5E1A', fg: '#0A0A0A', shape: 'rounded-full' },
  { char: 'H', bg: '#E11D48', fg: '#FFFFFF', shape: 'rounded-tr-[32px] rounded-bl-[32px]' },
  { char: 'I', bg: '#FACC15', fg: '#0A0A0A', shape: 'rounded-2xl' },
  { char: 'T', bg: '#10B981', fg: '#0A0A0A', shape: 'rounded-t-[32px]' },
  { char: 'H', bg: '#38BDF8', fg: '#0A0A0A', shape: 'rounded-b-[32px]' },
  { char: '·', bg: '#F472B6', fg: '#0A0A0A', shape: 'rounded-full' },
  { char: 'S', bg: '#A855F7', fg: '#FFFFFF', shape: 'rounded-tl-[32px] rounded-br-[32px]' },
]

export default function ContactFooter() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [submissionFailed, setSubmissionFailed] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    const formData = new FormData()
    formData.append('Name', name)
    formData.append('Email', email)
    formData.append('Message', `Service: ${service}\n\n${message}`)

    setIsSubmitting(true)
    setSubmissionMessage('')
    setSubmissionFailed(false)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json().catch(() => null)

      if (!response.ok || !result || result.success !== true) {
        throw new Error(result?.error || `Contact form request failed with status ${response.status}`)
      }

      setName('')
      setEmail('')
      setPhone('')
      setService('')
      setMessage('')
      setSubmissionMessage(
        result.emailSent
          ? 'Thanks! Your message was sent successfully.'
          : 'Your message was saved, but the email notification could not be sent. Please email us directly.'
      )
      setSubmissionFailed(!result.emailSent)
    } catch (error) {
      console.error('Contact form submission failed:', error)
      setSubmissionFailed(true)
      setSubmissionMessage(
        error instanceof Error
          ? error.message
          : 'We could not reach the contact service. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const content = (
    <div id="contact" className="relative bg-[#F4F4F4] text-[#0A0A0A] rounded-t-[32px] sm:rounded-t-[44px] pt-20 sm:pt-28 overflow-hidden">
      {/* Floating Decorative 3D Elements matching video 00:17–00:18 */}
      <div className="pointer-events-none absolute top-6 right-[3%] w-16 sm:w-24 opacity-95 animate-float-slow">
        <GoldBolt />
      </div>
      <div className="pointer-events-none absolute top-[44%] -left-4 sm:left-0 w-20 sm:w-28 opacity-95 animate-float-reverse">
        <VioletHandAccent />
      </div>

      {/* CONTACT FORM & DIRECT LINKS */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-16 pb-20 sm:pb-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Massive Stacked Heading + Direct Email */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2
              className="font-display uppercase text-[#0A0A0A] leading-[0.88] tracking-[-0.01em] mb-6"
              style={{ fontSize: 'clamp(3.2rem, 7.2vw, 6.2rem)' }}
            >
              LET&apos;S
              <br />
              GET IN
              <br />
              TOUCH
            </h2>

            <div className="space-y-1.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="block text-base sm:text-xl font-bold text-[#0A0A0A] hover:text-[#B5179E] transition-colors"
              >
                {PERSONAL_INFO.email}
              </a>
              <a
                href="tel:+919019968721"
                className="block text-sm sm:text-base font-medium text-black/65 hover:text-[#0A0A0A] transition-colors"
              >
                {PERSONAL_INFO.phone}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Minimal Underline Form matching reference video 00:18 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-xs font-medium text-black/70 mb-1">
                  Full Name*
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b border-black/30 focus:border-black py-2.5 text-sm sm:text-base text-[#0A0A0A] focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="emailAddr" className="block text-xs font-medium text-black/70 mb-1">
                    Email*
                  </label>
                  <input
                    id="emailAddr"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-b border-black/30 focus:border-black py-2.5 text-sm sm:text-base text-[#0A0A0A] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phoneNum" className="block text-xs font-medium text-black/70 mb-1">
                    Phone
                  </label>
                  <input
                    id="phoneNum"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-transparent border-b border-black/30 focus:border-black py-2.5 text-sm sm:text-base text-[#0A0A0A] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-medium text-black/70 mb-1">
                  Service*
                </label>
                <select
                  id="service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-transparent border-b border-black/30 focus:border-black py-2.5 text-sm sm:text-base text-[#0A0A0A] focus:outline-none transition-colors"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICES.map((item) => (
                    <option key={item.number} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="msgBox" className="block text-xs font-medium text-black/70 mb-1">
                  Message
                </label>
                <textarea
                  id="msgBox"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-transparent border-b border-black/30 focus:border-black py-2.5 text-sm sm:text-base text-[#0A0A0A] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <MagneticButton className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto min-w-[260px] inline-flex items-center justify-center gap-2 px-10 py-3.5 rounded-full border border-black/35 text-xs font-bold tracking-[0.22em] text-[#0A0A0A] uppercase hover:bg-black hover:text-white transition-all duration-300"
                  >
                    {isSubmitting ? (
                      'SENDING...'
                    ) : (
                      'SEND'
                    )}
                  </button>
                </MagneticButton>
              </div>
              {submissionMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${submissionFailed ? 'text-red-700' : 'text-emerald-700'}`}
                >
                  {submissionMessage}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* SIGNATURE ELEVATED DARK ROUNDED FOOTER matching video 00:18–00:20 */}
      <footer className="bg-[#050505] text-[#F5F5F5] rounded-t-[32px] sm:rounded-t-[44px] pt-14 sm:pt-20 px-5 sm:px-10 lg:px-16 pb-8">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
            {/* Left Stacked Display Name ("ROHITH S") */}
            <div className="md:col-span-6">
              <p
                className="font-display uppercase text-white leading-[0.88] tracking-tight"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)' }}
              >
                ROHITH
                <br />
                S
              </p>
            </div>

            {/* Social Column */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase mb-4">
                SOCIAL
              </h3>
              <ul className="space-y-2 text-sm font-medium text-white/85">
                <li>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F472B6] transition-colors inline-flex items-center gap-1"
                  >
                    LinkedIn <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F472B6] transition-colors inline-flex items-center gap-1"
                  >
                    GitHub <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F472B6] transition-colors inline-flex items-center gap-1"
                  >
                    X / Twitter <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F472B6] transition-colors inline-flex items-center gap-1"
                  >
                    WhatsApp <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase mb-4">
                CONTACT
              </h3>
              <ul className="space-y-2 text-sm font-medium text-white/85">
                <li>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-[#F472B6] transition-colors break-all">
                    {PERSONAL_INFO.email}
                  </a>
                </li>
                <li>
                  <a href="tel:+919019968721" className="hover:text-[#F472B6] transition-colors">
                    {PERSONAL_INFO.phone}
                  </a>
                </li>
                <li className="text-white/60">{PERSONAL_INFO.location}</li>
              </ul>
            </div>
          </div>

          {/* Full-Width Multicolor Modular Geometric Display Banner ("ROHITH · S") matching video 00:19 */}
          <div className="pt-4 pb-6">
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3">
              {GEOMETRIC_BLOCKS.map((block, i) => (
                <motion.div
                  key={`${block.char}-${i}`}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  style={{ backgroundColor: block.bg, color: block.fg }}
                  className={`${block.shape} aspect-square flex items-center justify-center font-display text-4xl sm:text-6xl lg:text-7xl select-none shadow-lg`}
                >
                  {block.char}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono tracking-[0.16em] text-white/40 uppercase">
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.displayName}</span>
            <span>MCA · CHANAKYA UNIVERSITY · BANGALORE, INDIA</span>
          </div>
        </div>
      </footer>
    </div>
  )

  return <ScrollReveal>{content}</ScrollReveal>
}
