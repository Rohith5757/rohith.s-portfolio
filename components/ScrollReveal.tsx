'use client'

import type { ReactNode } from 'react'
import { motion, type MotionStyle } from 'framer-motion'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  style?: MotionStyle
}

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  style,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
