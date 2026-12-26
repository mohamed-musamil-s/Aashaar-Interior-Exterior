/** A menu word that rolls up on hover while the same word follows it in blue. The colour is the only mark, with no shape behind it. */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  )
}
