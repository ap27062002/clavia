// "Tagged in Word: <name> is not on the deal team" (Word tags off the deal team, 2026-11-14,
// legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them).
//
// In Phase 1 comments are written in Word only (./commentWriting), so the composer's "Add to the
// deal team?" step (./dealTeamStep, LB-523) is never reached. A Word comment can still tag someone
// off the deal team: Legal Document | Word Comments stores the mention and lists the person on the
// thread (`word.mentionsOutside`). The gated read refuses that person every thread until they are on
// the deal team, so legal is asked here, on the thread in the read-only Comments tab.
//
// - Add to deal team: the same `Change Deal Team` add the Deal Team tab and the composer's step make.
//   Once they are on it, the thread reaches them as any thread that tags them does; the prompt goes
//   at once, because who is off the team is worked out again against the request as it is now.
// - Dismiss: hides the prompt for this reader (by user id), in this browser. The mention stays stored and the
//   person still cannot read the thread until added (the PM, q.legal-comment-word-tag-dismiss: "Dismiss hides the prompt").
//
// Who sees it: legal admins and the request's assignee (`asksAboutWordTags`; the PM,
// q.legal-comment-word-tag-who-is-asked: "Lawyer admin and assignee"). Another lawyer sees the thread
// with no prompt; nobody outside legal is given the list by the gated read.
import { useSyncExternalStore, useState } from 'react'
import { toast } from 'sonner'
import { ENTITY, failureMessage, useChangeDealTeam, useRefresh } from '@/data'
import { alreadyOnDealTeam, namesList, wordTagKey, wordTagLine, type Mention } from './mentions'

// One list per signed-in user, so a shared browser never hides one lawyer's prompts for another,
// and at most the last 500 dismissals, so it never grows without end.
const STORE_PREFIX = 'lb.wordTags.dismissed.'
export const DISMISSED_CAP = 500
const listeners = new Set<() => void>()
const cache = new Map<string, Set<string>>()
const EMPTY: ReadonlySet<string> = new Set()

function read(userId: string): Set<string> {
  const hit = cache.get(userId)
  if (hit) return hit
  let keys: string[] = []
  try {
    const raw = window.localStorage.getItem(STORE_PREFIX + userId)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    keys = Array.isArray(parsed) ? parsed.filter((k): k is string => typeof k === 'string') : []
  } catch {
    keys = []
  }
  const set = new Set(keys.slice(-DISMISSED_CAP))
  cache.set(userId, set)
  return set
}

/** Hides these Word tags for this user. Kept in the browser; a browser that keeps nothing hides them until a reload. */
export function dismissWordTags(userId: string, keys: readonly string[]) {
  if (!userId) return
  const next = [...read(userId)].filter((k) => !keys.includes(k)).concat(keys).slice(-DISMISSED_CAP)
  cache.set(userId, new Set(next))
  try {
    window.localStorage.setItem(STORE_PREFIX + userId, JSON.stringify(next))
  } catch {
    // private window or blocked storage: the dismissal lasts until the page is reloaded
  }
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

/** The dismissed Word tags of this user as this page holds them now; none for no user. */
export const dismissedWordTags = (userId: string | null | undefined): ReadonlySet<string> => (userId ? read(userId) : EMPTY)

/** The Word tags this user dismissed, as `wordTagKey`s; the same set everywhere on the page. */
export function useDismissedWordTags(userId: string | null | undefined): ReadonlySet<string> {
  const get = () => dismissedWordTags(userId)
  return useSyncExternalStore(subscribe, get, get)
}

/** For tests: forget what was read from storage. */
export function resetDismissedWordTags() {
  cache.clear()
}

export function WordTagPrompt({
  commentId,
  requestId,
  outside,
  userId,
}: {
  commentId: string
  /** the signed-in user, whose dismissals these are */
  userId: string | null | undefined
  /** the legal_request row id the deal team is on */
  requestId: string
  /** who the thread's Word tags name off the deal team, still to be asked about (`wordTagsToAsk`) */
  outside: readonly Mention[]
}) {
  const { changeDealTeam } = useChangeDealTeam()
  const refresh = useRefresh()
  const [adding, setAdding] = useState(false)
  if (!outside.length) return null

  // Each person goes on through Change Deal Team, one at a time; a failed add stops there and says
  // who and why, and anyone added before it stays added (as the composer's step does).
  const add = async () => {
    if (adding) return
    setAdding(true)
    try {
      for (const person of outside) {
        try {
          await changeDealTeam({ id: requestId, userId: person.userId, op: 'add' })
        } catch (failure) {
          // someone else added them a moment ago: they are on the team, which is what was asked
          if (alreadyOnDealTeam(failure)) continue
          toast.error(`${person.name} could not be added to the deal team. ${failureMessage(failure, '')}`.trim())
          return
        }
      }
      toast.success(`${namesList(outside)} added to the deal team.`)
    } finally {
      refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalComment)
      setAdding(false)
    }
  }

  // The card under it opens on a click; the prompt's own clicks stay here.
  const stop = (e: React.SyntheticEvent) => e.stopPropagation()
  return (
    <div className="wd-wtag" role="group" aria-label="Tagged in Word" onClick={stop} onKeyDown={stop}>
      <span className="wd-wtag-t">{wordTagLine(outside)}</span>
      <span className="wd-wtag-b">
        <button className="pb-btn" type="button" disabled={adding} onClick={() => dismissWordTags(userId ?? '', outside.map((p) => wordTagKey(commentId, p.userId)))}>
          Dismiss
        </button>
        <button className="pb-btn pb-btn--primary" type="button" disabled={adding} onClick={() => void add()}>
          {adding ? 'Adding…' : 'Add to deal team'}
        </button>
      </span>
    </div>
  )
}
