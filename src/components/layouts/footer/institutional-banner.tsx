export function InstitutionalBanner() {
  return (
    <div
      className="
          grid grid-cols-1 gap-4 bg-surface-dark
          px-5 py-4 text-[10px] text-fg
          sm:grid-cols-2 xl:grid-cols-4 xl:items-center
        "
    >
      <strong className="tracking-[0.2em]">KURIO</strong>

      <p className="text-xs leading-relaxed text-fg-muted">
        Feito para colecionadores, criadores e cultura.
      </p>

      <a
        href="mailto:contato@kurio.com"
        className="transition-colors hover:text-primary text-fg-muted"
      >
        contato@kurio.com
      </a>

      <a
        href="tel:+551140028922"
        className="transition-colors hover:text-primary text-fg-muted"
      >
        +55 11 4002 8922
      </a>
    </div>
  )
}
