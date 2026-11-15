---
slice: slice.legal-repository-document-delete
kind: questions
made_by: make-decisions
date: 2026-11-15
---

# Questions for the person: slice.legal-repository-document-delete

2 question(s) in batch 1. One is for engineering, about exactly when a held delete is actually
made: a one-way door (it decides when stored data - the document, its custom fields, its import
and its file - is removed for good) that the book already marks one-way, so it is asked here, not
decided. The other is for product, about what the Repository does when a delete's four-part
cleanup stops part way: a one-way door too, since the options genuinely disagree on whether a
stored file or an import row can go permanently un-erased with nobody told, and on the stored
shape needed to tell "still retrying" apart from "stuck, needs a person". While nobody answers,
neither recommendation is built on.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-repository-document-delete-when-the-browser-is-cut-off | legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows, legal-repository-document.delete.r.when-the-delete-is-made | the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it | wait |
| 1 | q.legal-repository-document-delete-stops-part-way | legal-repository-document.delete.r.a-delete-that-stops-part-way | the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile; if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand | wait |

## q.legal-repository-document-delete-when-the-browser-is-cut-off

```question
id: q.legal-repository-document-delete-when-the-browser-is-cut-off
slice: slice.legal-repository-document-delete
cases: [hp.when-the-delete-is-made-open-door]
ask: When is a deleted document actually removed, and how? The person decided the outcomes - Undo while the message shows keeps it; leaving, opening a document or closing the browser deletes it; it is gone for good once the message goes - and handed the how to the dev team (pm:request-2026-11-12-repository.md "Dev Team"). A browser that crashes or loses its connection cannot say it is closing, and other Legal users may reload meanwhile.
options: [the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it; the browser sends the delete as it closes, and a crash or a lost connection keeps the document]
recommended: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it
default_if_no_answer: wait
reference: pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"
reference_option: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it
read:
- pm:request-2026-11-12-repository.md
door: one-way
door_tests:
- stored data: yes, it decides exactly when the document, its custom fields, its import and its stored file are actually removed from storage, and whether that moment depends on a signal the browser itself must send
- people part way: no, nobody is mid-flow in anything with members, a run or a queue; one person's own delete is not a part-way state
- deletes data: yes, both options end in the same document being gone for good, but they disagree on whether a crash or a lost connection can leave it stored past when the person believed it deleted
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, how long a document (and the personal and business data it can hold) stays stored after a crash, with no reliable client-side signal, is a data-retention question
- permissions: no, who may delete does not change
blocks: [legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows, legal-repository-document.delete.r.when-the-delete-is-made]
level: main
who: [engineering]
batch: 1
status: answered
answer: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it (dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer)
```

### 1. Restate the case
Ana presses Delete on "Orbit SOW". The "Orbit SOW deleted." message with Undo shows. Before the
message's time is up, Ana's browser crashes or loses its connection, so it can never signal that
she left the page, opened a document, or closed the browser. Meanwhile Raj, another Legal user,
may reload the list. Case: `hp.when-the-delete-is-made-open-door`; rows it blocks:
`legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows` and
`legal-repository-document.delete.r.when-the-delete-is-made`.

### 2. Who is hurt, and how many
1 document per cut-off browser session: the one person whose browser crashes, loses its
connection, or is killed while that delete's message is still showing (unknown: count on the
tenant how often this happens); and every other Legal user, like Raj, who reads the Repository
list or opens the document while the first person's browser is in that state and cannot say what
happened.

### 3. What the reference product does
There is no reference product for the Repository; the PM team is the reference
(`dec.2026-10-27.pm-is-the-reference`). Hitansh Chandra's request answers what must happen in the
ordinary case - leaving, opening a document, or closing the browser deletes it
(`pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"`)
- and for who decides how, "Dev Team" (`pm:request-2026-11-12-repository.md "Dev Team"`). The PM's
answer fixes the outcome (the document still ends up deleted) but not the mechanism a crashed
browser needs, which is exactly this question.

### 4. What our code does today
`ours: no-code-yet` on `legal-repository-document.delete`; nothing is built. The server-side
delete automation this slice wires up already holds a schedule from the moment of the hold
(`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "schedule_name":
"{{ n_plan.outputs.result.schedule }}"`, node `n_sched`, "Delete it when the Undo window ends"),
independent of any further signal from the browser, which is why option 1 is also what the
backend already supports.

