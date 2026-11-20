---
id: legal-document.undo-suggestion
kind: action
thing: legal-document
verb: domain
title: Undo an applied suggestion on a request's document
feature: feat.request-doc-playbook-ask.scope.apply
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-doc-playbook.undo, screen.request-doc-ask.card-undo]
started_by: []
touches: [legal-document.l.artifact]
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
undoes: legal-document.apply-suggestion
ours: no-code-yet
status: draft
old_ids: []
---

# Undo an applied suggestion on a request's document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-undo-suggestion.md](../../answers/legal-document-undo-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
After a suggestion or one of Clavia's clause cards was applied (legal-document.apply-suggestion), its card shows Undo. Pressing it takes the applied words back out of the document's live doc and opens the card again, as Undo does in the Word add-in (fe:word/useWordHost.ts "import { undoApply } from '@/word/engine/undo/undoApply'"). Nothing on the request page does this today. Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that an apply, and so its Undo, works in the live document as the Word add-in's does (dec.2026-11-10.apply-writes-into-the-live-document), and that only the legal side undoes (dec.2026-11-10.only-legal-runs-and-applies-playbooks). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles that words changed since the apply are not overwritten by Undo (dec.2026-11-10.a-changed-clause-is-not-overwritten).

## 2. Rules

#### legal-document.undo-suggestion.r.undo-takes-the-apply-back · Undo puts the clause back as it was before the apply
**When** a person who may apply presses Undo on an applied card, **the system shall** take that apply back out of the live doc of the version it was applied to (dec.2026-11-10.the-side-pane-works-on-the-version-on-show; for an older version not built yet, as legal-document.run-playbook §1 says) (the tracked change, or the words and their comment, whichever it wrote; an apply without tracking offers no Undo, legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo), put the clause's words back as they were before it, and show the card open again, as the Word add-in's Undo does.

```rule
id: legal-document.undo-suggestion.r.undo-takes-the-apply-back
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.apply-writes-into-the-live-document
questions: [q.legal-document-apply-suggestion-writes-the-document, q.legal-document-run-playbook-same-as-word]
examples: [legal-document.undo-suggestion.x.ana-undoes-fallback-1]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "Apply as tracked change / Apply without tracking / Apply with comment, Undo"
  - fe:review/parts/AcceptChangesButton.tsx "{state === 'accept' ? 'Accept changes' : 'Undo'}"
  - pm:answers.md "yes, the same as the Word add-in, into the live document"
  - pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
  - pm:answers.md "a run, Apply and Undo work on the version on show"
```

#### legal-document.undo-suggestion.r.only-legal-undoes · Only the legal side undoes
**If** someone who lacks the Legal access role asks to undo an apply, **then the system shall** refuse it on the server for every call, and the document **shall** stay as it is.

```rule
id: legal-document.undo-suggestion.r.only-legal-undoes
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.only-legal-runs-and-applies-playbooks
questions: [q.legal-document-playbook-who-may-run-and-apply]
examples: [legal-document.undo-suggestion.x.priya-cannot-undo]
proofs: []
sources:
  - pm:answers.md "the legal side only (the Legal or Admin app role), checked on the server for every call"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

#### legal-document.undo-suggestion.r.a-changed-clause-is-not-undone · Words changed since the apply are not overwritten by Undo
**If** the applied words changed after the apply (someone typed in them, or accepted or rejected the tracked change), **then the system shall** refuse the undo with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run.

```rule
id: legal-document.undo-suggestion.r.a-changed-clause-is-not-undone
ears: unwanted
uses: [legal-document.f.artifact-id]
cases: [same-time, changed-while-open]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-10.a-changed-clause-is-not-overwritten
questions: [q.legal-document-apply-suggestion-clause-changed-since]
examples: [legal-document.undo-suggestion.x.ben-accepted-it-first]
proofs: []
sources:
  - fe:data/liveDoc.ts "a stale one answers"
  - pm:answers.md "the paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run; a failed write leaves the card open with the reason; the Apply menu is off while its write runs"
```

#### legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo · An apply without tracking offers no Undo
**While** a clause stays applied with Apply without tracking, **the system shall** show its applied card without Undo, also when the document is opened again; a clause applied as a tracked change or with a comment **shall** keep its Undo.

```rule
id: legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-apply-suggestion-apply-choice-notes]
examples: [legal-document.undo-suggestion.x.ana-applies-without-tracking]
proofs: []
sources:
  - pm:answers.md "remove undo option which we currenlty get when we click on apply without tracking"
  - fe:review/logic/wordRecords.ts "return records[clauseId]?.tracked === false"
