import { DynamicOrLegacy } from '@/pages/DynamicPage'
import LegacyAbout from './LegacyAbout'

export default function About() {
  return <DynamicOrLegacy slug="about" legacy={<LegacyAbout />} />
}