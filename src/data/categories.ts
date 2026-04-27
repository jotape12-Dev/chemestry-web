export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown';

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  'alkali-metal': '#ff7a3d',
  'alkaline-earth-metal': '#dca935',
  'transition-metal': '#57d86f',
  'post-transition-metal': '#44c98d',
  metalloid: '#a8cf45',
  nonmetal: '#e04f4f',
  halogen: '#c9b23b',
  'noble-gas': '#39c7bf',
  lanthanide: '#52d17f',
  actinide: '#4bc39a',
  unknown: '#6f8579',
};

export const CATEGORY_LABELS: Record<ElementCategory, string> = {
  'alkali-metal': 'Alkali Metal',
  'alkaline-earth-metal': 'Alkaline Earth Metal',
  'transition-metal': 'Transition Metal',
  'post-transition-metal': 'Post-Transition Metal',
  metalloid: 'Metalloid',
  nonmetal: 'Nonmetal',
  halogen: 'Halogen',
  'noble-gas': 'Noble Gas',
  lanthanide: 'Lanthanide',
  actinide: 'Actinide',
  unknown: 'Unknown',
};
