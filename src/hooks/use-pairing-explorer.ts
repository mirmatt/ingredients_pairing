import { useMemo, useState } from 'react'

import { getCuisine, getIngredient } from '@/data'
import {
  filterIngredients,
  getCuisineIngredients,
  getPairingSuggestions,
  groupByTaste,
  sortIngredients,
  type IngredientFilters,
} from '@/lib/pairings'
import type { TasteFamily } from '@/lib/tastes'
import type { MatchMode, SortKey } from '@/lib/types'

const DEFAULT_FILTERS: IngredientFilters = { query: '', tastes: [] }
const DEFAULT_SORT_KEY: SortKey = 'best-match'

/**
 * All the state of the pairing explorer, plus the lists derived from it.
 * Derived data is computed during render, never synced through effects.
 */
export function usePairingExplorer() {
  const [cuisineId, setCuisineId] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [filters, setFilters] = useState<IngredientFilters>(DEFAULT_FILTERS)
  const [sortKey, setSortKey] = useState<SortKey>(DEFAULT_SORT_KEY)
  const [matchMode, setMatchMode] = useState<MatchMode>('any')

  const cuisine = cuisineId ? getCuisine(cuisineId) : undefined

  const ingredientGroups = useMemo(() => {
    if (!cuisine) return []
    const entries = filterIngredients(getCuisineIngredients(cuisine), filters)
    return groupByTaste(sortIngredients(entries, sortKey))
  }, [cuisine, filters, sortKey])

  const pairingGroups = useMemo(() => {
    if (!cuisine) return []
    const entries = filterIngredients(getPairingSuggestions(cuisine, selectedIds, matchMode), filters)
    return groupByTaste(sortIngredients(entries, sortKey))
  }, [cuisine, selectedIds, matchMode, filters, sortKey])

  const selectedIngredients = selectedIds.map(getIngredient)

  const hasActiveFilters = filters.query !== '' || filters.tastes.length > 0 || sortKey !== DEFAULT_SORT_KEY

  function selectCuisine(id: string) {
    if (id === cuisineId) return
    setCuisineId(id)
    // The previous selection may not exist in the new cuisine
    setSelectedIds([])
  }

  function toggleIngredient(id: string) {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((selectedId) => selectedId !== id)
      }
      return [...current, id]
    })
  }

  function clearSelection() {
    setSelectedIds([])
  }

  function setQuery(query: string) {
    setFilters((current) => ({ ...current, query }))
  }

  function setTastes(tastes: TasteFamily[]) {
    setFilters((current) => ({ ...current, tastes }))
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS)
    setSortKey(DEFAULT_SORT_KEY)
  }

  return {
    cuisine,
    selectedIds,
    selectedIngredients,
    ingredientGroups,
    pairingGroups,
    filters,
    sortKey,
    matchMode,
    hasActiveFilters,
    selectCuisine,
    toggleIngredient,
    clearSelection,
    setQuery,
    setTastes,
    setSortKey,
    setMatchMode,
    resetFilters,
  }
}
