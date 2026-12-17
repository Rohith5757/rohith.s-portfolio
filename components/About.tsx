'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Briefcase, Award } from 'lucide-react'
import { PERSONAL_INFO } from './portfolioData'
import { ChromeSplash, CobaltCube, RubyPrism, VioletFlower } from './FloatingShapes'
import ScrollReveal from './ScrollReveal'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const shapeUp = useTransform(scrollYProgress, [0, 1], [35, -45])
  const shapeDown = useTransform(scrollYProgress, [0, 1], [-35, 45])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const content = (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#050505] text-[#F5F5F5] py-24 sm:py-32 lg:py-40 px-5 sm:px-10 overflow-hidden"
    >
      {/* Floating 3D Glossy Perimeter Elements matching reference video 00:05–00:06 */}
      <motion.div
        style={{ y: shapeUp }}
        className="pointer-events-none absolute top-10 left-[3%] sm:left-[7%] w-20 sm:w-28 lg:w-36 opacity-95 animate-float-slow"
      >
        <ChromeSplash />
      </motion.div>

      <motion.div
        style={{ y: shapeDown }}
        className="pointer-events-none absolute top-12 right-[3%] sm:right-[7%] w-20 sm:w-28 lg:w-36 opacity-95 animate-float-reverse"
      >
        <CobaltCube />
      </motion.div>

      <motion.div
        style={{ y: shapeDown }}
        className="pointer-events-none absolute bottom-10 left-[4%] sm:left-[8%] w-20 sm:w-28 lg:w-32 opacity-95 animate-float-reverse"
      >
        <RubyPrism />
      </motion.div>

      <motion.div
        style={{ y: shapeUp }}
        className="pointer-events-none absolute bottom-10 right-[4%] sm:right-[8%] w-20 sm:w-28 lg:w-36 opacity-95 animate-float-slow"
      >
        <VioletFlower />
      </motion.div>

      {/* Center Content Container */}
      <div className="relative z-10 max-w-[820px] mx-auto text-center">
        {/* Outlined Display Heading ("ABOUT ME") */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display uppercase text-stroke-white tracking-[0.04em] leading-none mb-8 sm:mb-10"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5.6rem)' }}
        >
          ABOUT ME
        </motion.h2>

        {/* Personal Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl leading-[1.75] text-white/90 font-normal mb-8"
        >
          I&apos;m <span className="text-white font-semibold">{PERSONAL_INFO.displayName}</span>, an{' '}
          <span className="text-white font-semibold">AI Developer</span> and Full-Stack Builder based in{' '}
          {PERSONAL_INFO.location}, currently pursuing my{' '}
          <span className="text-white font-semibold">Master of Computer Applications (MCA) at Chanakya University</span>{' '}
          after graduating with a <span className="text-white font-semibold">BCA (8.6 CGPA)</span>. I build at the
          intersection of intelligence and code — from ML-powered Python trading algorithms (LSTM, regression, and
          Fyers API automation) during my internship at{' '}
          <span className="text-white font-semibold">LYD Technologies</span> to multimodal Gemini AI assistants.
        </motion.p>

        {/* Verified Education & Experience Cards */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left mb-10"
        >
          <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4">
            <div className="flex items-center gap-2 text-[#C084FC] mb-1.5">
              <GraduationCap size={16} />
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase">CURRENTLY PURSUING</span>
            </div>
            <p className="text-sm font-bold text-white">Master of Computer Applications (MCA)</p>
            <p className="text-xs text-white/65 mt-0.5">Chanakya University</p>
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4">
            <div className="flex items-center gap-2 text-[#38BDF8] mb-1.5">
              <Briefcase size={16} />
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase">INTERNSHIP</span>
            </div>
            <p className="text-sm font-bold text-white">LYD Technologies</p>
            <p className="text-xs text-white/65 mt-0.5">Python Trading Bots · LSTM &amp; Fyers API</p>
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4">
            <div className="flex items-center gap-2 text-[#F472B6] mb-1.5">
              <Award size={16} />
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase">RECOGNITION</span>
            </div>
            <p className="text-sm font-bold text-white">Best Presentation 2025</p>
            <p className="text-xs text-white/65 mt-0.5">National Conference · BCA 8.6 CGPA</p>
          </div>
        </motion.div>

        {/* Gradient Pill CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.28 }}
        >
          <button
            onClick={scrollToContact}
            className="btn-gradient-pill inline-flex items-center justify-center px-9 py-4 rounded-full text-xs font-bold tracking-[0.2em] text-white uppercase"
          >
            CONTACT ME
          </button>
        </motion.div>
      </div>
    </section>
  )

  return <ScrollReveal>{content}</ScrollReveal>
}
