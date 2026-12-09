import { socialLinks } from './mocks'

export function SocialMedia() {
  {
    return (
      <div className="space-y-4">
        <section className="space-y-3 gap-0">
          <h2 className="text-xs font-bold text-fg my-2">Redes sociais</h2>

          <ul className="flex flex-wrap gap-1">
            {socialLinks.map(({ label, href, image }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Kurio no ${label} (abre em nova aba)`}
                  className="
                        flex size-7 items-center justify-center
                        rounded-sm border border-primary/50
                        text-primary transition-colors
                        hover:bg-primary hover:text-primary-foreground
                        focus-visible:outline-none focus-visible:ring-2
                        focus-visible:ring-ring
                      "
                >
                  <img src={image} alt={label} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xs font-bold text-fg">Carteiras compatíveis</h2>

          <div className="flex flex-wrap gap-1">
            {['METAMASK', 'WALLETCONNECT', 'COINBASE'].map((wallet) => (
              <span
                key={wallet}
                className="
                        rounded-sm bg-surface-dark px-2 py-1
                        text-[0.5rem] font-semibold text-primary
                      "
              >
                {wallet}
              </span>
            ))}
          </div>
        </section>
      </div>
    )
  }
}
