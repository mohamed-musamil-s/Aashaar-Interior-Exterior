export type EnquiryField = 'name' | 'phone' | 'email' | 'area' | 'message'

export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value.trim())

/** Each rule returns an error message, or an empty string when the value is fine. */
export const rules: Record<EnquiryField, (value: string) => string> = {
  name: (v) => (v.trim() ? '' : 'Please enter your name.'),
  phone: (v) => (/^\+?[\d\s-]{10,16}$/.test(v.trim()) ? '' : 'Please enter a phone number with at least 10 digits.'),
  email: (v) => (isEmail(v) ? '' : 'Please enter an email like name@example.com.'),
  area: (v) => (!v.trim() || /^[\d,.\s]+$/.test(v) ? '' : 'Please enter the area as a number.'),
  message: (v) => (v.trim() ? '' : 'Please tell us a little about the work.'),
}

/** Turns the form into a readable message for WhatsApp or email. */
export function composeEnquiry(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim()
  const services = data.getAll('service').join(', ')
  const lines: [string, string][] = [
    ['Name', get('name')],
    ['Phone', get('phone')],
    ['Email', get('email')],
    ['Service', services],
    ['Where', get('where')],
    ['Area', get('area') && `${get('area')} sq ft`],
    ['Message', get('message')],
  ]
  return ['Hello Aashaar, I would like a quote.', '', ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n')
}

/** The same for the feedback form on the About page. */
export function composeFeedback(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim()
  const work = data.getAll('work').join(', ')
  return [
    'Hello Aashaar, here is my feedback.',
    '',
    `Name: ${get('name')}`,
    ...(work ? [`Work done: ${work}`] : []),
    `Feedback: ${get('feedback')}`,
  ].join('\n')
}
