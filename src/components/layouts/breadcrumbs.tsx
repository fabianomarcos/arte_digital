import { Link, useSearch } from '@tanstack/react-router'

interface BreadcrumbsProps {
  currentPage: string
  parentPage?: string
}

export function Breadcrumbs({
  currentPage,
  parentPage = 'Mercado',
}: BreadcrumbsProps) {
  const search = useSearch({ from: '/_marketplace' })

  return (
    <nav aria-label="Navegação estrutural" className="mb-3">
      <ol className="flex flex-wrap items-center gap-3 font-mono text-sm font-semibold text-fg">
        <li>
          <Link
            to="/"
            search={search}
            className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Início
          </Link>
        </li>

        <li aria-hidden="true" className="text-fg-muted">
          /
        </li>

        <li>
          {currentPage === parentPage ? (
            <span aria-current="page">{currentPage}</span>
          ) : (
            <Link
              to="/marketplace"
              search={search}
              className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {parentPage}
            </Link>
          )}
        </li>

        {currentPage !== parentPage && (
          <>
            <li aria-hidden="true" className="text-fg-muted">
              /
            </li>
            <li aria-current="page">{currentPage}</li>
          </>
        )}
      </ol>
    </nav>
  )
}
