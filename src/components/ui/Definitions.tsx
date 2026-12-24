import type { Pair } from '@/content/services'

export function Definitions({ items }: { items: Pair[] }) {
  return (
    <dl className="defs">
      {items.map(([title, text]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  )
}
