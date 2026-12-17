'use client'

import { motion } from 'framer-motion'
import { Award, ShieldCheck } from 'lucide-react'
import { CREDENTIALS_ROW_1, CREDENTIALS_ROW_2, CredentialCard } from './portfolioData'

function MarqueeTile({ item }: { item: CredentialCard }) {
  return (
    <div className="w-[320px] sm:w-[390px] rounded-2xl bg-[#0D0D10] border border-white/15 p-6 shrink-0 flex flex-col justify-between hover:border-white/35 transition-all duration-300">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className="font-mono text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-full border"
            style={{
              color: item.accent,
              borderColor: `${item.accent}55`,
              backgroundColor: `${item.accent}12`,
            }}
          >
            {item.category}
          </span>
          <ShieldCheck size={16} style={{ color: item.accent }} />
        </div>
        <h3 className="font-sans text-base sm:text-lg font-bold text-white leading-snug mb-2">
          {item.title}
        </h3>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">{item.detail}</p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center gap-2 text-xs text-white/60 font-mono">
        <Award size={14} className="text-white/70 shrink-0" />
        <span className="truncate">{item.issuer}</span>
      </div>
    </div>
  )
}

export default function CredentialsMarquee() {
  return (
    <section
      id="credentials"
      className="relative bg-[#050505] text-[#F5F5F5] py-20 sm:py-28 overflow-hidden"
    >
      {/* Centered Bold Heading matching reference video 00:15 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[960px] mx-auto px-5 text-center mb-12 sm:mb-16"
      >
        <p className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase mb-3">
          {'// VERIFIED CERTIFICATIONS · EDUCATION · EXPERIENCE'}
        </p>
        <h2
          className="font-display uppercase text-white leading-[0.95] tracking-[0.01em]"
          style={{ fontSize: 'clamp(2.4rem, 6vw, 4.8rem)' }}
        >
          VERIFIED CREDENTIALS &amp; MILESTONES
        </h2>
      </motion.div>

      {/* Dual-Row Opposing Horizontal Marquee matching video 00:15–00:16 */}
      <div className="space-y-5 marquee-wrapper">
        {/* Row 1 — Scrolls Left */}
        <div className="flex w-max gap-5 animate-marquee-left marquee-track px-4">
          {[...CREDENTIALS_ROW_1, ...CREDENTIALS_ROW_1].map((item, idx) => (
            <MarqueeTile key={`r1-${item.title}-${idx}`} item={item} />
          ))}
        </div>

        {/* Row 2 — Scrolls Right */}
        <div className="flex w-max gap-5 animate-marquee-right marquee-track px-4">
          {[...CREDENTIALS_ROW_2, ...CREDENTIALS_ROW_2].map((item, idx) => (
            <MarqueeTile key={`r2-${item.title}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
