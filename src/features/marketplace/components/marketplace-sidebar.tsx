import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const collections = [
  { name: 'Arte digital', count: 132 },
  { name: 'Fotografia', count: 121 },
  { name: 'Música', count: 95 },
  { name: 'Arte 3D', count: 204 },
  { name: 'Colecionáveis', count: 231 },
  { name: 'Generativos', count: 171 },
  { name: 'Jogos', count: 119 },
  { name: 'Metaverso', count: 85 },
  { name: 'Utilidade', count: 181 },
]

const networks = [
  { name: 'Ethereum', count: 160 },
  { name: 'Polygon', count: 110 },
  { name: 'Solana', count: 95 },
]

export function MarketplaceSidebar() {
  const [price, setPrice] = useState(12.5)
  const [selectedCollections, setSelectedCollections] = useState<string[]>([])
  const [selectedNetworks, setSelectedNetworks] = useState<string[]>([])

  function toggleSelection(
    value: string,
    selected: string[],
    setSelected: (value: string[]) => void,
  ) {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    )
  }

  return (
    <aside className="flex flex-col gap-7 text-[#d7c9bc]">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#f0e4d7]">Coleções</h2>

          <ChevronDown size={15} className="text-[#8f7969]" />
        </div>

        <div className="space-y-3">
          {collections.map((collection) => (
            <label
              key={collection.name}
              className="group flex cursor-pointer items-center justify-between gap-2 text-xs transition-colors hover:text-[#e5a45e]"
            >
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedCollections.includes(collection.name)}
                  onChange={() =>
                    toggleSelection(
                      collection.name,
                      selectedCollections,
                      setSelectedCollections,
                    )
                  }
                  className="size-3 accent-[#d99a57]"
                />

                {collection.name}
              </span>

              <span className="text-[#806f63]">({collection.count})</span>
            </label>
          ))}
        </div>
      </section>

      {/* Price */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#f0e4d7]">
            Faixa de preço
          </h2>

          <ChevronDown size={15} className="text-[#8f7969]" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#9c897a]">Preço em ETH</span>

            <span className="text-[#e5a45e]">
              0.02 - {price.toFixed(2)} ETH
            </span>
          </div>

          <input
            type="range"
            min="1"
            max="20"
            step="0.5"
            value={price}
            onChange={(event) => setPrice(Number(event.target.value))}
            aria-label="Preço máximo em ETH"
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[#493429] accent-[#d99a57]"
          />

          <div className="flex items-center justify-between text-[10px] text-[#806f63]">
            <span>0.02 ETH</span>
            <span>20 ETH</span>
          </div>

          <button
            type="button"
            className="w-full rounded-sm hover:bg-primary-hover py-2 text-xs font-semibold text-[#1a100b] transition-colors bg-[#edb477]"
          >
            Aplicar
          </button>
        </div>
      </section>

      {/* Networks */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#f0e4d7]">Rede</h2>

          <ChevronDown size={15} className="text-[#8f7969]" />
        </div>

        <div className="space-y-3">
          {networks.map((network) => (
            <label
              key={network.name}
              className="flex cursor-pointer items-center justify-between gap-2 text-xs transition-colors hover:text-[#e5a45e]"
            >
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedNetworks.includes(network.name)}
                  onChange={() =>
                    toggleSelection(
                      network.name,
                      selectedNetworks,
                      setSelectedNetworks,
                    )
                  }
                  className="size-3 accent-[#d99a57]"
                />

                {network.name}
              </span>

              <span className="text-[#806f63]">({network.count})</span>
            </label>
          ))}
        </div>
      </section>
    </aside>
  )
}
