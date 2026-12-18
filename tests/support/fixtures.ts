import { test as base } from '@playwright/test'

import { PairingPage } from './pairing-page.ts'

interface Fixtures {
  /** The app, already opened on its home page */
  pairingPage: PairingPage
}

export const test = base.extend<Fixtures>({
  pairingPage: async ({ page }, use) => {
    const pairingPage = new PairingPage(page)
    await pairingPage.goto()
    await use(pairingPage)
  },
})

export { expect } from '@playwright/test'
