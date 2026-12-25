import type { ServiceName } from '@/lib/routes'

/**
 * What the hero shows. Every number runs from 0 to 1.
 *   plan    how much of the room is still a drawing
 *   raw     how strongly the unpolished wood shows, and `polish` how far the polish has spread over it
 *   rise    0 in the room, 1 on the terrace above it
 *   rain    how hard it rains there
 *   zoom    how far the view has moved in on the furniture
 */
export type Look = { plan: number; raw: number; polish: number; rise: number; rain: number; zoom: number }

const room: Look = { plan: 0, raw: 0, polish: 1, rise: 0, rain: 0, zoom: 0 }

/** One room that acts out five of the services, one after another. */
export const SCENES: { service: ServiceName; seconds: number; look: Look }[] = [
  { service: 'Interior Works', seconds: 7, look: room },
  { service: 'Painting Service', seconds: 7.5, look: room },
  { service: 'Wallpaper', seconds: 7.5, look: room },
  { service: 'Wood Polishing', seconds: 7, look: { ...room, zoom: 1 } },
  { service: 'Water Proofing', seconds: 8, look: { ...room, rise: 1, rain: 0.6 } },
]
export const [INTERIOR, PAINTING, WALLPAPER, WOOD, WATER] = [0, 1, 2, 3, 4]

/** Colours to try on the walls. `text` is the shade of it that the headline can take and still be read on white. */
export const COLOURS = [
  { name: 'White', wall: '', text: '#2a62ab' },
  { name: 'Soft blue', wall: '#bcd0ea', text: '#2a62ab' },
  { name: 'Blue', wall: '#6d97cf', text: '#2a62ab' },
  { name: 'Navy', wall: '#35517f', text: '#11284b' },
  { name: 'Amber', wall: '#f7c26d', text: '#9e783a' },
]
/** The colours that sweep over the walls by themselves */
export const SWEEP = ['#bcd0ea', '#f7c26d', '#6d97cf']

export const PAPERS = ['Stripes', 'Leaves', 'Fans']
