import Link from 'next/link'
import type { ComponentProps } from 'react'

/** Pages of this site load instantly through Next.js; phone, email and outside links stay ordinary links. */
export function SmartLink({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  if (href.startsWith('/')) return <Link href={href} {...props} />
  const outside = href.startsWith('http')
  return <a href={href} {...(outside && { target: '_blank', rel: 'noopener noreferrer' })} {...props} />
}
