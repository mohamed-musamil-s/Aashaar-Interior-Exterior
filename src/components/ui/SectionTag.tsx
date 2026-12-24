export const twoDigits = (n: number) => String(n).padStart(2, '0')

export function SectionTag({ n, children }: { n: number; children: string }) {
  return (
    <p className="tag" data-rise>
      <b>{twoDigits(n)}</b>
      <span>{children}</span>
    </p>
  )
}
