import type { Metadata } from 'next'
import { CopyrightBar } from '@/components/pagani/copyright-bar'
import { HistoryHero } from '@/components/pagani/history/history-hero'
import { HistoryTimeline } from '@/components/pagani/history/history-timeline'
import { SiteHeader } from '@/components/pagani/site-header'

export const metadata: Metadata = {
  title: 'History — Pagani Automobili',
  description:
    'From a boy in Casilda to the founder of Pagani Automobili: explore the milestones of Horacio Pagani, a timeless interpretation of the automotive art.',
}

export default function HistoryPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HistoryHero />
        <HistoryTimeline />
      </main>
      <CopyrightBar />
    </>
  )
}
