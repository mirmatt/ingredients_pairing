import { useId, type ReactNode } from 'react'

import { IngredientChip } from '@/components/ingredient-chip'
import { TasteSwatch } from '@/components/taste-swatch'
import { TASTE_FAMILY_INFO } from '@/lib/tastes'
import type { TasteGroup } from '@/lib/types'

interface TasteGroupListProps {
  groups: readonly TasteGroup[]
  selectedIds: readonly string[]
  onToggle: (ingredientId: string) => void
  /** Shown instead of the groups when there is nothing to display */
  emptyState: ReactNode
  /** Pass the number of selected ingredients to show match counts on each chip */
  selectedCount?: number
}

export function TasteGroupList({ groups, selectedIds, onToggle, emptyState, selectedCount }: TasteGroupListProps) {
  if (groups.length === 0) {
    return emptyState
  }

  return (
    <div>
      {groups.map((group) => (
        <TasteGroupSection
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

interface TasteGroupSectionProps {
  group: TasteGroup
  selectedIds: readonly string[]
  onToggle: (ingredientId: string) => void
  selectedCount?: number
}

/** One taste family. Its header sticks to the top of the scrolling panel. */
function TasteGroupSection({ group, selectedIds, onToggle, selectedCount }: TasteGroupSectionProps) {
  const titleId = useId()
  const { label, description } = TASTE_FAMILY_INFO[group.taste]

  return (
    <section aria-labelledby={titleId} data-taste={group.taste}>
      <header className="sticky top-0 z-10 flex items-baseline gap-2 border-b bg-background/90 px-4 py-2 backdrop-blur">
        <TasteSwatch taste={group.taste} className="size-3 self-center" />
        <h3 id={titleId} className="text-sm font-semibold text-(--taste-ink)">{label}</h3>
        <span className="text-xs text-muted-foreground tabular-nums">{group.entries.length}</span>
        <span className="ml-auto hidden truncate text-xs text-muted-foreground xl:inline">{description}</span>
      </header>
      <ul className="flex flex-wrap gap-2 px-4 pt-3 pb-5">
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
    </section>
  )
}
