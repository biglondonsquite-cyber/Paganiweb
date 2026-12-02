'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Hero } from './hero'
import { LeftProgressRail } from './left-progress-rail'
import { PhilosophySection, type PillarId } from './philosophy-section'
import { BackTab, StoryChapter } from './story-chapter'

type ChapterData = {
  id: string
  railLabel: string
  title: string
  body?: string
  quote?: { text: string; attribution: string }
  link?: { href: string; label: string }
  image?: { src: string; alt: string; variant?: 'photo' | 'accent' }
}

const pillarChapters: Record<PillarId, ChapterData[]> = {
  past: [
    {
      id: 'wind-blows-round',
      railLabel: 'INTRO',
      title: 'Wind blows round.',
      body: 'That of Horacio Pagani is the great adventure of an art and engineering crusade. How did the myth of Pagani Automobili come to life, the brand for which cars the richest men in the world are willing to spend a crazy amount of money?',
    },
    {
      id: 'the-challenge',
      railLabel: 'THE CHALLENGE',
      title: 'The Challenge',
      body: "This is the challenge that strains one of the world's greatest car designers. The factory of Horacio is more like a tailor's atelier, or an artist's studio.",
      image: {
        src: '/images/the-challenge.png',
        alt: 'Horacio Pagani at his desk in a dim studio, holding up a printed sketch of a blue hypercar',
      },
    },
    {
      id: 'leonardo',
      railLabel: 'LEONARDO',
      title: 'Leonardo',
      body: 'His source of inspiration has always been Leonardo da Vinci; it is to the works of the great master that Horacio brings his mind while chasing his dream: to build a car that is both an engineering marvel and a work of art.',
      image: {
        src: '/images/leonardo.png',
        alt: 'Black and white close-up of an exposed, machined metal gated gear shifter',
      },
    },
    {
      id: 'perfection',
      railLabel: 'PERFECTION',
      title: 'Perfection',
      body: 'For Horacio it is not enough to build every component of the car with the absolute best materials, and make them achieve perfection in their performances; they must also be works of art.',
      image: {
        src: '/images/perfection.png',
        alt: 'Macro view of dark satin carbon fiber folded like draped fabric',
      },
    },
    {
      id: 'the-belief',
      railLabel: 'THE BELIEF',
      title: 'The Belief',
      quote: { text: 'Art and science can walk together, hand in hand', attribution: 'Leonardo da Vinci' },
      image: { src: '/images/belief-sketch.png', alt: '', variant: 'accent' },
    },
  ],
  present: [
    {
      id: 'huayra-roadster',
      railLabel: 'PRESENT',
      title: 'We’ve gone this far, driven by the winds of all times.',
      body: "Designed to celebrate the harmony between art and science, these cars can catch the moment. Past and future meet at the perfect time, at the exact instant when the wind of creativity starts to blow. And that's how Huayra Roadster was born: a car of unique beauty, like a work of art made from a block of Carrara marble.",
      link: { href: '/hypercars/huayra-roadster', label: 'Huayra Roadster' },
      image: {
        src: '/images/huayra-roadster.png',
        alt: 'Blue Pagani Huayra Roadster in side profile on a desert mountain highway at golden hour',
      },
    },
  ],
  future: [
    {
      id: 'the-future',
      railLabel: 'INTRO',
      title: 'The future is written in the wind.',
      body: "What it is in the making, which only exists as a spark that hasn't found its form yet; it's what can only happen through an intuition. The future is the breeze that is yet to blow, the wind that only the genius can catch and transform into a project, like the great Italian masters who have always inspired the myth of Pagani.",
    },
    {
      id: 'the-research',
      railLabel: 'THE RESEARCH',
      title: 'The Research',
      body: "It's the quest for perfection that drives man to go beyond his limits and exceed, the science to rewrite its rules and the car to evolve constantly, in what can be defined as an ongoing challenge between intellect and creativity.",
      image: {
        src: '/images/research-mirror.png',
        alt: 'Monochrome macro view of a teardrop carbon-fiber side mirror',
      },
    },
    {
      id: 'beauty',
      railLabel: 'BEAUTY',
      title: 'Beauty',
      body: 'None of this would make sense if it was not enclosed by the lines of beauty at its highest expression; the Pagani design that can capture the heart and thrill the eyes.',
      image: {
        src: '/images/beauty-signature.png',
        alt: 'Embossed cursive signature on dark automotive leather trim',
      },
    },
    {
      id: 'the-dream',
      railLabel: 'THE DREAM',
      title: 'The Dream',
      body: 'Past and present melt into one: the experience of Horacio, the energy and passion of his team, the knowledge that makes every project of Pagani Automobili such an impossible dream and, at the same time, so close to reality.',
      image: {
        src: '/images/the-dream-road.png',
        alt: 'Blue Italian hypercar on a dramatic mountain road',
      },
    },
    {
      id: 'certainty',
      railLabel: 'CERTAINTY',
      title: 'Certainty',
      quote: { text: 'Knowledge is the daughter of experience', attribution: 'Leonardo da Vinci' },
      image: { src: '/images/belief-sketch.png', alt: '', variant: 'accent' },
    },
  ],
}

