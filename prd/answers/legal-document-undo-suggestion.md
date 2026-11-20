---
id: book.answer-legal-document-undo-suggestion
kind: generated
title: What happens when someone does this: Undo an applied suggestion on a request's document
status: generated
---

# What happens when: Undo an applied suggestion on a request's document

Action `legal-document.undo-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/undo-suggestion.md](../part-4-requests/legal-document/undo-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Undo" on Ask Clavia tab of a request document's side pane (target, no code yet: on a clause card once it is applied); "Undo" on Playbook tab of a request document's side pane (target, no code yet: on a card once it is applied).
- **Where the code starts it:** `screen.request-doc-playbook.undo`, `screen.request-doc-ask.card-undo`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.artifact → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

After a suggestion or one of Clavia's clause cards was applied (legal-document.apply-suggestion), its card shows Undo. Pressing it takes the applied words back out of the document's live doc and opens the card again, as Undo does in the Word add-in (fe:word/useWordHost.ts "import { undoApply } from '@/word/engine/undo/undoApply'"). Nothing on the request page does this today. Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that an apply, and so its Undo, works in the live document as the Word add-in's does (dec.2026-11-10.apply-writes-into-the-live-document), and that only the legal side undoes (dec.2026-11-10.only-legal-runs-and-applies-playbooks). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles that words changed since the apply are not overwritten by Undo (dec.2026-11-10.a-changed-clause-is-not-overwritten).

(from [part-4-requests/legal-document/undo-suggestion.md](../part-4-requests/legal-document/undo-suggestion.md))

## 2. Rules it follows

#### legal-document.undo-suggestion.r.undo-takes-the-apply-back · Undo puts the clause back as it was before the apply
**When** a person who may apply presses Undo on an applied card, **the system shall** take that apply back out of the live doc of the version it was applied to (dec.2026-11-10.the-side-pane-works-on-the-version-on-show; for an older version not built yet, as legal-document.run-playbook §1 says) (the tracked change, or the words and their comment, whichever it wrote; an apply without tracking offers no Undo, legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo), put the clause's words back as they were before it, and show the card open again, as the Word add-in's Undo does.
- Status: decided; answered: q.legal-document-apply-suggestion-writes-the-document, q.legal-document-run-playbook-same-as-word.
- Example legal-document.undo-suggestion.x.ana-undoes-fallback-1: Given Ana applied Fallback 1 to the Northwind NDA's Term clause as a tracked change. When Ana presses Undo on that card. Then the Term clause reads as it did before, with no tracked change of Ana's on it, and the card is open again; read back: the reopened document shows the Term clause with its old words.

#### legal-document.undo-suggestion.r.only-legal-undoes · Only the legal side undoes
**If** someone who lacks the Legal access role asks to undo an apply, **then the system shall** refuse it on the server for every call, and the document **shall** stay as it is.
- Status: decided; answered: q.legal-document-playbook-who-may-run-and-apply.
- Example legal-document.undo-suggestion.x.priya-cannot-undo: Given Priya created RQ-1750 and is not legal. When a call to undo Ana's apply on the Northwind NDA is made as Priya, straight to the server. Then it is refused and the Term clause keeps Ana's change.

#### legal-document.undo-suggestion.r.a-changed-clause-is-not-undone · Words changed since the apply are not overwritten by Undo
**If** the applied words changed after the apply (someone typed in them, or accepted or rejected the tracked change), **then the system shall** refuse the undo with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run.
- Status: decided; answered: q.legal-document-apply-suggestion-clause-changed-since.
- Example legal-document.undo-suggestion.x.ben-accepted-it-first: Given Ana applied Fallback 1 to the Term clause as a tracked change, and Ben accepted it in Show changes. When Ana presses Undo on the card. Then the accepted words stay, and Ana's card says the clause changed since, with Re-run.

#### legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo · An apply without tracking offers no Undo
**While** a clause stays applied with Apply without tracking, **the system shall** show its applied card without Undo, also when the document is opened again; a clause applied as a tracked change or with a comment **shall** keep its Undo.
- Status: decided; answered: q.legal-document-apply-suggestion-apply-choice-notes.
- Example legal-document.undo-suggestion.x.ana-applies-without-tracking: Given Ana, who holds the Legal access role, has the Northwind NDA's Term clause card open, with its suggestion not yet applied. When Ana picks Apply without tracking, and the wording lands. Then the card says Applied and shows no Undo; read back: Ana closes and opens the document again, and the Term card still shows Applied with no Undo.

#### legal-document.undo-suggestion.r.undo-takes-an-insert-out · Undo takes an inserted missing clause back out whole
**When** a person who may apply presses Undo on a missing clause's card after a tracked insert or an insert with comment, **the system shall** take the whole inserted clause, and its comment thread, back out of the version it went into, leave the clauses before and after it as they were, and show the card open again with Add; an insert without tracking offers no Undo (legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo); **if** the inserted words changed since, **then** Undo **shall** be refused as legal-document.undo-suggestion.r.a-changed-clause-is-not-undone says.
- Status: decided; answered: q.legal-document-missing-clause-how-inserted.
- Example legal-document.undo-suggestion.x.ana-undoes-an-insert: Given Ana inserted Refund on Termination after 9.2 as a tracked change, and its card shows Undo. When Ana presses Undo. Then the inserted clause is gone, and 9.2 and the clause after it read as before; the card is open again, with Add; read back: the reopened document has no Refund on Termination clause.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.artifact** (legal-document → n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page): **keep**. The platform doc keeps its id and loses the applied words at a higher revision; no version is added (dec.2026-11-10.apply-writes-into-the-live-document).
  - Rule [legal-document.undo-suggestion.r.undo-takes-the-apply-back](../part-4-requests/legal-document/undo-suggestion.md) · Undo puts the clause back as it was before the apply (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-document.undo-suggestion.r.a-changed-clause-is-not-undone](../part-4-requests/legal-document/undo-suggestion.md) · Words changed since the apply are not overwritten by Undo (decided; answered: q.legal-document-apply-suggestion-clause-changed-since).
- **copy**: n/a, an undo copies nothing.
- **deleted-link**: [legal-document.apply-suggestion.r.a-read-only-document-is-refused](../part-4-requests/legal-document/apply-suggestion.md) · A document out for signature or signed cannot take an apply (decided; answered: q.legal-document-apply-suggestion-read-only-document, q.legal-document-apply-suggestion-locked-server-refuses).
- **empty-input**: n/a, Undo takes no input; it acts on one applied card.
- **outside**: n/a, the words are taken out of the platform's own live doc; nothing goes outside the workspace.
- **same-time**: [legal-document.undo-suggestion.r.a-changed-clause-is-not-undone](../part-4-requests/legal-document/undo-suggestion.md) · Words changed since the apply are not overwritten by Undo (decided; answered: q.legal-document-apply-suggestion-clause-changed-since).
- **server-check**: [legal-document.undo-suggestion.r.only-legal-undoes](../part-4-requests/legal-document/undo-suggestion.md) · Only the legal side undoes (decided; answered: q.legal-document-playbook-who-may-run-and-apply).
- **time**: n/a, Undo shows on an applied card while the pane holds its run, legal-document.run-playbook.r.the-list-lasts-for-the-pane.
- **who-may**: [legal-document.undo-suggestion.r.only-legal-undoes](../part-4-requests/legal-document/undo-suggestion.md) · Only the legal side undoes (decided; answered: q.legal-document-playbook-who-may-run-and-apply).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-document.apply-suggestion.r.a-read-only-document-is-refused](../part-4-requests/legal-document/apply-suggestion.md) · A document out for signature or signed cannot take an apply (decided; answered: q.legal-document-apply-suggestion-read-only-document, q.legal-document-apply-suggestion-locked-server-refuses).
- [legal-document.run-playbook.r.the-list-lasts-for-the-pane](../part-4-requests/legal-document/run-playbook.md) · A run's list lasts while the pane does, as in Word (decided; answered: q.legal-document-run-playbook-same-as-word).

## 10. Open questions on the way

- [q.legal-document-apply-suggestion-writes-the-document](../part-4-requests/legal-document/apply-suggestion.md) (one-way door, answered): Does Apply in a request document's side pane write into the request's live document, as the Word add-in writes into Word: Apply as tracked change in the person's name, Apply without tracking as plain words, Apply with comment as a tracked change with a comment, and Undo takes it back? If no answer: wait.
- [q.legal-document-playbook-who-may-run-and-apply](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): Who may run a playbook on a request's document, and apply, undo or refine its suggestions? The request proposes the person who created the request and legal, checked on the server. Applying writes into the document, and dec.2026-11-03.only-legal-types-into-a-document lets only the legal side type into it. If no answer: wait.
- [q.legal-document-apply-suggestion-apply-choice-notes](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): Should each Apply choice say on hover whether it can be undone, and should an apply without tracking keep its Undo? If no answer: a note beside each choice on hover, and no Undo after Apply without tracking, as the ticket asks.
- [q.legal-document-apply-suggestion-clause-changed-since](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): A card's clause changed in the document after the run or Clavia read it, or another person applies to it at the same moment, or the write fails. What does Apply (or Undo) do? If no answer: the Doc API's paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run, a failed write leaves the card open with the reason, the Apply menu is off while its write runs.
- [q.legal-document-apply-suggestion-locked-server-refuses](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): On a document out for signature or signed, Apply is off on screen (dec.2026-11-10.apply-only-on-older-versions). Should the server also refuse an apply to it, so nothing can change those documents even if someone calls it directly? Asked of Apoorva Ankit in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 (2026-11-10), question 3. If no answer: yes, the server refuses too.
- [q.legal-document-apply-suggestion-read-only-document](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): A document that cannot be typed into (an older version on show, out for signature or signed, added before editing was ready) still shows a run's cards. What does Apply do there? If no answer: Apply is off on every card, with the same reason the page gives for typing, and the server refuses it too.
- [q.legal-document-missing-clause-how-inserted](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): How is a missing clause put into the document, and can it be taken back? If no answer: the same three choices as Apply, named Add as tracked change, Add without tracking and Add with comment, the clause goes in as a clause of its own, Undo takes a tracked insert back out whole, and if that place changed since the run nothing is written and Re-run is offered.
- [q.legal-document-run-playbook-same-as-word](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): Sujal's request says the Playbook tab's states and versions follow the Clavia prototype (not run with Run the suggested playbook, running in 3 steps, failed, playbook changed, can't read this document, nothing to change, every clause reviewed, a new version marks the run outdated). The Word add-in's Playbook tab has fewer states (not run, running with a count, failed) and starts clean on a reload. Which is the reference for the states and the behaviour of the Playbook tab, and for the keyboard ways of both tabs (moving through the clause list, opening and closing the Apply menu and the sheets)? If no answer: the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
