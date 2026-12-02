import type { Metadata } from 'next'
import { CopyrightBar } from '@/components/pagani/copyright-bar'
import { DealerLocator } from '@/components/pagani/dealers/dealer-locator'
import { DealersHero } from '@/components/pagani/dealers/dealers-hero'
import { SiteHeader } from '@/components/pagani/site-header'

export const metadata: Metadata = {
  title: 'Dealers — Pagani Automobili',
  description: 'Discover the worldwide Pagani dealer and service network.',
}

export default function DealersPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <DealersHero />
        <DealerLocator />
      </main>
      <CopyrightBar />
    </>
  )
}
