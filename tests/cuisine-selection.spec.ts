import { expect, test } from './support/fixtures.ts'

test.describe('cuisine selection', () => {
  test('shows every cuisine on the welcome screen', async ({ pairingPage }) => {
    const { page } = pairingPage

    await expect(page).toHaveTitle('Ingredient Pairing')
    await expect(page.getByRole('heading', { name: 'Choose a cuisine' })).toBeVisible()
    for (const cuisine of ['Italian', 'French', 'Japanese', 'Chinese', 'Indian', 'Mexican', 'Thai']) {
      await expect(pairingPage.cuisineCard(cuisine)).toBeVisible()
    }
    await expect(pairingPage.ingredientsSection).toBeHidden()
  })

  test('choosing a cuisine card shows its ingredients grouped by taste', async ({ pairingPage }) => {
    const { ingredientsSection } = pairingPage

    await pairingPage.cuisineCard('Italian').click()

    await expect(pairingPage.cuisineSelect).toHaveText(/Italian/)
    await expect(ingredientsSection.getByRole('heading', { name: 'Italian ingredients' })).toBeVisible()

    const herbalGroup = pairingPage.tasteGroup(ingredientsSection, 'Herbal & aromatic')
    const sourGroup = pairingPage.tasteGroup(ingredientsSection, 'Sour & acidic')
    await expect(pairingPage.chip(herbalGroup, 'Basil')).toBeVisible()
    await expect(pairingPage.chip(sourGroup, 'Tomato')).toBeVisible()
    await expect(pairingPage.chip(sourGroup, 'Basil')).toBeHidden()
  })

  test('the header picker switches cuisine from anywhere', async ({ pairingPage }) => {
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
    await pairingPage.showPairings()
    await expect(pairingPage.selectedList).toContainText('Tomato')

    await pairingPage.selectCuisine('Japanese')
    await pairingPage.showPairings()

    await expect(pairingPage.selectedList).toBeHidden()
    await expect(pairingPage.pairingsSection).toContainText('Select an ingredient to see what pairs well with it.')
  })
})
