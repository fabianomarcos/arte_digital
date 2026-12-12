import { benefits } from './mocks'

export function Benefits() {
  return (
    <>
      {benefits.map((benefit, index) => (
        <section
          key={benefit.letter}
          className={`
            flex w-full items-start gap-3
            space-y-0
            xl:block xl:space-y-2
            ${
              index < benefits.length - 1
                ? 'xl:border-r xl:border-border/70 xl:pr-5'
                : ''
            }
          `}
        >
          <div
            aria-hidden="true"
            className="
              flex size-10 shrink-0 items-center justify-center
              rounded-full bg-primary
              text-sm font-bold text-primary-foreground
              xl:size-10
            "
          >
            {benefit.letter}
          </div>

          <div className="min-w-0 flex-1 space-y-1 xl:space-y-2">
            <h2 className="text-xs font-semibold text-fg">{benefit.title}</h2>

            <p className="w-full text-xs leading-relaxed text-fg-muted xl:max-w-55">
              {benefit.description}
            </p>
          </div>
        </section>
      ))}
    </>
  )
}
