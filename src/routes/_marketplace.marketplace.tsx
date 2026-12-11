import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_marketplace/marketplace')({
  component: () => <Outlet />,
})
