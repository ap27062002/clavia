// Drawing a posted line that names somebody (LB-96, shared by LB-162).
//
// This was private to the activity timeline until the comments pane needed exactly the same
// thing. It is here rather than copied so there is ONE answer to "which names are drawn apart
// from the words", and `mentions.ts` stays the one place that decides it — this file only turns
// that answer into elements.

import { Fragment } from 'react'
import { mentionParts } from './mentions'

/**
 * The words of a posted line, with the names the line NAMES drawn apart from them.
 *
 * The stored text holds no markup — the name is just there in the sentence, which is the
 * reference's own way with an at sign — so the runs are worked out on the way to the screen from
 * the mentions the line stored. A name nobody picked stays plain words, because no id was stored
 * for it and nothing reaches whoever it meant.
 *
 * A line that stored no mentions is returned as the string it is, untouched: that is every reply
 * in the comments pane, because `Change Comment` has no field on a reply for a mention to go in.
 */
export function Words({
  text,
  mentions,
  atClass = 'rqx-at',
}: {
  text: string
  mentions?: { name?: string }[]
  /** the class a named person is drawn with: the timeline's `rqx-at`, or the comments pane's `wd-at` */
  atClass?: string
}) {
  if (!mentions?.length) return <>{text}</>
  return (
    <>
      {mentionParts(text, mentions).map((p, i) =>
        p.at ? (
          <span className={atClass} key={i}>
            {p.text}
          </span>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  )
}
