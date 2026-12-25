/** Questions and answers that open one by one. The first starts open. `ringed` is the look on the service pages. */
export function Questions({ items, ringed = false }: { items: [question: string, answer: string][]; ringed?: boolean }) {
  const line = ringed ? 'border-ink' : 'border-line'
  return (
    <div className={ringed ? `border-t ${line}` : ''}>
      {items.map(([question, answer], i) => (
        <details key={question} open={i === 0} className={`group border-b ${line}`}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-7 font-semibold text-ink transition-colors hover:text-blue [&::-webkit-details-marker]:hidden">
            {question}
            <span
              aria-hidden
              className={`grid shrink-0 place-items-center ${ringed ? 'size-9 rounded-full border border-current text-ink' : 'size-6 text-blue'}`}
            >
              <Plus />
            </span>
          </summary>
          <p className="max-w-[47.5rem] pb-5 leading-[1.625rem] text-pretty">{answer}</p>
        </details>
      ))}
    </div>
  )
}

/** A plus that loses its upright when the `group` around it is open. */
export const Plus = ({ className = 'size-3.5' }: { className?: string }) => (
  <span className={`relative ${className}`}>
    <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
    <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300 ease-soft group-open:scale-y-0 motion-reduce:transition-none" />
  </span>
)
