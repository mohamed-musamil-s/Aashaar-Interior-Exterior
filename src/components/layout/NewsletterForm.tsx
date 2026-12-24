'use client'

import { useRef, useState } from 'react'
import { site } from '@/content/site'
import { isEmail } from '@/lib/enquiry'

/**
 * There is no mailing-list service yet, so a valid address is confirmed by the visitor's own email.
 * To connect a service, replace the body of `submit`.
 */
export function NewsletterForm() {
  const input = useRef<HTMLInputElement>(null)
  const [state, setState] = useState<{ error?: string; email?: string }>({})

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const email = input.current!.value.trim()
    if (isEmail(email)) return setState({ email })
    setState({ error: 'Please enter an email like name@example.com.' })
    input.current!.focus()
  }

  const link = `mailto:${site.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please add ${state.email} to your newsletter.`)}`
  return (
    <>
      <form className="news" noValidate onSubmit={submit}>
        <label className="sr" htmlFor="news-email">
          Your email
        </label>
        <input
          ref={input}
          id="news-email"
          type="email"
          placeholder="Your email"
          autoComplete="email"
          required
          aria-invalid={!!state.error}
          aria-describedby="news-note"
          onChange={() => setState({})}
        />
        <button>Subscribe</button>
      </form>
      <p className="note" id="news-note" role="status">
        {state.error}
        {state.email && (
          <>
            One last step:{' '}
            <a className="under" href={link}>
              send us a quick email
            </a>{' '}
            to confirm.
          </>
        )}
      </p>
    </>
  )
}
