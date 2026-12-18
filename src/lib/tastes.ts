/**
 * Taste families used to group ingredients.
 * The order of this array is the order in which groups are displayed.
 */
export const TASTE_FAMILIES = [
  'sweet',
  'sour',
  'salty',
  'bitter',
  'umami',
  'spicy',
  'aromatic',
  'rich',
  'fresh',
  'earthy',
] as const

export type TasteFamily = (typeof TASTE_FAMILIES)[number]

export interface TasteFamilyInfo {
  label: string
  description: string
  /** Tailwind background class for the colored dot that identifies the family */
  dotClassName: string
}

export const TASTE_FAMILY_INFO: Record<TasteFamily, TasteFamilyInfo> = {
  sweet: {
    label: 'Sweet',
    description: 'Fruits, sugars and naturally sweet vegetables',
    dotClassName: 'bg-pink-400',
  },
  sour: {
    label: 'Sour & acidic',
    description: 'Citrus, vinegars, wine and fermented tang',
    dotClassName: 'bg-yellow-400',
  },
  salty: {
    label: 'Salty',
    description: 'Cured meats, brined cheeses and salty seasonings',
    dotClassName: 'bg-sky-500',
  },
  bitter: {
    label: 'Bitter',
    description: 'Bitter greens, coffee and cocoa',
    dotClassName: 'bg-emerald-700',
  },
  umami: {
    label: 'Umami',
    description: 'Savory meats, seafood, mushrooms and broths',
    dotClassName: 'bg-amber-700',
  },
  spicy: {
    label: 'Spicy & pungent',
    description: 'Chilies, peppercorns, mustard and ginger',
    dotClassName: 'bg-red-500',
  },
  aromatic: {
    label: 'Herbal & aromatic',
    description: 'Fresh herbs, alliums and warm spices',
    dotClassName: 'bg-lime-500',
  },
  rich: {
    label: 'Rich & creamy',
    description: 'Fats, dairy, nuts and oils',
    dotClassName: 'bg-orange-300',
  },
  fresh: {
    label: 'Fresh & crisp',
    description: 'Crunchy, watery vegetables',
    dotClassName: 'bg-teal-400',
  },
  earthy: {
    label: 'Earthy & starchy',
    description: 'Grains, legumes, roots and hearty vegetables',
    dotClassName: 'bg-stone-500',
  },
}

export function isTasteFamily(value: string): value is TasteFamily {
  return (TASTE_FAMILIES as readonly string[]).includes(value)
}
