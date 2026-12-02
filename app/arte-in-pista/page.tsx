import type { Metadata } from 'next'
import { ArteInPistaExperience } from '@/components/pagani/arte-in-pista/arte-in-pista-experience'

export const metadata: Metadata = {
  title: 'Arte in Pista — Pagani Automobili',
  description:
    'At the center of the Arte in Pista program is the Huayra R, a car sculpted in performance.',
}

export default function ArteInPistaPage() {
  return <ArteInPistaExperience />
}
