'use client'

import { useEffect, useRef, useState } from 'react'
import { ButtonLink, SubmitButton } from '@/components/ui/Button'
import { services } from '@/content/home'
import { site } from '@/content/site'
import { composeFeedback, rules } from '@/lib/enquiry'

const checks = {
  name: rules.name,
  feedback: (v: string) => (v.trim() ? '' : 'Please write a few words about the work.'),
}
type Field = keyof typeof checks
const fields = Object.keys(checks) as Field[]

/** Like the quote form: the visitor sends it from their own WhatsApp or email, and nothing is stored or published. */
export function FeedbackForm() {
  const form = useRef<HTMLFormElement>(null)
  const ready = useRef<HTMLParagraphElement>(null)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (message) ready.current?.focus()
  }, [message])

  const input = (name: Field) => form.current!.elements.namedItem(name) as HTMLInputElement
  function submit(e: React.FormEvent) {
    e.preventDefault()
    const found = Object.fromEntries(fields.map((name) => [name, checks[name](input(name).value)])) as Record<Field, string>
    setErrors(found)
    const first = fields.find((name) => found[name])
    if (first) return input(first).focus()
    setMessage(composeFeedback(new FormData(form.current!)))
  }
  const shared = (name: Field) => ({
    id: `fb-${name}`,
    name,
    required: true,
    'aria-invalid': !!errors[name],
    'aria-describedby': `fb-${name}-error`,
  })
  const error = (name: Field) => (
    <p className="err" id={`fb-${name}-error`}>
      {errors[name]}
    </p>
  )

  return (
    <div className="au-form" id="leave-feedback">
      <div>
        <h3>Did we work for you?</h3>
        <p>Tell us how it went. Your message opens in your own WhatsApp or email, ready to send to us.</p>
      </div>
      <form ref={form} noValidate onSubmit={submit} onChange={() => setMessage('')}>
        <div className="field">
          <label htmlFor="fb-name">Your name</label>
          <input {...shared('name')} autoComplete="name" />
          {error('name')}
        </div>
        <fieldset className="field">
          <legend>
            What did we do for you? <em>(optional)</em>
          </legend>
          <div className="pick">
            {services.map(({ t }) => (
              <label key={t}>
                <input type="checkbox" name="work" value={t} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field">
          <label htmlFor="fb-feedback">Your feedback</label>
          <textarea {...shared('feedback')} rows={4} />
          {error('feedback')}
        </div>
        <div className="send">
          {message ? (
            <>
              <p className="note" ref={ready} tabIndex={-1} role="status">
                Thank you. How would you like to send it?
              </p>
              <ButtonLink href={`${site.whatsapp}?text=${encodeURIComponent(message)}`}>Send on WhatsApp</ButtonLink>
              <ButtonLink
                href={`mailto:${site.email}?subject=${encodeURIComponent('Feedback')}&body=${encodeURIComponent(message)}`}
                look="soft"
              >
                Send by email
              </ButtonLink>
            </>
          ) : (
            <SubmitButton>Send Feedback</SubmitButton>
          )}
        </div>
      </form>
    </div>
  )
}