### 5. Options
1. The server holds the delete from the moment Delete is pressed and makes it when the message's
   time is up unless Undo arrives first - a crashed or cut-off browser still deletes it, because
   the browser is never the thing that must act.
2. The browser sends the delete as it closes - a crash or a lost connection keeps the document,
   because nothing ever told the server to finish the delete.

### 6. Cost to people part way through
None: delete is a brand-new action with no reminder, run or queue that someone is already inside;
the hold/Undo window this change itself creates is the subject of the question, not a migration of
people mid-flow.

### 7. Data shape and undo
Neither option changes what is stored - a document, its custom fields, its import and its file,
and whatever hold marker the server already keeps for Undo. Option 1 reuses that marker and a
server-side schedule; option 2 would need the browser's own close signal to be the trigger, with
nothing to re-arm it if that signal never arrives. Both are reversible until the four parts are
actually deleted; after that, dec.2026-11-12.a-deleted-document-is-gone-for-good already decided
there is no restore.

### 8. Law and privacy
GDPR Art. 17 expects an erase request to be carried out without undue delay once decided; a
document left stored only because a person's browser never got to signal "closing" would hold
personal and business data (the counterparty's and the signers') for longer than the person who
pressed Delete believed. n/a beyond that: no message is sent to anyone, and no new field is added
that was not already covered by the main delete decision.

### 9. Pick and why (recommended to the person)
Recommended: option 1, the server holds the delete and makes it on its own timer. It is what the
person's own answer requires (the document must still end up deleted when the browser closes,
which a crash is a harsher version of) and it is what the backend automation already builds.
Pre-mortem: three months from now, a lawyer's laptop dies mid-delete, and because the question
went unanswered engineering shipped option 2 as the "simplest" fix; the document silently survives
with no one aware, and only surfaces when a counterparty asks for a deleted contract. The guard is
this question staying open and in front of the person, not a developer's own default.

### 10. Proof that it works
Given Meera deletes "Orion MSA" and "Orion MSA deleted." shows
When her laptop loses its connection before the message's time is up, and comes back online an
hour later
Then "Orion MSA" is deleted for good, as if the message had gone, and Raj's reload of the list
does not show it

## q.legal-repository-document-delete-stops-part-way

```question
id: q.legal-repository-document-delete-stops-part-way
slice: slice.legal-repository-document-delete
cases: [hp.delete-stops-part-way-open-door]
ask: A sent delete removes four things - the document, its custom fields, its import and its stored file. If one of those steps fails or never answers, what is left?
options: [the delete is retried until all four are gone, and meanwhile the document reads as deleted everywhere; the document comes back on the list with a message that it could not be deleted, and pressing Delete again finishes the job by hand; the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand]
recommended: the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand
default_if_no_answer: wait
reference: pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"
reference_option: the delete is retried until all four are gone, and meanwhile the document reads as deleted everywhere
differs_from_reference: the reference's own words only fix the end state (deleted for good) and are silent on a step failing; the book's own rule page drafted the reference's option word for word, but a fresh review (round 1 of this slice's decision review) found a closer, already-decided PM precedent for the same kind of problem on a different object - the Playbook's half-done delete, decided by Saumya Pandey as "a retry finishes it: the row comes back, and pressing Delete again finishes the job" (dec.2026-11-02.playbook-delete-and-archive) - which is closer to options 2 and 3 than to the reference's own option 1; the recommendation bounds option 1's window rather than dropping it, so it keeps the reference's safer behaviour for the common case while not ignoring the one precedent the book already has
door: one-way
door_tests:
- stored data: yes, option 2 and option 3 both need a stored shape today's drafted rule does not have - a signal that tells "held, still retrying" apart from "stuck, needs a person to press Delete again" - and option 3 also needs an attempt count; only option 1 reuses nothing but the existing hold marker
- people part way: no, delete is a brand-new action with no reminder, run or queue that anyone is already inside; a partial failure is a system retry, not a person mid-flow
- deletes data: no, no option here deletes anything beyond what dec.2026-11-12.a-deleted-document-is-gone-for-good already decided one-way; the options disagree on what the person and the system do on the way to that end, not on whether the document is eventually gone
- sends to real people: no, nothing leaves the app; every option is a server-side state or an on-screen message, not a message sent to a person
- money: no, nothing is charged
- law or privacy: yes, the options genuinely disagree on whether a stored file or an import row - personal and business data, the counterparty's and the signers' - can go permanently un-erased with nobody told (option 1, retried forever with no escalation) versus always eventually surfaced to a person who can act on it (options 2 and 3); GDPR Art. 17 expects an erase, once decided, to actually happen, and that is a real fork between the options, not only a restatement of the already-closed erase door (dec.2026-11-12.a-deleted-document-is-gone-for-good)
- permissions: no, who may delete is unchanged by any option
blocks: [legal-repository-document.delete.r.a-delete-that-stops-part-way]
level: edge
who: [product]
batch: 1
status: answered
answer: the delete retries automatically for 3 attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand (dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person)
```

