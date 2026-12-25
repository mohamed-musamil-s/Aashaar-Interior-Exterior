'use client'

import { useEffect, type ComponentProps, type ReactNode } from 'react'
import { composeEnquiry, rules, type EnquiryField } from '@/lib/enquiry'
import { services } from '../services'
import { Choices, Problem, Send } from './parts'
import { useMessageForm } from './use-message-form'

const gap =
  'min-w-0 border-0 border-b-2 border-control bg-transparent px-1 pb-1 font-semibold text-blue transition-colors placeholder:font-normal placeholder:text-body focus:border-blue focus:outline-none aria-invalid:border-amber'

/**
 * The quote form as a short letter with gaps to fill in. `onProgress` reports how many of the three main answers (name,
 * service and phone) are in place, which moves the door beside it, and whether the letter is ready to send.
 */
export function LetterForm({ service, onProgress }: { service?: string; onProgress: (answers: number, ready: boolean) => void }) {
  const form = useMessageForm<EnquiryField>(rules, composeEnquiry)
  const { errors, message, field, errorOf } = form

  const report = () => {
    const chosen = form.form.ref.current!.querySelector('[name=service]:checked')
    onProgress(Number(!errorOf('name')) + Number(!!chosen) + Number(!errorOf('phone')), false)
  }
  useEffect(() => {
    if (message) onProgress(3, true)
  }, [message, onProgress])

  const line = (name: EnquiryField, says: ReactNode, input: ComponentProps<'input'>, after?: string) => (
    <div>
      <div className="flex items-baseline gap-2">
        <label htmlFor={field(name).id} className="shrink-0">
          {says}
        </label>
        <input {...field(name)} {...input} className={`${gap} flex-1`} />
        {after && <span>{after}</span>}
      </div>
      <Problem field={field(name)}>{errors[name]}</Problem>
    </div>
  )

  return (
    <form
      {...form.form}
      onChange={() => {
        form.form.onChange()
        report()
      }}
      className="space-y-6 text-lg leading-7 text-ink sm:text-[1.375rem] sm:leading-8"
    >
      {line('name', 'Hello, I’m', { autoComplete: 'name', required: true, placeholder: 'your name' })}
      <fieldset>
        <legend>and I need</legend>
        <Choices name="service" type="checkbox" options={services.map((s) => s.name)} chosen={service} />
      </fieldset>
      <fieldset>
        <legend>The work is</legend>
        <Choices name="where" type="radio" options={['Interior', 'Exterior', 'Both']} />
      </fieldset>
      {line('area', 'and covers about', { inputMode: 'numeric', placeholder: 'optional' }, 'sq ft')}
      {line('phone', 'Please call me on', {
        type: 'tel',
        inputMode: 'tel',
        autoComplete: 'tel',
        required: true,
        placeholder: 'your number',
      })}
      {line('email', 'or write to', { type: 'email', autoComplete: 'email', required: true, placeholder: 'your email' })}
      <div>
        <label htmlFor={field('message').id}>Here is a little more:</label>
        <textarea
          {...field('message')}
          rows={2}
          required
          placeholder="what you need, in your own words"
          className={`${gap} mt-1 block field-sizing-content max-h-60 min-h-18 w-full resize-none`}
        />
        <Problem field={field('message')}>{errors.message}</Problem>
      </div>
      <Send form={form} label="Send Now" prompt="Your enquiry is ready. How would you like to send it?" subject="Quote request" />
    </form>
  )
}
