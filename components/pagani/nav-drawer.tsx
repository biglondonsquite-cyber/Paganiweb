'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { PaganiEmblem } from './pagani-logo'
import { socials } from './social-icons'

type LevelId = 'main' | 'hypercars' | 'zonda'

type MenuItem = {
  label: string
  href?: string
  opens?: LevelId
}

const levels: Record<LevelId, { title: string; items: MenuItem[] }> = {
  main: {
    title: 'Main menu',
    items: [
      { label: 'Home', href: '/' },
      { label: 'History', href: '/history' },
      { label: 'Hypercars', opens: 'hypercars' },
      { label: 'Dealers', href: '/dealers' },
      { label: 'Arte in Pista', href: '/arte-in-pista' },
    ],
  },
  hypercars: {
    title: 'Hypercars',
    items: [
      { label: 'Zonda', opens: 'zonda' },
      { label: 'Huayra', href: '/hypercars/huayra' },
      { label: 'Utopia', href: '/hypercars/utopia' },
      { label: 'Grandi Complicazioni', href: '/hypercars/grandi-complicazioni' },
    ],
  },
  zonda: {
    title: 'Zonda models',
    items: [
      { label: 'Zonda C12', href: '/hypercars/zonda-c12' },
      { label: 'Zonda S', href: '/hypercars/zonda-s' },
      { label: 'Zonda Roadster', href: '/hypercars/zonda-roadster' },
      { label: 'Zonda F', href: '/hypercars/zonda-f' },
      { label: 'Zonda Roadster F', href: '/hypercars/zonda-roadster-f' },
      { label: 'Zonda Cinque', href: '/hypercars/zonda-cinque' },
      { label: 'Zonda Cinque Roadster', href: '/hypercars/zonda-cinque-roadster' },
      { label: 'Zonda Tricolore', href: '/hypercars/zonda-tricolore' },
      { label: 'Zonda R', href: '/hypercars/zonda-r' },
      { label: 'Zonda Revolución', href: '/hypercars/zonda-revolucion' },
    ],
  },
}

const languages = ['English', 'Italiano'] as const

function stackForPath(pathname: string): LevelId[] {
  if (pathname.startsWith('/hypercars/zonda')) return ['main', 'hypercars', 'zonda']
  if (pathname.startsWith('/hypercars')) return ['main', 'hypercars']
  return ['main']
}

const panelVariants = {
  enter: (direction: number) => ({ x: `${direction * 100}%`, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: `${direction * -100}%`, opacity: 0 }),
}

export function NavDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const [language, setLanguage] = useState<(typeof languages)[number]>('English')
  const [stack, setStack] = useState<LevelId[]>(() => stackForPath(pathname))
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    if (!open) return
    setDirection(1)
    setStack(stackForPath(pathname))
  }, [open, pathname])

  const currentId = stack[stack.length - 1]
  const current = levels[currentId]
  const canGoBack = stack.length > 1

  const drillInto = (id: LevelId) => {
    setDirection(1)
    setStack((s) => [...s, id])
  }

  const goBack = () => {
    setDirection(-1)
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s))
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-30 bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            key="drawer"
            id="site-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-y-0 right-0 z-40 flex w-full flex-col bg-[#000000] md:w-1/2 lg:w-[24.5%] lg:min-w-[380px]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
          >
            <div className="flex h-[90px] shrink-0 items-center pl-6 pr-[90px]">
              <AnimatePresence>
                {canGoBack && (
                  <motion.button
                    key="back"
                    type="button"
                    onClick={goBack}
                    className="group flex items-center gap-2 py-2 text-[17px] uppercase tracking-[0.02em] text-neutral-400 transition-colors hover:text-white focus-visible:text-white"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg width="14" height="28" viewBox="0 0 14 28" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                      <path d="M12 2 2 14l10 12" />
                    </svg>
                    <span>Back</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <nav className="relative min-h-0 flex-1 overflow-hidden" aria-label={current.title}>
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentId}
                  custom={direction}
                  variants={panelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
                  className={`absolute inset-0 flex ${currentId === 'main' ? 'overflow-hidden' : 'overflow-y-auto'}`}
                >
                  <ul className="m-auto flex w-full flex-col gap-1 py-4">
                    {current.items.map((item, i) => {
                      const active = !!item.href && item.href !== '#' && pathname === item.href
                      const itemClass = `block w-full py-3 text-center text-[21px] uppercase leading-[30px] tracking-[0.01em] transition-colors ${
                        active ? 'text-white' : 'text-[#bdbdbd] hover:text-white focus-visible:text-white'
                      }`
                      return (
                        <motion.li
                          key={item.label}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, ease: 'easeOut', delay: 0.12 + i * 0.03 }}
                          className="relative px-3"
                        >
                          {active && (
                            <>
                              <span className="absolute left-3 top-1/2 h-7 w-px -translate-y-1/2 bg-white" aria-hidden="true" />
                              <span className="absolute right-3 top-1/2 h-7 w-px -translate-y-1/2 bg-white" aria-hidden="true" />
                            </>
                          )}
                          {item.opens ? (
                            <button
                              type="button"
                              onClick={() => drillInto(item.opens as LevelId)}
                              aria-haspopup="true"
                              className={itemClass}
                            >
                              {item.label}
                            </button>
                          ) : (
                            <Link
                              href={item.href ?? '#'}
                              onClick={onClose}
                              aria-current={active ? 'page' : undefined}
                              className={itemClass}
                            >
                              {item.label}
                            </Link>
                          )}
                        </motion.li>
                      )
                    })}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </nav>

            <footer className="shrink-0">
              <div className="flex justify-center pb-6 pt-4">
                <PaganiEmblem className="h-[52px] w-[97px]" />
              </div>

              <div className="grid grid-cols-2 border-t border-white/15">
                {languages.map((lang, i) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    aria-pressed={language === lang}
                    className={`py-6 text-[17px] uppercase transition-colors ${i === 0 ? 'border-r border-white/15' : ''} ${
                      language === lang ? 'text-white' : 'text-[#9a9a9a] hover:text-white'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <ul className="grid grid-cols-5 border-t border-white/15">
                {socials.map((s, i) => (
                  <li key={s.label} className={i < socials.length - 1 ? 'border-r border-white/15' : ''}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-[68px] items-center justify-center text-white/90 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
