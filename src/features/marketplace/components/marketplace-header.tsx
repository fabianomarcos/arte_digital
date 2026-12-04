import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useNavigate } from '@tanstack/react-router'
import { Search, ShoppingCart, Menu, X, UserRound } from 'lucide-react'

import { NavLink } from '@/components/ui/nav-link'
import { AppButton } from '@/components/ui/app-button'
import { MarketplaceSidebar } from './marketplace-sidebar'

export function MarketplaceHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 border-b border-[#3a2920] bg-[#130d0b]/95 backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen(true)}
          className="flex items-center justify-center rounded-md p-2 text-fg hover:bg-bg lg:hidden"
        >
          <Menu size={21} />
        </button>

        <NavLink
          disableActive
          to="/"
          className="shrink-0 font-mono text-sm font-bold tracking-widest text-[#eee4d7]"
        >
          KURIO
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/marketplace">Mercado</NavLink>
          <NavLink to="/creators">Criadores</NavLink>
          <NavLink to="/learn">Aprenda</NavLink>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-label="Abrir busca"
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-md p-2 text-[#eee4d7] hover:bg-[#2a1c16]"
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>

          <Link
            to="/cart"
            aria-label="Carrinho"
            className="relative rounded-md p-2 text-[#eee4d7] hover:bg-[#2a1c16]"
          >
            <ShoppingCart size={19} />
          </Link>

          <AppButton
            icon={<UserRound size={15} />}
            onClick={() => navigate({ to: '/login' })}
          >
            Entrar
          </AppButton>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[#3a2920] px-4 py-3">
          <div className="mx-auto max-w-150">
            <input
              autoFocus
              type="search"
              placeholder="Buscar NFTs, coleções..."
              className="w-full rounded-md border border-[#493429] bg-[#211611] px-4 py-3 text-sm text-white outline-none placeholder:text-[#86766b] focus:border-[#d99a57]"
            />
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/70"
          />

          <aside className="absolute left-0 top-0 h-full w-70 max-w-[85vw] overflow-y-auto border-r border-[#3a2920] bg-[#1a110d] p-5 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-sm font-bold tracking-widest">
                KURIO
              </span>

              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setMenuOpen(false)}
                className="rounded-md p-2 hover:bg-[#2a1c16]"
              >
                <X size={20} />
              </button>
            </div>

            <MarketplaceSidebar />
          </aside>
        </div>
      )}
    </header>
  )
}
