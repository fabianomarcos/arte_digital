import { setupWorker } from 'msw/browser'

import { handlers } from './handlers'
import { createE2EHandlers, type E2EScenario } from './e2e-scenarios'

export const worker = setupWorker(...handlers)

export function configureE2EScenario(scenario: E2EScenario) {
  const scenarioHandlers = createE2EHandlers(scenario)

  if (scenarioHandlers.length > 0) {
    worker.use(...scenarioHandlers)
  }
}
