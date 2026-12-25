'use client'

import type { ComponentProps, ReactNode } from 'react'
import { composeEnquiry, rules, type EnquiryField } from '@/lib/enquiry'
import { services } from '../services'
import { caption, Choices, control, Optional, Problem, Send } from './parts'
import { useMessageForm } from './use-message-form'

/** The same quote form as LetterForm, set out plainly for the drawer. */
export function QuoteForm({ service }: { service?: string }) {
  const form = useMessageForm<EnquiryField>(rules, composeEnquiry)
  const { errors, field } = form

  const text = (name: EnquiryField, label: ReactNode, input: ComponentProps<'input'>) => (
    <div>
      <label htmlFor={field(name).id} className={caption}>
        {label}
      </label>
      <input {...field(name)} {...input} className={control} />
      <Problem field={field(name)}>{errors[name]}</Problem>
    </div>
  )
  return (
    <form {...form.form} className="drawer-items space-y-6">
      <fieldset>
        <legend className={caption}>What do you need?</legend>
        <Choices name="service" type="checkbox" options={services.map((s) => s.name)} chosen={service} />
      </fieldset>
      <fieldset>
        <legend className={caption}>Where is the work?</legend>
        <Choices name="where" type="radio" options={['Interior', 'Exterior', 'Both']} />
      </fieldset>
      {text(
        'area',
        <>
          Approximate area in sq ft
          <Optional />
        </>,
        { inputMode: 'numeric' },
      )}
      {text('name', 'Your name', { autoComplete: 'name', required: true })}
      {text('phone', 'Your phone number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', required: true })}
      {text('email', 'Your email', { type: 'email', autoComplete: 'email', required: true })}
      <div>
        <label htmlFor={field('message').id} className={caption}>
          Your message
        </label>
        <textarea {...field('message')} rows={3} required className={control} />
        <Problem field={field('message')}>{errors.message}</Problem>
      </div>
      <Send form={form} label="Send Now" prompt="Your enquiry is ready. How would you like to send it?" subject="Quote request" />
    </form>
  )
}
