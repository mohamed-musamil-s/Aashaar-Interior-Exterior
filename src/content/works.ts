// Words are taken from aashaar.in; spelling and grammar tidied, facts unchanged.
import type { ImageName } from '@/lib/images'

export type Category = 'interior' | 'wood' | 'water' | 'products' | 'company'
export type Kind = 'photo' | 'ba' | 'video'
/** c: category, k: kind (ba = before and after), v: video file */
export type Work = { f: ImageName; v?: string; c: Category; k: Kind; t: string }

export const works: Work[] = [
  { f: 'video-1', v: 'work-interior-1.mp4', c: 'interior', k: 'video', t: 'Bedroom interior walk-through' },
  { f: 'work-wood-3', c: 'wood', k: 'ba', t: 'Panelled front door, raw and polished' },
  { f: 'work-interior-2', c: 'interior', k: 'ba', t: 'Hall and rooms, before and after' },
  { f: 'work-water-1', c: 'water', k: 'ba', t: 'Roof coating, before and after' },
  { f: 'work-interior-4', c: 'interior', k: 'photo', t: 'Men’s salon interior' },
  { f: 'work-wood-2', c: 'wood', k: 'ba', t: 'Carved double doors, before and after' },
  { f: 'work-wood-1', c: 'wood', k: 'photo', t: 'Doors, drawers, slab and wardrobe finishes' },
  { f: 'work-water-2', c: 'water', k: 'ba', t: 'Terrace tiles, before and after' },
  { f: 'video-2', v: 'work-interior-2.mp4', c: 'interior', k: 'video', t: 'Living and dining walk-through' },
  { f: 'work-interior-1', c: 'interior', k: 'ba', t: 'Living room repaint in progress' },
  { f: 'work-wood-4', c: 'wood', k: 'ba', t: 'Carved flower door, raw and polished' },
  { f: 'work-products-4', c: 'products', k: 'photo', t: 'Aashbond masking tape' },
  { f: 'work-interior-3', c: 'products', k: 'photo', t: 'Masking film on sofa, documents, kitchen and vehicle' },
  { f: 'work-products-2', c: 'products', k: 'photo', t: 'Paint, brushes and shade cards' },
  { f: 'work-products-5', c: 'products', k: 'photo', t: 'Pre-taped masking film' },
  { f: 'work-all-2', c: 'company', k: 'photo', t: 'Exterior and interior project collage' },
  { f: 'work-all', c: 'company', k: 'photo', t: 'Aashaar Home Decor flyer' },
  { f: 'work-all-3', c: 'company', k: 'photo', t: 'Company brochure, front' },
  { f: 'work-all-4', c: 'company', k: 'photo', t: 'Company brochure, back' },
]

export const workFilters: [Category | 'all', string][] = [
  ['all', 'All Concept'],
  ['interior', 'Interior Design'],
  ['wood', 'Wood Surface'],
  ['water', 'Waterproofing'],
  ['products', 'Products'],
]
