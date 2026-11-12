---
id: book.answer-legal-document-refine-suggestion
kind: generated
title: What happens when someone does this: Ask Clavia for other wording on a playbook suggestion (Edit with AI)
status: generated
---

# What happens when: Ask Clavia for other wording on a playbook suggestion (Edit with AI)

Action `legal-document.refine-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/refine-suggestion.md](../part-4-requests/legal-document/refine-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Edit with AI" on Playbook tab of a request document's side pane (target, no code yet: on a suggestion card).
- **Where the code starts it:** `screen.request-doc-playbook.edit-with-ai`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

On a suggestion card in the Playbook tab of a request document's side pane, a person presses Edit with AI, says what they want changed, and Clavia rewrites the picked position's wording for that clause. The new wording shows on the card; nothing reaches the document until the person applies it (legal-document.apply-suggestion). The Word add-in does it through `Chargepoint || Refine With AI` (fe:data/wordPlaybooks.ts "Edit with AI. Data source"). The code does not do this on the request page yet. Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that it works as the Word add-in's does, with no change (dec.2026-11-10.the-word-add-in-is-the-reference), and that only the legal side uses it (dec.2026-11-10.only-legal-runs-and-applies-playbooks).

(from [part-4-requests/legal-document/refine-suggestion.md](../part-4-requests/legal-document/refine-suggestion.md))

## 2. Rules it follows

#### legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card · Edit with AI rewrites the card's wording and writes nothing into the document
**When** a person who may apply presses Edit with AI on a card, types what they want and sends it, **the system shall** ask Clavia for new wording for that clause's picked position and show it on the card in place of the old wording, as the Word add-in does, and **shall not** write it into the document; **if** Clavia cannot answer, **then** the card **shall** keep its wording and say "Edit with AI did not work. Try again."
- Status: decided; answered: q.legal-document-run-playbook-same-as-word.
- Example legal-document.refine-suggestion.x.ana-asks-for-a-shorter-cap: Given Ana ran the NDA playbook on RQ-1750's Northwind NDA; the Liability card shows Fallback 1. When Ana presses Edit with AI, types "make the cap twelve months of fees" and sends it. Then the card shows Clavia's new Fallback 1 wording; the document is unchanged; read back: the document on the page still reads the Liability clause's old words until Ana applies.
- Example legal-document.refine-suggestion.x.clavia-does-not-answer: Given the same card. When Ana sends Edit with AI and Clavia gives back no wording. Then the card keeps Fallback 1's wording and says "Edit with AI did not work. Try again.".

#### legal-document.refine-suggestion.r.only-legal-refines · Only the legal side uses Edit with AI
**If** Edit with AI is called on a request's document by someone off the legal side, **then the system shall** refuse the call on the server, so the card gets no new wording.
- Status: decided; answered: q.legal-document-playbook-who-may-run-and-apply.
- Example legal-document.refine-suggestion.x.priya-cannot-refine: Given Priya created RQ-1750 and is not legal. When a call for Edit with AI on the Northwind NDA is made as Priya, straight to the server. Then it is refused.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is copied.
- **deleted-link**: n/a, the card holds the playbook clause's wording it was made with, so a playbook changed or archived since does not stop it.
- **empty-input**: [legal-document.refine-suggestion.x.clavia-does-not-answer](../part-4-requests/legal-document/refine-suggestion.md). Given the same card. When Ana sends Edit with AI and Clavia gives back no wording. Then the card keeps Fallback 1's wording and says "Edit with AI did not work. Try again.".
- **outside**: n/a, the call goes to the platform's own refine automation; nothing goes outside the workspace.
- **outside-value**: n/a, nothing is sent outside the workspace.
- **read-cap**: n/a, it reads one clause of one playbook.
- **same-time**: n/a, the new wording lives on this person's card only; another person's Edit with AI is on their own card.
- **server-check**: [legal-document.refine-suggestion.r.only-legal-refines](../part-4-requests/legal-document/refine-suggestion.md) · Only the legal side uses Edit with AI (decided; answered: q.legal-document-playbook-who-may-run-and-apply).
- **time**: [legal-document.run-playbook.r.the-list-lasts-for-the-pane](../part-4-requests/legal-document/run-playbook.md) · A run's list lasts while the pane does, as in Word (decided; answered: q.legal-document-run-playbook-same-as-word).
- **who-may**: [legal-document.refine-suggestion.r.only-legal-refines](../part-4-requests/legal-document/refine-suggestion.md) · Only the legal side uses Edit with AI (decided; answered: q.legal-document-playbook-who-may-run-and-apply).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-document.run-playbook.r.the-list-lasts-for-the-pane](../part-4-requests/legal-document/run-playbook.md) · A run's list lasts while the pane does, as in Word (decided; answered: q.legal-document-run-playbook-same-as-word).

## 10. Open questions on the way

- [q.legal-document-playbook-who-may-run-and-apply](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): Who may run a playbook on a request's document, and apply, undo or refine its suggestions? The request proposes the person who created the request and legal, checked on the server. Applying writes into the document, and dec.2026-11-03.only-legal-types-into-a-document lets only the legal side type into it. If no answer: wait.
- [q.legal-document-run-playbook-same-as-word](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): Sujal's request says the Playbook tab's states and versions follow the Clavia prototype (not run with Run the suggested playbook, running in 3 steps, failed, playbook changed, can't read this document, nothing to change, every clause reviewed, a new version marks the run outdated). The Word add-in's Playbook tab has fewer states (not run, running with a count, failed) and starts clean on a reload. Which is the reference for the states and the behaviour of the Playbook tab, and for the keyboard ways of both tabs (moving through the clause list, opening and closing the Apply menu and the sheets)? If no answer: the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
