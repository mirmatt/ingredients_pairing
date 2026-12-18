import { SearchIcon } from 'lucide-react'
import { useId } from 'react'

import { TasteDot } from '@/components/taste-dot'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { TASTE_FAMILIES, TASTE_FAMILY_INFO, isTasteFamily, type TasteFamily } from '@/lib/tastes'
import type { MatchMode, SortKey } from '@/lib/types'

const SORT_OPTIONS: { value: SortKey, label: string }[] = [
  { value: 'best-match', label: 'Best match' },
  { value: 'most-pairings', label: 'Most pairings' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
]

function isSortKey(value: string): value is SortKey {
  return SORT_OPTIONS.some((option) => option.value === value)
}

interface IngredientToolbarProps {
  query: string
  onQueryChange: (query: string) => void
  tastes: readonly TasteFamily[]
  onTastesChange: (tastes: TasteFamily[]) => void
  sortKey: SortKey
  onSortKeyChange: (sortKey: SortKey) => void
  /** The match mode control is only shown when it makes a difference (2+ selected ingredients) */
  showMatchMode: boolean
  matchMode: MatchMode
  onMatchModeChange: (matchMode: MatchMode) => void
  canReset: boolean
  onReset: () => void
}

export function IngredientToolbar({
  query,
  onQueryChange,
  tastes,
  onTastesChange,
  sortKey,
  onSortKeyChange,
  showMatchMode,
  matchMode,
  onMatchModeChange,
  canReset,
  onReset,
}: IngredientToolbarProps) {
  const searchId = useId()
  const sortId = useId()

  return (
    <div className="grid gap-4 rounded-xl border bg-card p-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="grid min-w-56 flex-1 gap-1.5">
          <Label htmlFor={searchId}>Search ingredients</Label>
          <div className="relative">
            <SearchIcon
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id={searchId}
              type="search"
              placeholder="e.g. garlic"
              value={query}
              onChange={(event) => {
                onQueryChange(event.target.value)
              }}
              className="pl-8"
            />
          </div>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor={sortId}>Sort by</Label>
          <Select
            value={sortKey}
            onValueChange={(value) => {
              if (isSortKey(value)) onSortKeyChange(value)
            }}
          >
            <SelectTrigger id={sortId} className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {showMatchMode && (
          <div className="grid gap-1.5">
            <span className="text-sm font-medium">Pairs with</span>
            <ToggleGroup
              type="single"
              variant="outline"
              spacing={0}
              aria-label="Pairs with"
              value={matchMode}
              onValueChange={(value) => {
                if (value === 'any' || value === 'all') onMatchModeChange(value)
              }}
            >
              <ToggleGroupItem value="any">Any selected</ToggleGroupItem>
              <ToggleGroupItem value="all">All selected</ToggleGroupItem>
            </ToggleGroup>
          </div>
        )}

        <Button variant="outline" onClick={onReset} disabled={!canReset}>
          Reset filters
        </Button>
      </div>

      <div className="grid gap-1.5">
        <span className="text-sm font-medium">Filter by taste</span>
        <ToggleGroup
          type="multiple"
          variant="outline"
          size="sm"
          aria-label="Filter by taste"
          value={[...tastes]}
          onValueChange={(values) => {
            onTastesChange(values.filter(isTasteFamily))
          }}
          className="flex-wrap"
        >
          {TASTE_FAMILIES.map((taste) => (
            <ToggleGroupItem key={taste} value={taste} className="data-[state=on]:border-foreground/40">
              <TasteDot taste={taste} />
              {TASTE_FAMILY_INFO[taste].label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  )
}
