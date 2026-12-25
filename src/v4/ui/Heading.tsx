import type { ReactNode } from 'react'
import { RiseText } from '../motion/RiseText'

/** A small label, the heading and an optional introduction. */
export function Heading({
  id,
  label,
  children,
  lead,
  dark = false,
  as: H = 'h2',
}: {
  id: string
  label: string
  children: string
  lead?: ReactNode
  dark?: boolean
  as?: 'h1' | 'h2'
}) {
  return (
    <div className="flex flex-col items-start gap-4">
      <p className={`eyebrow ${dark ? 'text-mist' : 'text-body'}`}>{label}</p>
      <H id={id} className={`text-h2 max-w-2xl text-balance ${dark ? 'text-white' : 'text-ink'}`}>
        <RiseText text={children} />
      </H>
      {lead && <p className={`max-w-[35rem] leading-[1.625rem] text-pretty ${dark ? 'text-mist' : 'text-body'}`}>{lead}</p>}
    </div>
  )
}

export const Rule = ({ className = '' }: { className?: string }) => (
  <span aria-hidden className={`block h-0.5 w-12 shrink-0 bg-amber ${className}`} />
)
