import type { ReactNode, RefObject } from 'react'
import { site } from '@/content/site'
import { Button, ButtonLink } from '../ui/Button'

export const Problem = ({ field, children }: { field: { id: string }; children?: ReactNode }) => (
  <p
    id={`${field.id}-error`}
    className={children ? 'mt-2 border-l-4 border-amber pl-2.5 text-sm leading-5 font-semibold text-ink' : undefined}
  >
    {children}
  </p>
)

/** The paint spreads over a choice from where it was touched (`.choice` in v4.css) */
export const choice =
  'choice flex min-h-11 cursor-pointer items-center rounded-btn border border-control px-3.5 text-[0.9375rem] leading-5 font-medium text-ink transition-colors hover:border-ink has-checked:border-ink has-checked:text-amber has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue'

export function Choices({
  name,
  options,
  type,
  chosen,
}: {
  name: string
  options: readonly string[]
  type: 'radio' | 'checkbox'
  chosen?: string
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {options.map((option) => (
        <label
          key={option}
          className={choice}
          onPointerDown={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty('--px', `${e.clientX - box.left}px`)
            e.currentTarget.style.setProperty('--py', `${e.clientY - box.top}px`)
          }}
        >
          <input type={type} name={name} value={option} defaultChecked={option === chosen} className="sr-only" />
          {option}
        </label>
      ))}
    </div>
  )
}

export const caption = 'text-sm leading-5 font-semibold text-ink'
export const control =
  'mt-2 block w-full rounded-btn border border-control bg-white px-4 py-3 text-base leading-6 text-ink transition focus:border-ink focus:ring-2 focus:ring-blue/30 focus:outline-none aria-invalid:border-2 aria-invalid:border-amber'
export const Optional = () => <span className="font-normal text-body"> (optional)</span>

/** The send button. Once the message is ready, the visitor chooses how it is sent. */
export function Send({
  form: { message, ready },
  label,
  prompt,
  subject,
}: {
  form: { message: string; ready: RefObject<HTMLParagraphElement | null> }
  label: string
  prompt: string
  subject: string
}) {
  if (!message)
    return (
      <Button type="submit" arrow="→" className="w-full sm:w-auto">
        {label}
      </Button>
    )
  return (
    <div>
      <p ref={ready} tabIndex={-1} role="status" className="text-lg leading-7 font-semibold text-ink outline-none">
        {prompt}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <ButtonLink href={`${site.whatsapp}?text=${encodeURIComponent(message)}`}>Send on WhatsApp</ButtonLink>
        <ButtonLink
          look="outline"
          href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}
        >
          Send by email
        </ButtonLink>
      </div>
    </div>
  )
}
