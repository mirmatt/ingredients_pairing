import { FilterPanel } from '@/components/filter-panel'
import { IngredientsPanel } from '@/components/ingredients-panel'
import { PairingsPanel } from '@/components/pairings-panel'
import { SearchField } from '@/components/search-field'
import type { PairingExplorer } from '@/hooks/use-pairing-explorer'

interface DesktopExplorerProps {
  explorer: PairingExplorer
}

/** Three columns that scroll independently: filters, ingredients and pairings are always in view */
export function DesktopExplorer({ explorer }: DesktopExplorerProps) {
  return (
    <main className="grid min-h-0 flex-1 grid-cols-[16rem_minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)_minmax(0,1fr)]">
      <aside aria-label="Search and filters" className="grid content-start gap-6 overflow-y-auto border-r bg-card p-4">
        <SearchField value={explorer.filters.query} onChange={explorer.setQuery} />
        <FilterPanel explorer={explorer} />
      </aside>
      <IngredientsPanel explorer={explorer} className="border-r" />
      <PairingsPanel explorer={explorer} className="bg-muted/30" />
    </main>
  )
}
