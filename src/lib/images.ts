import { getImageProps } from 'next/image'
// Every photo by file name. Next.js reads sizes from the files, so nothing shifts while loading.
import carvedAfter from '@/assets/img/carved-after.webp'
import carvedBefore from '@/assets/img/carved-before.webp'
import coat1 from '@/assets/img/coat-1.webp'
import coat2 from '@/assets/img/coat-2.webp'
import coat3 from '@/assets/img/coat-3.webp'
import colourRooms from '@/assets/img/colour-rooms.webp'
import covered from '@/assets/img/covered.webp'
import doorAfter from '@/assets/img/door-after.webp'
import doorBefore from '@/assets/img/door-before.webp'
import greenRoom from '@/assets/img/green-room.webp'
import heroInterior from '@/assets/img/hero-interior.webp'
import heroWallpaper from '@/assets/img/hero-wallpaper.webp'
import heroWater from '@/assets/img/hero-water.webp'
import heroWood from '@/assets/img/hero-wood.webp'
import interior from '@/assets/img/interior.webp'
import paintTypes from '@/assets/img/paint-types.webp'
import painter from '@/assets/img/painter.webp'
import productFilm from '@/assets/img/product-film.webp'
import productFilmCut from '@/assets/img/product-film-cut.webp'
import productPair from '@/assets/img/product-pair.webp'
import productPairCut from '@/assets/img/product-pair-cut.webp'
import productRoll from '@/assets/img/product-roll.webp'
import productRollCut from '@/assets/img/product-roll-cut.webp'
import productTape from '@/assets/img/product-tape.webp'
import productTapeCut from '@/assets/img/product-tape-cut.webp'
import roofAfter from '@/assets/img/roof-after.webp'
import roofBefore from '@/assets/img/roof-before.webp'
import roomPink from '@/assets/img/room-pink.webp'
import roomLamp from '@/assets/img/room-lamp.webp'
import roomShelves from '@/assets/img/room-shelves.webp'
import salon from '@/assets/img/salon.webp'
import strokeCorner from '@/assets/img/stroke-corner.webp'
import strokeRight from '@/assets/img/stroke-right.webp'
import terraceAfter from '@/assets/img/terrace-after.webp'
import terraceBefore from '@/assets/img/terrace-before.webp'
import video1 from '@/assets/img/video-1.webp'
import video2 from '@/assets/img/video-2.webp'
import wallpaper from '@/assets/img/wallpaper.webp'
import wallpaperHands from '@/assets/img/wallpaper-hands.webp'
import wallDone from '@/assets/img/wall-done.webp'
import wardrobe from '@/assets/img/wardrobe.webp'
import water from '@/assets/img/water.webp'
import waterCrew from '@/assets/img/water-crew.webp'
import wood from '@/assets/img/wood.webp'
import workAll from '@/assets/img/work-all.webp'
import workAll2 from '@/assets/img/work-all-2.webp'
import workAll3 from '@/assets/img/work-all-3.webp'
import workAll4 from '@/assets/img/work-all-4.webp'
import workInterior1 from '@/assets/img/work-interior-1.webp'
import workInterior2 from '@/assets/img/work-interior-2.webp'
import workInterior3 from '@/assets/img/work-interior-3.webp'
import workInterior4 from '@/assets/img/work-interior-4.webp'
import workProducts2 from '@/assets/img/work-products-2.webp'
import workProducts4 from '@/assets/img/work-products-4.webp'
import workProducts5 from '@/assets/img/work-products-5.webp'
import workWater1 from '@/assets/img/work-water-1.webp'
import workWater2 from '@/assets/img/work-water-2.webp'
import workWood1 from '@/assets/img/work-wood-1.webp'
import workWood2 from '@/assets/img/work-wood-2.webp'
import workWood3 from '@/assets/img/work-wood-3.webp'
import workWood4 from '@/assets/img/work-wood-4.webp'

export const images = {
  'carved-after': carvedAfter,
  'carved-before': carvedBefore,
  'coat-1': coat1,
  'coat-2': coat2,
  'coat-3': coat3,
  'colour-rooms': colourRooms,
  covered: covered,
  'door-after': doorAfter,
  'door-before': doorBefore,
  'green-room': greenRoom,
  'hero-interior': heroInterior,
  'hero-wallpaper': heroWallpaper,
  'hero-water': heroWater,
  'hero-wood': heroWood,
  interior: interior,
  'paint-types': paintTypes,
  painter: painter,
  'product-film': productFilm,
  'product-film-cut': productFilmCut,
  'product-pair': productPair,
  'product-pair-cut': productPairCut,
  'product-roll': productRoll,
  'product-roll-cut': productRollCut,
  'product-tape': productTape,
  'product-tape-cut': productTapeCut,
  'roof-after': roofAfter,
  'roof-before': roofBefore,
  'room-pink': roomPink,
  'room-lamp': roomLamp,
  'room-shelves': roomShelves,
  salon: salon,
  'stroke-corner': strokeCorner,
  'stroke-right': strokeRight,
  'terrace-after': terraceAfter,
  'terrace-before': terraceBefore,
  'video-1': video1,
  'video-2': video2,
  wallpaper: wallpaper,
  'wallpaper-hands': wallpaperHands,
  'wall-done': wallDone,
  wardrobe: wardrobe,
  water: water,
  'water-crew': waterCrew,
  wood: wood,
  'work-all': workAll,
  'work-all-2': workAll2,
  'work-all-3': workAll3,
  'work-all-4': workAll4,
  'work-interior-1': workInterior1,
  'work-interior-2': workInterior2,
  'work-interior-3': workInterior3,
  'work-interior-4': workInterior4,
  'work-products-2': workProducts2,
  'work-products-4': workProducts4,
  'work-products-5': workProducts5,
  'work-water-1': workWater1,
  'work-water-2': workWater2,
  'work-wood-1': workWood1,
  'work-wood-2': workWood2,
  'work-wood-3': workWood3,
  'work-wood-4': workWood4,
}

export type ImageName = keyof typeof images

/** Photo quality everywhere. Must be listed in next.config.ts and match scripts/finish-pages.mjs. */
export const QUALITY = 75

/** Address of a resized copy, for canvases and 3D scenes. `width` must be one of the sizes in next.config.ts. */
export function photoUrl(name: ImageName, width: 640 | 800) {
  const { props } = getImageProps({ src: images[name], alt: '', sizes: '100vw', quality: QUALITY })
  const copy = props.srcSet?.split(', ').find((entry) => entry.endsWith(` ${width}w`))
  return copy?.split(' ')[0] ?? props.src
}
