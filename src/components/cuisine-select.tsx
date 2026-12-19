import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Cuisine } from '@/lib/types'

interface CuisineSelectProps {
  cuisines: readonly Cuisine[]
  selectedId: string | undefined
  onSelect: (cuisineId: string) => void
}

/** Compact cuisine picker that stays in the header, so the cuisine can be changed from anywhere */
export function CuisineSelect({ cuisines, selectedId, onSelect }: CuisineSelectProps) {
  return (
    <Select value={selectedId ?? ''} onValueChange={onSelect}>
      <SelectTrigger aria-label="Cuisine" className="w-44 bg-background sm:w-52">
        <SelectValue placeholder="Choose a cuisine" />
      </SelectTrigger>
      <SelectContent position="popper" className="max-h-(--radix-select-content-available-height)">
        {cuisines.map((cuisine) => (
          <SelectItem key={cuisine.id} value={cuisine.id}>
            <span aria-hidden="true">{cuisine.emoji}</span>
            {cuisine.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
