import { Benefits } from './benefits'
import { Copyright } from './copyright'
import { SocialMedia } from './social-media'
import { NewsletterForm } from './newsletter-form'
import { InstitutionalBanner } from './institutional-banner'
import { FooterGroup } from './footer-group'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border/60 bg-surface-card">
      <div className="py-2">
        <div
          className="
          grid grid-cols-1 gap-6
          rounded-sm bg-surface-card p-5
          md:grid-cols-2 xl:grid-cols-4
        "
        >
          <Benefits />
          <NewsletterForm />
        </div>

        <InstitutionalBanner />

        <div
          className="
          grid grid-cols-2 gap-8 bg-surface-card
          px-5 py-6 md:grid-cols-4
        "
        >
          <FooterGroup />

          <SocialMedia />
        </div>
      </div>

      <Copyright />
    </footer>
  )
}
