import { createFileRoute } from '@tanstack/react-router'
import { LearnPage } from '@/features/marketplace/pages/learn-page'

export const Route = createFileRoute('/_marketplace/learn')({
  component: LearnPage,
})
