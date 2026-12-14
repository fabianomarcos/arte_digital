import type { SetupWorker } from 'msw/browser'

declare global {
  interface Window {
    __MSW_WORKER__?: SetupWorker
  }
}

export {}
