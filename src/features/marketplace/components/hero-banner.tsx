import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

import { Button } from '@/components/ui/button'

import monkey1 from '@/assets/images/monkey_1.png'
import monkey2 from '@/assets/images/monkey_2.png'
import monkey3 from '@/assets/images/monkey_3.png'

const banners = [
  {
    id: 1,
    eyebrow: 'Bem-vindo à Kurio',
    title: 'Seja dono do futuro da arte digital',
    description:
      'Descubra NFTs selecionados de criadores emergentes e consagrados. Colecione arte digital rara, apoie artistas e tenha uma parte da cultura da internet..',
    image: monkey1,
    imageAlt: 'Personagem de arte digital da coleção Kurio',
    buttonText: 'Explorar NFTs',
  },
  /*{
    id: 2,
    eyebrow: 'Arte sem limites',
    title: 'Descubra novas formas de expressão',
    description:
      'Explore coleções digitais únicas e encontre obras que representam seu estilo.',
    image: monkey2,
    imageAlt: 'Personagem de arte digital da segunda coleção',
    buttonText: 'Descobrir coleções',
  },
  {
    id: 3,
    eyebrow: 'Sua próxima coleção',
    title: 'A arte digital está em suas mãos',
    description:
      'Conheça artistas, descubra tendências e encontre sua próxima obra favorita.',
    image: monkey3,
    imageAlt: 'Personagem de arte digital da terceira coleção',
    buttonText: 'Conhecer mercado',
  },*/
]

const INTERVAL = 6000

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const activeBanner = banners[activeIndex]

  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsPaused(true)
      }
    }

    mediaQuery.addEventListener('change', handleMotionPreference)

    return () => {
      mediaQuery.removeEventListener('change', handleMotionPreference)
    }
  }, [])

  useEffect(() => {
    if (isPaused || isHovered) return

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % banners.length)
    }, INTERVAL)

    return () => window.clearInterval(interval)
  }, [isPaused, isHovered])

  function previousBanner() {
    setActiveIndex((current) =>
      current === 0 ? banners.length - 1 : current - 1,
    )
  }

  function nextBanner() {
    setActiveIndex((current) => (current + 1) % banners.length)
  }

  function selectBanner(index: number) {
    setActiveIndex(index)
  }

  return (
    <section
      aria-label="Destaques da Kurio"
      aria-roledescription="carrossel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsPaused(true)}
      className="
        relative overflow-hidden rounded-xl
        bg-bg

      "
    >
      <div
        className="flex w-full max-w-290 min-h-[28.125] items-center justify-between gap-8 pl-10"
        aria-live={isPaused ? 'polite' : 'off'}
        aria-atomic="true"
      >
        <div className="flex flex-1 flex-col items-start">
          <span className="text-sm font-medium text-fg-accent">
            {activeBanner.eyebrow} bem vindo
          </span>

          <h1
            className="
              max-w-xl text-3xl font-bold
              uppercase leading-tight text-fg
              sm:text-4xl
            "
          >
            {activeBanner.title}
          </h1>

          <p className="max-w-md text-sm leading-relaxed text-fg-secondary">
            {activeBanner.description}
          </p>

          <Link
            to="/marketplace"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-primary-fg transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {activeBanner.buttonText}
          </Link>
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl">
          <img
            key={activeBanner.id}
            src={activeBanner.image}
            alt={activeBanner.imageAlt}
            fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
            className="
              aspect-square w-full object-cover
              motion-safe:animate-in
              motion-safe:fade-in
            "
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex items-center gap-2"
          aria-label="Controles do carrossel"
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={previousBanner}
            aria-label="Banner anterior"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={nextBanner}
            aria-label="Próximo banner"
          >
            <ChevronRight aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setIsPaused((current) => !current)}
            aria-label={
              isPaused
                ? 'Retomar rotação dos banners'
                : 'Pausar rotação dos banners'
            }
          >
            {isPaused ? (
              <Play aria-hidden="true" />
            ) : (
              <Pause aria-hidden="true" />
            )}
          </Button>
        </div>

        <div
          className="flex items-center gap-2"
          role="group"
          aria-label="Selecionar banner"
        >
          {banners.map((banner, index) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => selectBanner(index)}
              aria-label={`Mostrar banner ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              className={`
                h-2.5 rounded-full transition-all
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-ring
                ${
                  activeIndex === index ? 'w-8 bg-primary' : 'w-2.5 bg-fg-muted'
                }
              `}
            />
          ))}
        </div>

        <span className="text-xs text-fg-muted" aria-hidden="true">
          {activeIndex + 1} / {banners.length}
        </span>
      </div>
    </section>
  )
}
