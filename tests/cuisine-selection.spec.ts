import { expect, test } from './support/fixtures.ts'

test.describe('cuisine selection', () => {
  test('lists the major cuisines and waits for a choice', async ({ pairingPage }) => {
    const { page } = pairingPage

    await expect(page).toHaveTitle('Ingredient Pairing')
    for (const cuisine of ['Italian', 'French', 'Japanese', 'Chinese', 'Indian', 'Mexican', 'Thai']) {
      await expect(pairingPage.cuisineOption(cuisine)).toBeVisible()
    }
    await expect(pairingPage.ingredientsSection).toBeHidden()
    await expect(pairingPage.pairingsSection).toBeHidden()
  })

  test('shows the ingredients of the chosen cuisine grouped by taste', async ({ pairingPage }) => {
    const { ingredientsSection } = pairingPage

    await pairingPage.selectCuisine('Italian')

    await expect(pairingPage.cuisineOption('Italian')).toBeChecked()
    await expect(ingredientsSection.getByRole('heading', { name: 'Italian ingredients' })).toBeVisible()

    const herbalGroup = pairingPage.tasteGroup(ingredientsSection, 'Herbal & aromatic')
    const sourGroup = pairingPage.tasteGroup(ingredientsSection, 'Sour & acidic')
    await expect(pairingPage.chip(herbalGroup, 'Basil')).toBeVisible()
    await expect(pairingPage.chip(sourGroup, 'Tomato')).toBeVisible()
    await expect(pairingPage.chip(sourGroup, 'Basil')).toBeHidden()
  })

  test('shows different ingredients for different cuisines', async ({ pairingPage }) => {
    const { ingredientsSection } = pairingPage

    await pairingPage.selectCuisine('Japanese')
    await expect(pairingPage.chip(ingredientsSection, 'Miso')).toBeVisible()
    await expect(pairingPage.chip(ingredientsSection, 'Mozzarella')).toBeHidden()

    await pairingPage.selectCuisine('Italian')
    await expect(pairingPage.chip(ingredientsSection, 'Mozzarella')).toBeVisible()
    await expect(pairingPage.chip(ingredientsSection, 'Miso')).toBeHidden()
  })

  test('switching cuisine clears the selected ingredients', async ({ pairingPage }) => {
    await pairingPage.selectCuisine('Italian')
    await pairingPage.toggleIngredient(pairingPage.ingredientsSection, 'Tomato')
    await expect(pairingPage.selectedList).toContainText('Tomato')

    await pairingPage.selectCuisine('Japanese')

    await expect(pairingPage.selectedList).toBeHidden()
    await expect(pairingPage.page.getByText('Pick one or more ingredients')).toBeVisible()
  })
})
