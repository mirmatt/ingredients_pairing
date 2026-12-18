import { readdirSync, readFileSync } from 'node:fs'

import { expect, test } from '@playwright/test'

/**
 * Integrity checks for the local JSON data. These run in Node only, without a browser.
 */

interface RawIngredient {
  name: string
  taste: string
}

interface RawCuisine {
  id: string
  name: string
  emoji: string
  region: string
  description: string
  pairings: Record<string, string[]>
}

const TASTE_FAMILIES = ['sweet', 'sour', 'salty', 'bitter', 'umami', 'spicy', 'aromatic', 'rich', 'fresh', 'earthy']
const DATA_DIR = new URL('../src/data/', import.meta.url)
const CUISINES_DIR = new URL('cuisines/', DATA_DIR)

function readJson(url: URL): unknown {
  return JSON.parse(readFileSync(url, 'utf8'))
}

const ingredients = readJson(new URL('ingredients.json', DATA_DIR)) as Record<string, RawIngredient>
const cuisineFiles = readdirSync(CUISINES_DIR).filter((file) => file.endsWith('.json'))

test('every ingredient has a name and a known taste family', () => {
  for (const [id, ingredient] of Object.entries(ingredients)) {
    expect(ingredient.name, `name of "${id}"`).not.toBe('')
    expect(TASTE_FAMILIES, `taste of "${id}"`).toContain(ingredient.taste)
  }
})

test('there are at least ten cuisines', () => {
  expect(cuisineFiles.length).toBeGreaterThanOrEqual(10)
})

for (const file of cuisineFiles) {
  test.describe(file, () => {
    const cuisine = readJson(new URL(file, CUISINES_DIR)) as RawCuisine
    const referencedIds = new Set(Object.entries(cuisine.pairings).flat(2))

    test('has an id matching its file name and complete metadata', () => {
      expect(`${cuisine.id}.json`).toBe(file)
      expect(cuisine.name).not.toBe('')
      expect(cuisine.emoji).not.toBe('')
      expect(cuisine.region).not.toBe('')
      expect(cuisine.description).not.toBe('')
    })

    test('only references known ingredients', () => {
      const unknownIds = [...referencedIds].filter((id) => !(id in ingredients))
      expect(unknownIds).toEqual([])
    })

    test('has a meaningful number of ingredients', () => {
      expect(referencedIds.size).toBeGreaterThanOrEqual(25)
    })

    test('never pairs an ingredient with itself', () => {
      for (const [id, partners] of Object.entries(cuisine.pairings)) {
        expect(partners, `pairings of "${id}"`).not.toContain(id)
      }
    })
  })
}
