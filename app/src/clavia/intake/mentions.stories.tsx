// Naming a colleague in the note composer (LB-96).
//
// WHY A HARNESS AND NOT `RequestPage`. The composer lives inside `RequestPage`, which reads a
// request, a thread and the app's people through the platform SDK behind a provider `main.tsx`
// mounts; rendering it here would need all of that mocked, and a mocked write is a story about the
// mock — the same reason `CommentsPane.stories.tsx` stories the pieces and not the pane.
//
// What the harness does NOT fake is the behaviour. The at sign token, who the list offers, what
// survives an edit and where the highlight falls all come from `./mentions`, and the card is the
// app's own `PeopleMenu` — the same one Assign and Add a stakeholder use. The composer row carries
// the classnames the real one carries (`mx-rq-composer rqx-compose rqx-compose--rich`, `rqx-c-row`,
// `rqx-c-b`), so what is drawn here is what the page draws. Only the request behind it is absent.
import type { Meta, StoryObj } from '@storybook/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Face } from '@/clavia/shared/Face'
import { PeopleMenu } from '@/clavia/shared/Menus'
import { measureCaret } from './caretPoint'
import {
  insertMention,
  keptMentions,
  mentionCaret,
  mentionParts,
  mentionRows,
  scanMention,
  type MentionPerson,
  type MentionScan,
} from './mentions'

const meta: Meta = { title: 'Intake/Mentions' }
export default meta

/** The app's platform users, as `usePeople().users` hands them over. */
const USERS: MentionPerson[] = [
  { id: 'u-ana', name: 'Ana Beltran', email: 'ana.beltran@lumen.io' },
  { id: 'u-dev', name: 'Dev Anand', email: 'dev.anand@lumen.io' },
  { id: 'u-elena', name: 'Elena Ruiz', email: 'elena.ruiz@lumen.io' },
  { id: 'u-marcus', name: 'Marcus Lee', email: 'marcus.lee@lumen.io' },
  { id: 'u-priya', name: 'Priya Raman', email: 'priya.raman@lumen.io' },
  { id: 'u-zoe', name: 'Zoe Park', email: 'zoe.park@lumen.io' },
]
/** who is signed in — left out of their own list */
const ME = 'u-marcus'

const SEND = (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
  </svg>
)
const AT = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="3.6" />
    <path d="M15.6 12v1.4a2.6 2.6 0 0 0 5.2 0V12a8.8 8.8 0 1 0-3.5 7" />
  </svg>
)

