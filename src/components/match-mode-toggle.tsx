import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { MatchMode } from '@/lib/types'

interface MatchModeToggleProps {
  value: MatchMode
  onChange: (matchMode: MatchMode) => void
}

const ITEM_CLASS_NAME = 'px-3 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground'

/** Whether suggestions must pair with any or with all of the selected ingredients */
export function MatchModeToggle({ value, onChange }: MatchModeToggleProps) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      spacing={0}
      aria-label="Pairs with"
      value={value}
      onValueChange={(newValue) => {
        if (newValue === 'any' || newValue === 'all') onChange(newValue)
      }}
    >
      <ToggleGroupItem value="any" aria-label="Any selected" title="Pairs with at least one selected ingredient" className={ITEM_CLASS_NAME}>
        Any
      </ToggleGroupItem>
      <ToggleGroupItem value="all" aria-label="All selected" title="Pairs with every selected ingredient" className={ITEM_CLASS_NAME}>
        All
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
