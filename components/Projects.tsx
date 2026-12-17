'use client'

import { useRef, useState, type ReactNode } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, X, CheckCircle2 } from 'lucide-react'
import { PROJECTS, ProjectItem } from './portfolioData'
import ScrollReveal from './ScrollReveal'
import SpotlightCard from './SpotlightCard'

function ProjectStackCard({
  children,
  index,
}: {
  children: ReactNode
  index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96])

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, zIndex: index + 1 }}
      className="sticky top-24"
    >
      {children}
    </motion.div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const content = (
    <section
      id="projects"
      className="relative bg-[#050505] text-[#F5F5F5] -mt-6 rounded-t-[32px] sm:rounded-t-[44px] py-24 sm:py-32 px-5 sm:px-10 lg:px-16 z-10"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Bold Centered Section Heading ("PROJECTS") matching video 00:10 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase mb-3">
            {'// FEATURED ENGINEERING & AI SYSTEMS'}
          </p>
          <h2
            className="font-display uppercase text-white leading-[0.9] tracking-[0.01em]"
            style={{ fontSize: 'clamp(3rem, 8.5vw, 7rem)' }}
          >
            PROJECTS
          </h2>
        </motion.div>

        {/* Stacking Rounded Project Cards (01, 02) */}
        <div className="flex flex-col gap-10 sm:gap-14">
          {PROJECTS.map((project, idx) => (
            <ProjectStackCard key={project.number} index={idx}>
              <SpotlightCard
                className="group rounded-[26px] sm:rounded-[32px] bg-[#0B0B0E] border border-white/20 p-6 sm:p-9 lg:p-11 shadow-[0_24px_80px_rgba(0,0,0,0.85)] transition-colors hover:border-white/35"
              >
                <motion.article
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
              {/* Card Top Header Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 sm:pb-9 border-b border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
                  {/* Large Index Number */}
                  <span className="font-display text-4xl sm:text-5xl text-white/95 leading-none">
                    {project.number}
                  </span>

                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[10px] tracking-[0.18em] text-[#F472B6] uppercase mb-2">
                      {project.badge}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Pill Outlined View Project Button */}
                <motion.button
                  onClick={() => setSelectedProject(project)}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="self-start lg:self-center inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-xs font-semibold tracking-[0.18em] text-white uppercase hover:bg-white hover:text-black transition-all duration-300 shrink-0"
                >
                  VIEW PROJECT
                  <ArrowUpRight size={15} />
                </motion.button>
              </div>

              {/* Project Description & Tech Stack Tags */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-6">
                <p className="text-sm sm:text-[15px] leading-[1.7] text-white/75 max-w-[780px]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 font-mono text-[11px] text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Asymmetric 3-Panel Rounded Visual Bento Grid matching video 00:11–00:13 */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 pt-2">
                {/* Left Wide Featured Visual */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="md:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 bg-[#121218] group cursor-pointer aspect-[16/10]"
                >
                  <img
                    src={project.images.main}
                    alt={`${project.title} primary preview`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">
                        {project.subtitle}
                      </p>
                      <p className="font-display text-lg text-white tracking-wide uppercase mt-0.5">
                        {project.title}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Two Stacked Rounded Visuals */}
                <div className="md:col-span-5 flex flex-col gap-4 sm:gap-5">
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#121218] group cursor-pointer aspect-[16/7.6]"
                  >
                    <img
                      src={project.images.subTop}
                      alt={`${project.title} architecture`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-end p-4">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-white/85 uppercase">
                        CORE ENGINE & PIPELINE
                      </span>
                    </div>
                  </div>

                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#121218] group cursor-pointer aspect-[16/7.6]"
                  >
                    <img
                      src={project.images.subBottom}
                      alt={`${project.title} system layer`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-end p-4">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-white/85 uppercase">
                        {project.tags.slice(0, 3).join(' · ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
                </motion.article>
              </SpotlightCard>
            </ProjectStackCard>
          ))}
        </div>
      </div>

      {/* Interactive Project Case-Study Modal (no fabricated URLs) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[740px] rounded-3xl bg-[#0D0D11] border border-white/20 p-6 sm:p-9 text-white shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[10px] tracking-[0.18em] text-[#F472B6] uppercase mb-2">
                    {selectedProject.badge}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-black transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 rounded-2xl overflow-hidden border border-white/10 aspect-[16/9]">
                <img
                  src={selectedProject.images.main}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/80">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs tracking-[0.18em] text-white/60 uppercase mb-3">
                  VERIFIED IMPLEMENTATION HIGHLIGHTS
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 size={17} className="text-[#F472B6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[11px] text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="btn-gradient-pill px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.16em] text-white uppercase"
                >
                  REQUEST DEMO / INQUIRE
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )

  return <ScrollReveal>{content}</ScrollReveal>
}
