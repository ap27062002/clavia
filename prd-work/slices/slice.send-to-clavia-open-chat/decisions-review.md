---
slice: slice.send-to-clavia-open-chat
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent, wrote no outcome of this slice, wrote no prior round's review)
judged: a4202bbda7f9bb322a51cf3d056fa9946ffaefe0464bf53a5d35bd07bf131c4d
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 2: slice.send-to-clavia-open-chat

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 14 |
| two-way doors re-tested | 0 |
| pre-mortems written | 4 |

## Blind door tests
None, same as round 1. `scripts/check.py` (0 blocking, R9: 0) and `blind-doors/` (0 files, confirmed
again this round by directory listing) both still show 0 two-way decisions in this slice — all 4
outcomes are one-way doors, already written as open questions in `questions.md` with
`door: one-way` and a `door_tests:` block each, matched by `cases.md` section 7's `.k.` rows. I
re-ran each outcome's own 7 door tests against today's book and code before reading anything the
maker (make-decisions) or round 1 wrote, the same as a blind-door re-test would be, and reached the
same answers on all 7 tests for all 4 outcomes as the front matter already records (archived:
stored data yes / sends yes / permissions yes, others no; server-enforcement: sends yes /
permissions yes, others no; repeat-click: sends yes, others no; same-time: sends yes / deletes "a
message is silently lost" yes-with-caveat, others no). None of the 4 is a `wrong-door`: every `yes`
the maker wrote is a real `yes` on a fresh re-read, and every one-way outcome is already a question
for the person (`asked_by` is the whole point of `questions.md`), so D7/D8 hold. Section 3 of the
method is therefore empty by design again, not by omission.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.obj-lb-playbook-send-to-clavia-repeat-click | unclear | `app/src/clavia/shared/oneAtATime.ts:11-28,31-44` re-read directly this round: `useOneAtATime()`'s `busy` is `true` only for the duration of the awaited `run(work)` call, cleared in a `finally` the instant that promise settles. `sendToClavia` (`app/src/clavia/artifact/viewers/PlaybookArtifact.tsx:311-316`) is still a plain synchronous function (`if (!canOpenChat) return; ...; navigate(route, { state: { brief } }); openArtifact(...)`; no `await`). The question's recommended option 1 text (`questions.md:271-273`, unchanged this round) still reads "debounce or disable the control after the first click, the same way the sibling actions (reply, resolve, edit, post) are gated with `useOneAtATime()`" — but wiring `sendToClavia` through `useOneAtATime()` literally would clear `busy` on the same tick `navigate()` returns, before the menu even finishes closing, so the deliberate reopen-the-menu-and-pick-again click the outcome itself describes (its own step 1, and `hard-parts.md` `hp.double-click-resends-the-brief`) would still get through. The gap is unchanged from round 1 | no | open |
| rv1.02 | q.obj-lb-playbook-send-to-clavia-same-time | part-way-missed | FIXED this round. `questions.md:384-385` (front matter `options`/`recommended`) and the outcome's own step 5/6 (`questions.md:453-458, 465-473`) now read: option 1 is "queue the second thread's send until the first click's chat is saved, then send it too — **and if it is still queued when the page is left (tab closed, navigated away, or the first chat's save itself fails), show the person an error instead of losing it silently**." Step 6 ("Cost to people part way through") now names the exact state round 1 found missing — "T2's brief sits queued, not yet sent, waiting on T1's chat to be saved... the in-memory queue lives only in the mounted component, so on unmount it does not survive either" — and resolves it the same way the rest of the outcome treats a lost send (an error, not silence). Re-tested directly against `PlaybookAgentThread.tsx`: the mechanism this fixes (`<SendOnce key={briefKey}>` remounting under T2's `navKey`, its cleanup `clearInterval(t)` cancelling T1's pending send with no error today) is accurately described, and the added clause now answers round 1's exact question ("what happens to the second thread if the first is abandoned") rather than leaving it silent. Round 1's gap — the outcome recommended "queue" without saying what happens to the queued item on abandonment — is closed | yes (was) | fixed |
| rv2.01 | q.obj-lb-playbook-send-to-clavia-same-time | weak-proof | `questions.md:502-511` (step 10, unchanged by this round's fix to option 1): the "queue" branch of the proof only tests the success path — "the chat opens with T1's words sent first, then T2's, both present once each" — and never tests the abandonment/error branch that option 1's own text (`questions.md:384-385, 453-458`) just added this round ("if it is still queued when the page is left... show the person an error"). A tester running step 10 as written cannot check whether that new promise is met: there is no Given/When/Then for "T2 is queued behind T1, then the tab is closed (or navigated away, or T1's save itself fails) before T1's chat is saved" at all. Fixing rv1.02's silence in the option's own prose did not carry through to the proof that is supposed to lock it, so the same gap rv1.02 found (an un-tested promise) now sits one level down, in step 10 instead of step 5/6 | yes | open |
| rv2.02 | q.obj-lb-playbook-send-to-clavia-same-time | unclear | Same location as rv2.01 (`questions.md:384-385`). The option's new clause names three triggers for "show the person an error" — tab closed, navigated away, or the first chat's save itself fails — but for the first of those (tab closed, with no `onbeforeunload` handler described anywhere in `PlaybookAgentThread.tsx` or this outcome), there is no page left to show anything on at the moment the tab closes; an error can only appear later, on a future open, and only if something survives the close to say "T2 never sent" (the outcome's own step 6 already says the in-memory queue itself "does not survive" an unmount, which a tab close is). The option's prose reads as if all three triggers are handled the same way and at the same time, which is true for "navigated away" (within-app, the page can still show a toast before or as it leaves) and arguably "the first chat's save itself fails" (the page is still open then), but not for a fully closed tab, where any error has to be deferred to the next visit via something persisted (e.g. a marker in `localStorage`/`sessionStorage`, the same kind of mechanism `SENT_BRIEFS` already uses) and checked on load — a different, larger piece of work the option never names. Marked `unclear` rather than a blocking kind because this is a feasibility/mechanism question behind a product promise that is still coherent at the PM's level (the PM is choosing "don't lose it silently" over "accept the loss," not the implementation), and plan-tasks is the step that would have to spell out the deferred-notice mechanism — but it is a real gap worth a one-line note on the option before a person reads "show an error" as something that can literally happen the instant a tab is slammed shut | no | open |

## Pre-mortems
- **q.obj-lb-playbook-send-to-clavia-archived**: it is 3 months later and this outcome failed
  because the PM answered quickly from the summary table ("yes, block it") without the context
  that Edit with chat already does this, read "block" as needing new product design, and the
  ticket sat unscoped for weeks. The outcome guards against this: step 1 states the two controls
  already share one gate variable and names the one line (`&& !archived`) that is missing, so
  "yes" is a one-line parity fix, not new design. Guarded.
- **q.obj-lb-playbook-send-to-clavia-server-enforcement**: it is 3 months later and this outcome
  failed because the PM answered "yes," engineering built the server check once, on QA, called it
  done (matching the exact pattern the outcome's own step 4 names as already true for
  `obj-lb-playbook.c.may-edit`, Atlas LB-637), and UAT quietly stayed unenforced for Send to Clavia
  too. Not fully guarded by the outcome's own text — step 9 notes the recommended option "matches
  the pattern the book already sets," which is exactly the pattern that has a known rollout gap,
  but the outcome never tells plan-tasks to close both environments together or link LB-637. Same
  as round 1's assessment: worth a one-line note when this becomes a task, not blocking the PM's
  yes/no itself, since the choice of answer does not change between "ships to one environment" and
  "ships to both" — the environment split is plan-tasks' job, not this question's.
- **q.obj-lb-playbook-send-to-clavia-repeat-click**: it is 3 months later and this outcome failed
  because engineering read "gated with `useOneAtATime()`, the same way reply/resolve/edit/post
  are," wired it in literally, and a deliberate reopen-the-menu-and-pick-again still sends the
  thread twice, because the busy flag clears on the same tick the synchronous `navigate()` call
  returns (rv1.01, unchanged). Not guarded by the outcome's own wording — but step 10's proof is
  written entirely on observable behaviour ("T1's words appear in the chat exactly once"), not on
  the mechanism, so a real test run against the shipped build still catches this before the PM
  signs it off as done. Guarded at the proof layer, not at the recommendation layer.
- **q.obj-lb-playbook-send-to-clavia-same-time**: it is 3 months later and this outcome failed
  because two editors picked up a brand-new playbook together, one sent T1, the other sent T2, and
  the T2 sender closed the tab right after clicking (a common thing to do once a click looks like
  it did something) before T1's chat was ever saved — so T2 sat queued forever with nothing
  persisted to say so, and no error ever reached anyone, because the promised error was written
  for the prose but never built into a mechanism that survives a closed tab, and the one proof row
  that could have caught the gap at test time (step 10) never exercises that branch either. Not
  guarded: two findings opened this round (rv2.01, rv2.02).

## Notes
- Round 1's two findings were re-checked by reading the current `questions.md` and the current
  source files directly, not by trusting round 1's own evidence quotes. rv1.01 still holds exactly
  as described (no change to the repeat-click outcome's text this round); rv1.02's underlying gap
  (what happens to the second thread if the first is abandoned) is closed by this round's edit to
  option 1 and to step 6, so it is marked `fixed` here — the first review round to find and fix a
  blocking finding inside the 2-round limit.
- Fixing rv1.02 opened a narrower, adjacent gap (rv2.01, rv2.02): the fix lives in the option's
  prose and in step 6, but step 10 (the proof) was not updated to match, and the prose itself does
  not distinguish the one trigger (tab closed) where "show an error" cannot fire in the same tab
  from the two where it can. Both are about the same four lines of new text; rv2.01 is about the
  proof not testing it (weak-proof, blocking per the method's default), rv2.02 is about the prose's
  own internal consistency across its three named triggers (unclear, non-blocking, the same
  severity class as rv1.01).
- Quotes re-opened and checked this round, all said what their outcome claimed: `canOpenChat`
  (`PlaybookArtifact.tsx:212`), `sendToClavia`'s guard (`:311-316`, no `archived` term),
  `editWithChat`'s guard (`:354-355`, `&& archived`), `isOwner={canOpenChat}` passed to
  `PlaybookCommentsPane` (`:734`), `onSend={canComment && isOwner ...}`
  (`PlaybookComments.tsx:252`), `postGate`/`replyGate`/`editGate` via `useOneAtATime()`
  (`PlaybookComments.tsx:179-182`), `oneAtATime()`'s `running`/`busy` lifetime
  (`oneAtATime.ts:11-28, 31-44`), `wasSent`/`markSent` keyed on `sessionStorage`
  (`PlaybookAgentThread.tsx:426-440`), `SendOnce`'s interval and its cleanup
  (`PlaybookAgentThread.tsx:462-478`), `stored`/`chatId ?? 'new'`/`useLatestCase`'s skip condition
  (`PlaybookAgentThread.tsx:176, 177, 252`), `obj-lb-playbook.c.may-edit` and `.c.may-see`
  (`prd/part-2-playbooks/obj-lb-playbook/00-about.md:176-177`), and findings F-2026-11-20-204417 /
  F-2026-11-20-165651 (`prd-work/findings/part-2-playbooks.md:34, 29`). One minor, non-finding
  observation: `q.obj-lb-playbook-send-to-clavia-archived`'s step 4 cites approximate line numbers
  "lines ~311-314" for Edit with chat's guard and "lines ~354-358" for Send to Clavia's — in the
  current file these are reversed (Send to Clavia's guard is at ~311-316, Edit with chat's at
  ~354-358) — but the prose correctly names which control has which guard and quotes the right
  literal code for each, so this is a transposed approximate line citation, not a
  `quote-does-not-say-it`: the claim itself is right, confirmed directly against the file.
- Silent claims re-grepped directly against `prd-work/pm/answers.md` this round, independent of
  round 1's own search: "archived", "server-side", "debounce", "double-click"/"double click",
  "concurrent", "race", "same time", "two people", "Send to Clavia", "Commenter". The only
  "Send to Clavia" hits are the two 2026-11-20 answers already named in round 1
  (`q.obj-lb-playbook-send-to-clavia-commenter`, `q.obj-lb-playbook-send-to-clavia-from-link-page`)
  — the who-may *rule* and the link-page case, neither of which answers archived state, server
  enforcement, repeat clicks or concurrent sends. No `missed-reference-page`.
- Law and privacy re-checked for all 4 outcomes: each only changes where/whether an
  already-authored, already-shared comment thread reaches a chat the same people already read;
  none adds a new audience or a new personal-data field. `n/a` holds on all 4, including the
  same-time outcome's new error-UI clause (the error names only that a send did not go through,
  no new personal data). No `law-missed`.
- Options and part-way coverage re-checked for all 4 outcomes. archived, server-enforcement and
  repeat-click: no missing option or uncovered part-way state found this round, same conclusion as
  round 1. same-time: round 1's part-way gap is fixed (rv1.02); this round's own pass over the
  fix's wording surfaced rv2.01/rv2.02 instead, both about the same new clause.
- No `wrong-quote`, `wrong-door`, `pick-lands-nowhere`, `new-use-no-book-link`, or
  `adds-what-no-one-chose`: still no decision pages for this slice (all 4 outcomes remain
  `status: open` questions, `answer: none`), so D21/D26 do not yet apply and no pick exists for an
  agent to have misjudged where it lands.
- This is round 2, the last round before any still-open blocking finding goes to the person. rv2.01
  is still open and blocking after this round. Per the method, I do not soften it to `unclear` to
  make the check pass, and I do not fix it myself (not mine to do, and not permitted this round).
  The main session hands it to the person with `scripts/open_finding.py` after this review is
  final-checked.

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.01 | `questions.md:502-511` (step 10, unchanged by this round's fix to option 1): the "queue" branch of the proof only tests the success path — "the chat opens with T1's words sent first, then T2's, both present once each" — and never tests the abandonment/error branch that option 1's own text (`questions.md:384-385, 453-458`) just added this round ("if it is still queued when the page is left... show the person an error"). A tester running step 10 as written cannot check whether that new promise is met: there is no Given/When/Then for "T2 is queued behind T1, then the tab is closed (or navigated away, or T1's save itself fails) before T1's chat is saved" at all. Fixing rv1.02's silence in the option's own prose did not carry through to the proof that is supposed to lock it, so the same gap rv1.02 found (an un-tested promise) now sits one level down, in step 10 instead of step 5/6 | step 10's proof for q.obj-lb-playbook-send-to-clavia-same-time only tests the queue option's happy path (both threads sent); it does not test the abandonment/error branch the option's own wording now promises (a queued send still unsent when the page is left shows an error instead of silently vanishing). Fixing it depends on which option the PM picks, so plan-tasks should write this proof once the PM answers. |
