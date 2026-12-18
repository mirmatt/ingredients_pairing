import { XIcon } from 'lucide-react'

import { TasteDot } from '@/components/taste-dot'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Ingredient } from '@/lib/types'

interface SelectedIngredientsProps {
  ingredients: readonly Ingredient[]
  onRemove: (ingredientId: string) => void
  onClear: () => void
}

export function SelectedIngredients({ ingredients, onRemove, onClear }: SelectedIngredientsProps) {
  if (ingredients.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Pick one or more ingredients to see what pairs well with them.
      </p>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium">Selected:</span>
      <ul aria-label="Selected ingredients" className="flex flex-wrap gap-1.5">
        {ingredients.map((ingredient) => (
          <li key={ingredient.id}>
            <Badge variant="secondary" className="h-7 gap-1.5 pr-1 pl-2.5 text-sm">
              <TasteDot taste={ingredient.taste} />
              {ingredient.name}
              <Button
                variant="ghost"
                size="icon-xs"
                className="rounded-full"
                aria-label={`Remove ${ingredient.name}`}
                onClick={() => {
                  onRemove(ingredient.id)
                }}
              >
                <XIcon className="size-3" />
              </Button>
            </Badge>
          </li>
        ))}
      </ul>
      <Button variant="link" size="sm" onClick={onClear}>
        Clear all
      </Button>
    </div>
  )
}
