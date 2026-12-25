import type { ComponentProps, ReactNode } from 'react'
import { SmartLink } from '@/components/ui/SmartLink'

type Look = 'navy' | 'outline' | 'amber'
type Common = { look?: Look; /** Drawn after the label */ arrow?: '→' | '↗'; className?: string; children: ReactNode }

const base =
  'inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-btn px-7 py-3 text-center text-[0.9375rem] leading-5 font-semibold tracking-[0.01em] transition-colors duration-200'
const looks: Record<Look, string> = {
  navy: 'bg-ink text-white hover:bg-blue',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  /** On navy surfaces */
  amber: 'bg-amber text-ink hover:bg-white',
}
const Arrow = ({ arrow }: { arrow?: string }) => (arrow ? <span aria-hidden>{arrow}</span> : null)

export function Button({ look = 'navy', arrow, className = '', children, ...rest }: Common & ComponentProps<'button'>) {
  return (
    <button className={`${base} ${looks[look]} ${className}`} {...rest}>
      {children}
      <Arrow arrow={arrow} />
    </button>
  )
}

export function ButtonLink({
  look = 'navy',
  arrow,
  className = '',
  children,
  ...rest
}: Common & ComponentProps<'a'> & { href: string }) {
  return (
    <SmartLink className={`${base} ${looks[look]} ${className}`} {...rest}>
      {children}
      <Arrow arrow={arrow} />
    </SmartLink>
  )
}
