import type { Locator, Page } from '@playwright/test'

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Page object for the ingredient pairing app.
 * Every locator is based on roles and accessible names, the way a user perceives the page.
 */
export class PairingPage {
  readonly page: Page
  readonly ingredientsSection: Locator
  readonly pairingsSection: Locator
  readonly selectedList: Locator
  readonly searchInput: Locator
  readonly sortSelect: Locator
  readonly resetFiltersButton: Locator
  readonly clearAllButton: Locator

  constructor(page: Page) {
    this.page = page
    this.ingredientsSection = page.getByRole('region', { name: / ingredients$/ })
    this.pairingsSection = page.getByRole('region', { name: /^(Pairings|Pairs well with)/ })
    this.selectedList = page.getByRole('list', { name: 'Selected ingredients' })
    this.searchInput = page.getByRole('searchbox', { name: 'Search ingredients' })
    this.sortSelect = page.getByRole('combobox', { name: 'Sort by' })
    this.resetFiltersButton = page.getByRole('button', { name: 'Reset filters' })
    this.clearAllButton = page.getByRole('button', { name: 'Clear all' })
  }

  async goto() {
    await this.page.goto('./')
  }

  cuisineOption(name: string) {
    return this.page.getByRole('radiogroup', { name: 'Cuisine' }).getByRole('radio', { name })
  }

  async selectCuisine(name: string) {
    await this.cuisineOption(name).click()
  }

  /** The card of a taste family inside the ingredients or the pairings section */
  tasteGroup(section: Locator, taste: string) {
    return section.getByRole('region', { name: taste, exact: true })
  }

  /** An ingredient chip. Its accessible name may end with "(pairs with X of Y)". */
  chip(container: Locator, ingredientName: string) {
    const name = new RegExp(`^${escapeRegExp(ingredientName)}( \\(pairs with \\d+ of \\d+\\))?$`)
    return container.getByRole('button', { name })
  }

  async toggleIngredient(container: Locator, ingredientName: string) {
    await this.chip(container, ingredientName).click()
  }

  tasteFilter(taste: string) {
    return this.page.getByRole('toolbar', { name: 'Filter by taste' }).getByRole('button', { name: taste })
  }

  matchModeOption(label: 'Any selected' | 'All selected') {
    return this.page.getByRole('radiogroup', { name: 'Pairs with' }).getByRole('radio', { name: label })
  }

  async sortBy(label: string) {
    await this.sortSelect.click()
    await this.page.getByRole('option', { name: label }).click()
  }

  /** Visible names of the chips in a container, in display order */
  async chipNames(container: Locator) {
    return container.getByRole('button').allTextContents()
  }
}
