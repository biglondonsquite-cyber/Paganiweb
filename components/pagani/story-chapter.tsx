'use client'

import { motion } from 'framer-motion'
import { ChevronsRight } from 'lucide-react'
import Image from 'next/image'

type StoryChapterProps = {
  id: string
  title: string
  body?: string
  quote?: { text: string; attribution: string }
  link?: { href: string; label: string }
  image?: { src: string; alt: string; variant?: 'photo' | 'accent' }
}

export function BackTab({ onBack }: { onBack?: () => void }) {
  const content = (
    <>
      <ChevronsRight className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      <span className="rotate-180 whitespace-nowrap text-xs uppercase tracking-[0.18em] [writing-mode:vertical-rl]">
        Back to history of a dream
      </span>
    </>
  )

  const className =
    'group fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 bg-black/40 px-3 py-5 text-white backdrop-blur-[2px] transition-colors hover:bg-black/70 md:flex'

  if (onBack) {
    return (
      <button type="button" onClick={onBack} className={className}>
        {content}
      </button>
    )
  }

  return (
    <a href="#next" className={className}>
      {content}
    </a>
  )
}

export function StoryChapter({ id, title, body, quote, link, image }: StoryChapterProps) {
  const headingId = `${id}-title`
  const isAccent = image?.variant === 'accent'

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative h-full w-full overflow-hidden bg-black before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-32 before:bg-gradient-to-b before:from-black before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-10 after:h-32 after:bg-gradient-to-t after:from-black after:to-transparent after:content-['']"
    >
      {image && isAccent && (
        <div className="absolute inset-0 opacity-35" aria-hidden="true">
          <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      )}
      {image && !isAccent && (
        <>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          >
            <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.75)_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 opacity-30 mix-blend-multiply"
            style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.9) 0 1px, transparent 1px 3px)' }}
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center md:px-64">
        <div className="mx-auto max-w-lg px-6">
          <h2
            id={headingId}
            className="text-balance text-2xl font-normal uppercase tracking-[0.18em] text-white md:text-[30px]"
          >
            {title}
          </h2>
          {body && (
            <p className="mt-10 text-base leading-[1.75] tracking-[0.08em] text-white md:text-[18px]">
              {body}
            </p>
          )}
          {quote && (
            <figure className="mt-10 text-base leading-[1.75] tracking-[0.08em] md:text-[18px]">
              <blockquote className="text-white">{`"${quote.text}"`}</blockquote>
              <figcaption className="text-white/80">{quote.attribution}</figcaption>
            </figure>
          )}
          {link && (
            <a
              href={link.href}
              className="mt-14 inline-block text-sm uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-70 md:text-base"
            >
              {link.label}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
