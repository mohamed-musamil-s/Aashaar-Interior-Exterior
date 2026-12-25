'use client'

import { composeFeedback, rules } from '@/lib/enquiry'
import { services } from '../services'
import { caption, Choices, control, Optional, Problem, Send } from './parts'
import { useMessageForm } from './use-message-form'

const checks = { name: rules.name, feedback: (v: string) => (v.trim() ? '' : 'Please write a few words about the work.') }

/** Like the quote form: the visitor sends it from their own WhatsApp or email, and nothing is stored or published. */
export function FeedbackForm() {
  const form = useMessageForm(checks, composeFeedback)
  const { errors, field } = form
  return (
    <form {...form.form} className="space-y-6">
      <div>
        <label htmlFor={field('name').id} className={caption}>
          Your name
        </label>
        <input {...field('name')} autoComplete="name" required className={control} />
        <Problem field={field('name')}>{errors.name}</Problem>
      </div>
      <fieldset>
        <legend className={caption}>
          What did we do for you?
          <Optional />
        </legend>
        <Choices name="work" type="checkbox" options={services.map((s) => s.name)} />
      </fieldset>
      <div>
        <label htmlFor={field('feedback').id} className={caption}>
          Your feedback
        </label>
        <textarea {...field('feedback')} rows={4} required className={control} />
        <Problem field={field('feedback')}>{errors.feedback}</Problem>
      </div>
      <Send form={form} label="Send Feedback" prompt="Thank you. How would you like to send it?" subject="Feedback" />
    </form>
  )
}
