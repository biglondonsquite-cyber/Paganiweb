'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { HoracioSignature } from '../horacio-signature'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function HistoryHero() {
  return (
    <section
      className="relative h-svh min-h-[560px] w-full snap-start overflow-hidden bg-black"
      aria-labelledby="history-title"
    >
      <Image
        src="/images/history/hero-cockpit.png"
        alt="Black and white photograph of Horacio Pagani seated inside a hypercar cockpit"
        fill
        priority
        sizes="100vw"
        className="object-cover grayscale"
      />
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.h1
          id="history-title"
          {...fadeUp(0.3)}
          className="max-w-3xl text-balance text-xl font-normal uppercase leading-[1.5] tracking-[0.22em] text-white md:text-2xl"
        >
          A timeless interpretation of the automotive art
        </motion.h1>
        <motion.div {...fadeUp(0.6)} className="mt-8 text-white">
          <HoracioSignature className="h-auto w-[180px] md:w-[220px]" />
        </motion.div>
      </div>

      <motion.a
        href="#timeline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-4 text-white/60 transition-colors hover:text-white"
      >
        <span className="relative flex h-[62px] w-[36px] justify-center rounded-full border-2 border-white/90">
          <motion.span
            className="mt-2 block h-2 w-[3px] rounded-full bg-white"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span className="text-[15px] uppercase tracking-[0.02em]">Scroll down</span>
      </motion.a>
    </section>
  )
}
