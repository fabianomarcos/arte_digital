import { useState } from 'react'

export function NewsletterForm() {
  const [email, setEmail] = useState('')

  function onNewsletterSubmit(email: string) {
    console.log(email)
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim() || !onNewsletterSubmit) return

    onNewsletterSubmit(email.trim())
    setEmail('')
  }
  return (
    <section className="space-y-3">
      <h2 className="text-xs font-semibold text-fg">
        Antecipe-se ao próximo lançamento
      </h2>

      <form onSubmit={handleSubmit} className="flex min-w-0">
        <label htmlFor="footer-email" className="sr-only">
          Seu endereço de e-mail
        </label>

        <input
          id="footer-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Digite seu e-mail..."
          className="
                  min-w-0 flex-1 rounded-l-sm
                  border border-border bg-bg px-3 py-2
                  text-xs text-fg placeholder:text-fg-muted
                  focus-visible:z-10 focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-ring
                "
        />

        <button
          type="submit"
          disabled={!onNewsletterSubmit}
          className="
                  rounded-r-sm bg-primary px-3 py-2
                  text-xs font-semibold text-primary-foreground
                  transition-colors hover:bg-primary-hover
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-ring focus-visible:ring-offset-2
                  focus-visible:ring-offset-bg-secondary
                  disabled:cursor-not-allowed disabled:opacity-50
                "
        >
          Enviar
        </button>
      </form>

      <p className="text-[10px] leading-relaxed text-fg-muted">
        Receba lançamentos selecionados, histórias de criadores e novidades do
        mercado.
      </p>

      {!onNewsletterSubmit && (
        <p className="text-[10px] text-fg-muted">Inscrições em breve.</p>
      )}
    </section>
  )
}
