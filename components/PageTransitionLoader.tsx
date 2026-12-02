'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link, { type LinkProps } from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

type TransitionContextValue = {
  navigate: (href: string) => void
  isTransitioning: boolean
}

const TransitionContext = createContext<TransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
})

export function usePageTransition() {
  return useContext(TransitionContext)
}

type QuadExhaustLoaderProps = {
  pipeSize?: number
  strokeWidth?: number
}

// Clockwise order across a 2x2 grid: top-left -> top-right -> bottom-right -> bottom-left
const clockwiseDelays = [0, 0.45, 1.35, 0.9]
const ANIMATION_TOTAL_MS = 2050 // 1.35s last delay + 0.55s duration + 0.15s hold

export function QuadExhaustLoader({ pipeSize = 70, strokeWidth = 2.5 }: QuadExhaustLoaderProps) {
  const center = pipeSize / 2
  const outerRadius = center - strokeWidth - 1
  const innerRadius = outerRadius - 6

  return (
    <div
      className="relative flex items-center justify-center rounded-full border border-white/10 p-7"
      role="status"
      aria-label="Loading page"
    >
      <div className="grid grid-cols-2 gap-3.5">
        {clockwiseDelays.map((delay, idx) => (
          <svg
            key={idx}
            width={pipeSize}
            height={pipeSize}
            viewBox={`0 0 ${pipeSize} ${pipeSize}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            {/* Faint inner machined ring */}
            <circle
              cx={center}
              cy={center}
              r={innerRadius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth={1}
            />
            {/* Dim outer base ring */}
            <circle
              cx={center}
              cy={center}
              r={outerRadius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth={strokeWidth}
            />
            {/* Sequential clockwise bright white trace */}
            <motion.circle
              cx={center}
              cy={center}
              r={outerRadius}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.55,
                delay,
                ease: [0.4, 0, 0.2, 1],
              }}
            />
          </svg>
        ))}
      </div>
    </div>
  )
}

export const FourRingsLoader = QuadExhaustLoader

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode
  }

export function TransitionLink({ href, onClick, children, ...props }: TransitionLinkProps) {
  const { navigate } = usePageTransition()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented) return
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return

    const hrefStr = typeof href === 'string' ? href : href.pathname ?? ''
    if (!hrefStr.startsWith('/') || hrefStr.startsWith('//')) return

    e.preventDefault()
    navigate(hrefStr)
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  )
}

type Phase = 'idle' | 'covering' | 'animating'

type PageTransitionLoaderProps = {
  loaderMark?: ReactNode
  children?: ReactNode
}

function normalizePath(href: string): string {
  try {
    const url = new URL(href, 'http://localhost')
    return url.pathname
  } catch {
    return href.split(/[?#]/)[0] || '/'
  }
}

export function PageTransitionLoader({ loaderMark, children }: PageTransitionLoaderProps) {
  const pathname = usePathname()
  const router = useRouter()

  const [phase, setPhase] = useState<Phase>('idle')
  const [transitionKey, setTransitionKey] = useState(0)
  const [animationDone, setAnimationDone] = useState(false)

  const targetHrefRef = useRef<string | null>(null)
  const targetPathRef = useRef<string | null>(null)
  const pathnameRef = useRef(pathname)
  pathnameRef.current = pathname

  const navigate = useCallback(
    (href: string) => {
      const targetPath = normalizePath(href)
      if (targetPath === pathnameRef.current) {
        router.push(href)
        return
      }
      if (phase !== 'idle') return

      targetHrefRef.current = href
      targetPathRef.current = targetPath
      setAnimationDone(false)
      setTransitionKey((k) => k + 1)
      setPhase('covering')
    },
    [phase, router],
  )

  // Global capture-phase click interceptor for all internal <Link> / <a> elements
  useEffect(() => {
    const onDocumentClick = (e: globalThis.MouseEvent) => {
      if (e.defaultPrevented) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return

      const anchor = (e.target as HTMLElement | null)?.closest('a')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return
      if (/^https?:\/\//i.test(rawHref) || rawHref.startsWith('//')) return
      if (!rawHref.startsWith('/')) return

      const targetPath = normalizePath(rawHref)
      if (targetPath === pathnameRef.current) return

      e.preventDefault()
      navigate(rawHref)
    }

    document.addEventListener('click', onDocumentClick, true)
    return () => document.removeEventListener('click', onDocumentClick, true)
  }, [navigate])

  // Once the overlay finishes covering the old page (~0.2s), start animation & navigate underneath
  useEffect(() => {
    if (phase !== 'covering') return

    const coverTimer = window.setTimeout(() => {
      setPhase('animating')
      if (targetHrefRef.current) {
        router.push(targetHrefRef.current)
      }
    }, 210)

    return () => window.clearTimeout(coverTimer)
  }, [phase, router])

  // Track quad-exhaust stroke animation completion
  useEffect(() => {
    if (phase !== 'animating') return

    const animTimer = window.setTimeout(() => {
      setAnimationDone(true)
    }, ANIMATION_TOTAL_MS)

    // Safety fallback so overlay never gets stuck if navigation fails
    const safetyTimer = window.setTimeout(() => {
      setPhase('idle')
      targetHrefRef.current = null
      targetPathRef.current = null
    }, 5500)

    return () => {
      window.clearTimeout(animTimer)
      window.clearTimeout(safetyTimer)
    }
  }, [phase])

  // Fade out only when BOTH pathname matches target AND animation has finished
  useEffect(() => {
    if (phase !== 'animating' || !animationDone) return
    if (targetPathRef.current && pathname === targetPathRef.current) {
      setPhase('idle')
      targetHrefRef.current = null
      targetPathRef.current = null
    }
  }, [phase, animationDone, pathname])

  const isVisible = phase !== 'idle'

  return (
    <TransitionContext.Provider value={{ navigate, isTransitioning: isVisible }}>
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key={transitionKey}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#000000]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {phase === 'animating' && (loaderMark ?? <QuadExhaustLoader />)}
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  )
}