```

#### legal-document.undo-suggestion.r.undo-takes-an-insert-out · Undo takes an inserted missing clause back out whole
**When** a person who may apply presses Undo on a missing clause's card after a tracked insert or an insert with comment, **the system shall** take the whole inserted clause, and its comment thread, back out of the version it went into, leave the clauses before and after it as they were, and show the card open again with Add; an insert without tracking offers no Undo (legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo); **if** the inserted words changed since, **then** Undo **shall** be refused as legal-document.undo-suggestion.r.a-changed-clause-is-not-undone says.

```rule
id: legal-document.undo-suggestion.r.undo-takes-an-insert-out
ears: event
uses: []
cases: []
states: []
level: main
feature: feat.request-doc-playbook-ask.scope.missing-clause-card
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-missing-clause-how-inserted]
examples: [legal-document.undo-suggestion.x.ana-undoes-an-insert]
proofs: []
sources:
  - pm:request-2026-11-13-missing-clause-suggestions.md "**An insertion location** (where and how to implement it into the document)."
  - pm:request-2026-11-10-doc-playbook-ask.md "Apply as tracked change / Apply without tracking / Apply with comment, Undo"
  - pm:answers.md "Undo takes a tracked insert back out whole"
```

## 3. Examples

```example
id: legal-document.undo-suggestion.x.ana-undoes-fallback-1
rules: [legal-document.undo-suggestion.r.undo-takes-the-apply-back]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana applied Fallback 1 to the Northwind NDA's Term clause as a tracked change
when: Ana presses Undo on that card
then:
  - the Term clause reads as it did before, with no tracked change of Ana's on it, and the card is open again
  - read back: the reopened document shows the Term clause with its old words
proof: none
```

```example
id: legal-document.undo-suggestion.x.priya-cannot-undo
rules: [legal-document.undo-suggestion.r.only-legal-undoes]
case: who-may
states: [legal-document.s.live]
given:
  - Priya created RQ-1750 and is not legal
when: a call to undo Ana's apply on the Northwind NDA is made as Priya, straight to the server
then:
  - it is refused and the Term clause keeps Ana's change
proof: none
```

```example
id: legal-document.undo-suggestion.x.ben-accepted-it-first
rules: [legal-document.undo-suggestion.r.a-changed-clause-is-not-undone]
case: same-time
states: [legal-document.s.live]
given:
  - Ana applied Fallback 1 to the Term clause as a tracked change, and Ben accepted it in Show changes
when: Ana presses Undo on the card
then:
  - the accepted words stay, and Ana's card says the clause changed since, with Re-run
proof: none
```

```example
id: legal-document.undo-suggestion.x.ana-applies-without-tracking
rules: [legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana, who holds the Legal access role, has the Northwind NDA's Term clause card open, with its suggestion not yet applied
when: Ana picks Apply without tracking, and the wording lands
then:
  - the card says Applied and shows no Undo
  - read back: Ana closes and opens the document again, and the Term card still shows Applied with no Undo
proof: none
```

```example
id: legal-document.undo-suggestion.x.ana-undoes-an-insert
rules: [legal-document.undo-suggestion.r.undo-takes-an-insert-out]
case: n/a: the main path, not a case
states: []
given:
  - Ana inserted Refund on Termination after 9.2 as a tracked change, and its card shows Undo
when: Ana presses Undo
then:
  - the inserted clause is gone, and 9.2 and the clause after it read as before
  - the card is open again, with Add
  - read back: the reopened document has no Refund on Termination clause
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.undo-suggestion~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc keeps its id and loses the applied words at a higher revision; no version is added (dec.2026-11-10.apply-writes-into-the-live-document) | legal-document.undo-suggestion.r.undo-takes-the-apply-back | decided | see legal-document.undo-suggestion.r.undo-takes-the-apply-back |

## 5. People part way through
None: an undo puts nobody into a wait; legal-document has no part-way state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.undo-suggestion.k.same-time | same-time | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone |
| legal-document.undo-suggestion.k.copy | copy | n/a: an undo copies nothing |
| legal-document.undo-suggestion.k.outside | outside | n/a: the words are taken out of the platform's own live doc; nothing goes outside the workspace |
| legal-document.undo-suggestion.k.who-may | who-may | legal-document.undo-suggestion.r.only-legal-undoes |
| legal-document.undo-suggestion.k.time | time | n/a: Undo shows on an applied card while the pane holds its run, legal-document.run-playbook.r.the-list-lasts-for-the-pane |
| legal-document.undo-suggestion.k.empty-input | empty-input | n/a: Undo takes no input; it acts on one applied card |
| legal-document.undo-suggestion.k.deleted-link | deleted-link | legal-document.apply-suggestion.r.a-read-only-document-is-refused |
| legal-document.undo-suggestion.k.changed-while-open | changed-while-open | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone |
| legal-document.undo-suggestion.k.server-check | server-check | legal-document.undo-suggestion.r.only-legal-undoes |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.undo-suggestion.t.undo | screen.request-doc-playbook.undo | Undo | not built on the request page; takes the apply back as its rule says (dec.2026-11-10.apply-writes-into-the-live-document, dec.2026-11-10.the-word-add-in-is-the-reference) | legal-document.undo-suggestion.r.undo-takes-the-apply-back | yes |

## 8. Open questions
None: the questions this page waits on are on legal-document.apply-suggestion and legal-document.run-playbook.
