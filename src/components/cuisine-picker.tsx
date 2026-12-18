import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Cuisine } from '@/lib/types'

interface CuisinePickerProps {
  cuisines: readonly Cuisine[]
  selectedId: string | undefined
  onSelect: (cuisineId: string) => void
}

export function CuisinePicker({ cuisines, selectedId, onSelect }: CuisinePickerProps) {
  function handleValueChange(cuisineId: string) {
    // Radix emits an empty string when the active item is clicked again: keep the current cuisine
    if (cuisineId) onSelect(cuisineId)
  }

  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="lg"
      aria-label="Cuisine"
      value={selectedId ?? ''}
      onValueChange={handleValueChange}
      className="w-full flex-wrap justify-start"
    >
      {cuisines.map((cuisine) => (
        <ToggleGroupItem
          key={cuisine.id}
          value={cuisine.id}
          className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          <span aria-hidden="true">{cuisine.emoji}</span>
          {cuisine.name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
