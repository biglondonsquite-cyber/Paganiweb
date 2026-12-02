'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { eras } from './eras'

const STEP = 190

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 80 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -80 }),
}

function Chevron({ direction }: { direction: 'next' | 'prev' }) {
  return (
    <svg width="22" height="40" viewBox="0 0 22 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      {direction === 'next' ? <path d="M3 2l16 18L3 38" /> : <path d="M19 2L3 20l16 18" />}
    </svg>
  )
}

export function HistoryTimeline() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const era = eras[index]

  const goTo = useCallback(
    (next: number) => {
      if (next < 0 || next >= eras.length || next === index) return
      setDirection(next > index ? 1 : -1)
      setIndex(next)
    },
    [index],
  )

  useEffect(() => {
    if (!modalOpen) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setModalOpen(false)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const trigger = triggerRef.current
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      trigger?.focus()
    }
  }, [modalOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modalOpen) return
      if (e.key === 'ArrowRight') goTo(index + 1)
      if (e.key === 'ArrowLeft') goTo(index - 1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [goTo, index, modalOpen])

  return (
    <section
      id="timeline"
      className="relative flex h-svh min-h-[640px] w-full snap-start flex-col overflow-hidden bg-[#0B0B0B]"
      aria-label="Horacio Pagani timeline"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 4px)',
        }}
        aria-hidden="true"
      />

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-6 pb-16 pt-[110px] md:px-10">
        <div className="w-full max-w-6xl" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.article
              key={era.year}
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-8 md:grid-cols-[3fr_5fr_2fr] md:gap-10"
            >
              <div className="order-2 md:order-1">
                <h2 className="text-balance text-lg font-bold uppercase leading-[1.25] tracking-[0.06em] text-white md:text-xl">
                  {era.title}
                </h2>
                <p className="mt-6 line-clamp-[9] text-xs leading-relaxed text-neutral-400 md:text-sm">
                  {era.body}
                  {era.attribution && (
                    <>
                      <br />
                      {era.attribution}
                    </>
                  )}
                </p>
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={() => setModalOpen(true)}
                  aria-haspopup="dialog"
                  className="mt-8 text-sm uppercase tracking-[0.04em] text-white transition-opacity hover:opacity-60 focus-visible:opacity-60"
                >
                  Read more
                </button>
              </div>

              <div className="relative order-1 aspect-video w-full overflow-hidden md:order-2">
                <Image
                  src={era.image.src}
                  alt={era.image.alt}
                  fill
                  sizes="(min-width: 1152px) 720px, 90vw"
                  className="object-cover"
                />
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute right-0 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-[3px]">
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === eras.length - 1}
          aria-label="Next era"
          className="flex size-[90px] items-center justify-center bg-[#1c1c1c]/90 text-white transition-colors hover:bg-[#2c2c2c] disabled:pointer-events-none disabled:opacity-0"
        >
          <Chevron direction="next" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Previous era"
          className="flex size-[90px] items-center justify-center bg-[#1c1c1c]/90 text-white transition-colors hover:bg-[#2c2c2c] disabled:pointer-events-none disabled:opacity-0"
        >
          <Chevron direction="prev" />
        </button>
      </div>

      <div className="relative h-[170px] shrink-0">
        <div
          className="absolute bottom-full left-1/2 h-[70px] -translate-x-1/2 border-l border-dashed border-white/40"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 top-[0px] h-px bg-white/15" aria-hidden="true" />
        <div className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-white" aria-hidden="true" />

        <div className="absolute inset-x-0 top-9 overflow-hidden">
          <div className="relative h-8">
            <motion.ul
              className="absolute left-1/2 top-0 flex"
              style={{ marginLeft: -STEP / 2 }}
              animate={{ x: -index * STEP }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {eras.map((item, i) => {
                const active = i === index
                return (
                  <li key={item.year} style={{ width: STEP }} className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={active ? 'true' : undefined}
                      className={`px-2 py-1 text-[15px] tracking-[0.02em] transition-colors ${
                        active ? 'font-medium text-white' : 'text-neutral-500 hover:text-white focus-visible:text-white'
                      }`}
                    >
                      {item.year}
                    </button>
                  </li>
                )
              })}
            </motion.ul>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="era-dialog-title"
              className="relative max-h-[85svh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#0B0B0B] p-8 md:p-12"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 flex size-10 items-center justify-center text-white transition-opacity hover:opacity-60"
              >
                <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2 2l18 18M20 2L2 20" />
                </svg>
              </button>
              <p className="text-sm tracking-[0.1em] text-neutral-500">{era.year}</p>
              <h2 id="era-dialog-title" className="mt-3 text-balance text-xl font-bold uppercase leading-[1.25] tracking-[0.06em] text-white">
                {era.title}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-neutral-300">
                {era.body}
                {era.attribution && (
                  <>
                    <br />
                    <span className="text-neutral-500">{era.attribution}</span>
                  </>
                )}
              </p>
              {era.details.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-sm leading-relaxed text-neutral-400">
                  {paragraph}
                </p>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
