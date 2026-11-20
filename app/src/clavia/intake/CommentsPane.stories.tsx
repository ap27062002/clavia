// The comments pane's own pieces, on their own (LB-162).
//
// WHY THE PIECES AND NOT `CommentsPane`. The pane calls `useChangeComment`, which reaches the
// platform SDK through a provider the app mounts in `main.tsx`; rendering it here would need
// that provider mocked, and a mocked write is a story about the mock. The four pieces below —
// `CommentCard`, `Composer`, `StatusFilter`, `CommentsEmpty` — are pure, take their callbacks
// as props, and between them carry every visual state the pane has. They are what this file
// is for: LOOKING at the design, which is what LB-162's polish pass needed and could not get
// from the running app without a tenant.
//
// The wrapper is `.rqp-cpanel` because nearly every rule in `clavia.css` that styles a card is
// scoped to it — a card rendered outside the panel is a different component on screen.
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { AssigneeFilter, CommentCard, CommentsEmpty, Composer, PaneTabs, StatusFilter } from './CommentsPane'
import { NO_ACCESS, shownReplies, type CommentRow, type CommentStatus, type People } from '@/data'

const meta: Meta = { title: 'Intake/Comments pane' }
export default meta

/* ── the people, and the rows ──────────────────────────────────────────────── */

/** The app's users — platform users, as `usePeople()` reads them (`/api/lookup`). */
const USERS = [
  { id: '101', name: 'Grace Coleman', email: 'grace@example.com' },
  { id: '102', name: 'Matt Rivera', email: 'matt@example.com' },
  { id: '103', name: 'Priya Raman', email: 'priya@example.com' },
]

/** The people the pane reads: the session (Grace, 101) and everybody who uses the app. */
const people: People = {
  me: { userId: '101', name: 'Grace Coleman', email: 'grace@example.com', roleIds: [], teamIds: [], access: NO_ACCESS, accessLoading: false, accessError: null, loading: false, error: null },
  users: USERS,
  byId: new Map(USERS.map((u) => [u.id, u])),
  loading: false,
  error: null,
}

/** The fixtures name people by their old member keys; a row stores the platform user id. */
const UID: Record<string, string> = { m1: '101', m2: '102', m3: '103' }

const HOUR = 36e5

/** A thread. Only the fields the card reads are set; the rest are genuinely absent. */
/** `who` names the fixture person (m1–m3); the row itself stores their platform user id. */
const row = ({ who = 'm1', ...over }: Partial<CommentRow> & { who?: string } = {}): CommentRow =>
  ({
    id: 'c1',
    comment_key: 'CM-1',
    document: 'd1',
    version: 3,
    text: 'This survives termination for five years, which is longer than the term itself. We normally cap it at two.',
    quote: 'The obligations of confidentiality shall survive termination of this Agreement for a period of five (5) years.',
    mentions: [],
    status: 'open' as CommentStatus,
    replies: [],
    at: Date.now() - 3 * HOUR,
    ...over,
    who_user_id: over.who_user_id ?? UID[who],
    owner_user_id: over.owner_user_id ?? UID[who],
    who_label: over.who_label ?? USERS.find((u) => u.id === UID[who])?.name,
  }) as CommentRow

const reply = (n: number, who: string, text: string) => ({
  id: `r${n}`,
  who_user_id: UID[who],
  owner_user_id: UID[who],
  who_label: USERS.find((u) => u.id === UID[who])?.name,
  text,
  at: Date.now() - (3 - n) * HOUR,
  edited: false,
})

/** The pane's frame, so a card is measured inside the panel that styles it. */
function Panel({ children, width = 420 }: { children: React.ReactNode; width?: number }) {
  return (
    <aside className="rqp-cpanel" style={{ display: 'flex', width, background: 'var(--surface)' }} aria-label="Comments">
      {children}
    </aside>
  )
}

/** The pane's head, as the pane draws it: the title and + Comment, nothing else (the prototype's `rqp-cp-head`). */
function Head() {
  return (
    <div className="rqp-cp-head">
      <b>Comments</b>
      <span className="pb-grow" />
      <button className="rqp-cp-add" type="button">
        <span>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 6v12M6 12h12" />
          </svg>
        </span>
        Comment
      </button>
    </div>
  )
}

