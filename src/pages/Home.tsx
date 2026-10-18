import { DynamicOrLegacy } from '@/pages/DynamicPage'
import { HomeFaq, HomeIntro } from '@/components/HomeSeo'
import LegacyHome from './LegacyHome'

export default function Home() {
  // Before the site-builder migration is applied the homepage falls back to
  // the original static layout, so the site never renders an empty page.
  // Intro goes under the hero; FAQ + service area close the page.
  return <DynamicOrLegacy slug="home" legacy={<LegacyHome />} afterFirstSection={<HomeIntro />} footer={<HomeFaq />} />
}
