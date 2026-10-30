import { DynamicOrLegacy } from "@/pages/DynamicPage"
import LegacyHome from './LegacyHome'

export default function Home() {
  // Before the site-builder migration is applied the homepage falls back to
  // the original static layout, so the site never renders an empty page.
  return <DynamicOrLegacy slug="home" legacy={<LegacyHome />} />
}