import { expect, test } from './support/fixtures.ts'

test.describe('pairings', () => {
  test.beforeEach(async ({ pairingPage }) => {
    await pairingPage.selectCuisine('Italian')
  })

  test('asks for an ingredient before showing pairings', async ({ pairingPage }) => {
    await pairingPage.showPairings()
    await expect(pairingPage.pairingsSection).toContainText('Select an ingredient to see what pairs well with it.')
  })

  test('shows what pairs with the selected ingredient, grouped by taste', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await expect(pairingPage.chip(ingredientsSection, 'Tomato')).toHaveAttribute('aria-pressed', 'true')

    await pairingPage.showPairings()
    await expect(pairingsSection.getByRole('heading', { name: 'Pairs well with Tomato' })).toBeVisible()
    await expect(pairingPage.chip(pairingPage.tasteGroup(pairingsSection, 'Herbal & aromatic'), 'Basil')).toBeVisible()
    await expect(pairingPage.chip(pairingPage.tasteGroup(pairingsSection, 'Rich & creamy'), 'Mozzarella')).toBeVisible()
    // The selected ingredient is not suggested back, and unrelated ones are not suggested
    await expect(pairingPage.chip(pairingsSection, 'Tomato')).toBeHidden()
    await expect(pairingPage.chip(pairingsSection, 'Coffee')).toBeHidden()
  })

  test('pairings depend on the chosen cuisine', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Garlic')
    await pairingPage.showPairings()
    await expect(pairingPage.chip(pairingsSection, 'Rosemary')).toBeVisible()

    await pairingPage.selectCuisine('Chinese')
    await pairingPage.showIngredients()
    await pairingPage.toggleIngredient(ingredientsSection, 'Garlic')
    await pairingPage.showPairings()
    await expect(pairingPage.chip(pairingsSection, 'Bok choy')).toBeVisible()
    await expect(pairingPage.chip(pairingsSection, 'Rosemary')).toBeHidden()
  })

  test('selects multiple ingredients, also from the pairing results', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.showPairings()
    await pairingPage.toggleIngredient(pairingsSection, 'Basil')

    await expect(pairingPage.selectedList.getByRole('listitem')).toHaveText(['Tomato', 'Basil'])
    await expect(pairingsSection.getByRole('heading', { name: 'Pairs well with Tomato or Basil' })).toBeVisible()
    await expect(pairingsSection.getByRole('button', { name: 'Garlic (pairs with 2 of 2)' })).toBeVisible()
    await expect(pairingsSection.getByRole('button', { name: 'Capers (pairs with 1 of 2)' })).toBeVisible()
  })

  test('"All" keeps only ingredients that pair with every selection', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.toggleIngredient(ingredientsSection, 'Basil')
    await pairingPage.showPairings()
    await pairingPage.matchModeOption('All selected').click()

    await expect(pairingsSection.getByRole('heading', { name: 'Pairs well with Tomato and Basil' })).toBeVisible()
    expect((await pairingPage.chipNames(pairingsSection)).sort()).toEqual(
      ['Eggplant', 'Garlic', 'Mozzarella', 'Olive oil', 'Parmesan'],
    )

    await pairingPage.matchModeOption('Any selected').click()
    await expect(pairingPage.chip(pairingsSection, 'Capers')).toBeVisible()
  })

  test('explains when no ingredient pairs with all selections', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Coffee')
    await pairingPage.toggleIngredient(ingredientsSection, 'Anchovy')
    await pairingPage.showPairings()
    await pairingPage.matchModeOption('All selected').click()

    await expect(pairingsSection).toContainText('No ingredient pairs with all of the selected ones.')
  })

  test('removes selected ingredients one at a time or all at once', async ({ pairingPage }) => {
    const { page, ingredientsSection, selectedList } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.toggleIngredient(ingredientsSection, 'Basil')
    await pairingPage.toggleIngredient(ingredientsSection, 'Garlic')

    await pairingPage.showPairings()
    await page.getByRole('button', { name: 'Remove Basil' }).click()
    await expect(selectedList.getByRole('listitem')).toHaveText(['Tomato', 'Garlic'])

    // Clicking a selected chip again deselects it
    await pairingPage.showIngredients()
    await pairingPage.toggleIngredient(ingredientsSection, 'Garlic')
    await pairingPage.showPairings()
    await expect(selectedList.getByRole('listitem')).toHaveText(['Tomato'])

    await pairingPage.clearAllButton.click()
    await expect(selectedList).toBeHidden()
  })

  test('shows ingredients and pairings side by side on desktop', async ({ pairingPage, isMobile }) => {
    test.skip(isMobile, 'Small screens show one panel at a time')

    await pairingPage.toggleIngredient(pairingPage.ingredientsSection, 'Tomato')

    await expect(pairingPage.ingredientsSection).toBeInViewport()
    await expect(pairingPage.pairingsSection).toBeInViewport()
    await expect(pairingPage.searchInput).toBeInViewport()
  })

  test('switches between ingredients and pairings with the bottom bar on mobile', async ({ pairingPage, isMobile }) => {
    test.skip(!isMobile, 'The bottom bar is only shown on small screens')

    await expect(pairingPage.viewOption('Ingredients')).toBeChecked()
    await pairingPage.toggleIngredient(pairingPage.ingredientsSection, 'Tomato')
    await expect(pairingPage.viewOption('Pairings')).toHaveAccessibleName(/^Pairings \d+$/)

    await pairingPage.showPairings()

    await expect(pairingPage.pairingsSection.getByRole('heading', { name: 'Pairs well with Tomato' })).toBeVisible()
    await expect(pairingPage.ingredientsSection).toBeHidden()
  })
})
