import { Fragment } from 'react'

const words = (text: string) =>
  text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="wd">
        <span>{word}</span>
      </span>
    </Fragment>
  ))

/** Section title. Its words rise into place, then `strong` is painted onto a brush stroke. */
export function RiseHeading({ before, strong, after }: { before: string; strong: string; after?: string }) {
  return (
    <h2 data-lines>
      {words(before)} <b className={after ? 'swash inline' : 'swash'}>{words(strong)}</b>
      {after && <> {words(after)}</>}
    </h2>
  )
}
