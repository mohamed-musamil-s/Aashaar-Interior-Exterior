import { Fragment } from 'react'
import { services } from '../services'

/** The service names in large type, pulled sideways by the scroll. Decorative: the Services section lists them. */
export const ServiceBand = () => (
  <div aria-hidden className="drift overflow-hidden bg-white py-9 sm:py-12 lg:py-14">
    <p className="drift-x flex w-max items-center gap-6 pl-5 text-[2.25rem] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-ink sm:gap-10 sm:text-[3.5rem] lg:gap-12 lg:text-[5rem]">
      {services.map(({ name }) => (
        <Fragment key={name}>
          <span>{name}</span>
          <span className="h-[0.9em] w-0.5 rotate-[20deg] bg-amber" />
        </Fragment>
      ))}
    </p>
  </div>
)
