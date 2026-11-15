---
slice: slice.legal-repository-document-delete-edge
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, wrote no decision or question of this slice)
judged: 7023a36e62ca8e7d4ac3cc7d38b5c73f417b42d30324377fed58b8ac4411588f
skill_version: git:3c1df3f5 files:a85c1012
---

# Decision review, round 1: slice.legal-repository-document-delete-edge

This slice has 0 two-way decisions in `prd/decisions/` and exactly 1 outcome: the one-way
question `q.legal-repository-document-delete-when-the-browser-is-cut-off` in
`questions.md`. There is no `blind-doors/` content to test (0 two-way decisions), so the
"Blind door tests" section below is left empty per the slice's own note.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 7 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No rows: this slice has 0 two-way decisions and an empty `blind-doors/` folder, so none apply.

## Method notes (what was re-checked, and against what)

**1. Silent/reference claim (step 2).** The outcome says the reference product is silent, because
this app has no reference docs (`product-book.json` `folders.reference_docs` is `null`,
`reference.aliases` names nothing, `finders/reference.md` reports 0 rows) and the PM team is the
floor. The outcome then quotes `pm:request-2026-11-12-repository.md "Dev Team"` as the PM
(Hitansh Chandra) handing this exact choice to engineering. I opened
`prd-work/pm/request-2026-11-12-repository.md` directly (not through the outcome's framing) and
found the precise line: "When someone presses Delete and the deleted message with Undo shows,
when is the document actually removed? 'Dev Team'" (the file's own Q&A list, just above "Does
each Repository document have its own web address..."). The quote says exactly what step 3
claims: the PM was asked this exact question and answered by naming the dev team, not an
architecture. I also confirmed the book rule itself cites the identical pair of lines
(`prd/part-6-vault/legal-repository-document/delete.md:196-197`). No `quote-does-not-say-it` or
`missed-reference-page` finding.

**2. Code quotes behind steps 4 and the hard part (due diligence beyond the required pass, since
the book cites code as its "today" evidence).** I opened every code file the outcome and
`hp.browser-cutoff-architecture-open` cite, byte for byte:
- `backend/entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json`: confirms
  `"int secs = (int) (num(p.holdSeconds) ?: 10); secs = Math.max(3, Math.min(60, secs))"` (code.5)
  and `"return out(error: op == 'undo' ? 'This delete can no longer be undone.' : 'Nothing is
  waiting to be deleted.')"` (code.4) exactly, and also found the "+2s grace" the outcome and the
  hard part describe is literal: `at: now + (secs + 2) * 1000L`.
- `app/src/data/callable.ts:178`: confirms `"const { mutateAsync, isPending, error, reset } =
  useExecuteWorkflowNodeMutation()"` (code.3) exactly.
- `app/src/clavia/playbooks/pendingDelete.ts:92`: confirms `"pagehide only: beforeunload fires
  before a"` (code.1) exactly, with the surrounding comment calling its own unload send "best
  effort" — the same word the outcome uses for why option B's explicit send cannot be trusted.
All quotes check out. No `wrong-quote` finding.

**3. Doors (step 3).** I answered the 7 tests myself, independently, before treating the maker's
answers as ground truth:
- stored data: **yes** — the two options give the `deleteHoldId`-keyed hold a different sole
  mechanism for turning into an erase, and option B's "kept indefinitely" case has no decided
  shape.
- people part way: **yes** — a held-not-yet-erased document is itself a part-way state
  (`hp.browser-cutoff-architecture-open`), and the two options give it a different fate while
  other Legal users may reload (`legal-repository-document.delete.k.same-time`).
- deletes data: **yes** — this is the question itself: is the document actually erased or not.
- sends to real people: **no** — no email, SMS or other outbound message in either option.
- money: **no** — nothing charged.
- law or privacy: **yes** — the document, its custom fields and its file may hold personal data;
  GDPR Art. 17(1) requires erasure "without undue delay" with no 17(3) exception for a crashed
  browser; option B can leave it stored indefinitely.
- permissions: **no** — I checked the book's own `who_may` for this action
  (`prd/part-6-vault/legal-repository-document/delete.md:8`: `who_may: [actor.lawyer,
  actor.legal-admin]`) and confirmed both options leave that unchanged.

My 7 answers match the outcome's `door_tests` exactly, cell for cell. No `wrong-door` finding.
This is also consistent with S2 already marking the case one-way in `cases.md` section 7, which
`decide-cases` and `make-decisions` both must honour regardless of the door tests.

**4. Options and part-way coverage (step 5).** The two options (A: server-owned clock, erase on
schedule; B: browser-owned explicit send, crash keeps the document) are the real binary this
question turns on, and I could not construct a materially different third option: a "hybrid"
idea (explicit send for speed, schedule as fallback) is not a third outcome — it is option A
itself, which the outcome already describes that way ("the frontend's explicit 'now' send ...
only finishes the delete sooner when it can; it is never required"). I also checked whether a
"sweep job that erases abandoned holds after a timeout" is a missing option, but option A already
guarantees termination within `holdSeconds + 2s` with no abandoned-hold state possible, so that
idea adds nothing A does not already give. For part-way coverage, the outcome names the one
part-way state that applies (a held, not-yet-erased document) and cases.md section 4 independently
confirms no member/run/queue part-way state is touched. I tried a further part-way case — Meera's
Undo request itself being lost mid-flight by the same crash, rather than never sent at all — and
found it collapses to the same outcome the proof already covers (no successful Undo received, so
the schedule proceeds); it is not a new, uncovered state. No `missing-option` or `part-way-missed`
finding.

**5. Law (step 6).** The outcome names GDPR Art. 17(1) ("without undue delay") and Art. 17(3)
(legal-claim and legal-duty exceptions, neither of which covers a crashed browser), matching the
starting knowledge in `agents/decision-maker.md` part 9 word for word. I considered whether
Art. 5(1)(e) (storage limitation) would be the more precise citation, since this is the company's
own deletion rather than a data subject's erasure request — but Art. 17 is the article the skill's
own starting knowledge and prior decisions in this book (`dec.2026-11-12.a-deleted-document-is-
gone-for-good`) already use for "erase" generally, so this is consistent usage, not a miss. No
`law-missed` finding.

**6. Proof (step 7).** Step 10's Given uses `holdSeconds = 10` as "the message's time". I checked
whether that number is actually tied to anything decided, since `hp.undo-window-clock-not-shared`
(a separate, already-tracked hard part in this same slice, kept for another step) flags that no
rule binds the UI message's on-screen time to the automation's `holdSeconds` parameter. I traced
it: `conv.messages.r.repository-messages-copy-intakes`
(`prd/conventions/messages.md:46-74`) decided the Repository's "<name> deleted." message, with
Undo, stays exactly as long as Intake's message with Undo — `fe:clavia/intake/CommentsPane.tsx
"duration: 10000,"`, i.e. 10 seconds — and that page says in so many words "the earlier card
answer of 5 to 7 seconds is replaced for the Repository by 'Copy the same behaviour as intake'."
So the proof's `holdSeconds = 10` is not an arbitrary pick; it matches the book's own decided
message duration exactly. A tester can run the proof as written, and it fails if option A is not
built (under option B the document would still be held, not gone, at the 12-second mark). No
`weak-proof` finding. I still flag for the person's attention (non-blocking, not a new finding
since it is already tracked) that `hp.undo-window-clock-not-shared` remains open: today the two
numbers agree, but nothing stops them drifting apart later since no single rule owns both.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

No findings. Every check above (quote, silent claim, door tests, options, part-way coverage, law,
proof) held up under independent re-derivation.

## Pre-mortems

**q.legal-repository-document-delete-when-the-browser-is-cut-off.** It is 3 months later and this
outcome failed. The likely reason: the person answers "A" (the recommendation), engineering wires
the frontend's explicit "now" send on leave/open/close as the fast path and leans on the
automation's existing schedule as the fallback — but nobody re-checks that the *message's* 10
seconds (`conv.messages.r.repository-messages-copy-intakes`) and the *automation's* `holdSeconds`
parameter are actually wired to the same number in the real call. If a later change edits one
(say the message library's own default changes, or a future tenant setting changes the message
duration) without someone remembering to also change the `holdSeconds` argument passed to the
automation, Raj's same-time reload could see a document still shown as "held" after its message
is long gone, or erased while its Undo button is still visibly offered — exactly the gap
`hp.browser-cutoff-architecture-open` and `hp.undo-window-clock-not-shared` already name. Does the
outcome guard against it? Partially: the outcome's own pick (A) removes the worse failure mode
(a document stuck forever), and the two numbers are correctly tied together *today*
(`conv.messages.r.repository-messages-copy-intakes` cites the same 10-second Intake default this
outcome's proof uses). But the outcome's own text does not itself say the two clocks must share
one source — that is carried by a separate hard part already kept for another step
(`hp.undo-window-clock-not-shared`), not re-stated here. This is not a new blocking finding (the
risk is already tracked, with its own proof, in this slice's `hard-parts.md`), but it is the
single most likely way this exact outcome's guarantee ("gone for good, even on a crash, within
`holdSeconds + 2s` of the message's own time") quietly stops being true after a later, unrelated
change.