### 1. Restate the case
Ana's delete of "Acme MSA" is sent; the document row and its custom fields go, and the file store
does not answer (or the reverse order, with the file and import gone but the document row not).
Case: `hp.delete-stops-part-way-open-door`; row it blocks:
`legal-repository-document.delete.r.a-delete-that-stops-part-way`.

### 2. Who is hurt, and how many
Every Legal user who searches the list, the switcher or opens a document link for the one document
whose delete is mid-retry or stuck (1 document at a time per failed run; unknown: count on the
tenant how often the file store or the import delete times out, and how often that is a passing
outage versus a permanently bad reference). While it is retrying, nobody can find, list, open or
download it, matching the main delete rule's own promise that nothing of a deleted document is
left to open, find, list or download; if it never finishes, that same "deleted everywhere" state
either hides the gap forever (option 1) or, once the attempts run out, surfaces it so a person can
act (options 2 and 3).

### 3. What the reference product does
There is no reference product for the Repository; the PM team is the reference
(`dec.2026-10-27.pm-is-the-reference`). The PM's request does not name this exact case (a step of
the four-part delete failing), but it does settle the end state the person expects:
`pm:request-2026-11-12-repository.md "The document is deleted and that message also disappears"`
and `pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message
disappears? Yes"`. Both describe a delete that finishes, not whether it may stall half-done or who
finds out if it does.

A directly analogous case has already been decided by name, for a different object: the Playbook's
own half-done, multi-step delete. `prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md`
asks what happens when "a later step fails" during a playbook delete that "removes the clauses,
then the versions, then the playbook", and Saumya Pandey answered
`pm:answers.md "a retry finishes it: the playbook row comes back, and pressing Delete again
finishes the job"` (`dec.2026-11-02.playbook-delete-and-archive`). That decided answer is the
shape of this slice's option 2, not option 1: it surfaces the stuck document on the list again and
hands the finish to a person's own second press, rather than hiding it behind "deleted everywhere"
while an automatic retry runs with no visible end. The two book rows are not identical - a playbook
delete's steps run in one order with no server-side auto-retry at all, while this slice's delete
automation already retries the stored-file step on its own - but they are the same kind of problem
(a multi-step delete that can stop between its parts), and the PM has already picked the
"come back and let a person finish it" shape once. That precedent, and the fact that nobody has
asked Hitansh Chandra (or Saumya Pandey) this exact Repository case, is why this is asked rather
than decided the way the first attempt at this page decided it.

### 4. What our code does today
`ours: no-code-yet`, and the delete automation itself has no retry step today. Its erase chain
runs its stored-file delete with `fallbackMode: CONTINUE`
(`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "fallbackMode": "CONTINUE"`,
node `n_fdel`, "Its stored file") but its import delete and document delete both run with
`fallbackMode: STOP`
(`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "fallbackMode": "STOP"`, nodes
`n_idel` "The import it came from" and `n_ddel` "The document, with its custom fields"): if either
fails, the run simply stops, with no node anywhere in the file that re-schedules it, bounds a
retry count, or raises an alert. The automation does already mark the document off every list
before it starts deleting (node `n_mark`, "Off every list while it goes"), so the "reads as deleted
everywhere" half of every option below is already built; the retry, the bound, and the "come back
with a message" half are not.

