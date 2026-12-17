'use client'

import { useSpring, motion } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'

type MagneticButtonProps = {
  children: ReactNode
  className?: string
}

export default function MagneticButton({ children, className }: MagneticButtonProps) {
  const x = useSpring(0, { stiffness: 180, damping: 16 })
  const y = useSpring(0, { stiffness: 180, damping: 16 })

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.16)
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.16)
  }

  const resetPosition = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      className={className}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPosition}
    >
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
