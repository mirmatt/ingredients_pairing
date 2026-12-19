import { SearchXIcon } from 'lucide-react'

import { EmptyState, Panel } from '@/components/panel'
import { TasteGroupList } from '@/components/taste-group-list'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { PairingExplorer } from '@/hooks/use-pairing-explorer'

interface IngredientsPanelProps {
  explorer: PairingExplorer
  className?: string
}

/** Every ingredient of the chosen cuisine, grouped by taste */
export function IngredientsPanel({ explorer, className }: IngredientsPanelProps) {
  const { cuisine } = explorer
  if (!cuisine) return null

  return (
    <Panel
      title={`${cuisine.name} ingredients`}
      titleAside={<Badge variant="secondary" className="tabular-nums">{explorer.ingredientCount}</Badge>}
      headerContent={(
        <p className="line-clamp-1 text-sm text-muted-foreground" title={cuisine.description}>
          <span aria-hidden="true">{`${cuisine.emoji} `}</span>
          {`${cuisine.region} · ${cuisine.description}`}
        </p>
      )}
      className={className}
    >
      <TasteGroupList
        groups={explorer.ingredientGroups}
        selectedIds={explorer.selectedIds}
        onToggle={explorer.toggleIngredient}
        emptyState={(
          <EmptyState icon={<SearchXIcon />} title="No matches">
            <p>No ingredients match the current filters.</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={explorer.resetFilters}>
              Reset filters
            </Button>
          </EmptyState>
        )}
      />
    </Panel>
  )
}