/** A card wired to real `open` state, so clicking one in the story opens it as it would. */
function Cards({ rows }: { rows: CommentRow[] }) {
  const [focus, setFocus] = useState<string | null>(null)
  // A reply's Delete marks it `deleted` and the reader hides it (LB-278); here the mark is kept
  // in the story and run through the same `shownReplies` the data layer uses.
  const [gone, setGone] = useState<Set<string>>(() => new Set())
  const shown = rows.map((c) => ({
    ...c,
    replies: shownReplies(c.replies.map((r) => ({ ...r, deleted: gone.has(`${c.id}/${r.id}`) }))),
  }))
  return (
    <div className="rqp-cp-list">
      {shown.map((c) => (
        <CommentCard
          key={c.id}
          onDeleteReply={(replyId) => setGone((s) => new Set(s).add(`${c.id}/${replyId}`))}
          comment={c}
          people={people}
          open={focus === c.id}
          elsewhere={false}
          replying={false}
          changingStatus={false}
          onOpen={() => setFocus(c.id)}
          onReply={() => {}}
          onResolve={() => {}}
          onReopen={() => {}}
          onEdit={async () => true}
          onEditReply={async () => true}
          onDelete={() => {}}
        />
      ))}
    </div>
  )
}

/* ── the states ────────────────────────────────────────────────────────────── */

export const Empty: StoryObj = {
  name: 'Empty — with words to select, and without',
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Panel>
        <Head />
        <div className="rqp-cp-list">
          <CommentsEmpty anchorable />
        </div>
      </Panel>
      {/* a PDF-only version: it still takes comments, and must not say "select words" */}
      <Panel>
        <Head />
        <div className="rqp-cp-list">
          <CommentsEmpty anchorable={false} />
        </div>
      </Panel>
    </div>
  ),
}

export const Thread: StoryObj = {
  name: 'Several threads — shut, and one open',
  render: () => (
    <Panel>
      <Head />
      <StatusFilter counts={{ open: 2, replied: 1, resolved: 1 }} only={null} onOnly={() => {}} />
      <Cards
        rows={[
          row(),
          row({
            id: 'c2',
            who: 'm2',
            status: 'replied',
            quote: 'Either party may terminate this Agreement at any time upon thirty (30) days written notice.',
            text: 'Thirty days is fine for them but we need sixty to unwind the integration work.',
            replies: [reply(1, 'm1', 'Agreed — ask for sixty and settle at forty-five.')] as never,
            at: Date.now() - 26 * HOUR,
          }),
          row({
            id: 'c3',
            who: 'm3',
            status: 'open',
            quote: undefined,
            text: 'The counterparty sent this as a scan, so there is nothing to mark up. Flagging it on the version as a whole.',
            assignee: '102',
            assignee_name: 'Matt Rivera',
            at: Date.now() - 50 * HOUR,
          }),
        ]}
      />
    </Panel>
  ),
}

/** The whole pane at the prototype's width: head, status tabs and assignee filter, the list,
 *  and the three tabs at its foot — what to set beside clavia-main's pane to compare. */
export const WholePane: StoryObj = {
  name: 'The whole pane, beside the prototype',
  render: function Render() {
    const [only, setOnly] = useState<CommentStatus | null>(null)
    const [who, setWho] = useState<Set<string>>(new Set())
    const rows = [
      row({
        id: 'c1',
        who: 'm2',
        status: 'resolved',
        text: '@Grace Coleman This will be for Gulf Systems Arabia, their Riyadh company. Fine, but check they stay responsible for what their affiliates do.',
        mentions: [{ user_id: '101', name: 'Grace Coleman' }],
        replies: [reply(1, 'm1', 'Checked — clause 9 keeps them liable.')] as never,
        at: Date.now() - 26 * HOUR,
      }),
      row({
        id: 'c2',
        who: 'm1',
        status: 'replied',
        text: '@Priya Raman Most of the workshop is demos and whiteboard. Will anyone write a summary within 30 days?',
        mentions: [{ user_id: '103', name: 'Priya Raman' }],
        replies: [reply(1, 'm3', 'Yes, I will send one.')] as never,
        at: Date.now() - 50 * HOUR,
      }),
      row({
        id: 'c3',
        who: 'm3',
        status: 'open',
        text: 'Two years is our group standard for pre-contract NDAs. Anything longer has to go to our board.',
        assignee: '101',
        assignee_name: 'Grace Coleman',
        at: Date.now() - 50 * HOUR,
      }),
    ]
    const counts = {
      open: rows.filter((c) => c.status === 'open').length,
      replied: rows.filter((c) => c.status === 'replied').length,
      resolved: rows.filter((c) => c.status === 'resolved').length,
    }
    const shown = rows.filter((c) => !only || c.status === only)
    return (
      <div style={{ height: 820, display: 'flex' }}>
        <Panel width={464}>
          <Head />
          <StatusFilter counts={counts} only={only} onOnly={setOnly}>
            <AssigneeFilter comments={shown} people={people} chosen={who} onChosen={setWho} />
          </StatusFilter>
          <Cards rows={shown} />
          <PaneTabs />
        </Panel>
      </div>
    )
  },
}

/** Yours and someone else's, side by side: only the author's ⋯ offers Edit and Delete thread,
 *  and only the author's own reply offers Edit and Delete reply (a delete hides it and keeps its
 *  words — LB-278, see commentWays.ts). */
