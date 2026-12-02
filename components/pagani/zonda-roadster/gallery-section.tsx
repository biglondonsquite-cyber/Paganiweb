'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'

type GalleryItem = {
  id: string
  src: string
  alt: string
  caption: string
  objectPosition?: string
}

const galleryPages: GalleryItem[][] = [
  [
    { id: 'p1-1', src: '/images/huayra-roadster.png', alt: 'Zonda Roadster cockpit overhead view', caption: 'Exposed carbon-fiber cockpit & open-top architecture', objectPosition: 'center center' },
    { id: 'p1-2', src: '/images/the-dream-road.png', alt: 'Red Zonda Roadster front three-quarter on mountain pass', caption: 'Crimson carbon bodywork on the Apennine passes', objectPosition: 'left center' },
    { id: 'p1-3', src: '/images/the-challenge.png', alt: 'Zonda Roadster rear three-quarter on winding road', caption: 'Sculpted rear fenders and twin-element wing', objectPosition: 'right center' },
    { id: 'p1-4', src: '/images/utopia-roadster.png', alt: 'Zonda Roadster studio overhead with doors open', caption: 'Studio profile with open doors and cockpit detail', objectPosition: 'center center' },
    { id: 'p1-5', src: '/images/perfection.png', alt: 'Zonda Roadster side profile', caption: 'Cab-forward silhouette and forged alloy wheels', objectPosition: 'center center' },
    { id: 'p1-6', src: '/images/research-mirror.png', alt: 'Zonda Roadster aerodynamic wing mirror detail', caption: 'Leaf-inspired carbon-fiber wing mirror', objectPosition: 'center center' },
    { id: 'p1-7', src: '/images/history/hero-cockpit.png', alt: 'Zonda Roadster interior gauges and steering wheel', caption: 'Machined aluminum instruments and leather trim', objectPosition: 'center center' },
    { id: 'p1-8', src: '/images/the-dream-road.png', alt: 'Zonda Roadster countryside drive', caption: 'Open-top touring through Emilia-Romagna', objectPosition: 'right bottom' },
    { id: 'p1-9', src: '/images/beauty-signature.png', alt: 'Signature quad exhaust outlet detail', caption: 'Iconic circular quad-pipe exhaust housing', objectPosition: 'center center' },
    { id: 'p1-10', src: '/images/belief-sketch.png', alt: 'Zonda Roadster front studio view', caption: 'Twin-pair headlamps and aerodynamic front splitter', objectPosition: 'center top' },
    { id: 'p1-11', src: '/images/leonardo.png', alt: 'Zonda Roadster side elevation in studio', caption: 'Art and science in harmonious proportion', objectPosition: 'center center' },
    { id: 'p1-12', src: '/images/founder-portrait.png', alt: 'Carbon fiber weave and Pagani badge detail', caption: 'Hand-laid autoclave carbon-fiber craftsmanship', objectPosition: 'center center' },
  ],
  [
    { id: 'p2-1', src: '/images/utopia-roadster.png', alt: 'Zonda Roadster exposed carbon detail', caption: 'Autoclave-cured carbon-fiber weave', objectPosition: 'left top' },
    { id: 'p2-2', src: '/images/huayra-roadster.png', alt: 'Zonda Roadster rolling shot', caption: '7.3-liter AMG V12 acoustic presence', objectPosition: 'right center' },
    { id: 'p2-3', src: '/images/perfection.png', alt: 'Zonda Roadster brake caliper and wheel', caption: 'Brembo ventilated discs and forged wheels', objectPosition: 'left bottom' },
    { id: 'p2-4', src: '/images/the-challenge.png', alt: 'Zonda Roadster rear diffuser', caption: 'Aerodynamic underbody venturi channels', objectPosition: 'left center' },
    { id: 'p2-5', src: '/images/history/hero-cockpit.png', alt: 'Zonda Roadster gated shifter', caption: '6-speed manual transmission with exposed linkage', objectPosition: 'right bottom' },
    { id: 'p2-6', src: '/images/research-mirror.png', alt: 'Zonda Roadster windshield arch', caption: 'Reinforced carbon-fiber roll hoops', objectPosition: 'left top' },
    { id: 'p2-7', src: '/images/the-dream-road.png', alt: 'Zonda Roadster twilight drive', caption: 'Dusk test run outside San Cesario sul Panaro', objectPosition: 'center top' },
    { id: 'p2-8', src: '/images/beauty-signature.png', alt: 'Zonda Roadster engine bay', caption: 'Mercedes-Benz M 120 7.3 AMG V12 intake', objectPosition: 'right top' },
    { id: 'p2-9', src: '/images/belief-sketch.png', alt: 'Zonda Roadster design study', caption: 'Early wind-tunnel aerodynamic study', objectPosition: 'center center' },
    { id: 'p2-10', src: '/images/leonardo.png', alt: 'Zonda Roadster atelier assembly', caption: 'Hand-assembled in Modena, Italy', objectPosition: 'left bottom' },
    { id: 'p2-11', src: '/images/founder-portrait.png', alt: 'Horacio Pagani atelier craftsmanship', caption: 'Bespoke materials and billet titanium fasteners', objectPosition: 'right top' },
    { id: 'p2-12', src: '/images/utopia-roadster.png', alt: 'Zonda Roadster rear deck', caption: 'Removable carbon and canvas roof architecture', objectPosition: 'right bottom' },
  ],
]

