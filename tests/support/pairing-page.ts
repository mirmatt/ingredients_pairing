import { expect, type Locator, type Page } from '@playwright/test'

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Page object for the ingredient pairing app.
 * Every locator is based on roles and accessible names, the way a user perceives the page.
 *
 * The layout differs by screen size: on desktop everything is visible at once, while on mobile
 * one panel is shown at a time and the filters live in a sheet. Methods like `showPairings()`
 * and `openFilters()` take care of that, and do nothing on desktop.
 */
export class PairingPage {
  readonly page: Page
  readonly isMobile: boolean
  readonly cuisineSelect: Locator
  readonly ingredientsSection: Locator
  readonly pairingsSection: Locator
  readonly selectedList: Locator
  readonly searchInput: Locator
  readonly clearAllButton: Locator
  readonly themeToggle: Locator
  /** The sidebar on desktop, the filters sheet on mobile */
  readonly filtersContainer: Locator
  readonly sortSelect: Locator
  readonly resetFiltersButton: Locator
  /** Opens the filters sheet on mobile */
  readonly filtersButton: Locator

  constructor(page: Page, isMobile: boolean) {
    this.page = page
    this.isMobile = isMobile
    this.cuisineSelect = page.getByRole('combobox', { name: 'Cuisine' })
    this.ingredientsSection = page.getByRole('region', { name: / ingredients$/ })
    this.pairingsSection = page.getByRole('region', { name: /^(Pairings|Pairs well with)/ })
    this.selectedList = page.getByRole('list', { name: 'Selected ingredients' })
    this.searchInput = page.getByRole('searchbox', { name: 'Search ingredients' })
    this.clearAllButton = page.getByRole('button', { name: 'Clear all' })
    this.themeToggle = page.getByRole('button', { name: /^Switch to (dark|light) mode$/ })
    this.filtersContainer = isMobile
      ? page.getByRole('dialog', { name: 'Filters' })
      : page.getByRole('complementary', { name: 'Search and filters' })
    this.sortSelect = this.filtersContainer.getByRole('combobox', { name: 'Sort by' })
    this.resetFiltersButton = this.filtersContainer.getByRole('button', { name: 'Reset filters' })
    this.filtersButton = page.getByRole('button', { name: /^Filters/ })
  }

  async goto() {
    await this.page.goto('./')
  }

  /** A cuisine card on the welcome screen */
  cuisineCard(name: string) {
    return this.page.getByRole('button', { name: new RegExp(`^${escapeRegExp(name)}\\b`) })
  }

  /** Chooses a cuisine with the picker in the header, available on every screen */
  async selectCuisine(name: string) {
    await this.cuisineSelect.click()
    await this.page.getByRole('option', { name }).click()
    await expect(this.page.getByRole('listbox')).toBeHidden()
    await expect(this.cuisineSelect).toHaveText(new RegExp(escapeRegExp(name)))
  }

  /** The section of a taste family inside the ingredients or the pairings panel */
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

  /** Names of the chips in a container, in display order, without match counts */
  async chipNames(container: Locator) {
    const texts = await container.getByRole('region').getByRole('button').allTextContents()
    return texts.map((text) => text.replace(/\d+\/\d+.*$/, ''))
  }

  viewOption(name: 'Ingredients' | 'Pairings') {
    return this.page.getByRole('radiogroup', { name: 'View' }).getByRole('radio', { name: new RegExp(`^${name}`) })
  }

  async showIngredients() {
    if (this.isMobile) await this.viewOption('Ingredients').click()
  }

  async showPairings() {
    if (this.isMobile) await this.viewOption('Pairings').click()
  }

  async openFilters() {
    if (!this.isMobile) return
    await this.filtersButton.click()
    await expect(this.filtersContainer).toBeVisible()
  }

  async closeFilters() {
    if (!this.isMobile) return
    await this.page.keyboard.press('Escape')
    // The rest of the page is hidden from assistive technology while the sheet is open,
    // so the button is only found again once the sheet has fully closed
    await expect(this.filtersButton).toHaveAttribute('aria-expanded', 'false')
  }

  tasteFilter(taste: string) {
    return this.filtersContainer
      .getByRole('toolbar', { name: 'Filter by taste' })
      .getByRole('button', { name: new RegExp(`^${escapeRegExp(taste)}\\b`) })
  }

  /** Sorts the lists. Expects the filters to be open on mobile. */
  async sortBy(label: string) {
    await this.sortSelect.click()
    await this.page.getByRole('option', { name: label }).click()
    await expect(this.page.getByRole('listbox')).toBeHidden()
    await expect(this.sortSelect).toHaveText(label)
  }

  matchModeOption(label: 'Any selected' | 'All selected') {
    return this.page.getByRole('radiogroup', { name: 'Pairs with' }).getByRole('radio', { name: label })
  }
}
