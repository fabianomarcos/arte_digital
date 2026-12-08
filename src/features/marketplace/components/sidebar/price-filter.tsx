import { useState } from 'react'

interface PriceFilterProps {
  minPrice: number | null
  maxPrice: number | null
  availableMin: number
  availableMax: number
  onApply: (min: number | null, max: number | null) => void
}

export function PriceFilter({
  minPrice,
  maxPrice,
  availableMin,
  availableMax,
  onApply,
}: PriceFilterProps) {
  const [min, setMin] = useState(minPrice ?? availableMin)
  const [max, setMax] = useState(maxPrice ?? availableMax)

  const range = availableMax - availableMin

  const minPosition = range > 0 ? ((min - availableMin) / range) * 100 : 0

  const maxPosition = range > 0 ? ((max - availableMin) / range) * 100 : 100

  function updateMin(value: number) {
    setMin(Math.min(Math.max(value, availableMin), max))
  }

  function updateMax(value: number) {
    setMax(Math.max(Math.min(value, availableMax), min))
  }

  function handleApply() {
    onApply(
      min === availableMin ? null : min,
      max === availableMax ? null : max,
    )
  }

  return (
    <section aria-labelledby="price-filter-title" className="space-y-4">
      <h3 id="price-filter-title" className="text-sm font-bold text-fg">
        Faixa de preço
      </h3>

      <div
        className="relative mx-2 h-5"
        aria-label="Seleção visual da faixa de preço"
      >
        <div className="absolute top-2 h-1 w-full rounded-full bg-border" />

        <div
          className="absolute top-2 h-1 rounded-full bg-primary"
          style={{
            left: `${minPosition}%`,
            width: `${Math.max(0, maxPosition - minPosition)}%`,
          }}
        />

        <input
          type="range"
          aria-label="Preço mínimo"
          min={availableMin}
          max={availableMax}
          step="0.01"
          value={min}
          onChange={(event) => updateMin(Number(event.target.value))}
          className="pointer-events-none absolute inset-0 h-5 w-full
            appearance-none bg-transparent
            [&::-webkit-slider-thumb]:pointer-events-auto
            [&::-webkit-slider-thumb]:size-3
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-bg
            [&::-webkit-slider-thumb]:bg-primary
            [&::-moz-range-thumb]:pointer-events-auto
            [&::-moz-range-thumb]:size-3
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-bg
            [&::-moz-range-thumb]:bg-primary"
        />

        <input
          type="range"
          aria-label="Preço máximo"
          min={availableMin}
          max={availableMax}
          step="0.01"
          value={max}
          onChange={(event) => updateMax(Number(event.target.value))}
          className="pointer-events-none absolute inset-0 h-5 w-full
            appearance-none bg-transparent
            [&::-webkit-slider-thumb]:pointer-events-auto
            [&::-webkit-slider-thumb]:size-3
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-bg
            [&::-webkit-slider-thumb]:bg-primary
            [&::-moz-range-thumb]:pointer-events-auto
            [&::-moz-range-thumb]:size-3
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-bg
            [&::-moz-range-thumb]:bg-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs text-fg-muted">
          Mínimo (ETH)
          <input
            type="number"
            min={availableMin}
            max={max}
            step="0.01"
            value={min}
            onChange={(event) => updateMin(Number(event.target.value))}
            className="mt-1 w-full rounded-md border border-border
              bg-bg px-2 py-2 text-xs text-fg
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-ring"
          />
        </label>

        <label className="text-xs text-fg-muted">
          Máximo (ETH)
          <input
            type="number"
            min={min}
            max={availableMax}
            step="0.01"
            value={max}
            onChange={(event) => updateMax(Number(event.target.value))}
            className="mt-1 w-full rounded-md border border-border
              bg-bg px-2 py-2 text-xs text-fg
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-ring"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={handleApply}
        className="w-full rounded-md bg-primary px-3 py-2
          text-xs font-semibold text-primary-foreground
          transition-colors hover:bg-primary-hover
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-ring focus-visible:ring-offset-2
          focus-visible:ring-offset-bg"
      >
        Aplicar
      </button>
    </section>
  )
}
