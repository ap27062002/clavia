// The requester's view of a request (the reference's intake-portal.js): what
// the person who asked sees when they follow the link in legal's
// acknowledgement — where it stands, who has it, what legal is waiting on them
// for, every document on the request, and the messages between them. No
// internal note unless it names them (LB-318), no playbook. Address: /intake/<id>/requester
//
// TWO QUESTIONS THIS SCREEN NOW ANSWERS, where it used to answer neither (LB-85).
//
//   * WHO IS ASKING. The address used to be the only key, so anyone holding the link could
//     read the request — `actor.link-guesser` is in the book as an actor for that reason.
//     Legal may always look; otherwise the submitter and the request's own deal team get in,
//     and nobody else. A refusal reads identically to a request that is not there, so the
//     two cannot be told apart by someone guessing addresses. See `maySeeRequesterView`.
//   * WHAT REACHES THE BROWSER. Every activity row the automations write says whether it is
//     `internal`, and that fact is applied in the READ: an internal note is not fetched and
//     hidden, it is never sent. The client-side filter below is kept as a second line of
//     defence, not as the boundary. Documents carry no such fact any more: everyone on a
//     request sees every document on it (legal-document.r.everyone-on-the-request-sees-every-document,
//     pm:answers.md:81 "nobody marks a document shared"), so all of them are read.
//
// THE COMMENTS THAT MENTION THEM. `legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned`:
// the gated read (`Legal Intake | List Comments (gated)`) sends someone outside legal only the
// threads that mention them, never the rest, and they may reply to those here. They never start
// one: only legal does (`only legal can start a comment thread`). They are drawn under Messages,
// in one list with the lines (LB-523, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags):
// there is no Comments section of its own.
import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ClaviaQuill } from '@/clavia/Quill'
import {
  ENTITY,
  failureMessage,
  followerId,
  isLegalUser,
  maySeeRequesterView,
  mayAnswerLine,
  reachesViewer,
  samePerson,
  stagePath,
  useAddRequestNote,
  useRefresh,
  useRequest,
  useRequestActivity,
  useForgetFailed,
  useRequestDocuments,
  useSignedInUser,
  useDocumentVersions,
  useChangeComment,
  useCompanyName,
  usePeople,
  useRequestComments,
  type CommentRow,
} from '@/data'
import { CommentCard } from './CommentsPane'
import { useDealTeamStep } from './dealTeamStep'
import { commentNamed } from './mentions'
import { reachesNonLegal } from './commentWays'
import { commentRights } from './commentWriting'
import { groupAnswers, linesReachBack, oneFeed, signedInAs } from './requesterFeed'
import { whoHasIt } from './whoHasIt'
import { CANCELLED_LINE, isCancelledRequest } from './cancelledRequest'
import { Face } from '@/clavia/shared/Face'
import EmptyState from '@/clavia/shared/EmptyState'
import PageLoader from '@/clavia/shared/PageLoader'
import { Tile } from '@/clavia/shared/cells'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { documentsState, sentAnswer } from './requesterAnswers'
import { requesterSigning } from './envelopeCard'
import { keepFrom } from './intakeUrl'
import { RingNote } from '@/clavia/shared/Ring'

/** How many older pages the requester view reads on its own, looking for a first message. */
const AUTO_READS = 4

const day = (epoch?: number) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? new Date(epoch).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
    : '—'
const when = (epoch?: number) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? `${day(epoch)}, ${new Date(epoch).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`
    : '—'

