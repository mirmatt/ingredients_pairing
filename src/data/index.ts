import { isTasteFamily } from '@/lib/tastes'
import type { Cuisine, Ingredient } from '@/lib/types'

import ingredientsJson from './ingredients.json'

/** Shape of an entry in `ingredients.json` */
interface RawIngredient {
  name: string
  taste: string
}

/** Shape of a file in `cuisines/` */
interface RawCuisine {
  id: string
  name: string
  emoji: string
  region: string
  description: string
  /**
   * Ingredient id -> ids it pairs well with.
   * Pairings only need to be written once: they are made symmetric when loaded.
   */
  pairings: Record<string, string[]>
}

function loadIngredients(raw: Record<string, RawIngredient>): ReadonlyMap<string, Ingredient> {
  const ingredients = new Map<string, Ingredient>()

  for (const [id, { name, taste }] of Object.entries(raw)) {
    if (!isTasteFamily(taste)) {
      throw new Error(`Ingredient "${id}" has an unknown taste family "${taste}"`)
    }
    ingredients.set(id, { id, name, taste })
  }

  return ingredients
}

function loadCuisine(raw: RawCuisine, ingredients: ReadonlyMap<string, Ingredient>): Cuisine {
  const pairings = new Map<string, Set<string>>()

  const addPairing = (from: string, to: string) => {
    if (!ingredients.has(from)) {
      throw new Error(`Cuisine "${raw.id}" references unknown ingredient "${from}"`)
    }
    const partners = pairings.get(from) ?? new Set<string>()
    partners.add(to)
    pairings.set(from, partners)
  }

  for (const [ingredientId, partnerIds] of Object.entries(raw.pairings)) {
    for (const partnerId of partnerIds) {
      addPairing(ingredientId, partnerId)
      addPairing(partnerId, ingredientId)
    }
  }

  return {
    id: raw.id,
    name: raw.name,
    emoji: raw.emoji,
    region: raw.region,
    description: raw.description,
    ingredientIds: [...pairings.keys()],
    pairings,
  }
}

const cuisineFiles = import.meta.glob<RawCuisine>('./cuisines/*.json', {
  eager: true,
  import: 'default',
})

export const INGREDIENTS = loadIngredients(ingredientsJson)

export const CUISINES: readonly Cuisine[] = Object.values(cuisineFiles)
  .map((raw) => loadCuisine(raw, INGREDIENTS))
  .sort((a, b) => a.name.localeCompare(b.name))

export function getCuisine(id: string): Cuisine | undefined {
  return CUISINES.find((cuisine) => cuisine.id === id)
}

export function getIngredient(id: string): Ingredient {
  const ingredient = INGREDIENTS.get(id)
  if (!ingredient) {
    throw new Error(`Unknown ingredient "${id}"`)
  }
  return ingredient
}
