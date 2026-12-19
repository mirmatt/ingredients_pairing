import { FilterXIcon, SparklesIcon } from 'lucide-react'

import { MatchModeToggle } from '@/components/match-mode-toggle'
import { EmptyState, Panel } from '@/components/panel'
import { SelectedTray } from '@/components/selected-tray'
import { TasteGroupList } from '@/components/taste-group-list'
import { Badge } from '@/components/ui/badge'
import type { PairingExplorer } from '@/hooks/use-pairing-explorer'
import type { Ingredient, MatchMode } from '@/lib/types'

/** "Tomato, Basil or Garlic" in `any` mode, "Tomato, Basil and Garlic" in `all` mode */
function formatIngredientList(ingredients: readonly Ingredient[], matchMode: MatchMode) {
  const formatter = new Intl.ListFormat('en', { type: matchMode === 'all' ? 'conjunction' : 'disjunction' })
  return formatter.format(ingredients.map((ingredient) => ingredient.name))
}

interface PairingsPanelProps {
  explorer: PairingExplorer
  className?: string
}

/** What pairs well with the selected ingredients, grouped by taste */
export function PairingsPanel({ explorer, className }: PairingsPanelProps) {
  const { selectedIngredients, matchMode } = explorer
  const selectedCount = selectedIngredients.length
  const hasSelection = selectedCount > 0

  return (
    <Panel
      title={hasSelection ? `Pairs well with ${formatIngredientList(selectedIngredients, matchMode)}` : 'Pairings'}
      titleAside={hasSelection && <Badge variant="secondary" className="tabular-nums">{explorer.pairingCount}</Badge>}
      actions={selectedCount > 1 && <MatchModeToggle value={matchMode} onChange={explorer.setMatchMode} />}
      headerContent={(
        <SelectedTray
          ingredients={selectedIngredients}
          onRemove={explorer.toggleIngredient}
          onClear={explorer.clearSelection}
        />
      )}
      className={className}
    >
      <TasteGroupList
        groups={explorer.pairingGroups}
        selectedIds={explorer.selectedIds}
        onToggle={explorer.toggleIngredient}
        selectedCount={selectedCount}
        emptyState={<PairingsEmptyState selectedCount={selectedCount} matchMode={matchMode} />}
      />
    </Panel>
  )
}

interface PairingsEmptyStateProps {
  selectedCount: number
  matchMode: MatchMode
}

function PairingsEmptyState({ selectedCount, matchMode }: PairingsEmptyStateProps) {
  if (selectedCount === 0) {
    return (
      <EmptyState icon={<SparklesIcon />} title="Nothing selected yet">
        Select an ingredient to see what pairs well with it.
        You can pick several, also from the pairing results.
      </EmptyState>
    )
  }

  if (selectedCount > 1 && matchMode === 'all') {
    return (
      <EmptyState icon={<FilterXIcon />} title="No common pairings">
        No ingredient pairs with all of the selected ones. Try &quot;Any&quot; or adjust the filters.
      </EmptyState>
    )
  }

  return (
    <EmptyState icon={<FilterXIcon />} title="No matches">
      No pairings match the current filters.
    </EmptyState>
  )
}
