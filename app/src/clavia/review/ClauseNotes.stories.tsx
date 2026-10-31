// The clause note and its audience, on their own (LB-163).
//
// WHY THE PIECES AND NOT `ReviewScreen`. The screen calls `useDecideClause`, which reaches the
// platform SDK through a provider `main.tsx` mounts; rendering it here would need that mocked,
// and a mocked write is a story about the mock. The four pieces below — `AudienceToggle`,
// `ClauseNoteComposer`, `ClauseNoteCard`, `ClauseNotesColumn` — are pure and take their
// callbacks as props, which is the same split `CommentsPane.stories.tsx` makes.
//
// The frame is `.cv-serif` on a white page, because that is the column the margin hangs off:
// a note measured outside it is a different component on screen.
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { AudienceBadge, AudienceToggle, ClauseNoteCard, ClauseNoteComposer, ClauseNotesColumn, NoteCountMark } from './ClauseNotes'
import type { ClauseNote, NoteAudience } from './noteAudience'

const meta: Meta = { title: 'Review/Clause notes' }
export default meta

const HOUR = 36e5

const note = (over: Partial<ClauseNote> = {}): ClauseNote => ({
  id: 'n1',
  text: 'They want five years of survival on confidentiality. We cap it at two — ask for two, settle at three.',
  audience: 'internal',
  by: 'You',
  at: Date.now() - 2 * HOUR,
  ...over,
})

const SUGGESTION =
  'We can agree to confidentiality obligations surviving for two (2) years from termination, consistent with our standard position.'

/** The contract column, so a margin note sits where it really sits. */
function Paper({ children, width = 760 }: { children: React.ReactNode; width?: number }) {
  return (
    <div className="cv-app" style={{ width, background: 'var(--cv-bg)', padding: 24 }}>
      <div className="cv-serif text-[14.5px] leading-7 text-[var(--cv-text)]">{children}</div>
    </div>
  )
}

/** A clause's paragraph, for the column to hang beside. */
function Clause({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative mb-6" style={{ maxWidth: 420 }}>
      <h3 className="mb-1 text-[15px] font-semibold">Confidentiality</h3>
      <p className="mb-3">
        The obligations of confidentiality shall survive termination of this Agreement for a period of five (5) years.
      </p>
      {children}
    </div>
  )
}

/* ── the states ────────────────────────────────────────────────────────────── */

export const Toggle: StoryObj = {
  name: 'The audience toggle — both states, both sizes',
  render: function Render() {
    const [a, setA] = useState<NoteAudience>('internal')
    const [b, setB] = useState<NoteAudience>('theirs')
    return (
      <Paper width={420}>
        <div className="flex flex-col gap-4 font-sans">
          <div>
            <p className="mb-1 text-xs text-[var(--cv-text-soft)]">Composer size — click to switch</p>
            <AudienceToggle value={a} onChange={setA} />
          </div>
          <div>
            <p className="mb-1 text-xs text-[var(--cv-text-soft)]">In-card edit size</p>
            <AudienceToggle value={b} onChange={setB} small />
          </div>
          <div>
            <p className="mb-1 text-xs text-[var(--cv-text-soft)]">Disabled, while a save is in flight</p>
            <AudienceToggle value="internal" onChange={() => {}} disabled />
          </div>
          <div className="flex items-center gap-4">
            {/* `unsaved` is how they really appear on a saved note: the audience word on its
                own would read as recorded, and nothing records it. */}
            <p className="text-xs text-[var(--cv-text-soft)]">The badges, as a saved note wears them:</p>
            <AudienceBadge audience="internal" unsaved />
            <AudienceBadge audience="theirs" unsaved />
          </div>
          <div className="flex items-center gap-4">
            <p className="text-xs text-[var(--cv-text-soft)]">The row bubble:</p>
            <NoteCountMark notes={[note()]} />
            <NoteCountMark notes={[note(), note({ id: 'n2', audience: 'theirs' })]} />
          </div>
        </div>
      </Paper>
    )
  },
}

