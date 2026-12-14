import type { FilterOption, NFTCategory } from '../../types/marketplace'

interface CategoryFilterProps {
  options: FilterOption[]
  selected: NFTCategory[]
  onChange: (categories: NFTCategory[]) => void
}

export function CategoryFilter({
  options,
  selected,
  onChange,
}: CategoryFilterProps) {
  function toggleCategory(category: NFTCategory) {
    const isSelected = selected.includes(category)

    onChange(
      isSelected
        ? selected.filter((item) => item !== category)
        : [...selected, category],
    )
  }

  return (
    <fieldset className="space-y-3">
      <legend className="mb-4 text-sm font-bold text-fg">Coleções</legend>

      {options.map((option) => {
        const checked = selected.includes(option.id)

        return (
          <label
            key={option.id}
            className="flex cursor-pointer items-center justify-between gap-3
              text-xs text-fg-secondary transition-colors
              hover:text-fg"
          >
            <span className="flex min-w-0 items-center gap-2">
              <input
                type="checkbox"
                aria-label={option.name}
                checked={checked}
                onChange={() => toggleCategory(option.id)}
                className="size-3.5 shrink-0 accent-primary
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-ring focus-visible:ring-offset-2
                  focus-visible:ring-offset-bg"
              />

              <span>{option.name}</span>
              <span>{option.count}</span>
            </span>

            <span className="shrink-0 tabular-nums">({option.count})</span>
          </label>
        )
      })}
    </fieldset>
  )
}
