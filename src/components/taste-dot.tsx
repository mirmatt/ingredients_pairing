import { cn } from '@/lib/utils'
import { TASTE_FAMILY_INFO, type TasteFamily } from '@/lib/tastes'

interface TasteDotProps {
  taste: TasteFamily
  className?: string
}

/** Small colored dot identifying a taste family. Purely decorative. */
export function TasteDot({ taste, className }: TasteDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-2.5 shrink-0 rounded-full', TASTE_FAMILY_INFO[taste].dotClassName, className)}
    />
  )
}
