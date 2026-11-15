---
slice: slice.legal-repository-document-delete-edge
kind: questions
made_by: make-decisions
date: 2026-11-15
skill_version: git:3c1df3f5 files:a85c1012
---

# Questions for the person: slice.legal-repository-document-delete-edge

1 question, blocking `legal-repository-document.delete.r.when-the-delete-is-made`,
`legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows` and the
`same-time` case row; while nobody answers, this slice's build may wire the frontend's explicit
"now" send as if it were the only thing that finishes a delete, when the automation's own
already-scheduled erase may need to be the one source of truth instead.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-repository-document-delete-when-the-browser-is-cut-off | legal-repository-document.delete.k.same-time; legal-repository-document.delete.r.when-the-delete-is-made; legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows | the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it | wait |

## q.legal-repository-document-delete-when-the-browser-is-cut-off

```question
id: q.legal-repository-document-delete-when-the-browser-is-cut-off
slice: slice.legal-repository-document-delete-edge
cases: [legal-repository-document.delete.k.same-time, hp.browser-cutoff-architecture-open]
ask: When is a deleted document actually removed, and how? The person decided the outcomes - Undo while the message shows keeps it; leaving the Repository, opening a document or closing the browser deletes it; it is gone for good once the message goes - and handed the how to the dev team (pm:request-2026-11-12-repository.md "Dev Team"). A browser that crashes or loses its connection cannot say it is closing, and other Legal users may reload meanwhile.
options: [the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it; the browser sends the delete as it closes, and a crash or a lost connection keeps the document]
recommended: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it
default_if_no_answer: wait
reference: silent: whether a reference product deletes a held item on a server-owned clock or on an explicit browser-close send, and what it does when the browser crashes or loses its connection first
searched: browser-cutoff, server-owned-clock, held-delete-architecture, pagehide/beforeunload
read:
- pm:request-2026-11-12-repository.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, the two options give a different sole source of truth for when the held delete's stored state (the `deleteHoldId`-keyed hold on the document) turns into an erase, and the losing option leaves an "indefinitely held, never erased" shape nothing today defines
- people part way: yes, a document held after Delete but not yet erased is itself a part-way state (hp.browser-cutoff-architecture-open), and the two options give a crashed-browser's document a different fate while other Legal users may be reading or re-deleting it (legal-repository-document.delete.k.same-time)
- deletes data: yes, this is exactly what is being decided - whether a crashed or cut-off browser's document is actually erased or is kept
- sends to real people: no, no email, SMS or other outbound message is involved in either option
- money: no, nothing is charged
- law or privacy: yes, the document, its custom fields and its stored file may hold personal data; the book's own decided rule already tells the person "gone for good" once the message goes (legal-repository-document.delete.r.gone-for-good-once-the-message-goes), and GDPR Art. 17(1) expects erasure "without undue delay" with no exception in 17(3) for a browser that happened to crash - an option that can leave the document stored indefinitely after the person was told it is gone is a privacy gap, not just a UI nuance
- permissions: no, the same roles (actor.lawyer, actor.legal-admin) may delete under either option
blocks: [legal-repository-document.delete.r.when-the-delete-is-made, legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows]
who: engineering
batch: 1
status: answered
answer: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it (dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer)
```

