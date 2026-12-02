'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { HoracioSignature } from './horacio-signature'

export type PillarId = 'past' | 'present' | 'future'

const eras: { id: PillarId; label: string }[] = [
  { id: 'past', label: 'Past' },
  { id: 'present', label: 'Present' },
  { id: 'future', label: 'Future' },
]

export function PhilosophySection({
  onSelectPillar,
  isHidden = false,
}: {
  onSelectPillar?: (pillar: PillarId) => void
  isHidden?: boolean
}) {
  return (
    <section
      id="next"
      aria-label="Past, present and future"
      className="relative h-svh min-h-[560px] w-full snap-start overflow-hidden bg-black"
    >
      <motion.div
        className="relative h-full w-full"
        animate={
          isHidden
            ? { scale: 0.92, filter: 'blur(14px)', opacity: 0 }
            : { scale: 1, filter: 'blur(0px)', opacity: 1 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/founder-portrait.png"
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover object-right opacity-60 blur-[6px] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/35" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7)_100%)]" aria-hidden="true" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-[8vh] grid w-full max-w-[1080px] grid-cols-3"
          >
            {eras.map((era, i) => (
              <li
                key={era.id}
                className={i > 0 ? 'border-l border-white/10' : undefined}
              >
                <button
                  type="button"
                  onClick={() => onSelectPillar?.(era.id)}
                  className="flex h-20 w-full items-center justify-center text-lg uppercase tracking-wide text-white transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/50 md:h-28 md:text-3xl"
                >
                  {era.label}
                </button>
              </li>
            ))}
          </motion.ul>

          <div className="absolute inset-x-0 bottom-[11vh] flex flex-col items-center gap-8 px-6 text-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="font-serif text-xl italic text-white md:text-[26px]"
            >
              Inspired, at the highest level, by beauty and scientific research.
            </motion.p>
            <HoracioSignature className="h-20 w-auto text-white md:h-24" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
