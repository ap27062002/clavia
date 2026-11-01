---
id: legal-document.delete
kind: action
thing: legal-document
verb: delete
title: Delete a document
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.delete-document]
started_by: []
touches: [legal-comment.l.document, legal-request.l.main-document, legal-email.l.document, legal-email.l.attachment-document]
writes_fields: [legal-document.f.removed]
writes_history: [kind.legal-activity-ev.version]
edits_kinds: []
reads: []
status: conflict
old_ids: []
---

# Delete a document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-delete.md](../../answers/legal-document-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Document | Change`, called with `op: 'delete'`, sets `removed` true and writes an activity
line. **The code treats this as reversible on purpose** — the same automation's `op: 'restore'`
clears the flag, and the delete's own success toast carries an Undo that calls it, rather than
asking for confirmation first. The book's own decided rule,
[legal-document.r.a-documents-own-delete-is-permanent](00-about.md), says a document's own delete
must be permanent, with no restore, the same as a request's. This page is the code as it runs
today; it does not re-decide that rule.

## 2. Rules

#### legal-document.delete.r.a-missing-document-is-refused · A document that does not exist is refused
**If** `documentId` names no row, **the system shall** refuse with "no such document" and write nothing — the same refusal rename and restore both get, since all three ops share the one check.

```rule
id: legal-document.delete.r.a-missing-document-is-refused
ears: unwanted
uses: []
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-document.delete.x.no-such-document]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "if (!d.id) return [ok: false, error: 'no such document']"
```

#### legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete · Deleting an already-deleted document is refused
**If** the document is already marked removed, **the system shall** refuse a second delete with "already deleted".

```rule
id: legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete
ears: unwanted
uses: [legal-document.f.removed]
cases: [outside]
states: [legal-document.s.removed]
status: today
decision: none
questions: []
examples: [legal-document.delete.x.already-deleted]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "if (del && d.removed == true) return [ok: false, error: 'already deleted']"
```

#### legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo · Today's delete sets the removed flag; the delete's own toast offers Undo rather than asking first
**When** Delete is pressed, **the system shall** set `removed` true, write one activity line reading "deleted {title}", and show a success toast carrying Undo for 10 seconds, rather than a confirmation dialog beforehand — the deliberate choice the developer's own comment states, in tension with the book's decided rule that a document's own delete is permanent.

```rule
id: legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo
ears: event
uses: [legal-document.f.removed]
cases: [outside]
states: [legal-document.s.removed]
status: today
decision: none
questions: []
examples: [legal-document.delete.x.delete-sets-the-flag]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "ups << [actionType: 'SET', fieldName: 'properties.removed', setValue: del]"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "what = (del ? 'deleted ' : 'restored ') + str(d.title)"
  - fe:clavia/intake/RequestPage.tsx:725 "Delete a document — REVERSIBLE, so an Undo rather than a confirmation."
  - fe:clavia/intake/RequestPage.tsx:729 "is why this does not use the request delete's dialog: a permanent delete has to be"
```

#### legal-document.delete.r.undo-is-the-only-way-back-and-has-no-control-of-its-own · Undo on the delete toast is the only way back, and there is no standalone Restore control
**When** a document is deleted, **the system shall** offer Undo on that one toast only, for 10 seconds, calling `op: 'restore'` on the same documentId; there is no Restore button anywhere else, so a document deleted more than 10 seconds ago, or whose toast was dismissed, has no way back through the app at all.

```rule
id: legal-document.delete.r.undo-is-the-only-way-back-and-has-no-control-of-its-own
ears: event
uses: [legal-document.f.removed]
cases: [outside]
states: [legal-document.s.removed]
status: today
decision: none
questions: [q.legal-document-delete-no-restore-after-the-toast]
examples: [legal-document.delete.x.undo-after-the-toast-is-gone]
proofs: []
sources:
  - fe:clavia/intake/RequestPage.tsx:736 "await changeDocument({ documentId: d.id, op: 'delete' })"
  - fe:clavia/intake/RequestPage.tsx:738 "toast.success(`${title} deleted`, {"
  - fe:clavia/intake/RequestPage.tsx:739 "duration: 10000,"
  - fe:clavia/intake/RequestPage.tsx:748 "await changeDocument({ documentId: d.id, op: 'restore' })"
```

#### legal-document.delete.r.the-decided-rule-is-permanent-not-this · A document's own delete is decided to be permanent, confirmed before it runs, not undone after
**The system shall** be built so a document's own Delete asks for confirmation first — the same shape [legal-request.delete](../legal-request/delete.md) already uses, and the one the 2026-10-30 spec names for a document too — and, once confirmed, destroys the row and every version on it for good, with no restore and no Undo toast afterwards. [legal-document.r.a-documents-own-delete-is-permanent](00-about.md) already settled the permanence under [dec.2026-10-28.delete-is-a-hard-delete](../../decisions/dec.2026-10-28.delete-is-a-hard-delete.md); the PM confirmed again on 2026-10-31, against today's reversible-for-10-seconds code, that the confirm-first shape is the target and not the toast-and-Undo one. The rules above describe what runs today; they do not reopen the decided one.

