import { footerGroups } from './mocks'

export function FooterGroup() {
  return (
    <>
      {footerGroups.map((group) => (
        <nav key={group.title} aria-label={group.title} className="space-y-1">
          <h2 className="text-xs font-bold text-fg">{group.title}</h2>

          <ul className="space-y-2">
            {group.links.map((link) => (
              <li key={link.label} className="m-0">
                <a
                  href={link.href}
                  className="
                        text-[0.625rem] text-fg-muted
                        transition-colors hover:text-primary
                        focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-ring
                      "
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </>
  )
}