export const EditAndDelete: StoryObj = {
  name: 'Edit and Delete — offered to the author only',
  render: () => (
    <Panel width={464}>
      <Head />
      <Cards
        rows={[
          row({
            id: 'mine',
            who: 'm1',
            who_user_id: '101',
            owner_user_id: '101',
            text: 'This survives termination for five years. We normally cap it at two.',
            replies: [
              { ...reply(1, 'm2', 'Two years is our standard.'), who_user_id: '102', owner_user_id: '102' },
              { ...reply(2, 'm1', 'Then counter at three.'), who_user_id: '101', owner_user_id: '101' },
            ] as never,
          }),
          row({
            id: 'theirs',
            who: 'm2',
            who_user_id: '102',
            owner_user_id: '102',
            text: 'Thirty days is fine for them but we need sixty to unwind the integration work.',
          }),
        ]}
      />
    </Panel>
  ),
}

export const Replies: StoryObj = {
  name: 'A thread with replies, open',
  render: function Render() {
    const c = row({
      status: 'replied',
      replies: [
        reply(1, 'm2', 'Two years is our standard. Five is what their template always asks for.'),
        reply(2, 'm3', 'Checked the last three NDAs with them — they settled at three years each time.'),
        reply(3, 'm1', 'Then counter at three and say it matches our own precedent with them.'),
      ] as never,
    })
    return (
      <Panel>
        <Head />
        <div className="rqp-cp-list">
          <CommentCard
            comment={c}
            people={people}
            open
            elsewhere={false}
            replying={false}
            changingStatus={false}
            onOpen={() => {}}
            onReply={() => {}}
            onResolve={() => {}}
            onReopen={() => {}}
          />
        </div>
      </Panel>
    )
  },
}

export const Resolved: StoryObj = {
  name: 'Resolved — shut, and open with Reopen',
  render: () => {
    const c = row({
      status: 'resolved',
      text: 'Capped at two years in the counter-draft. Nothing further needed here.',
      replies: [reply(1, 'm2', 'Confirmed against v4 — the cap is in.')] as never,
    })
    return (
      <Panel>
        <Head />
        <StatusFilter counts={{ open: 0, replied: 0, resolved: 2 }} only="resolved" onOnly={() => {}} />
        <div className="rqp-cp-list">
          <CommentCard
            comment={c}
            people={people}
            open={false}
            elsewhere={false}
            replying={false}
            changingStatus={false}
            onOpen={() => {}}
            onReply={() => {}}
            onResolve={() => {}}
            onReopen={() => {}}
          />
          <CommentCard
            comment={{ ...c, id: 'c2' }}
            people={people}
            open
            elsewhere={false}
            replying={false}
            changingStatus={false}
            onOpen={() => {}}
            onReply={() => {}}
            onResolve={() => {}}
            onReopen={() => {}}
          />
        </div>
      </Panel>
    )
  },
}

export const ComposerStates: StoryObj = {
  name: 'The composer — at rest, with words, and in a draft card',
  render: () => (
    <Panel width={460}>
      <Head />
      <div className="rqp-cp-list">
        {/* at rest: one line, the placeholder naming what it will do */}
        <div className="wd-card">
          <div className="wd-ctx">At rest</div>
          <div className="wd-draft-box">
            <Composer placeholder="@mention or comment" label="Comment" sendLabel="Comment" busy={false} people={people} storesMentions onSend={() => {}} />
          </div>
        </div>
        {/* focused, with a person held: the bar grows and Send comes alive */}
        <div className="wd-card">
          <div className="wd-ctx">Focused — click into it; Send lights when there are words</div>
          <div className="wd-draft-box">
            <Composer placeholder="@mention or reply" label="Reply" sendLabel="Reply" busy={false} people={people} onSend={() => {}} autoFocus />
          </div>
        </div>
        {/* the draft card the pane builds around it, on selected words */}
        <div className="wd-card is-on is-draft">
          <div className="wd-top">
            <span className="pb-av wd-av mx-ini" data-tint="2">
              GC
            </span>
            <div className="wd-mh">
              <b>You</b>
            </div>
            <span className="pb-grow" />
            <button className="wd-dots wd-draft-x" type="button" aria-label="Discard this comment" title="Discard">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="wd-draft-box">
            <Composer placeholder="@mention or comment" label="Comment" sendLabel="Comment" busy={false} people={people} storesMentions onSend={() => {}} />
          </div>
        </div>
      </div>
    </Panel>
  ),
}

export const Narrow: StoryObj = {
  name: 'Narrow — the pane at its smallest',
  render: () => (
    <Panel width={300}>
      <Head />
      <StatusFilter counts={{ open: 2, replied: 3, resolved: 11 }} only={null} onOnly={() => {}} />
      <Cards rows={[row(), row({ id: 'c2', status: 'replied', replies: [reply(1, 'm2', 'Agreed.')] as never })]} />
    </Panel>
  ),
}

