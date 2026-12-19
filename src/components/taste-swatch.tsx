import type { TasteFamily } from '@/lib/tastes'
import { cn } from '@/lib/utils'

interface TasteSwatchProps {
  taste: TasteFamily
  className?: string
}

/** Small colored dot identifying a taste family. Purely decorative. */
export function TasteSwatch({ taste, className }: TasteSwatchProps) {
  return (
    <span
      aria-hidden="true"
      data-taste={taste}
      className={cn('inline-block size-2.5 shrink-0 rounded-full bg-(--taste)', className)}
    />
  )
}
