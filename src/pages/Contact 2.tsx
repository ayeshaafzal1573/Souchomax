import { DynamicOrLegacy } from '@/pages/DynamicPage'
import LegacyContact from './LegacyContact'

export default function Contact() {
  return <DynamicOrLegacy slug="contact" legacy={<LegacyContact />} />
}