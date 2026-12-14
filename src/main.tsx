import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'

import { router } from '@/app/router'
import { AppProviders } from '@/app/providers/app-provider'

import './index.css'
import type { E2EScenario } from './mocks/e2e-scenarios'

async function enableMocking() {
  const shouldEnableMocks =
    import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCKS === 'enable'

  if (!shouldEnableMocks) return

  const { worker, configureE2EScenario } = await import('@/mocks/browser')

  if (import.meta.env.DEV) {
    const scenario = sessionStorage.getItem('__E2E_SCENARIO__') as E2EScenario

    configureE2EScenario(scenario)

    sessionStorage.removeItem('__E2E_SCENARIO__')
  }

  await worker.start({
    onUnhandledFrame: 'bypass',
  })
}

enableMocking()
  .then(() => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <AppProviders>
          <RouterProvider router={router} />
        </AppProviders>
      </StrictMode>,
    )
  })
  .catch((error) => {
    console.error('[INIT] Falha na inicialização:', error)
  })
