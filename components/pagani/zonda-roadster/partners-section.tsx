'use client'

import { motion } from 'framer-motion'

export function PartnersSection() {
  return (
    <section
      id="section-05"
      data-step="5"
      className="relative flex h-svh min-h-[640px] w-full snap-start flex-col items-center justify-center overflow-hidden bg-[#000000] px-6 text-center"
      aria-labelledby="partners-heading"
    >
      {/* Subtle diagonal carbon-fiber weave texture glow in the bottom-right */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 4px, rgba(0,0,0,0) 4px, rgba(0,0,0,0) 8px), repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 4px, rgba(0,0,0,0) 4px, rgba(0,0,0,0) 8px)',
          maskImage: 'radial-gradient(circle at 78% 82%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 36%, transparent 66%)',
          WebkitMaskImage:
            'radial-gradient(circle at 78% 82%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 36%, transparent 66%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        <motion.h2
          id="partners-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg font-normal uppercase tracking-[0.28em] text-white md:text-2xl"
        >
          Partners
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-2xl text-xs font-light leading-[1.9] tracking-[0.02em] text-neutral-300 md:text-sm"
        >
          Building an object as complex and full of state of the art solutions such as the Huayra not only takes
          brilliant minds, but real artists. We are proud to have technology leaders amongst our partners; redefining
          the limits, finding new solutions, processes and technologies. More than partners, I would say they are
          members of our family, sharing with Pagani Automobili the fundamental values, dreams and the passion.
        </motion.p>

        {/* 3x2 Partner Logo Grid */}
        <motion.ul
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid w-full max-w-3xl grid-cols-2 items-center justify-items-center gap-x-10 gap-y-12 sm:grid-cols-3"
        >
          {/* 1. ASPA */}
          <li className="flex flex-col items-center opacity-90 transition-opacity hover:opacity-100">
            <svg viewBox="0 0 180 70" className="h-12 w-auto" aria-label="ASPA Modena">
              <path
                d="M26 24c18-16 56-16 96-6-22 2-40 6-54 12"
                fill="none"
                stroke="#9ca3af"
                strokeWidth="1.5"
              />
              <text
                x="90"
                y="48"
                textAnchor="middle"
                fill="none"
                stroke="#d4d4d8"
                strokeWidth="1.4"
                fontSize="30"
                fontWeight="700"
                letterSpacing="4"
                fontStyle="italic"
              >
                ASPA
              </text>
              <line x1="34" y1="58" x2="70" y2="58" stroke="#009246" strokeWidth="2.5" />
              <line x1="70" y1="58" x2="110" y2="58" stroke="#ffffff" strokeWidth="2.5" />
              <line x1="110" y1="58" x2="146" y2="58" stroke="#ce2b37" strokeWidth="2.5" />
            </svg>
          </li>

          {/* 2. brembo */}
          <li className="flex items-center justify-center opacity-90 transition-opacity hover:opacity-100">
            <svg viewBox="0 0 190 50" className="h-9 w-auto" aria-label="Brembo">
              <circle cx="24" cy="25" r="14" fill="none" stroke="#ffffff" strokeWidth="3.5" />
              <path d="M18 15v20M22 21c5-2 10 1 10 6s-5 8-10 6" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
              <text
                x="48"
                y="34"
                fill="#ffffff"
                fontSize="27"
                fontWeight="700"
                letterSpacing="-0.5"
              >
                brembo
              </text>
            </svg>
          </li>

          {/* 3. PIRELLI */}
          <li className="flex items-center justify-center opacity-95 transition-opacity hover:opacity-100">
            <div className="flex h-10 items-center bg-[#FFDD00] px-4 shadow-sm" aria-label="Pirelli">
              <span className="font-sans text-lg font-black uppercase tracking-[0.12em] text-[#E10600]">
                PIRELLI
              </span>
            </div>
          </li>

          {/* 4. AMG */}
          <li className="flex items-center justify-center opacity-90 transition-opacity hover:opacity-100">
            <svg viewBox="0 0 180 40" className="h-7 w-auto" aria-label="AMG">
              <g fill="#ffffff" transform="skewX(-24)">
                <rect x="20" y="10" width="3" height="20" />
                <rect x="26" y="10" width="4" height="20" />
                <rect x="33" y="10" width="5.5" height="20" />
                <rect x="42" y="10" width="7" height="20" />
                <rect x="53" y="10" width="9" height="20" />
              </g>
              <text
                x="66"
                y="30"
                fill="#ffffff"
                fontSize="24"
                fontWeight="800"
                fontStyle="italic"
                letterSpacing="1.5"
              >
                AMG
              </text>
            </svg>
          </li>

          {/* 5. MHG FAHRZEUGTECHNIK */}
          <li className="flex flex-col items-center opacity-90 transition-opacity hover:opacity-100">
            <svg viewBox="0 0 180 62" className="h-11 w-auto" aria-label="MHG Fahrzeugtechnik">
              <text
                x="90"
                y="34"
                textAnchor="middle"
                fill="#FF6A00"
                fontSize="30"
                fontWeight="900"
                fontStyle="italic"
                letterSpacing="-1"
              >
                MHG
              </text>
              <text
                x="90"
                y="50"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="2.4"
              >
                FAHRZEUGTECHNIK
              </text>
            </svg>
          </li>

          {/* 6. Sonus faber */}
          <li className="flex flex-col items-center opacity-90 transition-opacity hover:opacity-100">
            <span className="font-serif text-2xl italic tracking-wide text-white md:text-[26px]">
              Sonus faber
            </span>
            <span className="mt-1 flex items-center gap-2 text-[8px] uppercase tracking-[0.35em] text-neutral-400">
              <span className="h-px w-5 bg-neutral-600" aria-hidden="true" />
              Fine Sounds
              <span className="h-px w-5 bg-neutral-600" aria-hidden="true" />
            </span>
          </li>
        </motion.ul>
      </div>
    </section>
  )
}
