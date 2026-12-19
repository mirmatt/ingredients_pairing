import { useState } from 'react'

import { FiltersSheet } from '@/components/filters-sheet'
import { IngredientsPanel } from '@/components/ingredients-panel'
import { PairingsPanel } from '@/components/pairings-panel'
import { SearchField } from '@/components/search-field'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { PairingExplorer } from '@/hooks/use-pairing-explorer'

type MobileView = 'ingredients' | 'pairings'

interface MobileExplorerProps {
  explorer: PairingExplorer
}

/**
 * One panel at a time, with search always on top
 * and a bottom bar, within thumb reach, to switch between ingredients and pairings.
 */
export function MobileExplorer({ explorer }: MobileExplorerProps) {
  const [view, setView] = useState<MobileView>('ingredients')
  const hasSelection = explorer.selectedIds.length > 0

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 gap-2 border-b bg-card p-3">
        <SearchField value={explorer.filters.query} onChange={explorer.setQuery} className="flex-1" />
        <FiltersSheet explorer={explorer} />
      </div>

      <main className="flex min-h-0 flex-1 flex-col">
        {view === 'ingredients'
          ? <IngredientsPanel explorer={explorer} className="flex-1" />
          : <PairingsPanel explorer={explorer} className="flex-1" />}
      </main>

      <nav aria-label="Switch view" className="shrink-0 border-t bg-card p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <ToggleGroup
          type="single"
          spacing={2}
          aria-label="View"
          value={view}
          onValueChange={(value) => {
            if (value === 'ingredients' || value === 'pairings') setView(value)
          }}
          className="w-full"
        >
          <ViewOption value="ingredients" label="Ingredients" count={explorer.ingredientCount} />
          <ViewOption value="pairings" label="Pairings" count={hasSelection ? explorer.pairingCount : undefined} />
        </ToggleGroup>
      </nav>
    </div>
  )
}

interface ViewOptionProps {
  value: MobileView
  label: string
  count: number | undefined
}

function ViewOption({ value, label, count }: ViewOptionProps) {
  return (
    <ToggleGroupItem
      value={value}
      className="h-11 flex-1 rounded-xl text-base data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
    >
      {label}
      {count !== undefined && (
        <span className="rounded-full bg-background/25 px-2 text-xs font-semibold tabular-nums">{count}</span>
      )}
    </ToggleGroupItem>
  )
}
