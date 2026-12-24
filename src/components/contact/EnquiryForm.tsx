'use client'

import { useEffect, useRef, useState, type InputHTMLAttributes } from 'react'
import { ButtonLink, SubmitButton } from '@/components/ui/Button'
import { services } from '@/content/home'
import { site } from '@/content/site'
import { composeEnquiry, rules, type EnquiryField } from '@/lib/enquiry'

type Errors = Partial<Record<EnquiryField, string>>
const fields = Object.keys(rules) as EnquiryField[]

function Choices({
  name,
  legend,
  options,
  type,
}: {
  name: string
  legend: string
  options: string[]
  type: 'radio' | 'checkbox'
}) {
  return (
    <fieldset className="field wide">
      <legend>{legend}</legend>
      <div className="pick">
        {options.map((option) => (
          <label key={option}>
            <input type={type} name={name} value={option} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/**
 * Checks the enquiry, then lets the visitor send it from their own WhatsApp or email, so nothing is stored on the site.
 * To deliver enquiries another way, send `message` from `submit`.
 */
export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null)
  const ready = useRef<HTMLParagraphElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (message) ready.current?.focus()
  }, [message])

  const valueOf = (name: EnquiryField) => (form.current!.elements.namedItem(name) as HTMLInputElement).value

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const found = Object.fromEntries(fields.map((name) => [name, rules[name](valueOf(name))])) as Record<EnquiryField, string>
    setErrors(found)
    const first = fields.find((name) => found[name])
    if (first) return (form.current!.elements.namedItem(first) as HTMLElement).focus()
    setMessage(composeEnquiry(new FormData(form.current!)))
  }

  const text = (
    name: EnquiryField,
    label: React.ReactNode,
    props: InputHTMLAttributes<HTMLInputElement> & { wide?: boolean } = {},
  ) => {
    const { wide, ...input } = props
    const shared = {
      id: name,
      name,
      'aria-invalid': !!errors[name],
      'aria-describedby': `${name}-error`,
      onBlur: () => valueOf(name) && setErrors((now) => ({ ...now, [name]: rules[name](valueOf(name)) })),
    }
    return (
      <div className={wide ? 'field wide' : 'field'}>
        <label htmlFor={name}>{label}</label>
        {name === 'message' ? <textarea {...shared} rows={4} required /> : <input {...input} {...shared} />}
        <p className="err" id={`${name}-error`}>
          {errors[name]}
        </p>
      </div>
    )
  }

  return (
    <form className="quote" ref={form} noValidate onSubmit={submit} onChange={() => setMessage('')}>
      {text('name', 'Your name', { autoComplete: 'name', required: true })}
      {text('phone', 'Your phone number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', required: true })}
      {text('email', 'Your email', { type: 'email', autoComplete: 'email', required: true, wide: true })}
      <Choices name="service" legend="What do you need?" options={services.map((s) => s.t)} type="checkbox" />
      <Choices name="where" legend="Where is the work?" options={['Interior', 'Exterior', 'Both']} type="radio" />
      {text(
        'area',
        <>
          Approximate area in sq ft <em>(optional)</em>
        </>,
        { inputMode: 'numeric', wide: true },
      )}
      {text('message', 'Your message', { wide: true })}
      <div className="wide send">
        {message ? (
          <>
            <p className="note" ref={ready} tabIndex={-1} role="status">
              Your enquiry is ready. How would you like to send it?
            </p>
            <ButtonLink href={`${site.whatsapp}?text=${encodeURIComponent(message)}`}>Send on WhatsApp</ButtonLink>
            <ButtonLink
              href={`mailto:${site.email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(message)}`}
              look="soft"
            >
              Send by email
            </ButtonLink>
          </>
        ) : (
          <SubmitButton>Send Now</SubmitButton>
        )}
      </div>
    </form>
  )
}
