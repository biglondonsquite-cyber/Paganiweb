'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { CopyrightBar } from '@/components/pagani/copyright-bar'
import { SiteHeader } from '@/components/pagani/site-header'

function ArteInPistaLogo() {
  return (
    <svg
      viewBox="0 0 320 120"
      className="h-auto w-[230px] md:w-[290px]"
      role="img"
      aria-label="R / Arte in Pista"
    >
      {/* Stylized red italic R with white outline accent */}
      <g transform="skewX(-18)">
        <path
          d="M52 88 L68 24 H116 C133 24 142 33 142 46 C142 58 132 66 116 68 L138 88 H115 L96 69 H78 L73 88 Z M82 55 H108 C117 55 122 51 122 46 C122 41 117 38 108 38 H86 Z"
          fill="#D11F26"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Thin white diagonal slash */}
      <line x1="126" y1="104" x2="174" y2="16" stroke="#ffffff" strokeWidth="1.6" />

      {/* "Arte" italic serif */}
      <text
        x="170"
        y="56"
        fill="#ffffff"
        fontSize="38"
        fontStyle="italic"
        fontFamily="var(--font-serif-brand), Georgia, serif"
      >
        Arte
      </text>

      {/* "in PISTA" */}
      <text
        x="156"
        y="83"
        fill="#ffffff"
        fontSize="13"
        fontStyle="italic"
        fontFamily="var(--font-serif-brand), Georgia, serif"
      >
        in
      </text>
      <text
        x="172"
        y="85"
        fill="#ffffff"
        fontSize="26"
        fontWeight="700"
        letterSpacing="2.5"
        fontFamily="var(--font-sans-brand), Arial, sans-serif"
      >
        PISTA
      </text>
    </svg>
  )
}

export function ArteInPistaExperience() {
  const [darkChrome, setDarkChrome] = useState(false)
  const editorialRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = editorialRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setDarkChrome(entry.isIntersecting)
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const scrollToEditorial = () => {
    editorialRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <SiteHeader darkChrome={darkChrome} />

      <main>
        {/* Section 1: Hero (100vh) */}
        <section
          className="relative flex h-svh min-h-[600px] w-full snap-start items-center justify-center overflow-hidden bg-[#000000]"
          aria-label="Arte in Pista Hero"
        >
          {/* Left angled cockpit slice (top-left) */}
          <div
            className="pointer-events-none absolute left-0 top-0 hidden h-[38%] w-[22%] overflow-hidden md:block"
            style={{ clipPath: 'polygon(0 0, 100% 0, 32% 100%, 0 100%)' }}
            aria-hidden="true"
          >
            <Image
              src="/images/history/hero-cockpit.png"
              alt=""
              fill
              priority
              sizes="25vw"
              className="object-cover opacity-85"
            />
          </div>

          {/* Left primary diagonal track-action panel */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[34%] overflow-hidden md:w-[44%]"
            style={{ clipPath: 'polygon(0 52%, 44% 19%, 100% 19%, 34% 100%, 0 100%)' }}
            aria-hidden="true"
          >
            <Image
              src="/images/the-challenge.png"
              alt=""
              fill
              priority
              sizes="45vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Left thin diagonal light-gray slash border */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] md:block"
            style={{
              clipPath: 'polygon(44.2% 14%, 45.4% 14%, 15.8% 100%, 14.6% 100%)',
              background: 'rgba(212, 212, 216, 0.78)',
            }}
            aria-hidden="true"
          />

          {/* Right diagonal track-action panel */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-[32%] overflow-hidden md:w-[37%]"
            style={{ clipPath: 'polygon(78% 0, 100% 0, 100% 78%, 0 78%)' }}
            aria-hidden="true"
          >
            <Image
              src="/images/huayra-roadster.png"
              alt=""
              fill
              priority
              sizes="40vw"
              className="object-cover object-left"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Right thin diagonal light-gray slash accent */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[14%] md:block"
            style={{
              clipPath: 'polygon(84% 48%, 94% 48%, 54% 82%, 44% 82%)',
              background: 'rgba(212, 212, 216, 0.72)',
            }}
            aria-hidden="true"
          />

          {/* Centered stylized R / Arte in PISTA logo */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center px-6"
          >
            <ArteInPistaLogo />
          </motion.div>

          {/* Bottom center mouse-pill scroll indicator */}
          <motion.button
            type="button"
            onClick={scrollToEditorial}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.9 }}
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
          </motion.button>
        </section>

        {/* Section 2: Editorial Content Section (min-h-screen, #FFFFFF) */}
        <section
          ref={editorialRef}
          id="arte-in-pista-editorial"
          className="relative flex min-h-screen w-full snap-start flex-col items-center justify-center bg-[#FFFFFF] px-6 pb-20 pt-28 text-center text-black"
          aria-labelledby="arte-in-pista-heading"
        >
          <motion.h1
            id="arte-in-pista-heading"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl font-medium uppercase tracking-[0.28em] text-black md:text-2xl"
          >
            Arte in Pista
          </motion.h1>

          <motion.blockquote
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 max-w-2xl text-sm font-light leading-[1.9] text-neutral-800"
          >
            <p>
              «At the center of the &ldquo;Arte in Pista&rdquo; program is the Huayra R, a car sculpted in performance.
              As one of the few owners in the world, you have not only purchased a leading track-only Hypercar, but you
              have entered into a very intimate club of true adrenaline seekers. As part of the &ldquo;Arte in
              Pista&rdquo; program, you will unleash the naturally aspirated Pagani V12-R peak performances at
              internationally renowned circuits.»
            </p>
            <footer className="mt-2 text-sm font-normal text-neutral-800">Horacio Pagani</footer>
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 text-sm font-light text-neutral-800"
          >
            If you would like more information, please contact{' '}
            <a
              href="mailto:arteinpista@pagani.com"
              className="underline decoration-neutral-400 underline-offset-4 transition-colors hover:text-black hover:decoration-black"
            >
              arteinpista@pagani.com
            </a>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-12 aspect-[16/9] w-full max-w-4xl overflow-hidden bg-neutral-100"
          >
            <Image
              src="/images/the-dream-road.png"
              alt="Pagani Huayra R track-only hypercars lined up on the starting grid"
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </motion.div>
        </section>
      </main>

      <CopyrightBar darkChrome={darkChrome} />
    </>
  )
}
