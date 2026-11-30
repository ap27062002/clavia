// The line above Post it to the request that says who else is in the channel (LB-953,
// legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room).

import type { RoomView } from './channelRoom'

export default function RoomNote({ view, loading }: { view: RoomView | null; loading: boolean }) {
  if (loading) return <p className="rqx-room" role="status">Checking who is in the channel…</p>
  if (!view) return null
  return (
    <div className={`rqx-room${view.confirm ? ' is-warn' : ''}`} role="status">
      <p className="rqx-room-line">{view.line}</p>
      {view.people.length > 0 && (
        <p className="rqx-room-names">
          {view.people.map((p, i) => (
            <span key={`${p.name}-${i}`} className={p.outside ? 'is-outside' : undefined}>
              {i > 0 ? ', ' : ''}
              {p.name}
              {p.outside ? ' (not on this request)' : ''}
            </span>
          ))}
        </p>
      )}
    </div>
  )
}
