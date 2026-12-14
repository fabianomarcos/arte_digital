import type { FilterOption, NFTNetwork } from '../../types/marketplace'

interface NetworkFilterProps {
  options: FilterOption[]
  selected: NFTNetwork[]
  onChange: (networks: NFTNetwork[]) => void
}

export function NetworkFilter({
  options,
  selected,
  onChange,
}: NetworkFilterProps) {
  function toggleNetwork(network: NFTNetwork) {
    const isSelected = selected.includes(network)

    onChange(
      isSelected
        ? selected.filter((item) => item !== network)
        : [...selected, network],
    )
  }

  return (
    <fieldset className="space-y-3">
      <legend className="mb-4 text-sm font-bold text-fg">Rede</legend>

      {options.map((option) => (
        <label
          key={option.id}
          className="flex cursor-pointer items-center justify-between gap-3
            text-xs text-fg-secondary transition-colors
            hover:text-fg"
        >
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              aria-label={option.name}
              checked={selected.includes(option.id)}
              onChange={() => toggleNetwork(option.id)}
              className="size-3.5 accent-primary
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-ring"
            />

            {option.name}
            {option.count}
          </span>

          <span className="tabular-nums">({option.count})</span>
        </label>
      ))}
    </fieldset>
  )
}
