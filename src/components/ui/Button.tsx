import { Icon } from './Icons'
import { SmartLink } from './SmartLink'

type Look = 'blue' | 'soft' | 'amber'

function Label({ children }: { children: string }) {
  return (
    <>
      <span className="roll" data-text={children}>
        <span>{children}</span>
      </span>
      <i>
        <Icon name="arrow" />
      </i>
    </>
  )
}

export function ButtonLink({ href, look = 'blue', children }: { href: string; look?: Look; children: string }) {
  return (
    <SmartLink className={look === 'blue' ? 'btn' : `btn ${look}`} href={href} data-magnetic>
      <Label>{children}</Label>
    </SmartLink>
  )
}

export function SubmitButton({ children }: { children: string }) {
  return (
    <button className="btn" data-magnetic>
      <Label>{children}</Label>
    </button>
  )
}
