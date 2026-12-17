'use client'

import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null

    const updateLenis = () => {
      lenis?.destroy()
      lenis = motionPreference.matches ? null : new Lenis({ autoRaf: true })
    }

    updateLenis()
    motionPreference.addEventListener('change', updateLenis)

    return () => {
      motionPreference.removeEventListener('change', updateLenis)
      lenis?.destroy()
    }
  }, [])

  return <>{children}</>
}
