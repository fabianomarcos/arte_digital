import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/components/ui/pagination'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface NftPaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function NftPagination({
  page,
  totalPages,
  onPageChange,
}: NftPaginationProps) {
  if (totalPages < 1) return null

  return (
    <Pagination
      aria-label="Paginação do catálogo"
      className="flex w-full justify-end mt-16"
    >
      <PaginationContent className="gap-1">
        {page > 1 && (
          <PaginationItem className="flex items-center justify-center">
            <PaginationLink
              href={`?page=${page - 1}`}
              aria-label="Ir para a página anterior"
              onClick={(event) => {
                event.preventDefault()
                onPageChange(page - 1)
              }}
              className="
                size-5 rounded-sm border border-border
                bg-bg p-0 text-fg
                hover:border-primary hover:text-primary
                focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </PaginationLink>
          </PaginationItem>
        )}

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (pageNumber) => (
            <PaginationItem
              key={pageNumber}
              className="flex items-center justify-center"
            >
              <PaginationLink
                href={`?page=${pageNumber}`}
                isActive={pageNumber === page}
                aria-current={pageNumber === page ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  onPageChange(pageNumber)
                }}
                className="
                  size-5 rounded-sm border border-border
                  bg-bg p-0 text-sm text-fg
                  transition-colors
                  hover:border-primary hover:bg-bg-secondary
                  hover:text-primary
                  focus-visible:ring-2 focus-visible:ring-ring
                  data-[active=true]:border-primary
                  data-[active=true]:!bg-primary
                  data-[active=true]:font-bold
                  data-[active=true]:!text-link
                  data-[active=true]:hover:bg-primary-hover
                "
              >
                {pageNumber}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        {page < totalPages && (
          <PaginationItem className="flex items-center justify-center">
            <PaginationLink
              href={`?page=${page + 1}`}
              aria-label="Ir para a próxima página"
              onClick={(event) => {
                event.preventDefault()
                onPageChange(page + 1)
              }}
              className="
                size-5 rounded-sm border border-border
                bg-bg p-0 text-fg
                hover:border-primary hover:text-primary
                focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </PaginationLink>
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  )
}
