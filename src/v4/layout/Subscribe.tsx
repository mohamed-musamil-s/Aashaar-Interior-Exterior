'use client'

import { useRef, useState } from 'react'
import { Logo } from '@/components/brand/Logo'
import { site } from '@/content/site'
import { isEmail } from '@/lib/enquiry'

const FLAP = 'M0 0H320L172 117Q160 126 148 117Z'

/**
 * The newsletter, as a letter in the post. The visitor's address appears on the letter while they type; sending slides it
 * into the envelope, which closes and turns over, stamped and addressed. The envelope is only a picture of what the form
 * already says. Styles: `.post` in v4.css.
 *
 * There is no mailing-list service yet, so a valid address is confirmed by the visitor's own email.
 * To connect a service, replace the body of `submit`.
 */
export function Subscribe() {
  const input = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'writing' | 'wrong' | 'sent'>('writing')
  const address = email.trim()

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (isEmail(address)) return setState('sent')
    setState('wrong')
    input.current!.focus()
  }

  const link = `mailto:${site.email}?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(`Please add ${address} to your newsletter.`)}`

  return (
    <section aria-labelledby="news-title" className="post on-dark overflow-hidden bg-blue text-white">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-x-16 gap-y-2 py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:py-9">
        <div>
          <h2 id="news-title" className="text-h2 text-balance">
            Subscribe to our newsletter
          </h2>
          <p className="text-lead mt-3">Stay updated with our latest news and offers.</p>
          <form
            noValidate
            onSubmit={submit}
            className="mt-6 flex max-w-[34rem] rounded-btn bg-white p-1.5 focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-amber"
          >
            <label className="sr-only" htmlFor="news-email">
              Your email
            </label>
            <input
              ref={input}
              id="news-email"
              type="email"
              value={email}
              placeholder="Your email"
              autoComplete="email"
              required
              aria-invalid={state === 'wrong'}
              aria-describedby="news-note"
              onChange={(e) => {
                setEmail(e.target.value)
                setState('writing')
              }}
              className="min-w-0 flex-1 bg-transparent px-3 text-ink sm:px-4 outline-none placeholder:text-body"
            />
            <button className="min-h-12 cursor-pointer rounded-[4px] bg-amber px-4 font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink sm:px-8">
              Subscribe
            </button>
          </form>
          <p id="news-note" role="status" className="mt-3 min-h-6 text-[0.9375rem] leading-6">
            {state === 'wrong' && 'Please enter an email like name@example.com.'}
            {state === 'sent' && (
              <>
                Thank you! One last step:{' '}
                <a className="font-semibold underline underline-offset-4" href={link}>
                  send us a quick email
                </a>{' '}
                to confirm.
              </>
            )}
          </p>
        </div>

        <div aria-hidden className="post-stage">
          <div className="envelope" data-sent={state === 'sent' || undefined}>
            <div className="envelope-back" />
            <div className="envelope-letter">
              <Logo id="news-letter" className="h-14 w-auto" />
              <b>Latest news and offers</b>
              <span className="envelope-line">{address || 'Your email'}</span>
              <i />
              <i />
            </div>
            <svg className="envelope-pocket" viewBox="0 0 320 200">
              <defs>
                <linearGradient id="fold-side" x2="1">
                  <stop stopColor="#efe9da" />
                  <stop offset="1" stopColor="#fbf8f0" />
                </linearGradient>
                <linearGradient id="fold-low" x2="0" y2="1">
                  <stop stopColor="#fffdf8" />
                  <stop offset="1" stopColor="#efe8d8" />
                </linearGradient>
                <filter id="fold-shade" x="-10%" y="-20%" width="120%" height="140%">
                  <feDropShadow dx="0" dy="-1.5" stdDeviation="2.5" floodColor="#11284b" floodOpacity=".28" />
                </filter>
              </defs>
              <path d="M0 3Q0 0 3 2L166 112 3 199Q0 200 0 197Z" fill="url(#fold-side)" />
              <path d="M0 3Q0 0 3 2L166 112 3 199Q0 200 0 197Z" fill="url(#fold-side)" transform="matrix(-1 0 0 1 320 0)" />
              <path
                d="M4 200Q0 200 3 197L149 97Q160 90 171 97L317 197Q320 200 316 200Z"
                fill="url(#fold-low)"
                filter="url(#fold-shade)"
              />
            </svg>
            <div className="envelope-flap">
              <svg viewBox="0 0 320 126" className="envelope-liner">
                <path d={FLAP} fill="#f3eddf" />
                <path d="M16 0H304L168 107Q160 113 152 107Z" fill="#11284b" />
                <path d="M16 0H304L168 107Q160 113 152 107Z" fill="url(#liner-lines)" />
                <pattern id="liner-lines" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <path d="M0 0V12" stroke="#f5a930" strokeWidth="1.6" opacity=".6" />
                </pattern>
              </svg>
              <svg viewBox="0 0 320 126" className="envelope-outside">
                <path d={FLAP} fill="url(#fold-low)" />
              </svg>
            </div>
            <div className="envelope-front">
              <span className="envelope-address">
                To
                <b>{address || 'Your email'}</b>
              </span>
              <span className="envelope-stamp">
                <span>
                  <Logo id="news-stamp" className="h-full w-auto" />
                </span>
              </span>
              <svg viewBox="0 0 150 60" className="envelope-mark">
                <g fill="none" stroke="#11284b" strokeWidth="1.8">
                  <circle cx="30" cy="30" r="27" />
                  <circle cx="30" cy="30" r="17" />
                  <path d="M58 14q11-7 22 0t22 0 22 0 22 0M61 24q11-7 22 0t22 0 22 0 20 0M61 36q11-7 22 0t22 0 22 0 20 0M58 46q11-7 22 0t22 0 22 0 22 0" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