export const Mentions: StoryObj = {
  name: 'Naming a colleague — the picker, and a named name once posted',
  parameters: {
    docs: {
      description: {
        story:
          'Type an at sign in either box: the list opens UNDER THE CARET, not in the corner, and ' +
          'follows it along the line as the name is typed. ↑ ↓ move, Enter or Tab picks, Escape ' +
          'shuts. The two boxes say different things about themselves on purpose — a new thread ' +
          'stores the mention and a reply cannot, because `Change Comment` builds a reply with no ' +
          'field to put one in.',
      },
    },
  },
  render: () => (
    <Panel width={460}>
      <Head />
      <div className="rqp-cp-list">
        {/* Posted, with the names the row STORED drawn apart from the words. The highlight is
            driven by `mentions`, never by the text: the third card proves it. */}
        <Cards
          rows={[
            row({
              id: 'c1',
              who: 'm2',
              text: '@Grace Coleman this will be for Gulf Systems Arabia, their Riyadh company. Fine, but check they stay responsible for what their affiliates do.',
              mentions: [{ user_id: '101', name: 'Grace Coleman' }],
            }),
            row({
              id: 'c2',
              who: 'm3',
              status: 'replied',
              quote: undefined,
              text: '@Grace Coleman and @Matt Rivera — two years is our group standard for pre-contract NDAs.',
              mentions: [
                { user_id: '101', name: 'Grace Coleman' },
                { user_id: '102', name: 'Matt Rivera' },
              ],
              replies: [reply(1, 'm1', 'Agreed. @Matt Rivera stays plain here: a reply stores no mention.')] as never,
            }),
            // Typed by hand, picked from nobody, so no id was stored and nothing reaches them.
            // It stays plain words, which is the honest drawing of it.
            row({
              id: 'c3',
              who: 'm1',
              quote: undefined,
              text: 'Asked @Hermione Grainger to look, but she is not on this request.',
              mentions: [],
            }),
          ]}
        />
        <div className="wd-card">
          <div className="wd-ctx">A new thread — the name is stored and drawn</div>
          <div className="wd-draft-box">
            <Composer
              placeholder="@mention or comment"
              label="Comment"
              sendLabel="Comment"
              busy={false}
              people={people}
              storesMentions
              onSend={() => {}}
            />
          </div>
        </div>
        <div className="wd-card">
          <div className="wd-ctx">A reply — the name goes into the words only</div>
          <div className="wd-draft-box">
            <Composer placeholder="@mention or reply" label="Reply" sendLabel="Reply" busy={false} people={people} onSend={() => {}} />
          </div>
        </div>
      </div>
    </Panel>
  ),
}

export const FoldsTheRequestAway: StoryObj = {
  name: 'Opening comments folds the request away',
  parameters: {
    docs: {
      description: {
        story:
          'THE GRID, not the page: the real one is `RequestPage`, which cannot render here (it ' +
          'reads the tenant). What is shown is the rule the fix is — `.rqp.is-cmt-focus` takes ' +
          'the request column to a `0fr` track, so the document gets the room instead of being ' +
          'squeezed into a third of the window. Press the button to see the transition, which ' +
          'comes free from the `grid-template-columns` transition already on `.rqp`.',
      },
    },
  },
  render: function Render() {
    const [on, setOn] = useState(false)
    const pane = (bg: string): React.CSSProperties => ({
      display: 'grid',
      placeItems: 'center',
      minWidth: 0,
      overflow: 'hidden',
      background: bg,
      font: '12px/1.4 system-ui',
      color: 'var(--text-soft)',
    })
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button className="mx-link" type="button" style={{ alignSelf: 'start' }} onClick={() => setOn((v) => !v)}>
          {on ? 'Close the comments' : 'Open the comments'}
        </button>
        <div className="rqp-host" style={{ height: 260, border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden' }}>
          <div className={`rqp${on ? ' is-cmt-focus' : ''}`}>
            <div className="rqp-left" style={pane('var(--surface)')}>
              <span>The request</span>
            </div>
            <section className={`rqp-right${on ? ' has-cmts' : ''}`} style={{ display: 'grid', gridTemplateColumns: on ? 'minmax(0,1fr) 300px' : 'minmax(0,1fr)' }}>
              <div style={pane('#EDEAE4')}>
                <span>The document</span>
              </div>
              {on && (
                <aside className="rqp-cpanel" style={{ display: 'grid', placeItems: 'center', background: 'var(--surface)', borderLeft: '1px solid var(--line)' }}>
                  <span style={{ font: '12px/1.4 system-ui', color: 'var(--text-soft)' }}>Comments</span>
                </aside>
              )}
            </section>
          </div>
        </div>
      </div>
    )
  },
}
