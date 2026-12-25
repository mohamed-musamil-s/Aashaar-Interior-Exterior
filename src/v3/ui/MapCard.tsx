import { FooterMap } from '@/components/layout/FooterMap'
import { site } from '@/content/site'
import { ButtonLink } from './Button'

/** The office: address and directions above a Google map, which starts loading when it is in view. */
export const MapCard = ({ className = '' }: { className?: string }) => (
  <div className={`flex flex-col overflow-hidden rounded-panel bg-white text-body [&_:focus-visible]:outline-blue ${className}`}>
    <div className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
      <div className="min-w-0 flex-1 basis-52">
        <p className="text-sm leading-5">Office</p>
        <p className="mt-1 text-lg leading-6 font-bold text-ink">{site.name}</p>
        <address className="mt-1 text-sm leading-relaxed not-italic">{site.address.join(', ')}</address>
      </div>
      <ButtonLink href={site.map}>View in Google Maps</ButtonLink>
    </div>
    <div className="flex min-h-72 flex-1 [&>iframe]:w-full [&>iframe]:border-0 [&>iframe]:bg-paper [&>iframe]:grayscale">
      <FooterMap />
    </div>
  </div>
)
