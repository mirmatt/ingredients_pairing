import type { Cuisine } from '@/lib/types'

interface WelcomeScreenProps {
  cuisines: readonly Cuisine[]
  onSelectCuisine: (cuisineId: string) => void
}

/** First screen: every cuisine at a glance, as large cards */
export function WelcomeScreen({ cuisines, onSelectCuisine }: WelcomeScreenProps) {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        <p className="text-sm font-medium text-primary">Find ingredients that belong together</p>
        <h2 id="choose-cuisine" className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Choose a cuisine
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Pick a cuisine, then select ingredients to see what pairs well with them, grouped by taste.
        </p>

        <ul aria-labelledby="choose-cuisine" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cuisines.map((cuisine) => (
            <li key={cuisine.id}>
              <CuisineCard cuisine={cuisine} onSelect={onSelectCuisine} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

interface CuisineCardProps {
  cuisine: Cuisine
  onSelect: (cuisineId: string) => void
}

function CuisineCard({ cuisine, onSelect }: CuisineCardProps) {
  const descriptionId = `${cuisine.id}-description`

  return (
    <button
      type="button"
      aria-describedby={descriptionId}
      onClick={() => {
        onSelect(cuisine.id)
      }}
      className="flex h-full w-full items-start gap-4 rounded-2xl border bg-card p-4 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-3xl">
        {cuisine.emoji}
      </span>
      <span className="grid gap-1">
        <span className="font-semibold">{cuisine.name}</span>
        <span id={descriptionId} className="grid gap-1">
          <span className="text-xs font-medium text-muted-foreground">
            {`${cuisine.region} · ${cuisine.ingredientIds.length} ingredients`}
          </span>
          <span className="line-clamp-2 text-sm text-muted-foreground">{cuisine.description}</span>
        </span>
      </span>
    </button>
  )
}