### 1. Restate the case
Meera (a Legal Admin) presses Delete on "Orion MSA". "Orion MSA deleted." shows with Undo. Her
laptop's connection drops (or the tab crashes) while the message still shows - she never
triggers "leaves the Repository", "opens a document" or "closes the browser" in any way the app
can observe. The question: does "Orion MSA" still end up deleted for good, and by what
mechanism? Rows this covers: `legal-repository-document.delete.k.same-time` (other Legal users,
such as Raj, may reload the list while the document's fate is still undecided). Rules blocked:
`legal-repository-document.delete.r.when-the-delete-is-made` and
`legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows`. Hard part:
`hp.browser-cutoff-architecture-open`.

### 2. Who is hurt, and how many
Every Legal user (actor.lawyer, actor.legal-admin) who deletes a document and then has a flaky
connection, a crashed tab, or a laptop that sleeps or loses power before the message's time is
up: unknown - count on the tenant, no cap in the book. Also every other Legal user who reloads
the Repository list or opens the switcher while that one document's fate is still unresolved
(example `legal-repository-document.delete.x.raj-sees-it-while-anas-message-shows` already
decides the ordinary same-time case; this question decides the crash variant of it). One
document, plus its custom fields, its import and its stored file (code.4, code.5), is affected
per crash.

### 3. What the reference product does
Silent. This app has no reference product docs: `product-book.json`'s `folders.reference_docs`
is `null`, and `reference.aliases` names nothing to quote. `finders/reference.md` confirms 0 rows
for this slice, and a search of `prd-work/pm` for browser-cutoff / server-owned-clock /
held-delete-architecture / pagehide-beforeunload finds no page naming either option - the one
page that covers this feature at all, `pm:request-2026-11-12-repository.md`, is where the PM
(Hitansh Chandra) named this exact choice as outside his own call, handing it to the dev team:
`pm:request-2026-11-12-repository.md "Dev Team"`. Per CLAUDE.md, with no reference product the
PM team is the reference, and the PM has already said this one is theirs (engineering's) to
decide, not his.

### 4. What our code does today
`ours: no-code-yet` - `legal-repository-document.delete` has no code yet (book front matter,
`legal-repository-document/delete.md`). The pieces that exist today bear on the choice without
answering it:
- The delete automation already schedules its own erase from the moment Delete is pressed,
  independent of anything the browser does afterward: `be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "int secs = (int) (num(p.holdSeconds) ?: 10); secs = Math.max(3, Math.min(60, secs))"` (code.5) - this is the mechanism option A would rely on as the sole source of truth.
- The one existing precedent for "send something as the page goes away" only fires on a real
  unload and calls itself unreliable: `fe:clavia/playbooks/pendingDelete.ts "pagehide only: beforeunload fires before a"` (code.1), and the call it would make goes through an ordinary mutation with no `keepalive` or `sendBeacon`: `fe:data/callable.ts "const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()"` (code.3) - this is why option B's explicit send cannot be trusted to complete on an actual crash or lost connection.
- Addressing a held delete at all requires the exact `holdId` the "hold" call returned
  (`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "return out(error: op == 'undo' ? 'This delete can no longer be undone.' : 'Nothing is waiting to be deleted.')"`, code.4) - under option B, a crash before that id is sent anywhere leaves nothing able to finish the delete at all.

### 5. Options
- **A. The server holds the delete from the moment Delete is pressed and makes it when the
  message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes
  it.** The automation's already-scheduled erase (`holdSeconds + 2s` grace, code.5) is the single
  source of truth. The frontend's explicit "now" send (on leave/open/close,
  `...r.leaving-the-page-sends-it`, already decided) only finishes the delete sooner when it can;
  it is never required for the document to end up deleted.
- **B. The browser sends the delete as it closes, and a crash or a lost connection keeps the
  document.** The explicit "now" call is the only thing that finishes the delete. If it never
  fires, or is cancelled mid-flight (code.3), the document stays merely held - for how long, and
  under what cleanup, nothing in the book or the code says.

### 6. Cost to people part way through
A document that is "held, not yet erased" is itself a part-way state for this exact case
(hp.browser-cutoff-architecture-open; no finder found a members/run/queue state this touches, so
this is the only part-way cost that applies). Under option A: Meera's crashed browser still ends
in the document being erased on schedule - nobody is left in limbo, and Raj's later reload
(k.same-time) finds it gone, same as the ordinary same-time case already decided. Under option B:
the document stays held indefinitely past the message's nominal time with no decided path to
finish it - a document a Legal user believes is "gone for good"
(`legal-repository-document.delete.r.gone-for-good-once-the-message-goes`, decided) could in fact
sit half-deleted on the server forever, visible or hidden depending on how the list happens to
filter held rows, which the book does not say.

### 7. Data shape and undo
Both options read and write the same stored shape the automation already has: a `deleteHoldId`
on the document, matched by the "now" and "undo" ops (code.4). Neither option adds a new field.
Option A has no undo gap: the existing scheduled erase already guarantees the hold always
terminates, one way or the other, within `holdSeconds + 2s` of the press. Option B opens an undo
gap the book does not close: a document whose explicit send never arrives has no decided way back
to either "erased" or "restored" - it is simply left stored with no further mechanism named,
which is itself an unresolved, undocumented data shape, not a safe default.

### 8. Law and privacy
GDPR Art. 17(1): the right to erasure must happen "without undue delay"; the exceptions in 17(3)
(legal claims, a legal duty) do not include "the deleting person's browser crashed." The document,
its custom fields and its stored file are already treated as carrying personal data elsewhere in
this feature (the stored file is "marked personal," `legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file`). The book's own decided rule already promises every Legal user
"gone for good" once the message goes, with no exception named for a crash
(`legal-repository-document.delete.r.gone-for-good-once-the-message-goes`). Option B can break
that promise for an unbounded time whenever a browser cuts off, which is a privacy gap, not just a
UI nuance; option A keeps the promise regardless of the browser's state. Naming a law rather than
`n/a`: GDPR Art. 17.

### 9. Pick and why
Recommended: **A** - the server holds the delete from the moment Delete is pressed and makes it
on schedule regardless of the browser, so a crashed or cut-off browser still deletes the document.
Why: it is the only option consistent with the book's own already-decided rules - every browser
outcome, including a crash, must end in "gone for good"
(`...r.gone-for-good-once-the-message-goes`), and the frontend's "leaving/opening/closing sends it
then" rule (`...r.leaving-the-page-sends-it`, decided) reads as an acceleration on top of a
clock the server already owns, not as the only path to deletion. It also needs no new, undecided
cleanup mechanism for a document left half-held forever, which option B would require but does not
define. I am not deciding this - it is a one-way door (stored data, people part way, deletes data
and law/privacy all test `yes`, and S2 already marked it one-way) - this is the recommendation
for the person to confirm or reject.
Pre-mortem: "It is 3 months later and this failed." Engineering picked A, built the explicit
"now" send as a pure speed-up, and assumed the automation's own schedule was the fallback - but
nobody then checked that a document finished by the schedule (after a crash) looks identical, to
every other reader, to one finished by the explicit send: if the two paths write the hold's
outcome through different fields or timings, Raj's same-time reload
(`legal-repository-document.delete.x.raj-sees-it-while-anas-message-shows`) could see an
inconsistent state depending on which path won. Guard: both paths must write the exact same
`deleteHoldId`-keyed outcome (code.4), so a held document reads the same to every other Legal
user no matter which mechanism finishes it.

### 10. Proof that it works
Given Meera deletes "Orion MSA" (default `holdSeconds` = 10), and her laptop loses its connection
the instant "Orion MSA deleted." shows.
When 12 seconds pass (the message's time plus the automation's 2-second grace) with her laptop
still offline, and Raj reloads the Repository list.
Then "Orion MSA" is not on Raj's list, a search for it finds nothing, and the server holds no
"Orion MSA" - it, its custom fields, its import and its file are all gone, exactly as if Meera's
browser had sent the explicit "now" call itself.
