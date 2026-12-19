import { CheckIcon } from 'lucide-react'

import { Toggle } from '@/components/ui/toggle'
import type { IngredientEntry } from '@/lib/types'
import { cn } from '@/lib/utils'

interface IngredientChipProps {
  entry: IngredientEntry
  selected: boolean
  onToggle: (ingredientId: string) => void
  /** When set, shows how many of the selected ingredients this one pairs with */
  selectedCount?: number
}

/**
 * A selectable ingredient, tinted with its taste family color.
 * Selected chips switch to a solid color with a check mark so they stand out.
 */
export function IngredientChip({ entry, selected, onToggle, selectedCount }: IngredientChipProps) {
  const { ingredient, matchCount } = entry
  const showMatchCount = selectedCount !== undefined && selectedCount > 1
  const isFullMatch = showMatchCount && matchCount === selectedCount

  return (
    <Toggle
      data-taste={ingredient.taste}
      pressed={selected}
      onPressedChange={() => {
        onToggle(ingredient.id)
      }}
      className={cn(
        'h-8 rounded-full border border-(--taste)/35 bg-(--taste)/10 px-3 font-medium text-(--taste-ink)',
        'hover:bg-(--taste)/20 hover:text-(--taste-ink)',
        'aria-pressed:border-transparent aria-pressed:bg-(--taste-ink) aria-pressed:text-background aria-pressed:shadow-sm',
        'data-[state=on]:border-transparent data-[state=on]:bg-(--taste-ink) data-[state=on]:text-background',
      )}
    >
      {selected && <CheckIcon aria-hidden="true" strokeWidth={3} />}
      {ingredient.name}
      {showMatchCount && (
        <>
          <span
            aria-hidden="true"
            title={`Pairs with ${matchCount} of ${selectedCount} selected ingredients`}
            className={cn(
              'rounded-full px-1.5 text-[0.7rem] font-semibold tabular-nums',
              isFullMatch ? 'bg-(--taste-ink) text-background' : 'bg-(--taste)/20',
            )}
          >
            {`${matchCount}/${selectedCount}`}
          </span>
          <span className="sr-only">{`(pairs with ${matchCount} of ${selectedCount})`}</span>
        </>
      )}
    </Toggle>
  )
}
