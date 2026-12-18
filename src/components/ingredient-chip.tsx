import { Toggle } from '@/components/ui/toggle'
import type { IngredientEntry } from '@/lib/types'

interface IngredientChipProps {
  entry: IngredientEntry
  selected: boolean
  onToggle: (ingredientId: string) => void
  /** When set, shows how many of the selected ingredients this one pairs with */
  selectedCount?: number
}

export function IngredientChip({ entry, selected, onToggle, selectedCount }: IngredientChipProps) {
  const { ingredient, matchCount } = entry
  const showMatchCount = selectedCount !== undefined && selectedCount > 1

  return (
    <Toggle
      variant="outline"
      size="sm"
      pressed={selected}
      onPressedChange={() => {
        onToggle(ingredient.id)
      }}
      className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
    >
      {ingredient.name}
      {showMatchCount && (
        <>
          <span
            aria-hidden="true"
            title={`Pairs with ${matchCount} of ${selectedCount} selected ingredients`}
            className="rounded-full bg-muted px-1.5 text-[0.7rem] text-muted-foreground tabular-nums"
          >
            {`${matchCount}/${selectedCount}`}
          </span>
          <span className="sr-only">{`(pairs with ${matchCount} of ${selectedCount})`}</span>
        </>
      )}
    </Toggle>
  )
}
