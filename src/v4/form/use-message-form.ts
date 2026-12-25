import { useEffect, useId, useRef, useState, type FormEvent } from 'react'

/**
 * Checks a form, then hands over a message that the visitor sends from their own WhatsApp or email. Nothing is stored
 * on the site. To deliver messages another way, send `message` from `submit`.
 */
export function useMessageForm<Name extends string>(
  rules: Record<Name, (value: string) => string>,
  compose: (data: FormData) => string,
) {
  const names = Object.keys(rules) as Name[]
  const uid = useId()
  const form = useRef<HTMLFormElement>(null)
  const ready = useRef<HTMLParagraphElement>(null)
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({})
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (message) ready.current?.focus({ preventScroll: true })
  }, [message])

  const input = (name: Name) => form.current!.elements.namedItem(name) as HTMLInputElement
  const errorOf = (name: Name) => rules[name](input(name).value)

  return {
    errors,
    message,
    ready,
    errorOf,
    form: {
      ref: form,
      noValidate: true,
      onChange: () => {
        setMessage('')
        // A problem goes away as it is solved. Waiting until the field is left would move the button being clicked.
        setErrors((now) => Object.fromEntries(names.map((name) => [name, now[name] && errorOf(name)])) as typeof now)
      },
      onSubmit: (e: FormEvent) => {
        e.preventDefault()
        const found = Object.fromEntries(names.map((name) => [name, errorOf(name)])) as Record<Name, string>
        setErrors(found)
        const first = names.find((name) => found[name])
        if (first) return input(first).focus()
        setMessage(compose(new FormData(form.current!)))
      },
    },
    /** Everything an input needs, apart from its looks. */
    field: (name: Name) => ({
      id: `${uid}-${name}`,
      name,
      'aria-invalid': !!errors[name],
      'aria-describedby': `${uid}-${name}-error`,
      onBlur: () => input(name).value && setErrors((now) => ({ ...now, [name]: errorOf(name) })),
    }),
  }
}
export type MessageForm<Name extends string> = ReturnType<typeof useMessageForm<Name>>
