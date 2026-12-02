// Area F — the grouping card (Upload with more than one file, and every Extract): the templates Clavia would
// make and the files under each, then what it left out and why, with a way to bring a file back where the book
// gives one (Use it, Use it anyway, Choose contract). Nothing is built until Build these
// (legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups, extract-group-and-ask).
import type { GroupingCard as Card } from '@/clavia/templates/api/chat'

const DOC = (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z" />
    <path d="M14 3.5V8h4.5" />
  </svg>
)

export default function GroupingCard({ card, busy, onBuild, onBringBack }: { card: Card; busy?: boolean; onBuild: () => void; onBringBack: (file: string) => void }) {
  return (
    <div className="tq tg" role="group" aria-label={card.title}>
      <div className="tq-top">
        <div className="tq-q">
          <b>{card.title}</b>
        </div>
      </div>
      <ul className="tg-groups">
        {card.groups.map((g) => (
          <li key={g.id} className="tg-g">
            <div className="tg-name">{g.name}</div>
            <div className="tg-files">
              {g.files.map((f) => (
                <span key={f} className="tg-file" title={f}>
                  {DOC}
                  <span>{f}</span>
                </span>
              ))}
            </div>
            {g.note && <div className="tg-note">{g.note}</div>}
          </li>
        ))}
      </ul>
      {card.leftOut.length > 0 && (
        <div className="tg-out">
          <div className="tg-out-h">Left out</div>
          {card.leftOut.map((x) => (
            <div key={x.file} className="tg-out-r">
              <span className="tg-out-t">
                <span className="tg-out-f" title={x.file}>
                  {x.file}
                </span>
                <span className="tg-out-why">{x.reason}</span>
              </span>
              {x.bringBack && (
                <button className="btn btn--ghost tg-back" type="button" disabled={busy} onClick={() => onBringBack(x.file)}>
                  {x.bringBack}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="tq-foot">
        <button className="btn btn--primary" type="button" disabled={busy || !card.groups.length} onClick={onBuild}>
          Build these
        </button>
      </div>
    </div>
  )
}
