import { XIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { Ingredient } from '@/lib/types'

interface SelectedTrayProps {
  ingredients: readonly Ingredient[]
  onRemove: (ingredientId: string) => void
  onClear: () => void
}

/** The selected ingredients, each removable, in their taste colors */
export function SelectedTray({ ingredients, onRemove, onClear }: SelectedTrayProps) {
  if (ingredients.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <ul aria-label="Selected ingredients" className="flex flex-wrap gap-1.5">
        {ingredients.map((ingredient) => (
          <li
            key={ingredient.id}
            data-taste={ingredient.taste}
            className="flex h-7 items-center gap-0.5 rounded-full bg-(--taste-ink) pr-0.5 pl-2.5 text-sm font-medium text-background"
          >
            {ingredient.name}
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={`Remove ${ingredient.name}`}
              className="rounded-full text-background hover:bg-background/20 hover:text-background"
              onClick={() => {
                onRemove(ingredient.id)
              }}
            >
              <XIcon className="size-3.5" />
            </Button>
          </li>
        ))}
      </ul>
      <Button variant="link" size="sm" className="h-7 px-1.5 text-muted-foreground" onClick={onClear}>
        Clear all
      </Button>
    </div>
  )
}
