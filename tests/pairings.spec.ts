import { expect, test } from './support/fixtures.ts'

test.describe('pairings', () => {
  test.beforeEach(async ({ pairingPage }) => {
    await pairingPage.selectCuisine('Italian')
  })

  test('asks for an ingredient before showing pairings', async ({ pairingPage }) => {
    await expect(pairingPage.pairingsSection).toContainText('Select an ingredient to see what pairs well with it.')
  })

  test('shows what pairs with the selected ingredient, grouped by taste', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')

    await expect(pairingPage.chip(ingredientsSection, 'Tomato')).toHaveAttribute('aria-pressed', 'true')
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
    await expect(pairingPage.chip(pairingsSection, 'Rosemary')).toBeVisible()

    await pairingPage.selectCuisine('Chinese')
    await pairingPage.toggleIngredient(ingredientsSection, 'Garlic')
    await expect(pairingPage.chip(pairingsSection, 'Bok choy')).toBeVisible()
    await expect(pairingPage.chip(pairingsSection, 'Rosemary')).toBeHidden()
  })

  test('selects multiple ingredients, also from the pairing results', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.toggleIngredient(pairingsSection, 'Basil')

    await expect(pairingPage.selectedList.getByRole('listitem')).toHaveText(['Tomato', 'Basil'])
    await expect(pairingsSection.getByRole('heading', { name: 'Pairs well with Tomato or Basil' })).toBeVisible()
    await expect(pairingsSection.getByRole('button', { name: 'Garlic (pairs with 2 of 2)' })).toBeVisible()
    await expect(pairingsSection.getByRole('button', { name: 'Capers (pairs with 1 of 2)' })).toBeVisible()
  })

  test('"All selected" keeps only ingredients that pair with every selection', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.toggleIngredient(ingredientsSection, 'Basil')
    await pairingPage.matchModeOption('All selected').click()

    await expect(pairingsSection.getByRole('heading', { name: 'Pairs well with Tomato and Basil' })).toBeVisible()
    const suggestions = await pairingsSection.getByRole('button').allTextContents()
    expect(suggestions.map((text) => text.replace(/\d+\/\d+.*$/, '')).sort()).toEqual(
      ['Eggplant', 'Garlic', 'Mozzarella', 'Olive oil', 'Parmesan'],
    )

    await pairingPage.matchModeOption('Any selected').click()
    await expect(pairingPage.chip(pairingsSection, 'Capers')).toBeVisible()
  })

  test('explains when no ingredient pairs with all selections', async ({ pairingPage }) => {
    const { ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Coffee')
    await pairingPage.toggleIngredient(ingredientsSection, 'Anchovy')
    await pairingPage.matchModeOption('All selected').click()

    await expect(pairingsSection).toContainText('No ingredient pairs with all of the selected ones.')
  })

  test('removes selected ingredients one at a time or all at once', async ({ pairingPage }) => {
    const { page, ingredientsSection, selectedList } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await pairingPage.toggleIngredient(ingredientsSection, 'Basil')
    await pairingPage.toggleIngredient(ingredientsSection, 'Garlic')

    await page.getByRole('button', { name: 'Remove Basil' }).click()
    await expect(selectedList.getByRole('listitem')).toHaveText(['Tomato', 'Garlic'])

    // Clicking a selected chip again deselects it
    await pairingPage.toggleIngredient(ingredientsSection, 'Garlic')
    await expect(selectedList.getByRole('listitem')).toHaveText(['Tomato'])

    await pairingPage.clearAllButton.click()
    await expect(selectedList).toBeHidden()
  })

  test('links to the pairings on small screens', async ({ pairingPage, isMobile }) => {
    test.skip(!isMobile, 'The shortcut link is only shown on small screens')
    const { page, ingredientsSection, pairingsSection } = pairingPage

    await pairingPage.toggleIngredient(ingredientsSection, 'Tomato')
    await page.getByRole('link', { name: 'See pairings' }).click()

    await expect(pairingsSection.getByRole('heading', { name: 'Pairs well with Tomato' })).toBeInViewport()
  })
})
