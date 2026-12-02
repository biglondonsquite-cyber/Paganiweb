'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

type ModelHeroProps = {
  scriptLogo: string
  quote: string
  backgroundImage: string
  backgroundAlt?: string
  activeStep?: number
  stepCount?: number
  hideRail?: boolean
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function ProgressRail({
  activeStep,
  stepCount = 5,
  activeLabel,
  fixed = false,
  onSelectStep,
}: {
  activeStep: number
  stepCount?: number
  activeLabel?: string
  fixed?: boolean
  onSelectStep?: (step: number) => void
}) {
  return (
    <div
      className={`${fixed ? 'fixed z-20' : 'pointer-events-none absolute z-10'} left-6 top-[27%] hidden h-[56%] md:block lg:left-9`}
      role="navigation"
      aria-label={`Section ${activeStep} of ${stepCount}`}
    >
      <span className="pointer-events-none absolute left-[17px] top-0 h-full w-px bg-white/25" aria-hidden="true" />
      <ol className="relative flex h-full flex-col justify-between">
        {Array.from({ length: stepCount }, (_, i) => {
          const step = i + 1
          const isActive = step === activeStep
          return (
            <li key={step} className="relative flex items-center">
              {isActive && (
                <span className="pointer-events-none absolute -top-7 left-10 flex items-baseline gap-4 whitespace-nowrap text-white">
                  <span className="text-[17px] leading-none tracking-[0.04em]">
                    {String(step).padStart(2, '0')}
                  </span>
                  {activeLabel && (
                    <span className="text-[12px] uppercase tracking-[0.22em] text-white/85">
                      {activeLabel}
                    </span>
                  )}
                </span>
              )}
              {onSelectStep ? (
                <button
                  type="button"
                  onClick={() => onSelectStep(step)}
                  aria-label={`Jump to section ${String(step).padStart(2, '0')}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="group py-2 text-left focus:outline-none"
                >
                  <span
                    className={`block h-px transition-all duration-300 ${
                      isActive ? 'w-[86px] bg-white' : 'w-[30px] bg-white/25 group-hover:w-[50px] group-hover:bg-white/60'
                    }`}
                  />
                </button>
              ) : (
                <span className={`block h-px ${isActive ? 'w-[86px] bg-white' : 'w-[30px] bg-white/25'}`} />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function ModelHero({
  scriptLogo,
  quote,
  backgroundImage,
  backgroundAlt = '',
  activeStep = 1,
  stepCount = 5,
  hideRail = false,
}: ModelHeroProps) {
  const scrollDown = () => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })

  return (
    <section
      className="relative h-svh min-h-[560px] w-full snap-start overflow-hidden bg-black"
      aria-labelledby="model-quote"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <Image src={backgroundImage} alt={backgroundAlt} fill priority sizes="100vw" className="object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.85) 0 1px, transparent 1px 3px)',
        }}
        aria-hidden="true"
      />

      {!hideRail && <ProgressRail activeStep={activeStep} stepCount={stepCount} />}

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          {...fadeUp(0.3)}
          className="-rotate-6 font-script text-[clamp(2.4rem,4.2vw,4rem)] leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
        >
          {scriptLogo}
        </motion.p>

        <motion.h1
          id="model-quote"
          {...fadeUp(0.6)}
          className="mt-[clamp(3rem,8vh,6rem)] max-w-5xl whitespace-pre-line text-balance text-lg font-normal uppercase leading-[1.35] tracking-[0.22em] text-white md:text-2xl"
        >
          {quote}
        </motion.h1>
      </div>

      <motion.button
        type="button"
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-4 text-white/70 transition-colors hover:text-white"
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
  )
}
