---
slice: slice.send-to-clavia-open-chat
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, wrote no outcome of this slice)
judged: 58b8019f9300bb785585461f3ea20bc4b441e64445dcbac61eeddce5e1c0e5d0
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 1: slice.send-to-clavia-open-chat

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 12 |
| two-way doors re-tested | 0 |
| pre-mortems written | 4 |

## Blind door tests
None. `check.py` and `blind-doors/` both confirm this slice has 0 two-way decisions — all 4
outcomes are one-way doors already answered as questions in `questions.md` (and the matching
`cases.md` section 7 rows), with no `prd/decisions/` page naming this slice. `blind-doors/` is
empty (0 files), matching `scripts/blind_doors.py`'s own output for a slice with no two-way
decisions. Section 3 of the method ("doors") therefore has nothing to re-test, so this section is
intentionally empty rather than omitted.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.obj-lb-playbook-send-to-clavia-repeat-click | unclear | `app/src/clavia/shared/oneAtATime.ts:11-28` — `oneAtATime()`'s `running` flag is set `true` only for the lifetime of the awaited `work()` call and cleared in a `finally` the instant that call settles; every sibling it is compared to (`postGate`, `replyGate`, `editGate` in `PlaybookComments.tsx:179-182`) wraps a real network call, so `busy` stays true for that round trip. `sendToClavia` in `PlaybookArtifact.tsx:311-316` is a plain synchronous function (`navigate(route, ...)`; no `await`, no promise), and the deliberate re-click the outcome itself describes (hard-parts.md hp.double-click-resends-the-brief: "reopen the ⋯ menu, pick Send to Clavia again," after the menu has already closed) happens well after that synchronous call has returned — i.e. after `running` is already back to `false`. Wiring `sendToClavia` through `useOneAtATime()` exactly "the same way" reply/resolve/edit/post use it would gate only a same-tick double-click (already unlikely once the menu closes on pick, per the outcome's own text), not the realistic case the question is about. The actual fix needs a guard that stays set until the brief is confirmed sent (or at least until `SendOnce`'s poll loop finishes or `wasSent`/`markSent` records it), not a promise-duration busy flag | no | open |
| rv1.02 | q.obj-lb-playbook-send-to-clavia-same-time | part-way-missed | `PlaybookAgentThread.tsx:169-260`: today, if the first thread's send is abandoned (the editor navigates away from the playbook before `onChat`/`saveChatId` ever lands — the whole component unmounts and `SendOnce`'s `clearInterval` cancels whatever was pending), the *second* thread (T2) is unaffected: a fresh mount with no stored `chat_id` sends T2 normally as the playbook's first real chat. Option 1 ("queue the second thread's send until the first click's chat is saved, then send it too") does not say what happens to T2 in that same abandonment case: if T1's chat is never created because the sender left, does T2 wait forever (held by an in-memory queue that would itself be dropped on unmount, silently losing T2 too — worse than today, where only T1 is lost and T2 succeeds), or does it fall back to sending on its own after some timeout (which the outcome does not specify)? Section 6 of the outcome ("Cost to people part way through") still reads "Nothing here has members, a run or a queue a person sits inside," unchanged from before option 1 was proposed — but choosing "queue" is exactly what creates that part-way state (T2's sender now sits inside a queue waiting on T1), and the outcome never revisits section 6 in light of its own recommended pick | yes | open |

## Pre-mortems
- **q.obj-lb-playbook-send-to-clavia-archived**: it is 3 months later and this outcome failed
  because the PM answered "leave it open" reading only the summary, not realising this is the one
  control on an archived playbook that still writes outward (into the chat) while every other
  control the book already named (clauses, title, description, Share, Publish) is frozen — so an
  editor's archived-playbook edits start leaking through the one door nobody closed. The outcome
  already guards against this: it states the inconsistency plainly in step 1, names the exact
  sibling controls that are frozen in step 2, and gives the PM a concrete pre-mortem of its own in
  step 9 pointing at the same risk. Guarded.
- **q.obj-lb-playbook-send-to-clavia-server-enforcement**: it is 3 months later and this outcome
  failed because the PM answered "yes, add a server-side check," engineering built it the same way
  as the edit/import/restore automations, and it landed on QA only — repeating, for Send to
  Clavia, the exact QA/UAT split the book already names as a known gap for
  `obj-lb-playbook.c.may-edit` (Atlas LB-637). The outcome does not guard against this: nowhere in
  steps 1-10 does it say the new check must ship to both environments, or point plan-tasks at
  LB-637 so the same rollout gap is not quietly repeated. Not guarded — worth a one-line note when
  this becomes a task, though not blocking the PM's yes/no answer itself (an environment-rollout
  detail, not a different product behaviour), so no finding row is opened for it.
