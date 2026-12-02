import { CopyrightBar } from '@/components/pagani/copyright-bar'
import { HomeExperience } from '@/components/pagani/home-experience'
import { SiteHeader } from '@/components/pagani/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <HomeExperience />
      <CopyrightBar />
    </>
  )
}
