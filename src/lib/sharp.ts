import type { WebGLRenderer } from 'three'

/** About one 4K screen. More than this is invisible and only costs battery. */
const MOST_PIXELS = 3840 * 2160

/**
 * Keeps a 3D canvas as sharp as the screen, or sharper on ordinary screens. A device that cannot keep up draws a
 * little less detail while things move, never so little that it shows, and full detail again once they stop.
 * `pixels` is the most it may draw at once.
 * Only a computer without a working graphics card moves in less detail than that, and only for as long as it is slow.
 */
export function keepSharp(renderer: WebGLRenderer, pixels = MOST_PIXELS) {
  let full = 2
  let least = 1.25
  let level = 1
  let slow = 0
  let quick = 0
  let drops = 0
  let stalls = 0
  let weak = false
  const apply = () => renderer.setPixelRatio(weak ? 0.75 : Math.max(least, full * level))

  return {
    /** The canvas is this many CSS pixels large. */
    fit(width: number, height: number) {
      const room = Math.sqrt(pixels / (width * height))
      full = Math.min(Math.max(devicePixelRatio, 2), 3, room)
      least = Math.min(full, Math.max(1.25, devicePixelRatio * 0.7))
      apply()
      renderer.setSize(width, height, false)
    },
    /** Call once a frame while moving, with the time since the last one. Says whether the detail has changed. */
    pace(gap: number) {
      if (gap > 90) {
        // Once or twice is a pause, or the page was busy. Again and again means there is no graphics card.
        quick = 0
        if (weak || ++stalls < 5) return false
        weak = true
        apply()
        return true
      }
      stalls = 0
      if (weak) {
        quick = gap < 30 ? quick + 1 : 0
        if (quick < 20) return false
        weak = false
        slow = quick = 0
        apply()
        return true
      }
      slow = gap > 24 ? slow + 1 : Math.max(0, slow - 2)
      quick = gap < 19 ? quick + 1 : 0
      if (slow > 18 && full * level > least) {
        level *= 0.8
        drops++
      } else if (quick > 90 && level < 1 && drops < 3) level = Math.min(1, level / 0.8)
      else return false
      slow = quick = 0
      apply()
      return true
    },
    /** Call when the movement ends. Says whether a last, sharper frame is needed. */
    rest() {
      const best = weak ? devicePixelRatio : full
      if (renderer.getPixelRatio() >= best) return false
      renderer.setPixelRatio(best)
      return true
    },
    /** Call when movement starts again after `rest`. */
    move: apply,
  }
}
