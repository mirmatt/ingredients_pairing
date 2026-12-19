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

/**
 * Display information for a taste family.
 * Colors are defined in index.css and applied through the `data-taste` attribute.
 */
export interface TasteFamilyInfo {
  label: string
  description: string
}

export const TASTE_FAMILY_INFO: Record<TasteFamily, TasteFamilyInfo> = {
  sweet: {
    label: 'Sweet',
    description: 'Fruits, sugars and naturally sweet vegetables',
  },
  sour: {
    label: 'Sour & acidic',
    description: 'Citrus, vinegars, wine and fermented tang',
  },
  salty: {
    label: 'Salty',
    description: 'Cured meats, brined cheeses and salty seasonings',
  },
  bitter: {
    label: 'Bitter',
    description: 'Bitter greens, coffee and cocoa',
  },
  umami: {
    label: 'Umami',
    description: 'Savory meats, seafood, mushrooms and broths',
  },
  spicy: {
    label: 'Spicy & pungent',
    description: 'Chilies, peppercorns, mustard and ginger',
  },
  aromatic: {
    label: 'Herbal & aromatic',
    description: 'Fresh herbs, alliums and warm spices',
  },
  rich: {
    label: 'Rich & creamy',
    description: 'Fats, dairy, nuts and oils',
  },
  fresh: {
    label: 'Fresh & crisp',
    description: 'Crunchy, watery vegetables',
  },
  earthy: {
    label: 'Earthy & starchy',
    description: 'Grains, legumes, roots and hearty vegetables',
  },
}

export function isTasteFamily(value: string): value is TasteFamily {
  return (TASTE_FAMILIES as readonly string[]).includes(value)
}
