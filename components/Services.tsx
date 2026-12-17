'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SERVICES } from './portfolioData'
import ScrollReveal from './ScrollReveal'
import SpotlightCard from './SpotlightCard'

export default function Services() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  const content = (
    <section
      id="services"
      className="relative bg-[#F4F4F4] text-[#0A0A0A] rounded-t-[32px] sm:rounded-t-[44px] py-20 sm:py-28 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Bold Centered Section Heading ("SERVICES") matching video 00:07 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center pb-12 sm:pb-16 border-b border-black/15"
        >
          <h2
            className="font-display uppercase text-[#0A0A0A] leading-[0.9] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(3.2rem, 8.5vw, 7rem)' }}
          >
            SERVICES
          </h2>
        </motion.div>

        {/* Numbered Horizontal Rows (01 - 05) */}
        <div className="divide-y divide-black/15 border-b border-black/15">
          {SERVICES.map((service, idx) => {
            const isOpen = activeIdx === idx
            return (
              <SpotlightCard
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                onClick={() => setActiveIdx(isOpen ? null : idx)}
                className="group py-8 sm:py-10 cursor-pointer transition-colors hover:bg-black/[0.02] px-2 sm:px-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-4 md:gap-8">
                  {/* Oversized Index Number */}
                  <div className="md:col-span-2">
                    <span className="font-display text-4xl sm:text-5xl text-[#0A0A0A] tracking-tight group-hover:text-[#B5179E] transition-colors">
                      {service.number}
                    </span>
                  </div>

                  {/* Bold Uppercase Service Title + Description Stack matching video 00:08 */}
                  <div className="md:col-span-10">
                    <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] uppercase tracking-tight text-[#0A0A0A] leading-tight mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-[1.65] text-black/75 max-w-[680px]">
                      {service.description}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-wrap gap-2 pt-4">
                            {service.deliverables.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-full bg-black text-white font-mono text-[10px] tracking-[0.14em] uppercase"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )

  return <ScrollReveal>{content}</ScrollReveal>
}
