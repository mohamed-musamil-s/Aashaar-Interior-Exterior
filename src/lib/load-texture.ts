import { LinearFilter, Texture } from 'three'

/** Loads a photo for WebGL. It is unpacked away from the main thread, so scrolling never waits for it. */
export async function loadTexture(url: string) {
  const file = await (await fetch(url)).blob()
  // WebGL cannot flip an unpacked photo, so it is flipped here
  const image = await createImageBitmap(file, { imageOrientation: 'flipY', premultiplyAlpha: 'none' })
  const texture = new Texture(image)
  texture.flipY = false
  texture.minFilter = LinearFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
  return texture
}
