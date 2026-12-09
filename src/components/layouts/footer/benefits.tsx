import { benefits } from './mocks'

export function Benefits() {
  return (
    <>
      {benefits.map((benefit, index) => (
        <section
          key={benefit.letter}
          className={`
                space-y-2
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
                  flex size-10 items-center justify-center
                  rounded-full bg-primary
                  text-sm font-bold text-primary-foreground
                "
          >
            {benefit.letter}
          </div>

          <h2 className="text-xs font-semibold text-fg">{benefit.title}</h2>

          <p className="max-w-55 text-xs leading-relaxed text-fg-muted">
            {benefit.description}
          </p>
        </section>
      ))}
    </>
  )
}