function Composer({ start = '', openAt }: { start?: string; openAt?: MentionScan }) {
  const [note, setNote] = useState(start)
  const [picked, setPicked] = useState<MentionPerson[]>([])
  const [mentionAt, setMentionAt] = useState<MentionScan | null>(openAt ?? null)
  const box = useRef<HTMLTextAreaElement>(null)
  // The anchor is held in STATE, not a ref, because a story may start with the list already open:
  // on the first render a ref is still null and nothing would re-render to pick it up, so the card
  // would never appear. A callback ref re-renders the moment the button mounts. (On the page the
  // ref is enough — the list only opens on a click, which re-renders anyway.)
  const [btn, setBtn] = useState<HTMLButtonElement | null>(null)
  // Where the card is PLACED — under the caret (LB-162) — as against what it is anchored to,
  // which stays the button so a press on it still toggles. The page does exactly this.
  const [point, setPoint] = useState<{ left: number; top: number; bottom: number } | null>(null)
  useLayoutEffect(() => {
    setPoint(mentionAt && box.current ? measureCaret(box.current, mentionCaret(mentionAt)) : null)
  }, [mentionAt, note])

  const rows = mentionRows(USERS, { meId: ME, query: mentionAt?.query ?? '' })

  const open = () => {
    const caret = box.current?.selectionStart ?? note.length
    const lead = caret > 0 && !/\s$/.test(note.slice(0, caret)) ? ' ' : ''
    setNote(note.slice(0, caret) + lead + '@' + note.slice(caret))
    setMentionAt({ from: caret + lead.length, query: '' })
    box.current?.focus()
  }

  const pick = (id: string) => {
    const person = rows.find((u) => u.id === id)
    if (!person || !mentionAt) return
    const next = insertMention(note, mentionAt, person.name)
    setNote(next.value)
    setPicked((was) => (was.some((p) => p.id === person.id) ? was : [...was, person]))
    setMentionAt(null)
  }

  return (
    <div style={{ display: 'grid', gap: 14, width: 560 }}>
      <div className="mx-rq-composer rqx-compose rqx-compose--rich">
        <div className="rqx-c-row">
          <textarea
            ref={box}
            className="mx-reply-in"
            rows={1}
            placeholder="Add a comment"
            aria-label="Add an internal note"
            value={note}
            onChange={(e) => {
              setNote(e.target.value)
              setMentionAt(scanMention(e.target.value, e.target.selectionStart ?? e.target.value.length))
            }}
          />
          <button
            ref={setBtn}
            className="rqx-c-b"
            type="button"
            aria-label="Mention someone"
            onClick={() => (mentionAt ? setMentionAt(null) : open())}
          >
            {AT}
          </button>
          <button className="mx-rq-send" type="button" disabled={!note.trim()} aria-label="Send">
            {SEND}
          </button>
        </div>
      </div>
      {mentionAt && btn && (
        <PeopleMenu
          anchor={btn}
          at={point ?? undefined}
          label="Mention someone"
          head="Mention someone"
          sub="They are named in the note. Nobody is notified yet."
          rows={rows.map((u) => ({
            key: u.id,
            name: u.name,
            sub: u.email,
            face: <Face name={u.name} className="pb-av mx-ap-av" />,
          }))}
          empty="Nobody to name here."
          onPick={pick}
          onClose={() => setMentionAt(null)}
        />
      )}
      {/* What would go to the automation, which is the point of the whole path: only the people
          still named in the words, never everybody who was ever picked. */}
      <pre style={{ margin: 0, font: '12px/1.5 ui-monospace, monospace', color: 'var(--text-faint)' }}>
        mentions: {JSON.stringify(keptMentions(note.trim(), picked))}
      </pre>
    </div>
  )
}

/** A posted line, drawn the way the thread draws one. */
function Line({ text, mentions }: { text: string; mentions?: { name?: string }[] }) {
  return (
    <div className="rqx is-note is-said" style={{ width: 560 }}>
      <div className="rqx-h">
        <span className="rqx-who">Marcus Lee</span> <span className="rqx-what">commented</span>
      </div>
      <div className="rqx-t is-note">
        {mentionParts(text, mentions).map((p, i) =>
          p.at ? (
            <span className="rqx-at" key={i}>
              {p.text}
            </span>
          ) : (
            <span key={i}>{p.text}</span>
          ),
        )}
      </div>
    </div>
  )
}

export const PickerOpen: StoryObj = {
  name: 'The picker open, on a typed at sign',
  render: () => <Composer start="Can you look at @" openAt={{ from: 16, query: '' }} />,
}

export const PickerNarrowed: StoryObj = {
  name: 'The picker narrowed by what has been typed after the at sign',
  render: () => <Composer start="Can you look at @an" openAt={{ from: 16, query: 'an' }} />,
}

export const PickerEmpty: StoryObj = {
  name: 'Nothing matches what was typed',
  render: () => <Composer start="Can you look at @qqq" openAt={{ from: 16, query: 'qqq' }} />,
}

export const Composing: StoryObj = {
  name: 'Shut — type an at sign, or press the button, to open it',
  render: () => <Composer start="Exclusivity in the UAE is outside the playbook." />,
}

export const Posted: StoryObj = {
  name: 'A posted line, with the name it names drawn apart from the words',
  render: () => (
    <div style={{ display: 'grid', gap: 18 }}>
      <Line
        text="@Zoe Park can you look at clause 7 before Thursday?"
        mentions={[{ name: 'Zoe Park' }]}
      />
      <Line
        text="Agreed with @Ana Beltran and @Dev Anand — the cap stays at 3 years."
        mentions={[{ name: 'Ana Beltran' }, { name: 'Dev Anand' }]}
      />
      {/* A name nobody picked stored no id, so nothing reaches whoever it meant, and it stays
          plain words rather than looking like a mention that works. */}
      <Line text="@Hermione should weigh in, but she is not in the app." mentions={[{ name: 'Zoe Park' }]} />
    </div>
  ),
}
