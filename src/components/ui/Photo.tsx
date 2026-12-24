import Image, { type ImageProps } from 'next/image'
import { images, QUALITY, type ImageName } from '@/lib/images'

type Props = Omit<ImageProps, 'src'> & {
  name: ImageName
  /** Drifts slightly while the page scrolls. The parent must hide the overflow. */
  parallax?: boolean
  /** The part to keep in view when the photo is cropped, such as "20% 50%" */
  focus?: string
}

export function Photo({ name, parallax, focus, sizes = '(max-width: 640px) 100vw, 50vw', alt, ...props }: Props) {
  const photo = images[name]
  // A tiny blurred copy, already in the page, fills the frame until the photo arrives. Drawings have no background to blur.
  const preview = name === 'colour-rooms' ? undefined : `url(${photo.blurDataURL}) ${focus ?? 'center'}/cover`
  return (
    <Image
      src={photo}
      alt={alt}
      sizes={sizes}
      quality={QUALITY}
      style={{ background: preview, objectPosition: focus }}
      data-parallax={parallax || undefined}
      {...props}
    />
  )
}
