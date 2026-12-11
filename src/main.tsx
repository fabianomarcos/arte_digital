import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'

import { router } from '@/app/router'
import { AppProviders } from '@/app/providers/app-provider'

import './index.css'

async function enableMocking() {
  const shouldEnableMocks =
    import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCKS === 'enable'

  if (!shouldEnableMocks) return

  const { worker } = await import('@/mocks/browser')

  await worker.start({
    onUnhandledFrame: 'bypass',
  })
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </StrictMode>,
  )
})
