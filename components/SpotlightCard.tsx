'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'
import type { MouseEvent, MouseEventHandler, ReactNode } from 'react'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  initial?: HTMLMotionProps<'div'>['initial']
  whileInView?: HTMLMotionProps<'div'>['whileInView']
  viewport?: HTMLMotionProps<'div'>['viewport']
  onClick?: MouseEventHandler<HTMLDivElement>
}

export default function SpotlightCard({
  children,
  className,
  initial,
  whileInView,
  viewport,
  onClick,
}: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      onClick={onClick}
      className={`group/spotlight relative overflow-hidden ${className ?? ''}`}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={{
          background:
            'radial-gradient(350px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(247, 37, 133, 0.14), transparent 70%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
