import { Link } from 'react-router-dom'
import { StaticPage } from '@/components/StaticPage'

export default function ArtworkGuidelines() {
  return (
    <StaticPage title="Artwork Guidelines">
      <p>
        Good source files make for a clean, accurate print. Here's what we look for when you upload your
        design — for print orders and for the product customizer.
      </p>

      <h2>File Formats</h2>
      <ul>
        <li><strong>Best:</strong> Vector files — AI, EPS, or PDF with outlined text/paths.</li>
        <li><strong>Good:</strong> High-resolution PNG or JPG (see resolution below).</li>
        <li>PNG with a transparent background is best for logos and designs on apparel.</li>
      </ul>

      <h2>Resolution</h2>
      <p>
        For anything printed at its final size, aim for <strong>300 DPI</strong> (dots per inch). A design
        that looks sharp on a phone screen can still look blurry once it's printed several inches wide — if
        you're not sure, send us the file and we'll do a free check before production.
      </p>

      <h2>Color Mode</h2>
      <p>
        Print uses <strong>CMYK</strong>, not the RGB colors your screen displays. Bright screen colors (neon
        greens, bright blues) may shift slightly once printed — we'll flag anything that might look
        noticeably different and suggest a fix.
      </p>

      <h2>Bleed & Safe Area</h2>
      <p>
        For products that print edge-to-edge (business cards, banners, stickers), extend your background
        artwork <strong>0.125" past the trim line</strong> on every side, and keep important text/logos at
        least <strong>0.25" inside</strong> the trim line so nothing gets cut off.
      </p>

      <h2>For The Product Customizer</h2>
      <p>
        When uploading artwork directly on a product page, we accept image files (PNG, JPG) as well as PDF,
        AI, and EPS. You can position, scale, and rotate your design on the mockup before adding it to your
        cart — our team double-checks resolution and placement before anything goes to print.
      </p>

      <h2>Not Sure Your File Is Ready?</h2>
      <p>
        Upload it anyway. Every order gets a free basic file check — if something needs fixing, we'll reach
        out before production starts, not after.
      </p>
      <Link to="/branding-design" className="font-medium text-brand-600 hover:underline">
        Need design help instead? →
      </Link>
    </StaticPage>
  )
}
