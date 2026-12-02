'use client'

import { useEffect, useRef, useState } from 'react'
import { ModelHero, ProgressRail } from '@/components/pagani/model-hero'
import { GallerySection } from './gallery-section'
import { OverviewSection } from './overview-section'
import { PartnersSection } from './partners-section'
import { SpecsSection } from './specs-section'

export function ZondaRoadsterExperience() {
  const [activeStep, setActiveStep] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'))
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const step = Number((entry.target as HTMLElement).dataset.step)
            if (!Number.isNaN(step)) setActiveStep(step)
          }
        }
      },
      { threshold: 0.5 },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const scrollToStep = (step: number) => {
    const target = containerRef.current?.querySelector<HTMLElement>(`[data-step="${step}"]`)
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div ref={containerRef} className="relative">
      <ProgressRail
        fixed
        activeStep={activeStep}
        stepCount={5}
        activeLabel={activeStep === 5 ? 'PARTNERS' : undefined}
        onSelectStep={scrollToStep}
      />

      <div id="section-01" data-step="1">
        <ModelHero
          scriptLogo="Roadster"
          quote={'"The essence of a dream is\nthe desire to achieve it."'}
          backgroundImage="/images/zonda-roadster-hero.png"
          backgroundAlt="Deep red Pagani Zonda Roadster driving along a winding tree-lined road"
          activeStep={1}
          hideRail
        />
      </div>

      <OverviewSection />
      <GallerySection />
      <SpecsSection />
      <PartnersSection />
    </div>
  )
}
