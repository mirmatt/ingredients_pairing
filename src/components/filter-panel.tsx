import { useId } from 'react'

import { TasteSwatch } from '@/components/taste-swatch'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { PairingExplorer } from '@/hooks/use-pairing-explorer'
import { TASTE_FAMILIES, TASTE_FAMILY_INFO, isTasteFamily } from '@/lib/tastes'
import type { SortKey } from '@/lib/types'

const SORT_OPTIONS: { value: SortKey, label: string }[] = [
  { value: 'best-match', label: 'Best match' },
  { value: 'most-pairings', label: 'Most pairings' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
]

function isSortKey(value: string): value is SortKey {
  return SORT_OPTIONS.some((option) => option.value === value)
}

interface FilterPanelProps {
  explorer: PairingExplorer
  /** The mobile sheet shows its own reset button in its footer */
  showResetButton?: boolean
}

/** Sorting and taste filters. Shown in the sidebar on desktop and in a sheet on mobile. */
export function FilterPanel({ explorer, showResetButton = true }: FilterPanelProps) {
  const sortId = useId()
  const tasteLabelId = useId()

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor={sortId}>Sort by</Label>
        <Select
          value={explorer.sortKey}
          onValueChange={(value) => {
            if (isSortKey(value)) explorer.setSortKey(value)
          }}
        >
          <SelectTrigger id={sortId} className="w-full bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <span id={tasteLabelId} className="text-sm font-medium">Filter by taste</span>
        <ToggleGroup
          type="multiple"
          orientation="vertical"
          spacing={1}
          aria-labelledby={tasteLabelId}
          value={[...explorer.filters.tastes]}
          onValueChange={(values) => {
            explorer.setTastes(values.filter(isTasteFamily))
          }}
          className="w-full"
        >
          {TASTE_FAMILIES.map((taste) => (
            <ToggleGroupItem
              key={taste}
              value={taste}
              data-taste={taste}
              className="h-9 w-full justify-start gap-2.5 border border-transparent px-2.5 font-normal hover:bg-(--taste)/10 aria-pressed:border-(--taste)/40 aria-pressed:bg-(--taste)/15 aria-pressed:font-semibold aria-pressed:text-(--taste-ink) data-[state=on]:bg-(--taste)/15"
            >
              <TasteSwatch taste={taste} className="size-3" />
              {TASTE_FAMILY_INFO[taste].label}
              <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                {explorer.tasteCounts[taste]}
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {showResetButton && (
        <Button variant="outline" onClick={explorer.resetFilters} disabled={!explorer.hasActiveFilters}>
          Reset filters
        </Button>
      )}
    </div>
  )
}