```rule
id: legal-document.delete.r.the-decided-rule-is-permanent-not-this
ears: ubiquitous
uses: [legal-document.f.removed, legal-document.f.versions]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-document.delete.x.the-decided-rule-versus-today]
proofs: []
sources:
  - pm:answers.md:79 "permanently, like a request: a document's own Delete destroys the row and every version on it for good, with no undo"
  - pm:answers.md:109 "a delete is a delete, with an alert, as in the scope and the prototype — the permanent rule stands as the target, confirmed before it runs rather than undone after"
```

```example
id: legal-document.delete.x.the-decided-rule-versus-today
rules: [legal-document.delete.r.the-decided-rule-is-permanent-not-this]
case: n/a: an always-true rule, not a case
states: []
given:
  - the Northwind NDA has three versions
when: Ana deletes it, meaning for it to be gone for good
then:
  - the decided rule says the row and all three versions are destroyed, with no restore
  - today's code instead sets removed true and keeps every version, with Undo for 10 seconds
  - read back: under the decided rule, reopening the request's document list afterward would show no trace of the Northwind NDA at all; reading it back today still returns the row and all three versions, marked removed
proof: none
```

## 3. Examples

```example
id: legal-document.delete.x.no-such-document
rules: [legal-document.delete.r.a-missing-document-is-refused]
case: who-may
states: []
given:
  - a caller sends a documentId no row matches
when: Legal Document | Change runs with op delete
then:
  - it refuses with "no such document"
proof: none
```

```example
id: legal-document.delete.x.already-deleted
rules: [legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete]
case: outside
states: [legal-document.s.removed]
given:
  - the Northwind NDA was deleted yesterday
when: Ana presses Delete on it again (for instance by sending the call by hand)
then:
  - it refuses with "already deleted"
proof: none
```

```example
id: legal-document.delete.x.delete-sets-the-flag
rules: [legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo]
case: outside
states: [legal-document.s.removed]
given:
  - the Northwind NDA is live, with three versions
when: Ana presses Delete
then:
  - removed is set true; the row and all three versions stay in the store
  - an activity line reads "deleted Northwind NDA"
  - a toast reads "Northwind NDA deleted" with an Undo button, for 10 seconds — no confirmation was asked first
  - read back: reopening the document list a minute later no longer shows the Northwind NDA among the live documents, and reopening the request's activity thread still shows the "deleted Northwind NDA" line
proof: none
```