export const Composer: StoryObj = {
  name: 'The composer — empty, with the wording on offer',
  render: function Render() {
    const [saved, setSaved] = useState<string | null>(null)
    return (
      <Paper width={420}>
        <div className="font-sans" style={{ maxWidth: 260 }}>
          <ClauseNoteComposer
            suggestion={SUGGESTION}
            onSave={(text, audience) => setSaved(`${audience}: ${text}`)}
            onCancel={() => setSaved('cancelled')}
          />
          {/* The box opens EMPTY and the chip is one click away; Cmd/Ctrl+Enter saves,
              Escape cancels. */}
          <p className="mt-3 text-[11px] text-[var(--cv-text-soft)]">{saved ?? 'Nothing saved yet.'}</p>
        </div>
      </Paper>
    )
  },
}

export const ComposerNoSuggestion: StoryObj = {
  name: 'The composer — no playbook wording, so no chip',
  render: () => (
    <Paper width={420}>
      <div className="font-sans" style={{ maxWidth: 260 }}>
        <ClauseNoteComposer suggestion="" onSave={() => {}} onCancel={() => {}} />
      </div>
    </Paper>
  ),
}

export const Cards: StoryObj = {
  name: 'A saved note — internal, for them, and being edited',
  render: function Render() {
    const [editing, setEditing] = useState<string | null>('n3')
    return (
      <Paper width={420}>
        <div className="flex flex-col gap-3 font-sans" style={{ maxWidth: 260 }}>
          {[
            note({ id: 'n1' }),
            note({ id: 'n2', audience: 'theirs', text: 'We can live with three years here, but not five.' }),
            note({ id: 'n3', text: 'Edit me — the toggle in the card changes the audience after the fact.' }),
          ].map((n) => (
            <ClauseNoteCard
              key={n.id}
              note={n}
              editing={editing === n.id}
              onEdit={() => setEditing(n.id)}
              onEditCancel={() => setEditing(null)}
              onEditSave={() => setEditing(null)}
              onDelete={() => {}}
            />
          ))}
        </div>
      </Paper>
    )
  },
}

export const Margin: StoryObj = {
  name: 'In the margin — the connector goes gold when one note is for them',
  render: function Render() {
    const [editing, setEditing] = useState<string | null>(null)
    const column = (notes: ClauseNote[]) => (
      <ClauseNotesColumn
        notes={notes}
        editingId={editing}
        onEdit={setEditing}
        onEditCancel={() => setEditing(null)}
        onEditSave={() => setEditing(null)}
        onDelete={() => {}}
      />
    )
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Paper>
          <p className="mb-2 font-sans text-xs text-[var(--cv-text-soft)]">All internal — the connector stays grey</p>
          <Clause>{column([note({ id: 'a' })])}</Clause>
        </Paper>
        <Paper>
          <p className="mb-2 font-sans text-xs text-[var(--cv-text-soft)]">
            One of them is for the other side — the connector and its dot go gold
          </p>
          <Clause>
            {column([
              note({ id: 'b' }),
              note({ id: 'c', audience: 'theirs', text: 'Three years is our fallback. Flagging it to them.' }),
            ])}
          </Clause>
        </Paper>
      </div>
    )
  },
}

export const MarginComposing: StoryObj = {
  name: 'In the margin — writing a second note under the first',
  render: () => (
    <Paper>
      <Clause>
        <ClauseNotesColumn
          notes={[note({ id: 'a', audience: 'theirs' })]}
          editingId={null}
          onEdit={() => {}}
          onEditCancel={() => {}}
          onEditSave={() => {}}
          onDelete={() => {}}
          footer={<ClauseNoteComposer suggestion={SUGGESTION} onSave={() => {}} onCancel={() => {}} />}
        />
      </Clause>
    </Paper>
  ),
}

export const Stacked: StoryObj = {
  name: 'Stacked — a document version has one block of text, so there is no margin',
  render: () => (
    <Paper width={520}>
      <p className="mb-1 font-sans text-[11px] font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">
        Confidentiality
      </p>
      <ClauseNotesColumn
        notes={[note({ id: 'a' }), note({ id: 'b', audience: 'theirs' })]}
        editingId={null}
        onEdit={() => {}}
        onEditCancel={() => {}}
        onEditSave={() => {}}
        onDelete={() => {}}
        stacked
      />
    </Paper>
  ),
}
