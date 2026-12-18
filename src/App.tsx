import { CuisinePicker } from '@/components/cuisine-picker'
import { IngredientToolbar } from '@/components/ingredient-toolbar'
import { SelectedIngredients } from '@/components/selected-ingredients'
import { TasteGroupList } from '@/components/taste-group-list'
import { CUISINES } from '@/data'
import { usePairingExplorer } from '@/hooks/use-pairing-explorer'
import type { Ingredient, MatchMode } from '@/lib/types'

/** "Tomato, Basil or Garlic" in `any` mode, "Tomato, Basil and Garlic" in `all` mode */
function formatIngredientList(ingredients: readonly Ingredient[], matchMode: MatchMode) {
  const formatter = new Intl.ListFormat('en', { type: matchMode === 'all' ? 'conjunction' : 'disjunction' })
  return formatter.format(ingredients.map((ingredient) => ingredient.name))
}

function getPairingsEmptyMessage(selectedCount: number, matchMode: MatchMode) {
  if (selectedCount === 0) {
    return 'Select an ingredient to see what pairs well with it.'
  }
  if (selectedCount > 1 && matchMode === 'all') {
    return 'No ingredient pairs with all of the selected ones. Try "Any selected" or adjust the filters.'
  }
  return 'No pairings match the current filters.'
}

export default function App() {
  const explorer = usePairingExplorer()
  const { cuisine, selectedIds, selectedIngredients, matchMode } = explorer
  const hasSelection = selectedIds.length > 0

  return (
    <div className="flex min-h-svh flex-col bg-muted/40">
      <header className="border-b bg-background">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-2xl font-semibold tracking-tight">Ingredient Pairing</h1>
          <p className="text-muted-foreground">
            Discover which ingredients go well together in the world&apos;s major cuisines.
          </p>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 content-start gap-6 px-4 py-6">
        <section aria-labelledby="cuisine-heading" className="grid gap-3">
          <h2 id="cuisine-heading" className="text-lg font-medium">Choose a cuisine</h2>
          <CuisinePicker cuisines={CUISINES} selectedId={cuisine?.id} onSelect={explorer.selectCuisine} />
          {cuisine && (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{cuisine.region}</span>
              {' · '}
              {cuisine.description}
            </p>
          )}
        </section>

        {cuisine && (
          <>
            <IngredientToolbar
              query={explorer.filters.query}
              onQueryChange={explorer.setQuery}
              tastes={explorer.filters.tastes}
              onTastesChange={explorer.setTastes}
              sortKey={explorer.sortKey}
              onSortKeyChange={explorer.setSortKey}
              showMatchMode={selectedIds.length > 1}
              matchMode={matchMode}
              onMatchModeChange={explorer.setMatchMode}
              canReset={explorer.hasActiveFilters}
              onReset={explorer.resetFilters}
            />

            <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-2 border-y bg-background/95 px-4 py-3 backdrop-blur">
              <SelectedIngredients
                ingredients={selectedIngredients}
                onRemove={explorer.toggleIngredient}
                onClear={explorer.clearSelection}
              />
              {hasSelection && (
                <a href="#pairings" className="text-sm font-medium underline underline-offset-4 lg:hidden">
                  See pairings
                </a>
              )}
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-2">
              <section aria-labelledby="ingredients-heading" className="grid gap-3">
                <h2 id="ingredients-heading" className="text-lg font-medium">
                  {cuisine.name}
                  {' '}
                  ingredients
                </h2>
                <TasteGroupList
                  groups={explorer.ingredientGroups}
                  selectedIds={selectedIds}
                  onToggle={explorer.toggleIngredient}
                  emptyMessage="No ingredients match the current filters."
                />
              </section>

              <section id="pairings" aria-labelledby="pairings-heading" className="grid scroll-mt-20 gap-3">
                <h2 id="pairings-heading" className="text-lg font-medium">
                  {hasSelection
                    ? `Pairs well with ${formatIngredientList(selectedIngredients, matchMode)}`
                    : 'Pairings'}
                </h2>
                <TasteGroupList
                  groups={explorer.pairingGroups}
                  selectedIds={selectedIds}
                  onToggle={explorer.toggleIngredient}
                  emptyMessage={getPairingsEmptyMessage(selectedIds.length, matchMode)}
                  selectedCount={selectedIds.length}
                />
              </section>
            </div>
          </>
        )}
      </main>

      <footer className="border-t bg-background">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-muted-foreground">
          Pairings are curated from traditional dishes and stored locally. No data leaves your browser.
        </p>
      </footer>
    </div>
  )
}
