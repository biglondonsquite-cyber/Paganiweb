'use client'

import { motion } from 'framer-motion'

const strokes = [
  'M14 70 C22 52 30 30 34 18 C30 40 26 62 24 84',
  'M8 64 C24 58 44 54 62 50',
  'M44 30 C42 46 40 60 40 72 C46 62 52 54 58 56 C62 60 58 70 64 70 C70 70 72 58 78 58 C84 60 80 70 86 68 C90 66 92 58 96 56 C100 62 96 70 104 68 C110 66 112 56 118 56 C124 58 122 68 130 66 C136 62 140 58 146 58 C152 60 148 70 156 68',
  'M168 14 C160 30 158 50 162 72 C166 54 176 40 190 40 C202 42 196 58 184 60 C176 62 170 60 168 58',
  'M200 58 C206 50 214 50 214 58 C212 66 204 68 204 60 C210 56 216 62 222 60 C228 54 234 52 236 58 C234 66 228 68 228 62 C232 56 240 76 230 92 C222 100 216 90 226 82 C236 74 244 66 250 58 C254 54 258 56 256 62 C254 68 262 66 266 60 C270 56 272 62 276 62 C282 60 284 54 288 52',
  'M294 34 C296 36 298 36 298 34',
  'M48 120 C110 92 200 74 300 66 C310 66 312 70 300 72',
]

export function HoracioSignature({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label="Horacio Pagani signature"
    >
      {strokes.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 + i * 0.25, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  )
}