export default function RequesterPortal() {
  const { requestId } = useParams()
  const navigate = useNavigate()
  // the way back to the Intake list the request was opened from, passed on to it (LB-898)
  const wayBack = keepFrom(useLocation().state)
  const refresh = useRefresh()
  const { data: found, loading, error } = useRequest(requestId)
  const r = found?.[0]
  const me = useSignedInUser()
  const company = useCompanyName()
  // the real legal test (roles), not the stand-in `legal` further down
  const isLegal = isLegalUser(me)
  const meId = followerId(me)
  // WHOSE MESSAGES THESE ARE (LB-318): the signed-in person's, or, for legal previewing this view,
  // the person who asked, the way the comments below are narrowed to the threads that reach them
  const viewerId = isLegal ? r?.submitter_user_id : meId
  // THE ACTIVITY READ IS NARROWED AT THE SERVER (LB-85): the `true` argument means an
  // internal note is not fetched at all, rather than fetched and hidden, unless it names the
  // person reading (List Activity v5, LB-318). `said` below keeps `reachesViewer`
  // as a second line of defence, not as the boundary.
  // How far back the messages reach (LB-133): the newest page first, and Show earlier
  // messages asks for one more, as legal's Activity tab does. Back to the newest page on
  // another request.
  const [activityPages, setActivityPages] = useState(1)
  const [pagesFor, setPagesFor] = useState(r?.id)
  if (pagesFor !== r?.id) {
    setPagesFor(r?.id)
    setActivityPages(1)
  }
  const {
    data: readRows,
    loading: activityLoading,
    error: activityError,
    hasMore: moreActivity,
    refetch: refetchActivity,
  } = useRequestActivity(r?.id, activityPages, true, viewerId)
  const forgetFailed = useForgetFailed()
  // a bigger page is a new read, empty while it runs: the messages already shown stay
  const [lastRows, setLastRows] = useState<{ id: string | undefined; rows: typeof readRows }>({ id: undefined, rows: undefined })
  if (readRows && readRows !== lastRows.rows) setLastRows({ id: r?.id, rows: readRows })
  const activityRows = readRows ?? (lastRows.id === r?.id ? lastRows.rows : undefined)
  // A FAILED READ IS SAID, never shown as "No messages yet" (LB-133). Try again forgets the
  // failed read first: a refused read is cached, and asking again would hand it straight back.
  const retryMessages = () => {
    forgetFailed(ENTITY.legalActivity)
    refetchActivity()
  }
  // A PAGE WITH NO MESSAGE ON IT IS NOT "NO MESSAGES" (LB-133). A page is the newest 50 lines
  // this reader may see — for a requester the replies plus the safe kinds List Activity v3
  // sends (status, team, version, field, assign), for legal previewing it every line — and only
  // the replies are messages here. So its newest 50 can all be status moves and uploads with the
  // replies further back. While nothing on screen is a message and older lines exist, the next
  // page is read on its own — at most AUTO_READS times for one request, so a long thread with no
  // reply in it settles on "No messages yet" with Show earlier messages, never on a loader.
  const messagesHere = (activityRows ?? []).some((a) => reachesViewer(a, viewerId))
  const [autoRead, setAutoRead] = useState<{ id: string | undefined; steps: number }>({ id: undefined, steps: 0 })
  const autoSteps = autoRead.id === r?.id ? autoRead.steps : 0
  const autoPending = !!readRows && !activityError && !messagesHere && !!moreActivity && autoSteps < AUTO_READS
  useEffect(() => {
    if (!autoPending) return
    setAutoRead({ id: r?.id, steps: autoSteps + 1 })
    setActivityPages((p) => p + 1)
  }, [autoPending, autoSteps, r?.id])
  // THE DOCUMENT READ IS NOT NARROWED, on purpose. Nobody marks a document shared — the PM
  // took sharing out (pm:answers.md:81 "everyone on a request sees every document on it"),
  // so `legal_document.shared` is a column nothing sets, and filtering on it showed the
  // requester no documents at all. Reaching this screen is the whole protection.
  // A REFUSED OR FAILED READ IS SAID (LB-344), never shown as "No documents yet": the
  // requester would read that as legal having shared nothing.
  const { data: allDocRows, error: docsError, refetch: refetchDocs } = useRequestDocuments(r?.id)
  const docRows = useMemo(() => allDocRows ?? [], [allDocRows])
  const docsShow = documentsState({ data: allDocRows, error: docsError })
  // a refused read is cached, and asking again would hand it straight back
  const retryDocs = () => {
    forgetFailed(ENTITY.legalDocument)
    refetchDocs()
  }
  const { data: versionRows } = useDocumentVersions(docRows)
  const { addNote, isPending: posting } = useAddRequestNote()
  // one answer per press (dec.2026-10-29.one-call-at-a-time-per-control): the box goes dead
  // with the button, and the gate drops a second press inside one frame
  const gate = useOneAtATime()
  const isPending = posting || gate.busy
  const [answer, setAnswer] = useState('')
  // An answer to one message that names them (LB-318): which line it is under, and its words.
  // One reply per press, as the answer box above it.
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')
  const msgGate = useOneAtATime()
  const { data: commentRows, loading: commentsLoading, error: commentsError } = useRequestComments(r?.id)
  const people = usePeople()
  const { changeComment } = useChangeComment()
  const replyGate = useOneAtATime()
  const statusGate = useOneAtATime()
  const [openThread, setOpenThread] = useState<string | null>(null)
  // a reply that hands a thread to somebody off the deal team asks first, or is refused (LB-523)
  const dealTeam = useDealTeamStep(r, isLegal)

  // ONE FRAME FOR EVERY REFUSAL, so the words cannot be used to learn anything — see
  // `legal` below.
  const refused = (
    <div className="cv-app rqo" style={{ minHeight: '100vh' }}>
      <main className="rqo-page">
        <EmptyState
          size="page"
          icon="lock"
          title="Not yours to view"
          line="This request is not yours to view. If you think it should be, ask the person in legal who is handling it to share it with you."
        />
      </main>
    </div>
  )

  // Legal may see any request, so telling THEM a number does not exist gives away nothing
  // they could not already look up. Telling anyone else would: "no such request" and "not
  // yours" are different answers, and that difference is exactly how somebody working
  // through guessed addresses learns which requests are real.
  //
  // Until roles exist that is every signed-in user of the app
  // (dec.2026-10-31.intake-people-are-platform-users): the request page, which shows strictly
  // more than this one, is open to all of them.
  const legal = !!followerId(me) || !!me.email?.trim()

  // The identity reads are waited on HERE rather than lower down, because the answer below
  // depends on who is asking — and refusing before they land would show a stranger's
  // message to the actual requester for a moment.
  if (loading || me.loading) {
    return (
      // one ring in the middle of the page, nothing else drawn until the reads answer
      <div className="cv-app rqo" style={{ minHeight: '100vh', display: 'flex' }}>
        <PageLoader label="Loading your request…" />
      </div>
    )
  }
  if (error) {
    return (
      <div className="cv-app rqo" style={{ minHeight: '100vh' }}>
        <main className="rqo-page">
          {/* A load failure asserts nothing either way about whether the request exists, so
              this one stays honest for everybody. */}
          <EmptyState size="page" tone="error" title="This request could not be loaded" line="Try the link again in a moment." />
        </main>
      </div>
    )
  }
  if (!r) {
    return legal ? (
      <div className="cv-app rqo" style={{ minHeight: '100vh' }}>
        <main className="rqo-page">
          <EmptyState size="page" icon="search" title="Request not found" line={<>There is no request called “{requestId}”.</>} />
        </main>
      </div>
    ) : (
      refused
    )
  }

  // WHO IS ASKING (LB-85). Until now this screen asked nobody: the address was the only key,
  // which is why `actor.link-guesser` exists in the book as an actor in its own right.
  //
  // Legal may always look — "Open requester view" on the request page is a lawyer checking
  // what the requester is being shown. Otherwise the submitter and the deal team get in.
  // `legal` is every signed-in user for now; see its note above.
  //
  // This returns the SAME frame as the not-found branch above, deliberately: a refusal and a
  // request that is not there must read identically to anyone who may not see it, or the
  // pair of messages becomes a way to find out which requests are real.
  if (!maySeeRequesterView({ userId: me.userId, email: me.email, legal }, r)) {
    return refused
  }

  // who has it: the assignee, or Clavia when a rule handed it over (LB-343)
  const holder = whoHasIt(r)
  // the entries meant for this person: the replies marked for the requester, the notes that name
  // them, and their own answers to those (LB-318)
  const said = (activityRows ?? []).filter((a) => reachesViewer(a, viewerId))
  // each answer under the line it answers, when that line is on screen (`groupAnswers`)
  const { answers, answered } = groupAnswers(said)
  const isRequester = (a: (typeof said)[number]) =>
    samePerson(
      { userId: a.who_user_id, email: a.who_email },
      { userId: r.submitter_user_id, email: r.submitter_email },
    )
  // "You" is whoever this view is for, not always the person who asked: a stakeholder a note
  // names reads it too (LB-318), and the submitter's lines are not theirs
  const byViewer = (a: (typeof said)[number]) =>
    viewerId === r.submitter_user_id
      ? isRequester(a)
      : !!viewerId && (a.who_user_id === viewerId || a.who_for_user_id === viewerId)
  // an answer to a note (`reply_to`) is the named person's own words, never legal's ask
  const lastFromLegal = [...said].reverse().find((a) => !isRequester(a) && !byViewer(a) && !a.reply_to)
  const waiting = r.waiting_on === 'requester' && r.status !== 'done'
  const signingSaid = requesterSigning(r.legal_status, r.envelopes)
  // a cancelled ask is nobody's work: one line stands where the tracker and the who-has-it line
  // were (LB-1348, legal-request.r.a-cancelled-request-shows-one-line)
  const cancelled = isCancelledRequest(r)

  const send = () => gate.run(sendOnce)

  // one line under Messages, or one answer under it
  const message = (m: (typeof said)[number]) => {
    const mine = byViewer(m)
    return (
      <div key={m.id} className={`rqo-msg${mine ? ' is-you' : ' is-legal'}`}>
        <div className="rqo-msg-h">
          <span className="rqo-msg-who">
            {mine ? 'You' : (m.who_label ?? 'Legal')}
          </span>
          <span className="rqo-msg-at">{when(m.at)}</span>
        </div>
        <div className="rqo-msg-t">
          {m.message_subject && <div className="rqo-msg-s">{m.message_subject}</div>}
          {m.message_body || m.what}
        </div>
      </div>
    )
  }

  // This view is what the person who asked sees. Legal is let in to preview it, and the gated
  // read gives legal every thread — so legal is shown only the threads that would reach the
  // person who asked (the ones that mention them or that they wrote), not legal's own.
  const comments = (commentRows ?? []).filter((c) => !isLegal || reachesNonLegal(c, r?.submitter_user_id))
  // "no longer on the request" only once the documents read has answered without it: while it
  // loads or has failed, the name is simply not known yet
  const docName = (c: CommentRow) => {
    const d = docRows.find((x) => x.id === c.document)
    if (d) return (d.title ?? d.document_key).replace(/\.docx?$/i, '')
    return docsShow === 'loading' || docsShow === 'failed' ? 'A document' : 'A document no longer on the request'
  }
  const afterComment = () => refresh(ENTITY.legalComment, ENTITY.legalActivity, ENTITY.legalRequest)
  // A reply here sends no tags: a Non-Legal writer's are dropped by Change Comment, and legal tags
  // from the request page (legal-comment.r.a-tag-in-legals-reply-is-a-mention). Handing the thread
  // over tags a Non-Legal assignee, so it asks about the deal team first
  // (legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them): legal is offered the
  // add, anyone else is refused.
  const replyTo = (c: CommentRow) => (body: string, assignTo: { userId: string; name: string } | null) =>
    dealTeam.through(commentNamed([], assignTo, people.users, { legal: isLegal }, c.owner_user_id), 'post', async () =>
      (await replyGate.run(async () => {
        try {
          await changeComment({ op: 'reply', commentId: c.id, text: body, assignTo: assignTo ?? undefined })
          afterComment()
          toast.success('Replied.')
          return true
        } catch (failure) {
          // Change Comment's own words, as they come (`you can reply only to a comment that mentions you`)
          toast.error(failureMessage(failure, 'Your reply could not be posted.'))
          return false
        }
      })) ?? false,
    )
  const setStatus = (c: CommentRow, op: 'resolve' | 'reopen') =>
    void statusGate.run(async () => {
      try {
        await changeComment({ op, commentId: c.id })
        afterComment()
        toast.success(op === 'resolve' ? 'Thread resolved.' : 'Thread reopened.')
      } catch (failure) {
        toast.error(failureMessage(failure, op === 'resolve' ? 'This thread could not be resolved.' : 'This thread could not be reopened.'))
      }
    })

  const sendOnce = async () => {
    const body = answer.trim()
    if (!body || posting) return
    try {
      // an answer with no status is not a success (LB-344): the text stays, and it says so
      sentAnswer(await addNote({ id: r.id, kind: 'reply', text: body }))
      refresh(ENTITY.legalActivity, ENTITY.legalRequest)
      setAnswer('')
      // Add Note only writes the line on the request; nobody is told, so the toast names no one
      // (legal-activity.legal-intake-add-note.r.nothing-leaves-the-app)
      toast.success('Your answer is saved on the request.')
    } catch (failure) {
      toast.error(failureMessage(failure, 'Your answer could not be sent.'))
    }
  }

  // A REPLY TO A LINE (LB-318, pm:answers.md "they may reply to it"; LB-523). Add Note v7 with
  // `replyTo`: the run takes it from the person the line names, and from the person who asked on
  // legal's message to them, and refuses anyone else. The reply keeps the line's visibility. An
  // empty reply is never sent; a refused or failed one keeps its words and says why.
  const sendReply = (lineId: string) =>
    void msgGate.run(async () => {
      const body = replyText.trim()
      if (!body) return
      try {
        sentAnswer(await addNote({ id: r.id, text: body, replyTo: lineId }), 'Your reply could not be posted.')
        refresh(ENTITY.legalActivity, ENTITY.legalRequest)
        setReplyText('')
        setReplyingTo(null)
        toast.success('Your reply is saved on the request.')
      } catch (failure) {
        toast.error(failureMessage(failure, 'Your reply could not be posted.'))
      }
    })

  // one comment thread under Messages, under its document's name and version
  const commentThread = (c: CommentRow) => (
    <div key={c.id} className="rqo-cmt">
      <div className="rqo-cmt-doc">
        {docName(c)}
        {c.version ? ` · v${c.version}` : ''}
        {c.quote ? <span className="rqo-cmt-q">“{c.quote}”</span> : null}
      </div>
      <CommentCard
        comment={c}
        people={people}
        open={openThread === c.id}
        elsewhere={false}
        replying={replyGate.busy}
        changingStatus={statusGate.busy}
        onOpen={() => setOpenThread(c.id)}
        onReply={replyTo(c)}
        onResolve={() => setStatus(c, 'resolve')}
        onReopen={() => setStatus(c, 'reopen')}
        // read only while writing on comments is off (Phase 1, ./commentWriting)
        {...commentRights(c, isLegal, meId)}
      />
    </div>
  )

  // one message line under Messages, with the answers under it and its Reply
  const lineThread = (a: (typeof said)[number]) => {
    // the person a line names, and the person who asked on legal's message to them (LB-523):
    // exactly who Add Note v7 takes a reply from, so legal previewing this view gets no Reply
    const mayAnswer = mayAnswerLine(a, meId, r.submitter_user_id)
    const open = replyingTo === a.id
    return (
      <div key={a.id} className="rqo-msg-thread">
        {message(a)}
        {(answers.get(a.id) ?? []).length > 0 && (
          <div className="rqo-msg-replies">{(answers.get(a.id) ?? []).map(message)}</div>
        )}
        {mayAnswer && !open && (
          <button
            className="pb-btn rqo-msg-reply"
            type="button"
            disabled={msgGate.busy}
            onClick={() => {
              setReplyingTo(a.id)
              setReplyText('')
            }}
          >
            Reply
          </button>
        )}
        {mayAnswer && open && (
          <div className="rqo-msg-replybox">
            <textarea
              className="mx-rqf-in mx-rqf-ta rqo-box"
              rows={2}
              placeholder="Your reply"
              aria-label="Your reply"
              autoFocus
              value={replyText}
              readOnly={msgGate.busy}
              onChange={(e) => setReplyText(e.target.value)}
            />
            <div className="rqo-ask-foot">
              <button className="pb-btn" type="button" disabled={msgGate.busy} onClick={() => setReplyingTo(null)}>
                Cancel
              </button>
              <button className="pb-btn pb-btn--primary" type="button" disabled={!replyText.trim() || msgGate.busy} onClick={() => sendReply(a.id)}>
                {msgGate.busy ? 'Sending…' : 'Send Reply'}
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // the comments and the message threads in one list, newest first (LB-523)
  const feed = oneFeed(
    comments,
    [...said].reverse().filter((a) => !answered.has(a.id)),
    linesReachBack(activityRows, !!moreActivity, !!activityError),
  )

  return (
    <div className="cv-app rqo" style={{ minHeight: '100vh', overflow: 'auto' }}>
      <header className="rqo-bar">
        <span className="rqo-brand">
          <ClaviaQuill tone="paper" className="rqo-q" />
          {company && <span>{company}</span>}
        </span>
        {/* the person signed in, never the request's submitter (LB-523): legal previewing this
            view, or a stakeholder, is not the person who asked */}
        <span className="rqo-as">Signed in as {signedInAs(me)}</span>
        {/* Only the Legal side has a legal view to go back to (LB-442, screen.requester-portal.exit):
            anyone else would be sent straight back here, so they are not offered the way out */}
        {isLegal && (
          <button className="rqo-exit" type="button" title="Back to the request in Clavia" onClick={() => navigate(`/intake/${r.request_key}`, { state: wayBack })}>
            Exit requester view
          </button>
        )}
      </header>
      <main className="rqo-page">
        <div className="rqo-head">
          <div className="rqo-meta">
            {r.request_key}
            <span className="mt-sep">·</span>Sent {day(r.created_at)}
            <span className="mt-sep">·</span>Due {day(r.due)}
          </div>
          <h1 className="rqo-title">{r.title ?? 'Your request'}</h1>
          {/* A CANCELLED REQUEST HAS NO PATH AND NOBODY HOLDING IT (LB-1348,
              legal-request.r.a-cancelled-request-shows-one-line): one line stands where the
              who-has-it line and the tracker below it were. */}
          {cancelled ? (
            <div className="rqo-who rqo-faint">{CANCELLED_LINE}</div>
          ) : (
            <div className="rqo-who">
              {holder?.kind === 'person' ? (
                <>
                  <Face name={holder.name} className="pb-av" />
                  <span>{holder.name} has this</span>
                </>
              ) : holder?.kind === 'clavia' ? (
                <>
                  <ClaviaQuill tone="paper" size={24} />
                  <span>Clavia has this</span>
                </>
              ) : (
                <span className="rqo-faint">Waiting to be picked up by legal</span>
              )}
              <span className="mt-sep">·</span>
              {waiting ? <b>Waiting on you</b> : <span>With legal</span>}
            </div>
          )}
          {/* SIGNING, as the requester sees it: a chip and who it waits on, and no more (S-26) */}
          {signingSaid && (
            <div className="rqo-sign">
              <span className={`rqg-chip ${signingSaid.chip === 'Signed' ? 'is-done' : 'is-wait'}`}>{signingSaid.chip}</span>
              <span>{signingSaid.line}</span>
            </div>
          )}
          {/* The request's own path with where it is marked
              (feat.intake-requester-view.scope.progress-tracker). Drawn only while a stage is
              stored: with none, marking a step would be a guess about where the work is. A
              cancelled request has no path left to walk, so it draws neither this nor the line
              above it (LB-1348). */}
          {!cancelled && typeof r.stage_index === 'number' && (
            <ol className="rqo-steps" aria-label="Progress">
              {stagePath(r.pipeline).map((name, i) => (
                <li
                  key={name}
                  className={`rqo-step${i < r.stage_index! ? ' is-past' : i === r.stage_index ? ' is-now' : ''}`}
                  aria-current={i === r.stage_index ? 'step' : undefined}
                >
                  <span className="rqo-step-dot" />
                  <span className="rqo-step-t">{name}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
        {waiting && (
          <section className="rqo-ask">
            <h2 className="rqo-h">Legal needs something from you</h2>
            {lastFromLegal && (
              <div className="rqo-askq">
                <span className="rqo-askq-who">
                  {lastFromLegal.who_label ?? 'Legal'} · {when(lastFromLegal.at)}
                </span>
                <p>{lastFromLegal.message_body || lastFromLegal.what}</p>
              </div>
            )}
            <textarea className="mx-rqf-in mx-rqf-ta rqo-box" rows={3} placeholder="Your answer" aria-label="Your answer" value={answer} readOnly={isPending} onChange={(e) => setAnswer(e.target.value)} />
            <div className="rqo-ask-foot">
              <button className="pb-btn pb-btn--primary" type="button" disabled={!answer.trim() || isPending} onClick={() => void send()}>
                {isPending ? 'Sending…' : 'Send Answer'}
              </button>
            </div>
          </section>
        )}
        <section>
          <h2 className="rqo-h">Documents</h2>
          <div className="rqo-docs">
            {docsShow === 'failed' ? (
              <EmptyState
                size="box"
                tone="error"
                title="The documents could not be loaded"
                line={failureMessage(docsError, 'Try again in a moment.')}
                actions={[{ label: 'Try again', onClick: retryDocs }]}
              />
            ) : docsShow === 'loading' ? (
              <RingNote label="Loading the documents…" />
            ) : docsShow === 'list' ? (
              docRows.map((d) => {
                const versions = (versionRows ?? []).filter((v) => v.document === d.id)
                const latest = versions[versions.length - 1]
                return (
                  <div key={d.id} className="rqo-doc">
                    <Tile kind="file" ext="doc" />
                    <span className="rqo-doc-n">{(d.title ?? d.document_key).replace(/\.docx?$/i, '')}</span>
                    <span className="rqo-doc-v">
                      v{latest?.number ?? versions.length}
                      {latest?.created_at ? ` · ${day(latest.created_at)}` : ''}
                    </span>
                  </div>
                )
              })
            ) : (
              <EmptyState size="box" icon="doc" title="No documents yet" line="Nothing shared yet. Legal will add documents here as they are ready." />
            )}
          </div>
        </section>
        <section>
          <h2 className="rqo-h">Messages</h2>
          {/* ONE LIST (LB-523): the document comments that reach this person and the lines that
              reach them, newest first. `rqp-cpanel` gives the comment cards the request page's
              comment styles, and `rqo-cmts` keeps the panel in the page flow. */}
          <div className="rqo-talk rqp-cpanel rqo-cmts">
            {!!commentsError && (
              <EmptyState size="box" tone="error" title="The comments could not be loaded" line={failureMessage(commentsError, 'Try again in a moment.')} />
            )}
            {!!activityError && said.length === 0 ? (
              <EmptyState
                size="box"
                tone="error"
                title="The messages could not be loaded"
                line="Try again in a moment."
                actions={[{ label: 'Try again', onClick: retryMessages }]}
              />
            ) : !activityRows || (said.length === 0 && (activityLoading || autoPending)) || (commentsLoading && comments.length === 0 && !commentsError) ? (
              <RingNote label="Loading the messages…" />
            ) : (
              feed.length === 0 &&
              !commentsError && (
                <EmptyState
                  size="box"
                  icon="chat"
                  title="No messages yet"
                  line="Legal's replies to you, and notes and document comments that mention you, will show here."
                />
              )
            )}
            {feed.map((f) => (f.kind === 'comment' ? commentThread(f.item) : lineThread(f.item)))}
            {/* newest first, so the older messages are asked for at the foot of the list */}
            {!!activityError && said.length > 0 && (
              <div className="rqx-fail">
                <EmptyState size="inline" tone="error" line="Some messages could not be loaded." />
                <button className="pb-btn" type="button" onClick={retryMessages}>
                  Try again
                </button>
              </div>
            )}
            {!activityError && !autoPending && !(said.length === 0 && activityLoading) && (moreActivity || (activityLoading && activityPages > 1)) && (
              <button className="pb-btn" type="button" disabled={activityLoading} onClick={() => setActivityPages((p) => p + 1)}>
                {activityLoading ? 'Loading earlier messages…' : 'Show earlier messages'}
              </button>
            )}
          </div>
        </section>
      </main>
      {dealTeam.dialog}
    </div>
  )
}
