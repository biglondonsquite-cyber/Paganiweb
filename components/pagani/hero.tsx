'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  return (
    <section className="relative h-svh min-h-[560px] w-full snap-start overflow-hidden bg-[#1a1a1a]" aria-labelledby="hero-title">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <Image
          src="/images/utopia-roadster.png"
          alt="Pagani Utopia Roadster in red exposed carbon fibre, photographed from above in a studio with its gullwing doors open"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(0,0,0,0.85) 0 1px, transparent 1px 3px)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-[10vh] text-center">
        <motion.h1 id="hero-title" {...fadeUp(0.3)} className="flex flex-col items-center font-script leading-none text-white">
          <span className="-rotate-6 text-[clamp(4rem,9vw,8.5rem)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">Utopia</span>
          <span className="-mt-[0.35em] ml-[0.9em] -rotate-12 text-[clamp(2.4rem,4.8vw,4.6rem)] font-normal opacity-95">
            Roadster
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.6)}
          className="mt-10 max-w-[1300px] text-balance text-[clamp(1.6rem,3.2vw,3.35rem)] font-normal uppercase leading-[1.2] tracking-[0.12em] text-white"
        >
          Act three, scene two: Pagani Utopia Roadster.
        </motion.p>

        <motion.div {...fadeUp(0.85)} className="mt-9 flex items-center gap-4 text-[clamp(0.9rem,1.1vw,1.25rem)] uppercase tracking-[0.04em] text-white">
          <a href="#" className="transition-opacity hover:opacity-70">
            Discover more
          </a>
          <span aria-hidden="true">|</span>
          <a href="#" className="transition-opacity hover:opacity-70">
            Press release
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#next"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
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
