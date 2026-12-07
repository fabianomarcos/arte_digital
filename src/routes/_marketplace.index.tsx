import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/features/marketplace/pages/home-page'

export const Route = createFileRoute('/_marketplace/')({
  component: HomePage,
})
