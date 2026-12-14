import { setupWorker } from 'msw/browser'

import { handlers } from './handlers'
import { createE2EHandlers } from './e2e-scenarios'

export const worker = setupWorker(...handlers)

export function configureE2EScenario(scenario: string | null) {
  const scenarioHandlers = createE2EHandlers(scenario)

  if (scenarioHandlers.length > 0) {
    worker.use(...scenarioHandlers)
  }
}
