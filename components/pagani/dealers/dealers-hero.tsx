'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function DealersHero() {
  const scrollToLocator = () => {
    document.getElementById('dealer-locator')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="relative h-svh min-h-[560px] w-full snap-start overflow-hidden bg-black"
      aria-labelledby="dealers-hero-title"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
      >
        <Image
          src="/images/huayra-roadster.png"
          alt="Pagani hypercars parked in a lineup on outdoor tarmac"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.h1
          id="dealers-hero-title"
          {...fadeUp(0.25)}
          className="max-w-4xl whitespace-pre-line text-balance text-xl font-normal uppercase leading-[1.4] tracking-[0.2em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] md:text-3xl"
        >
          {'Discover the worldwide Pagani\ndealer and service network.'}
        </motion.h1>

        <motion.a
          href="#dealer-locator"
          onClick={(e) => {
            e.preventDefault()
            scrollToLocator()
          }}
          {...fadeUp(0.5)}
          className="mt-8 text-xs uppercase tracking-[0.22em] text-white transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/70"
        >
          Find your dealer
        </motion.a>
      </div>

      <motion.a
        href="#dealer-locator"
        onClick={(e) => {
          e.preventDefault()
          scrollToLocator()
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.9 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-4 text-white/75 transition-colors hover:text-white"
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
