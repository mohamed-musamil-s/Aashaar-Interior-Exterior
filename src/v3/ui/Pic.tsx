import type { ComponentProps } from 'react'
import { Photo } from '@/components/ui/Photo'

/** A photo that fills its box, cropped to fit. `sizes` must describe the width it is shown at. */
export const Pic = ({ className = '', ...props }: ComponentProps<typeof Photo> & { sizes: string }) => (
  <Photo className={`size-full object-cover ${className}`} {...props} />
)