const CHAPTER_COOLDOWN_MS = 1150
const chapterEase = [0.16, 1, 0.3, 1] as const

export function HomeExperience() {
  const [activePillar, setActivePillar] = useState<PillarId | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const isTransitioningRef = useRef(false)
  const cooldownTimerRef = useRef<number | null>(null)
  const touchStartYRef = useRef<number | null>(null)

  const chapters = activePillar ? pillarChapters[activePillar] : []

  const goToChapter = useCallback(
    (nextIndex: number) => {
      if (!activePillar || isTransitioningRef.current) return
      const maxIndex = pillarChapters[activePillar].length - 1
      const clamped = Math.max(0, Math.min(maxIndex, nextIndex))
      if (clamped === activeIndex) return

      isTransitioningRef.current = true
      setActiveIndex(clamped)

      if (cooldownTimerRef.current) window.clearTimeout(cooldownTimerRef.current)
      cooldownTimerRef.current = window.setTimeout(() => {
        isTransitioningRef.current = false
      }, CHAPTER_COOLDOWN_MS)
    },
    [activePillar, activeIndex],
  )

  useEffect(() => {
    if (!activePillar) return
    setActiveIndex(0)
    isTransitioningRef.current = false

    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = prev
      if (cooldownTimerRef.current) window.clearTimeout(cooldownTimerRef.current)
    }
  }, [activePillar])

  useEffect(() => {
    if (!activePillar) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePillar(null)
      } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        goToChapter(activeIndex + 1)
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        goToChapter(activeIndex - 1)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [activePillar, activeIndex, goToChapter])

  const activeChapter = chapters[activeIndex]

  return (
    <>
      <main id="history">
        <Hero />
        <PhilosophySection onSelectPillar={setActivePillar} isHidden={activePillar !== null} />
      </main>

      <AnimatePresence>
        {activePillar && activeChapter && (
          <motion.div
            key={activePillar}
            onWheel={(e) => {
              if (Math.abs(e.deltaY) < 12) return
              goToChapter(activeIndex + (e.deltaY > 0 ? 1 : -1))
            }}
            onTouchStart={(e) => {
              touchStartYRef.current = e.touches[0]?.clientY ?? null
            }}
            onTouchEnd={(e) => {
              if (touchStartYRef.current === null) return
              const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current
              const delta = touchStartYRef.current - endY
              touchStartYRef.current = null
              if (Math.abs(delta) > 40) {
                goToChapter(activeIndex + (delta > 0 ? 1 : -1))
              }
            }}
            className="fixed inset-0 z-30 h-screen w-screen overflow-hidden bg-black"
            initial={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            role="region"
            aria-label={`${activePillar} chapters`}
          >
            <div className="relative h-full w-full">
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeChapter.id}
                  className="absolute inset-0 will-change-transform"
                  initial={{ opacity: 0, scale: 1.06, filter: 'blur(14px)' }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    transition: { duration: 1.15, delay: 0.15, ease: chapterEase },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    filter: 'blur(16px)',
                    transition: { duration: 0.95, ease: chapterEase },
                  }}
                >
                  <StoryChapter {...activeChapter} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activePillar && (
          <LeftProgressRail
            key={`rail-${activePillar}`}
            steps={chapters.map((c) => ({ id: c.id, label: c.railLabel }))}
            activeIndex={activeIndex}
            onSelectStep={goToChapter}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activePillar && (
          <BackTab key={`back-${activePillar}`} onBack={() => setActivePillar(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
