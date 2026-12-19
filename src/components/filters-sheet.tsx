import { SlidersHorizontalIcon } from 'lucide-react'

import { FilterPanel } from '@/components/filter-panel'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import type { PairingExplorer } from '@/hooks/use-pairing-explorer'

interface FiltersSheetProps {
  explorer: PairingExplorer
}

/** On small screens, the filters live in a bottom sheet opened from the toolbar */
export function FiltersSheet({ explorer }: FiltersSheetProps) {
  const { activeFilterCount } = explorer

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="h-9 bg-background">
          <SlidersHorizontalIcon />
          Filters
          {activeFilterCount > 0 && (
            <Badge className="h-5 min-w-5 px-1.5 tabular-nums">
              {activeFilterCount}
              <span className="sr-only"> active</span>
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="max-h-[85svh] rounded-t-2xl">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Sort ingredients and narrow them down by taste.</SheetDescription>
        </SheetHeader>
        <div className="overflow-y-auto px-4">
          <FilterPanel explorer={explorer} showResetButton={false} />
        </div>
        <SheetFooter className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={explorer.resetFilters} disabled={!explorer.hasActiveFilters}>
            Reset filters
          </Button>
          <SheetClose asChild>
            <Button>{`Show ${explorer.ingredientCount} ingredients`}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
