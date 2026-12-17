'use client'

import React from 'react'

export function ChromeSplash({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="chromeGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#D1D5DB" />
          <stop offset="68%" stopColor="#6B7280" />
          <stop offset="100%" stopColor="#1F2937" />
        </radialGradient>
        <linearGradient id="chromeRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#9CA3AF" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path
        d="M84 18C101 14 114 34 128 38C144 42 162 36 166 52C170 68 148 80 148 96C148 112 166 126 156 140C146 154 126 142 110 148C94 154 88 172 72 168C56 164 58 142 44 132C30 122 12 124 12 108C12 92 34 86 38 70C42 54 26 36 38 24C50 12 67 22 84 18Z"
        fill="url(#chromeGrad)"
        stroke="url(#chromeRim)"
        strokeWidth="2"
      />
      <ellipse cx="64" cy="54" rx="18" ry="10" transform="rotate(-28 64 54)" fill="#FFFFFF" fillOpacity="0.7" />
    </svg>
  )
}

export function CobaltCube({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="cubeRight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <g transform="rotate(14 90 90)">
        <polygon points="90,22 148,54 90,86 32,54" fill="url(#cubeTop)" />
        <polygon points="32,54 90,86 90,152 32,120" fill="url(#cubeLeft)" />
        <polygon points="148,54 90,86 90,152 148,120" fill="url(#cubeRight)" />
        <polyline points="32,54 90,86 148,54" stroke="#DBEAFE" strokeOpacity="0.75" strokeWidth="2" />
        <line x1="90" y1="86" x2="90" y2="152" stroke="#DBEAFE" strokeOpacity="0.6" strokeWidth="2" />
      </g>
    </svg>
  )
}

export function RubyPrism({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="rubyGrad" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="40%" stopColor="#F43F5E" />
          <stop offset="85%" stopColor="#9F1239" />
          <stop offset="100%" stopColor="#4C0519" />
        </radialGradient>
      </defs>
      <path
        d="M90 152C90 152 24 110 24 64C24 41 42 24 63 24C76 24 85 31 90 40C95 31 104 24 117 24C138 24 156 41 156 64C156 110 90 152 90 152Z"
        fill="url(#rubyGrad)"
      />
      <ellipse cx="56" cy="52" rx="14" ry="8" transform="rotate(-32 56 52)" fill="#FFF1F2" fillOpacity="0.65" />
    </svg>
  )
}

export function VioletFlower({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="petalGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F5D0FE" />
          <stop offset="45%" stopColor="#C026D3" />
          <stop offset="90%" stopColor="#6B21A8" />
          <stop offset="100%" stopColor="#3B0764" />
        </radialGradient>
        <radialGradient id="centerGrad" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
      </defs>
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="90"
          cy="48"
          rx="24"
          ry="34"
          transform={`rotate(${deg} 90 90)`}
          fill="url(#petalGrad)"
        />
      ))}
      <circle cx="90" cy="90" r="20" fill="url(#centerGrad)" />
    </svg>
  )
}

export function GoldBolt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <polygon
        points="96,12 36,88 78,88 64,148 124,72 82,72"
        fill="url(#boltGrad)"
        stroke="#FEF9C3"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function VioletHandAccent({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="handGrad" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#DDD6FE" />
          <stop offset="45%" stopColor="#7C3AED" />
          <stop offset="90%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#2E1065" />
        </radialGradient>
      </defs>
      <g transform="rotate(22 90 90)">
        <rect x="26" y="64" width="84" height="58" rx="28" fill="url(#handGrad)" />
        <rect x="86" y="54" width="58" height="20" rx="10" fill="url(#handGrad)" />
        <rect x="92" y="76" width="64" height="20" rx="10" fill="url(#handGrad)" />
        <rect x="88" y="98" width="56" height="19" rx="9.5" fill="url(#handGrad)" />
        <rect x="64" y="42" width="22" height="44" rx="11" transform="rotate(-28 64 42)" fill="url(#handGrad)" />
      </g>
    </svg>
  )
}
