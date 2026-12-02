'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export function OverviewSection() {
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (!modalOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [modalOpen])

  return (
    <section
      id="section-02"
      data-step="2"
      className="relative h-svh min-h-[640px] w-full snap-start overflow-hidden bg-black"
      aria-labelledby="zonda-overview-heading"
    >
      <Image
        src="/images/the-dream-road.png"
        alt="Deep red Pagani Zonda Roadster accelerating along a winding country road"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/65"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.h2
          id="zonda-overview-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl font-normal uppercase tracking-[0.28em] text-white md:text-2xl"
        >
          Zonda Roadster
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-xl text-sm font-light leading-[1.85] tracking-[0.02em] text-white/90"
        >
          Encased in a molybdenum-chrome frame, the Mercedes-Benz AMG 7.3 engine is able to spark off all of its 555 hp
          and 750 Nm torque, even during open top driving.
        </motion.p>

        <motion.button
          type="button"
          onClick={() => setModalOpen(true)}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 border border-transparent px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/90 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
        >
          Read more
        </motion.button>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="overview-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="overview-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              className="relative w-full max-w-2xl border border-white/15 bg-[#0B0B0B] p-8 text-left shadow-2xl md:p-12"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="absolute right-6 top-6 flex size-9 items-center justify-center text-white/60 transition-colors hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 2l14 14M16 2L2 16" />
                </svg>
              </button>

              <p className="text-[11px] uppercase tracking-[0.26em] text-white/50">Modena — Open-Top Evolution</p>
              <h3
                id="overview-modal-title"
                className="mt-3 text-lg font-normal uppercase tracking-[0.24em] text-white md:text-xl"
              >
                Zonda Roadster
              </h3>

              <div className="mt-6 space-y-4 text-sm font-light leading-[1.85] text-neutral-300">
                <p>
                  Unveiled at the 2003 Geneva Motor Show, the Pagani Zonda Roadster was engineered from the ground up to
                  deliver the structural rigidity of the coupe without sacrificing an ounce of open-air purity.
                </p>
                <p>
                  Its central monocoque in carbon fiber is paired with front and rear Cr-Mo (chromium-molybdenum) space
                  frames and a lightweight removable carbon-fiber and canvas roof panel that stows neatly beneath the
                  front hood, maintaining a dry weight of just 1,280 kg.
                </p>
                <p>
                  Behind the cockpit sits the hand-built Mercedes-Benz M 120 7.3-liter naturally aspirated V12 by AMG,
                  producing 555 hp at 5,900 rpm and 750 Nm of torque at 4,050 rpm, channeled through a gated 6-speed
                  manual transmission and signature quad titanium exhausts.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
