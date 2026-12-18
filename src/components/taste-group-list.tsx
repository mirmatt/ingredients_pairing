import { useId } from 'react'

import { IngredientChip } from '@/components/ingredient-chip'
import { TasteDot } from '@/components/taste-dot'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TASTE_FAMILY_INFO } from '@/lib/tastes'
import type { TasteGroup } from '@/lib/types'

interface TasteGroupListProps {
  groups: readonly TasteGroup[]
  selectedIds: readonly string[]
  onToggle: (ingredientId: string) => void
  /** Shown instead of the groups when there is nothing to display */
  emptyMessage: string
  /** Pass the number of selected ingredients to show match counts on each chip */
  selectedCount?: number
}

export function TasteGroupList({ groups, selectedIds, onToggle, emptyMessage, selectedCount }: TasteGroupListProps) {
  if (groups.length === 0) {
    return (
      <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    )
  }

  return (
    <div className="grid gap-3">
      {groups.map((group) => (
        <TasteGroupCard
          key={group.taste}
          group={group}
          selectedIds={selectedIds}
          onToggle={onToggle}
          selectedCount={selectedCount}
        />
      ))}
    </div>
  )
}

interface TasteGroupCardProps {
  group: TasteGroup
  selectedIds: readonly string[]
  onToggle: (ingredientId: string) => void
  selectedCount?: number
}

function TasteGroupCard({ group, selectedIds, onToggle, selectedCount }: TasteGroupCardProps) {
  const titleId = useId()
  const { label, description } = TASTE_FAMILY_INFO[group.taste]

  return (
    <Card size="sm" role="region" aria-labelledby={titleId}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TasteDot taste={group.taste} />
          <h3 id={titleId}>{label}</h3>
          <span className="text-xs font-normal text-muted-foreground tabular-nums">
            {group.entries.length}
          </span>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-wrap gap-1.5">
          {group.entries.map((entry) => (
            <li key={entry.ingredient.id}>
              <IngredientChip
                entry={entry}
                selected={selectedIds.includes(entry.ingredient.id)}
                onToggle={onToggle}
                selectedCount={selectedCount}
              />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
