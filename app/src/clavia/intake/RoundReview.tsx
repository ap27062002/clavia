// A round, opened (the prototype's mxRoundPage): their changes to one document, point by
// point, each under the clause it sits in. For each, legal takes their wording or keeps ours;
// Create our response turns the decisions into the next version's text.
//
// HIDDEN with the menu item that opens it (REVIEW_IN_VERSION_MENU in RequestPage). The
// playbook reading of each point is not here: the prototype's compare-made rounds carry none
// either ("The playbook has no position on it"). See reviewRound.ts for what waits on the server.
import type { Decision, Round } from '@/clavia/intake/reviewRound'
import { responseSaid, roundSay, segsHtml } from '@/clavia/intake/reviewRound'

const BACK = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 6l-6 6 6 6" />
  </svg>
)

export default function RoundReview({
  round,
  side,
  title,
  decisions,
  onDecide,
  onBack,
  onRespond,
}: {
  round: Round
  /** the counterparty's first name */
  side: string
  /** the document's short name, "MSA" */
  title: string
  decisions: Record<number, Decision>
  onDecide: (row: number, d: Decision | null) => void
  onBack: () => void
  onRespond: () => void
}) {
  const answered = !!round.answered
  return (
    <div className="rqp-host rqp-round" aria-label={`${side}’s changes to the ${title}, v${round.v}`}>
      <header className="rqp-round-head">
        <button className="pb-btn rqp-round-back" type="button" onClick={onBack}>
          {BACK}
          Documents
        </button>
        <div className="rqp-round-t">
          <h1 className="rqp-round-h">
            {side}’s changes to the {title}, v{round.v}
          </h1>
          <span className="mx-created">
            Compared with v{round.base} · {roundSay(round, decisions, side)}
          </span>
        </div>
        <button
          className="pb-btn pb-btn--primary"
          type="button"
          disabled={answered || !round.points.length}
          title={answered ? `Our response is v${round.answered}` : `Their version with ${responseSaid(round, decisions)}`}
          onClick={onRespond}
        >
          Create our response
        </button>
      </header>
      {round.points.length ? (
        <ol className="rqp-round-list">
          {round.points.map((p) => {
            const d = decisions[p.row]
            return (
              <li key={p.row} className="rqp-round-pt">
                <div className="rqp-round-clause">{p.clause}</div>
                <p className="rqp-round-text" dangerouslySetInnerHTML={{ __html: segsHtml(p.segs) }} />
                <div className="mx-created">{side} changed this clause. The playbook has no position on it.</div>
                <div className="rqp-round-pick" role="radiogroup" aria-label={`What to do with ${p.clause}`}>
                  {(
                    [
                      ['take', 'Accept theirs'],
                      ['keep', 'Keep ours'],
                    ] as const
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      role="radio"
                      aria-checked={d === k}
                      disabled={answered}
                      className={`pb-btn${d === k ? ' is-on' : ''}`}
                      onClick={() => onDecide(p.row, d === k ? null : k)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="rqp-round-empty mx-created">
          v{round.v} reads the same as v{round.base}. There is nothing of theirs to answer.
        </p>
      )}
    </div>
  )
}
