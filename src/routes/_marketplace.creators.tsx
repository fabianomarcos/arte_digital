import { createFileRoute } from '@tanstack/react-router'
import { CreatorsPage } from '@/features/marketplace/pages/creators-page'

export const Route = createFileRoute('/_marketplace/creators')({
  component: CreatorsPage,
})