- **q.obj-lb-playbook-send-to-clavia-repeat-click**: it is 3 months later and this outcome failed
  because engineering read "gated with `useOneAtATime()`, the same way reply/resolve/edit/post
  are," wired it on literally, and shipped a "fix" that still lets a deliberate reopen-the-menu
  repeat click through, because the busy flag clears the instant the synchronous `navigate()` call
  returns. Not guarded by the outcome's own text (see rv1.01) — but the outcome's proof (step 10)
  is written end-to-end on observable behaviour, not on the mechanism, so a real test run against
  the shipped build would still catch this before it reached the PM as "done."
- **q.obj-lb-playbook-send-to-clavia-same-time**: it is 3 months later and this outcome failed
  because two editors picked up a brand-new playbook together, one sent T1, the other sent T2, and
  the sender left the tab (a common thing to do right after kicking off a send with no visible
  confirmation) before T1's chat was created — so the "queue" silently dropped T2 as well, turning
  a single lost message into two, with still no error shown. Not guarded by the outcome's own text
  (see rv1.02): finding opened.

## Notes
- No blind door tests: 0 two-way decisions in this slice (confirmed above and by `check.py`'s
  clean run before this review started), so `## Blind door tests` is empty by design, not by
  omission.
- Reference quotes opened and checked against source (12): `obj-lb-playbook.c.may-edit` and
  `obj-lb-playbook.s.archived` (`prd/part-2-playbooks/obj-lb-playbook/00-about.md`); `canOpenChat`,
  `sendToClavia`'s guard, `editWithChat`'s guard, and `isOwner={canOpenChat}`
  (`app/src/clavia/artifact/viewers/PlaybookArtifact.tsx`); `onSend={canComment && isOwner ...}`
  (`app/src/clavia/playbooks/PlaybookComments.tsx`); `wasSent`/`markSent`, `stored`, and
  `key={chatId ?? 'new'}` (`app/src/clavia/playbooks/PlaybookAgentThread.tsx`); findings
  F-2026-11-20-204417 and F-2026-11-20-165651 (`prd-work/findings/part-2-playbooks.md`); and the
  4 "silent" grep claims against `prd-work/pm/answers.md` (archived, server-side/may-edit/
  enforcement, debounce/double-click, concurrent/race/same-time/two-people — all re-run directly,
  all genuinely silent on Send to Clavia's own cases). Every quote said what its outcome's step 3
  or step 4 claimed it said; none was found misquoted or about a different case.
- Two PM answers dated 2026-11-20 (`q.obj-lb-playbook-send-to-clavia-commenter`,
  `q.obj-lb-playbook-send-to-clavia-from-link-page`, both in `pm:answers.md`) name "Send to
  Clavia" and, in the first case, "Commenter" — the exact search term the server-enforcement
  outcome's front matter lists under `searched:`. Checked directly: both are answers to a
  different, earlier pair of questions from this same change (`chg.md` lines 26-27, 76-89, from
  the book/write-prd step, already answered and not part of this round's open questions), and
  neither one says anything about enforcing the rule server-side against a bypass of the UI
  control. Not a `missed-reference-page`: the commenter answer confirms the who-may *rule* (a
  Commenter is not offered the control), which is a different question from whether that rule is
  enforced anywhere but the screen, and the outcome's step 3 is silent specifically on the latter.
  No finding.
- Law and privacy: checked specifically for a PII angle the "n/a" calls might have missed, per
  this round's brief. All 4 outcomes change only where or how an already-authored, already-shared
  comment thread is written into a chat the same people already read (or, for same-time, whether
  it is written at all); none adds a new audience, a new personal-data field, or a new kind of
  processing (archived state does not change what Clavia does with the text, only whether the
  control may be used). `n/a` is a reasonable call on all 4; no `law-missed` finding.
- Options and part-way coverage checked for all 4 outcomes per this round's brief. 3 of 4
  (archived, server-enforcement, repeat-click) have no missing option or uncovered part-way state
  worth a finding. 1 of 4 (same-time) does — see rv1.02.
- No `wrong-quote`, `wrong-door`, `pick-lands-nowhere`, `new-use-no-book-link`, or
  `adds-what-no-one-chose` findings: there is no rule_text change in this round (no decision pages
  exist for this slice — all 4 outcomes are still `status: open` questions), so D21/D26's checks
  do not yet apply, and no pick has been made for an agent to misjudge where it lands.
