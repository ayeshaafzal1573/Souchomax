import { StaticPage } from '@/components/StaticPage'

export default function Privacy() {
  return (
    <StaticPage title="Privacy Policy">
      <p>Placeholder policy — replace with your business's actual privacy policy before launch.</p>
      <h2>What we collect</h2>
      <p>Name, email, phone, shipping address, and any files you upload for quote requests or orders.</p>
      <h2>How we use it</h2>
      <p>Solely to process orders, quotes, and communicate with you about your project.</p>
      <h2>Payment data</h2>
      <p>Card details are handled entirely by Stripe — we never see or store full card numbers.</p>
    </StaticPage>
  )
}
