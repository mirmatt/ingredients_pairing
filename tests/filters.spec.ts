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
    await pairingPage.showPairings()

    await expect(pairingPage.chip(pairingsSection, 'Basil')).toBeVisible()
    await expect(pairingPage.chip(pairingsSection, 'Balsamic vinegar')).toBeVisible()
    await expect(pairingPage.chip(pairingsSection, 'Garlic')).toBeHidden()
  })

  test('pressing "/" focuses the search', async ({ pairingPage, isMobile }) => {
    test.skip(isMobile, 'Keyboard shortcuts are for desktop')
    // After choosing a cuisine, focus returns to the picker: wait for it before using the shortcut
    await expect(pairingPage.cuisineSelect).toBeFocused()

    await pairingPage.page.keyboard.press('/')

    await expect(pairingPage.searchInput).toBeFocused()
    await expect(pairingPage.searchInput).toHaveValue('')
  })

  test('filters ingredients by taste family', async ({ pairingPage }) => {
    const tasteHeadings = pairingPage.ingredientsSection.getByRole('region').getByRole('heading')

    await pairingPage.openFilters()
    await pairingPage.tasteFilter('Sweet').click()
    await pairingPage.tasteFilter('Salty').click()
    await expect(pairingPage.tasteFilter('Sweet')).toHaveAttribute('aria-pressed', 'true')
    await pairingPage.closeFilters()

    await expect(tasteHeadings).toHaveText(['Sweet', 'Salty'])

    await pairingPage.openFilters()
    await pairingPage.tasteFilter('Sweet').click()
    await pairingPage.closeFilters()
    await expect(tasteHeadings).toHaveText(['Salty'])
  })

  test('the filters button shows how many filters are active on mobile', async ({ pairingPage, isMobile }) => {
    test.skip(!isMobile, 'Filters are always visible on desktop')
    const { filtersButton } = pairingPage

    await expect(filtersButton).toHaveAccessibleName('Filters')

    await pairingPage.openFilters()
    await pairingPage.tasteFilter('Bitter').click()
    await pairingPage.closeFilters()

    await expect(filtersButton).toHaveAccessibleName('Filters 1 active')
  })

  test('resets every filter at once', async ({ pairingPage }) => {
    const { ingredientsSection, resetFiltersButton } = pairingPage

    await pairingPage.openFilters()
    await expect(resetFiltersButton).toBeDisabled()
    await pairingPage.closeFilters()

    await pairingPage.searchInput.fill('o')
    await pairingPage.openFilters()
    await pairingPage.tasteFilter('Bitter').click()
    await pairingPage.sortBy('Name (Z–A)')
    await resetFiltersButton.click()

    await expect(pairingPage.tasteFilter('Bitter')).toHaveAttribute('aria-pressed', 'false')
    await expect(pairingPage.sortSelect).toHaveText('Best match')
    await expect(resetFiltersButton).toBeDisabled()

    await pairingPage.closeFilters()
    await expect(pairingPage.searchInput).toHaveValue('')
    await expect(pairingPage.chip(ingredientsSection, 'Basil')).toBeVisible()
  })

  test('sorts ingredients by name within each taste group', async ({ pairingPage }) => {
    const herbalGroup = pairingPage.tasteGroup(pairingPage.ingredientsSection, 'Herbal & aromatic')

    await pairingPage.openFilters()
    await pairingPage.sortBy('Name (A–Z)')
    await pairingPage.closeFilters()
    const ascending = await herbalGroup.getByRole('button').allTextContents()
    expect(ascending).toEqual([...ascending].sort((a, b) => a.localeCompare(b)))

    await pairingPage.openFilters()
    await pairingPage.sortBy('Name (Z–A)')
    await pairingPage.closeFilters()
    await expect(herbalGroup.getByRole('button')).toHaveText([...ascending].reverse())
  })

  test('"Best match" lists the pairings shared by most selections first', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.toggleIngredient(ingredientsSection, 'Basil')
    await pairingPage.showPairings()

    const herbalPairings = pairingPage.tasteGroup(pairingsSection, 'Herbal & aromatic')
    await expect(herbalPairings.getByRole('button').first()).toHaveAccessibleName('Garlic (pairs with 2 of 2)')
  })
})
