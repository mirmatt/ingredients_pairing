import type { TasteFamily } from './tastes'

export interface Ingredient {
  id: string
  name: string
  taste: TasteFamily
}

export interface Cuisine {
  id: string
  name: string
  emoji: string
  region: string
  description: string
  /** Ids of every ingredient commonly used in this cuisine */
  ingredientIds: readonly string[]
  /** Symmetric pairing graph: ingredient id -> ids of the ingredients it pairs well with */
  pairings: ReadonlyMap<string, ReadonlySet<string>>
}

/** An ingredient as shown in a list, with the numbers used for sorting */
export interface IngredientEntry {
  ingredient: Ingredient
  /** How many ingredients it pairs with in the current cuisine */
  pairingCount: number
  /** How many of the selected ingredients it pairs with (0 when nothing is selected) */
  matchCount: number
}

export interface TasteGroup {
  taste: TasteFamily
  entries: IngredientEntry[]
}

/** `any`: pairs with at least one selected ingredient. `all`: pairs with every selected ingredient. */
export type MatchMode = 'any' | 'all'

export type SortKey = 'best-match' | 'most-pairings' | 'name-asc' | 'name-desc'