export function GallerySection() {
  const [page, setPage] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)

  const currentItems = galleryPages[page]
  const totalPages = galleryPages.length
  const allItems = galleryPages.flat()

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? 0 : (i + 1) % allItems.length))
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i === null ? 0 : (i - 1 + allItems.length) % allItems.length))
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [lightboxIndex, allItems.length])

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : ''
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Pagani Zonda Roadster', url })
      } else if (navigator.clipboard && url) {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // User cancelled share sheet
    }
  }

  return (
    <section
      id="section-03"
      data-step="3"
      className="relative flex h-svh min-h-[640px] w-full snap-start flex-col items-center justify-center overflow-hidden bg-[#0B0B0B] px-6 md:px-16"
      aria-label="Zonda Roadster Photo Gallery"
    >
      {/* Share button directly below the 90px top-right hamburger button */}
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share Zonda Roadster page"
        className="absolute right-0 top-[90px] z-20 flex size-[90px] flex-col items-center justify-center gap-1 bg-[#141414]/85 text-white/75 transition-colors hover:bg-[#222222] hover:text-white"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M12 3v12M7 8l5-5 5 5" />
          <path d="M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
        </svg>
        {copied && <span className="text-[9px] uppercase tracking-[0.15em] text-white">Copied</span>}
      </button>

      <div className="w-full max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
          >
            {currentItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(page * 12 + idx)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-none bg-neutral-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 224px"
                  style={{ objectPosition: item.objectPosition ?? 'center' }}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-transparent" aria-hidden="true" />
              </button>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination bottom-right under grid */}
        <div className="mt-4 flex items-center justify-end">
          <button
            type="button"
            onClick={() => setPage((p) => (p + 1) % totalPages)}
            aria-label={`Gallery page ${page + 1} of ${totalPages}, switch page`}
            className="flex items-center gap-3 text-xs tracking-[0.2em] text-white/70 transition-colors hover:text-white"
          >
            <span>
              <strong className="font-medium text-white">{page + 1}</strong> / {totalPages}
            </span>
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M2 2l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom-center view-mode toggle icons */}
      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-6">
        <button
          type="button"
          onClick={() => setLightboxIndex(null)}
          aria-label="Grid view"
          aria-pressed={lightboxIndex === null}
          className={`transition-colors ${lightboxIndex === null ? 'text-white' : 'text-white/40 hover:text-white/80'}`}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <rect x="1" y="1" width="4" height="4" />
            <rect x="7" y="1" width="4" height="4" />
            <rect x="13" y="1" width="4" height="4" />
            <rect x="1" y="7" width="4" height="4" />
            <rect x="7" y="7" width="4" height="4" />
            <rect x="13" y="7" width="4" height="4" />
            <rect x="1" y="13" width="4" height="4" />
            <rect x="7" y="13" width="4" height="4" />
            <rect x="13" y="13" width="4" height="4" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => setLightboxIndex(page * 12)}
          aria-label="Fullscreen single-image view"
          aria-pressed={lightboxIndex !== null}
          className={`transition-colors ${lightboxIndex !== null ? 'text-white' : 'text-white/40 hover:text-white/80'}`}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M2 6V2h4M12 2h4v4M16 12v4h-4M6 16H2v-4" />
          </svg>
        </button>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen image viewer"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-7 top-7 z-10 flex size-10 items-center justify-center text-white/70 transition-colors hover:text-white"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3l16 16M19 3L3 19" />
              </svg>
            </button>

            <div className="relative flex w-full max-w-5xl items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightboxIndex((i) => (i === null ? 0 : (i - 1 + allItems.length) % allItems.length))}
                aria-label="Previous image"
                className="mr-4 flex size-12 shrink-0 items-center justify-center text-white/60 transition-colors hover:text-white"
              >
                <svg width="14" height="28" viewBox="0 0 14 28" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M12 2 2 14l10 12" />
                </svg>
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                <Image
                  src={allItems[lightboxIndex].src}
                  alt={allItems[lightboxIndex].alt}
                  fill
                  sizes="90vw"
                  style={{ objectPosition: allItems[lightboxIndex].objectPosition ?? 'center' }}
                  className="object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex((i) => (i === null ? 0 : (i + 1) % allItems.length))}
                aria-label="Next image"
                className="ml-4 flex size-12 shrink-0 items-center justify-center text-white/60 transition-colors hover:text-white"
              >
                <svg width="14" height="28" viewBox="0 0 14 28" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M2 2l10 12-10 12" />
                </svg>
              </button>
            </div>

            <div className="mt-5 flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-white/70" onClick={(e) => e.stopPropagation()}>
              <span>{allItems[lightboxIndex].caption}</span>
              <span className="text-white/40">
                {lightboxIndex + 1} / {allItems.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
