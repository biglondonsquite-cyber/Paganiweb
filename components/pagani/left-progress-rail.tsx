'use client'

import { AnimatePresence, motion } from 'framer-motion'

export type RailStep = {
  id: string
  label: string
}

type LeftProgressRailProps = {
  steps: RailStep[]
  activeIndex: number
  onSelectStep: (index: number) => void
}

const ease = [0.16, 1, 0.3, 1] as const

export function LeftProgressRail({ steps, activeIndex, onSelectStep }: LeftProgressRailProps) {
  return (
    <motion.nav
      aria-label="Chapter progress"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease }}
      className="pointer-events-auto fixed left-5 top-1/2 z-50 hidden -translate-y-1/2 md:block"
    >
      <div className="relative flex flex-col gap-10 py-3">
        {/* Thin 1px vertical rail line */}
        <span className="pointer-events-none absolute bottom-0 left-0 top-0 w-px bg-white/20" aria-hidden="true" />

        {steps.map((step, i) => {
          const isActive = i === activeIndex
          const num = String(i + 1).padStart(2, '0')

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onSelectStep(i)}
              aria-label={`Jump to ${num} ${step.label}`}
              aria-current={isActive ? 'step' : undefined}
              className="group relative flex flex-col items-start text-left focus:outline-none"
            >
              {/* Number + active chapter title above the tick bar */}
              <div className="mb-1.5 flex items-baseline gap-2.5 pl-3">
                <span
                  className={`text-xs tracking-[0.08em] transition-all duration-500 ease-out ${
                    isActive ? 'font-semibold text-[#FFFFFF]' : 'font-normal text-white/40 group-hover:text-white/75'
                  }`}
                >
                  {num}
                </span>

                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.span
                      key={step.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.8, ease }}
                      className="max-w-[120px] text-[10px] font-medium uppercase leading-tight tracking-[0.2em] text-white"
                    >
                      {step.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Horizontal tick bar */}
              <motion.span
                className={`block h-[1px] transition-colors duration-500 ease-out ${
                  isActive ? 'bg-white' : 'bg-white/25 group-hover:bg-white/55'
                }`}
                initial={false}
                animate={{ width: isActive ? 96 : 32 }}
                transition={{ duration: 0.8, ease }}
              />
            </button>
          )
        })}
      </div>
    </motion.nav>
  )
}
