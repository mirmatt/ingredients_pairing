import { CuisineSelect } from '@/components/cuisine-select'
import { ThemeToggle } from '@/components/theme-toggle'
import type { Cuisine } from '@/lib/types'

interface AppHeaderProps {
  cuisines: readonly Cuisine[]
  selectedCuisineId: string | undefined
  onSelectCuisine: (cuisineId: string) => void
}

export function AppHeader({ cuisines, selectedCuisineId, onSelectCuisine }: AppHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-card px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2">
        <Logo />
        <h1 className="hidden truncate font-semibold tracking-tight sm:block">Ingredient Pairing</h1>
      </div>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <CuisineSelect cuisines={cuisines} selectedId={selectedCuisineId} onSelect={onSelectCuisine} />
        <ThemeToggle />
      </div>
    </header>
  )
}

function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7 shrink-0">
      <circle cx="11" cy="16" r="8" className="fill-primary" />
      <circle cx="21" cy="16" r="8" className="fill-lime-500" fillOpacity="0.85" />
    </svg>
  )
}
