'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { NavDrawer } from './nav-drawer'
import { PaganiLogo } from './pagani-logo'

export function SiteHeader({ darkChrome = false }: { darkChrome?: boolean }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  const useDark = darkChrome && !open

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex h-[90px] items-center justify-center">
        {!useDark && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-black/80 via-black/30 to-transparent"
            aria-hidden="true"
          />
        )}
        <Link
          href="/"
          className={`pointer-events-auto transition-colors duration-300 ${useDark ? 'text-black' : 'text-white'}`}
          aria-label="Pagani Automobili home"
        >
          <PaganiLogo className="h-[24px] w-[200px]" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`pointer-events-auto absolute right-0 top-0 flex size-[90px] items-center justify-center transition-colors duration-500 ${
            open
              ? 'bg-transparent'
              : useDark
                ? 'bg-black/10 hover:bg-black/20'
                : 'bg-[#2a2a2a]/85 hover:bg-[#3a3a3a]/90'
          }`}
        >
          <span className="relative block h-[26px] w-[36px]">
            <motion.span
              className={`absolute left-0 top-[6px] block h-[1.5px] w-full origin-center transition-colors duration-300 ${
                useDark ? 'bg-black' : 'bg-white'
              }`}
              animate={open ? { top: 12, rotate: 45 } : { top: 6, rotate: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            />
            <motion.span
              className={`absolute left-0 top-[18px] block h-[1.5px] w-full origin-center transition-colors duration-300 ${
                useDark ? 'bg-black' : 'bg-white'
              }`}
              animate={open ? { top: 12, rotate: -45 } : { top: 18, rotate: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            />
          </span>
        </button>
      </header>

      <NavDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}
