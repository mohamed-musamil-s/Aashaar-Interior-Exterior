import { LinearFilter, LinearMipmapLinearFilter, Texture } from 'three'

/**
 * Loads a photo for WebGL. It is unpacked away from the main thread, so scrolling never waits for it.
 * Use `small` when the photo is shown much smaller than it is, so that it stays smooth instead of grainy.
 */
export async function loadTexture(url: string, small = false) {
  const file = await (await fetch(url)).blob()
  // WebGL cannot flip an unpacked photo, so it is flipped here
  const image = await createImageBitmap(file, { imageOrientation: 'flipY', premultiplyAlpha: 'none' })
  const texture = new Texture(image)
  texture.flipY = false
  texture.minFilter = small ? LinearMipmapLinearFilter : LinearFilter
  texture.generateMipmaps = small
  if (small) texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}
