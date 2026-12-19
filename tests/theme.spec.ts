import { expect, test } from './support/fixtures.ts'

test.describe('dark mode', () => {
  test.describe('with a light system theme', () => {
    test.use({ colorScheme: 'light' })

    test('starts light, toggles to dark and remembers the choice', async ({ pairingPage }) => {
      const html = pairingPage.page.locator('html')

      await expect(html).not.toHaveClass(/\bdark\b/)

      await pairingPage.page.getByRole('button', { name: 'Switch to dark mode' }).click()
      await expect(html).toHaveClass(/\bdark\b/)

      await pairingPage.page.reload()
      await expect(html).toHaveClass(/\bdark\b/)
      await expect(pairingPage.page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible()
    })
  })

  test.describe('with a dark system theme', () => {
    test.use({ colorScheme: 'dark' })

    test('follows the system preference by default', async ({ pairingPage }) => {
      await expect(pairingPage.page.locator('html')).toHaveClass(/\bdark\b/)
      await expect(pairingPage.themeToggle).toHaveAccessibleName('Switch to light mode')
    })
  })
})