```example
id: legal-document.delete.x.undo-after-the-toast-is-gone
rules: [legal-document.delete.r.undo-is-the-only-way-back-and-has-no-control-of-its-own]
case: outside
states: [legal-document.s.removed]
given:
  - Ana deleted the Northwind NDA 20 seconds ago; its toast is gone
when: she looks for a way to bring it back
then:
  - there is no Restore button on the document pane, the document list, or anywhere else
  - the document stays removed; only a hand-sent call to Legal Document | Change with op restore could bring it back, which no screen offers
  - read back: reopening the document list later still shows no Northwind NDA among the live documents, and no control anywhere on the request page offers to bring it back
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.delete~legal-comment.l.document | legal-comment.l.document | cascade | every comment thread on the document is destroyed too — the decided rule, which no code performs: `Legal Document \| Change` writes only `legal_document` and `legal_activity`, and touches no `legal_comment` row at all | legal-comment.r.a-delete-takes-the-comments-with-it | decided | see legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-document.delete~legal-request.l.main-document | legal-request.l.main-document | keep | the request keeps pointing at the deleted document's id on `mainDocumentId`; `Legal Document \| Change` never touches `legal_request` | legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo | today | see legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo |
| legal-document.delete~legal-email.l.document | legal-email.l.document | keep | an email already sent or drafted from this document keeps naming it by id; the email is the record of what already left the mailbox, not a live view of the document, so deleting the document does not unsend or change it | legal-email.r.an-email-outlives-its-document | decided | see legal-email.r.an-email-outlives-its-document |
| legal-document.delete~legal-email.l.attachment-document | legal-email.l.attachment-document | keep | an email's attachment list keeps naming the deleted document and the version it actually sent, for the same reason | legal-email.r.an-email-outlives-its-document | decided | see legal-email.r.an-email-outlives-its-document |

## 5. People part way through
None: delete and restore each take effect in one call, and the 10-second Undo window is a toast's
own countdown on the caller's screen, not a stored wait state anybody else can see or act on.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.delete.k.same-time | same-time | legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete |
| legal-document.delete.k.copy | copy | n/a: deleting copies nothing |
| legal-document.delete.k.outside | outside | legal-document.delete.x.undo-after-the-toast-is-gone |
| legal-document.delete.k.who-may | who-may | n/a: the automation itself tests nobody — see legal-document.conflict.change-tests-nobody; the screen gates the Delete menu item to a lawyer or a legal admin |
| legal-document.delete.k.time | time | n/a: it takes effect the moment Delete is pressed; the only timing that matters is the toast's own 10-second Undo window, covered above |
| legal-document.delete.k.changed-while-open | changed-while-open | n/a: the request page reloads its document list after the delete call, so the deleted document simply disappears from the tab; there is no unsaved edit on the Delete menu item itself to lose |
| legal-document.delete.k.input-while-busy | input-while-busy | n/a: `docGate` gates the whole document pane to one call at a time, so a second Delete (or any other document action) while one is still running does not start a second call |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.delete.t.delete-item | screen.request-page.delete-document | "Delete" | sets `removed`, offers Undo for 10 seconds; nothing is destroyed, and the book's own decided rule says it should be | legal-document.delete.r.the-decided-rule-is-permanent-not-this | no |

## 8. Open questions

```question
id: q.legal-document-delete-no-restore-after-the-toast
blocks: [legal-document.delete.r.undo-is-the-only-way-back-and-has-no-control-of-its-own]
ask: Once the delete toast is gone (10 seconds, or the person navigates away, or dismisses it), there is no way back to an undeleted document through the app, even though the automation's own `restore` op still works. Is a standalone Restore control owed somewhere — a filtered "Deleted" view, a row on the document list — or does closing this gap mean building the decided permanent delete instead, which would remove restore altogether rather than exposing it further?
options: [build the decided rule instead: delete becomes permanent (confirmed, no restore anywhere, matching legal-document.r.a-documents-own-delete-is-permanent), and this question is answered by that work rather than by a new control (recommended); add a standalone Restore control (a "Deleted documents" view or similar) so restore is reachable after the toast closes, keeping today's reversible behaviour as the target; leave it exactly as it is — the 10-second window is enough, and a document deleted by mistake and not caught in time is an acceptable loss]
recommended: build the decided rule instead: delete becomes permanent (confirmed, no restore anywhere, matching legal-document.r.a-documents-own-delete-is-permanent), and this question is answered by that work rather than by a new control
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: leave it exactly as it is — pm:answers.md:108 "leave it exactly as it is — the 10-second window is enough, and a document deleted by mistake and not caught in time is an acceptable loss". Not the recommended option, and not a standalone Restore control either: no control is owed beyond the 10-second toast. See q.legal-document-delete-is-reversible-after-all for what this answer leaves unsettled against the still-decided permanent-delete rule
```

```question
id: q.legal-document-delete-is-reversible-after-all
blocks: [legal-document.delete.r.the-decided-rule-is-permanent-not-this, legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo]
ask: Answering the Restore question just above, the PM accepted the 10-second Undo window as enough and the loss past it as acceptable — which only makes sense if a document's own delete is meant to be reversible for those 10 seconds. That is the opposite of legal-document.delete.r.the-decided-rule-is-permanent-not-this, decided on 2026-10-28 and confirmed on 2026-10-30, which says a document's own delete must destroy the row and every version for good, with no undo at all — not even for 10 seconds. Does today's answer quietly reverse that decision for a document's own delete, or does the permanent rule still stand as the target and this answer only settles what happens inside a 10-second window a future permanent delete will not have?
options: [reverse it for a document's own delete: a document's delete is meant to be reversible for 10 seconds, exactly as the code does it today, and legal-document.delete.r.the-decided-rule-is-permanent-not-this is narrowed to the request's own delete only (recommended, since it is what answering "leave it as is" implies); the permanent rule still stands as the target, and today's 10-second Undo is accepted only as what ships in the meantime — once delete is built as permanent, there is no Undo and this page's rule is removed; the PM did not mean to reopen this and wants to answer the permanent-vs-reversible question on its own before either row is treated as settled]
recommended: reverse it for a document's own delete: a document's delete is meant to be reversible for 10 seconds, exactly as the code does it today, and legal-document.delete.r.the-decided-rule-is-permanent-not-this is narrowed to the request's own delete only
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the permanent rule stands — pm:answers.md:109 "a delete is a delete, with an alert, as in the scope and the prototype — the permanent rule stands as the target, confirmed before it runs rather than undone after". Not the recommended option: today's 10-second Undo toast is accepted only as what ships in the meantime, not as the target. The shape named is a confirm before the delete runs, not a toast after — the same pattern legal-request.delete already uses, and the one the 2026-10-30 spec names for a document too ("it goes through the busy check… if anything is pending"). Carried by legal-document.delete.r.the-decided-rule-is-permanent-not-this, whose own text now names the confirm-first shape
```
