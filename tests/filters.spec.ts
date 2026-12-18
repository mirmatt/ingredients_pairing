import { expect, test } from './support/fixtures.ts'

test.describe('filtering and sorting', () => {
  test.beforeEach(async ({ pairingPage }) => {
    await pairingPage.selectCuisine('Italian')
  })

  test('filters ingredients by name', async ({ pairingPage }) => {
    const { ingredientsSection, searchInput } = pairingPage

    await searchInput.fill('pep')

    await expect(pairingPage.chip(ingredientsSection, 'Black pepper')).toBeVisible()
    await expect(pairingPage.chip(ingredientsSection, 'Basil')).toBeHidden()

    await searchInput.fill('no such ingredient')
    await expect(ingredientsSection).toContainText('No ingredients match the current filters.')
  })

  test('the name filter also applies to the pairing results', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.searchInput.fill('ba')

    await expect(pairingPage.chip(pairingsSection, 'Basil')).toBeVisible()
    await expect(pairingPage.chip(pairingsSection, 'Balsamic vinegar')).toBeVisible()
    await expect(pairingPage.chip(pairingsSection, 'Garlic')).toBeHidden()
  })

  test('filters ingredients by taste family', async ({ pairingPage }) => {
    const { ingredientsSection } = pairingPage
    const tasteGroups = ingredientsSection.getByRole('region')

    await pairingPage.tasteFilter('Sweet').click()
    await pairingPage.tasteFilter('Salty').click()

    await expect(pairingPage.tasteFilter('Sweet')).toHaveAttribute('aria-pressed', 'true')
    await expect(tasteGroups.getByRole('heading')).toHaveText(['Sweet', 'Salty'])

    await pairingPage.tasteFilter('Sweet').click()
    await expect(tasteGroups.getByRole('heading')).toHaveText(['Salty'])
  })

  test('resets every filter at once', async ({ pairingPage }) => {
    const { ingredientsSection, resetFiltersButton } = pairingPage

    await expect(resetFiltersButton).toBeDisabled()

    await pairingPage.searchInput.fill('o')
    await pairingPage.tasteFilter('Bitter').click()
    await pairingPage.sortBy('Name (Z–A)')
    await resetFiltersButton.click()

    await expect(pairingPage.searchInput).toHaveValue('')
    await expect(pairingPage.tasteFilter('Bitter')).toHaveAttribute('aria-pressed', 'false')
    await expect(pairingPage.sortSelect).toHaveText('Best match')
    await expect(pairingPage.chip(ingredientsSection, 'Basil')).toBeVisible()
    await expect(resetFiltersButton).toBeDisabled()
  })

  test('sorts ingredients by name within each taste group', async ({ pairingPage }) => {
    const herbalGroup = pairingPage.tasteGroup(pairingPage.ingredientsSection, 'Herbal & aromatic')

    await pairingPage.sortBy('Name (A–Z)')
    const ascending = await pairingPage.chipNames(herbalGroup)
    expect(ascending).toEqual([...ascending].sort((a, b) => a.localeCompare(b)))

    await pairingPage.sortBy('Name (Z–A)')
    expect(await pairingPage.chipNames(herbalGroup)).toEqual([...ascending].reverse())
  })

  test('"Best match" lists the pairings shared by most selections first', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.toggleIngredient(ingredientsSection, 'Basil')

    const herbalPairings = pairingPage.tasteGroup(pairingsSection, 'Herbal & aromatic')
    await expect(herbalPairings.getByRole('button').first()).toHaveAccessibleName('Garlic (pairs with 2 of 2)')
  })
})