### 5. Options
1. Retried forever until all four are gone, reading as deleted everywhere the whole time - the
   safest-looking for the person, who already believes it is gone, but hides a permanently stuck
   document (a bad file reference, a renamed storage bucket, a bug) from everyone, forever, with
   no one ever told.
2. Comes back on the list at once with an error message, and the person finishes the four-part
   cleanup by pressing Delete again - the Playbook's own decided shape
   (`dec.2026-11-02.playbook-delete-and-archive`); it tells the truth fastest, but contradicts the
   promise already made ("<name> deleted.") the moment any step is even briefly slow, not only
   when it is truly stuck.
3. Retried automatically for a bounded number of attempts, reading as deleted meanwhile exactly as
   option 1 does during that window; if it is still not finished after that, it comes back on the
   list with a message that it could not be fully deleted, and a person finishes it by pressing
   Delete again, as in option 2. This keeps the privacy-safer "nothing to find" state for an
   ordinary brief failure, while bounding how long a document can be silently stuck with nobody
   told, which is the gap the first attempt at this decision's own pre-mortem found and then only
   deferred as "a build task for later."

### 6. Cost to people part way through
None: a delete that stops part way is a system retry on one document. No touched action in this
slice sits on a thing people are already inside (cases.md section 4, "no touched action is on a
thing that people part way through reach").

### 7. Data shape and undo
All three options reuse the hold state the delete automation already writes when Delete is first
pressed, and the "reads as deleted everywhere" half reuses the existing off-every-list marking
(`n_mark`). But options 2 and 3 are not stored-data-free the way option 1 is: telling a Legal user
the document "could not be deleted" is a state the document does not have today (held, or gone -
nothing in between is shown), and option 3 also needs an attempt count or a time bound to know when
to stop retrying and surface the message. Both are new stored shape, not only a display choice, and
a bounded number itself (how many attempts, how long) is a detail only a person can set, since it
trades a longer silent-retry window against a faster, more visible "stuck" message.

### 8. Law and privacy
GDPR Art. 17 expects an erase, once decided, to actually happen; leaving a stored file or an import
row behind forever with the document gone and nobody told (option 1, if the retry never succeeds)
is the shape of gap the article does not allow to stand indefinitely. The first attempt at this
decision argued this is "not a new privacy rule" because the document's erasure was already decided
one-way by `dec.2026-11-12.a-deleted-document-is-gone-for-good`. On review, that argument does not
hold up: that earlier decision settled that a delete must happen and may not be undone; it never
settled what happens when the delete's own mechanics stall, which is exactly what is in play here,
and the three options genuinely differ on whether the file store's or the import's personal and
business data (the counterparty's and the signers') can be left permanently un-erased with no one
aware. That is a real, live privacy fork between the options, not a restatement of an already-closed
door, so this is asked rather than decided by an agent.

### 9. Pick and why (recommended to the person)
Recommended: option 3, retry for a bounded number of attempts, reading as deleted meanwhile, then
come back with a message a person can act on. It keeps option 1's privacy-safer "nothing to find"
state for the overwhelmingly common case (a brief, passing failure that a retry clears), while
giving a permanently stuck document - the case option 1 cannot tell apart from a passing one - a
visible end, closer in spirit to the Playbook precedent's "a person finishes the job" without
reverting to option 2's "show an error on the very first slow step." Pre-mortem: three months from
now, the file store has an outage during a batch of deletes; twenty documents sit mid-retry for an
hour, read as deleted everywhere, and nobody is alarmed, because the bound has not been reached yet
and the Playbook-style "could not be deleted" message only appears for the documents that are truly
stuck past it. The guard is the bound itself: it must be short enough that a genuinely stuck
document surfaces within a shift, not a quarter, and that exact number is for the person to set,
not a developer's own default.

### 10. Proof that it works
Given Ana's delete of "Acme MSA" is sent, and the document row and its custom fields go while the
file store does not answer
When Raj searches the list and the switcher for "Acme MSA", and also opens its old link to try to
view or download it, a minute later, still inside the retry window
Then no list, no switcher and no open or download attempt shows or returns "Acme MSA"
When the file store is still not answering once the agreed number of retries is used up
Then "Acme MSA" comes back on Raj's list with a message that it could not be fully deleted, and
pressing Delete on it again finishes the job with nothing left for a person to clean up by hand
