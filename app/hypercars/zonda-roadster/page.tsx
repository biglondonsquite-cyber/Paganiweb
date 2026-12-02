import type { Metadata } from 'next'
import { CopyrightBar } from '@/components/pagani/copyright-bar'
import { SiteHeader } from '@/components/pagani/site-header'
import { ZondaRoadsterExperience } from '@/components/pagani/zonda-roadster/zonda-roadster-experience'

export const metadata: Metadata = {
  title: 'Zonda Roadster — Pagani Automobili',
  description:
    'The Pagani Zonda Roadster: the essence of a dream is the desire to achieve it. Discover the open-top evolution of the Zonda.',
}

export default function ZondaRoadsterPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ZondaRoadsterExperience />
      </main>
      <CopyrightBar />
    </>
  )
}
