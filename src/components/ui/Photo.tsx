import Image, { type ImageProps } from 'next/image'
import { images, type ImageName } from '@/lib/images'

type Props = Omit<ImageProps, 'src'> & {
  name: ImageName
  /** Drifts slightly while the page scrolls. The parent must hide the overflow. */
  parallax?: boolean
  /** The part to keep in view when the photo is cropped, such as "20% 50%" */
  focus?: string
}

export function Photo({ name, parallax, focus, sizes = '(max-width: 640px) 100vw, 50vw', alt, ...props }: Props) {
  return (
    <Image
      src={images[name]}
      alt={alt}
      sizes={sizes}
      quality={80}
      style={focus ? { objectPosition: focus } : undefined}
      data-parallax={parallax || undefined}
      {...props}
    />
  )
}
