---
id: book.answer-legal-document-apply-suggestion
kind: generated
title: What happens when someone does this: Apply a suggested wording to a clause of a request's document
status: generated
---

# What happens when: Apply a suggested wording to a clause of a request's document

Action `legal-document.apply-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/apply-suggestion.md](../part-4-requests/legal-document/apply-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Apply, with the same menu as a suggestion card" on Ask Clavia tab of a request document's side pane (target, no code yet: the foot of one of Clavia's clause cards in the chat); "Apply as tracked change, with a menu of Apply as tracked change, Apply without tracking and Apply with comment" on Playbook tab of a request document's side pane (target, no code yet: the foot of a suggestion card).
- **Where the code starts it:** `screen.request-doc-playbook.apply`, `screen.request-doc-ask.card-apply`.
- **Its own rules:** 12 (12 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.artifact → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

On a suggestion card in the Playbook tab of a request document's side pane, or on one of Clavia's clause cards in its Ask Clavia tab, a person picks a position (Starting Position, Fallback 1 to N) and applies it from the Apply menu: as a tracked change, without tracking, or with a comment. The clause's words in the version on show change where they stand, and the card shows it is applied, with Undo (legal-document.undo-suggestion). The Word add-in does the same into Word (fe:review/labels.ts "tracked: 'Apply as tracked change',").

The code does not do this yet. On the request page the words would be written into the document's live doc through `Legal Document | Doc API`, whose writes carry a guard on each paragraph (fe:data/liveDoc.ts "That guard is what turns two people typing in the same paragraph into a conflict the screen"). Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that an apply writes into the live document, the same as the Word add-in (dec.2026-11-10.apply-writes-into-the-live-document), that only the legal side applies (dec.2026-11-10.only-legal-runs-and-applies-playbooks), and that Ask Clavia's cards come from the real agent (dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent). His second round the same day (comment e_6af2ef89fca19c09b4bf55d3) settles that Apply with comment starts a comment thread on the new words (dec.2026-11-10.apply-with-comment-starts-a-thread), that a clause changed since is refused and nothing is overwritten (dec.2026-11-10.a-changed-clause-is-not-overwritten), and that an apply writes what typing writes to the Activity (dec.2026-11-10.a-run-writes-no-activity-line). His confirmation the same day (comment e_6af2f7102a78505607cdce02, "only the older versions") settles that a document out for signature or signed takes no apply, while an older version still does (dec.2026-11-10.apply-only-on-older-versions). His third round (comment e_6af30fec2a78505607cfce8f, replying to e_6af2fd11fca19c09b4c036e8) settles that the server refuses an apply to a document out for signature or signed too ("3A"), and that a document added before editing was ready takes no apply, with the page's reason ("2A", dec.2026-11-10.no-apply-on-a-document-added-before-editing). Asked where an apply on an older version writes, he picked none of the options and asked for every version to be editable, with all the actions of the latest version; Sujal Aggarwal ruled that a feature of its own (prd-work/pm/request-2026-11-10-every-version-editable.md, finding f.2026-11-10-every-version-editable), not built here. His fourth round (comment e_6af31a50fca19c09b4c26217, replying to e_6af318082a78505607d04675) answered the every-version-editable request (feat.every-version-editable, chg.2026-11-10.every-version-editable): once it is built, a run, Apply and Undo work on the version on show ("9 A", dec.2026-11-10.the-side-pane-works-on-the-version-on-show). An older version added since has its own editable doc, so Apply writes into it; an older version stored before every version was editable keeps none, so Apply stays off on it with the page's own older-version line (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show). This supersedes "0B" from that round. A version that cannot be typed into still never takes an apply.

(from [part-4-requests/legal-document/apply-suggestion.md](../part-4-requests/legal-document/apply-suggestion.md))

## 2. Rules it follows

#### legal-document.apply-suggestion.r.apply-writes-into-the-live-document · Apply writes the picked wording into the document, as the Word add-in writes into Word
**When** a person who may apply picks a position on a card and presses Apply as tracked change, **the system shall** put the picked wording in place of the clause's words in the live doc of the version on show (legal-document.apply-suggestion.r.apply-works-on-the-version-on-show; the built pane writes the newest only, see legal-document.run-playbook §1) as a tracked change in that person's name, with the time, and mark the card applied with Undo; **when** they pick Apply without tracking, **the system shall** put the words in plainly with no mark; **when** they pick Apply with comment, **the system shall** put them in as a tracked change and add their comment on those words.
- Status: decided; answered: q.legal-document-apply-suggestion-writes-the-document.
- Example legal-document.apply-suggestion.x.ana-applies-fallback-1: Given Ana, who has the Legal app role, ran the NDA playbook on RQ-1750's Northwind NDA; the Term clause is red and its card offers Starting Position and Fallback 1. When Ana picks Fallback 1 and presses Apply as tracked change. Then the Term clause shows its old words struck through and Fallback 1's words inserted, marked as Ana's with the time; the card shows it is applied, with Undo; read back: Ana reloads RQ-1750 and the Northwind NDA still shows her tracked change on the Term clause; read back: the request's Activity shows one edit line naming Ana, with none of the Term clause's words.
- Example legal-document.apply-suggestion.x.ana-applies-without-tracking: Given the same card, on the Governing law clause. When Ana picks Starting Position and presses Apply without tracking. Then the Governing law clause reads the Starting Position's words with no tracked mark; read back: the reopened document shows the new words, unmarked.
- Example legal-document.apply-suggestion.x.ana-applies-on-v1: Given the Northwind NDA has v1 and v2, both added after every version became editable; Ana has gone back to v1 and run the NDA playbook on it. When Ana picks Fallback 1 on the Term clause's card and presses Apply as tracked change. Then v1's Term clause shows its old words struck through and Fallback 1's words inserted, marked as Ana's with the time; the card shows it is applied, with Undo; read back: Ana reloads RQ-1750 and opens v1, and the tracked change is on v1's Term clause; v2's Term clause reads as it did before.

#### legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way · One of Clavia's clause cards applies the same way
**When** a person who may apply presses Apply on one of Clavia's clause cards in the Ask Clavia tab, **the system shall** apply its wording as legal-document.apply-suggestion.r.apply-writes-into-the-live-document says, and Clavia **shall** have written nothing into the document itself.
- Status: decided; answered: q.legal-document-ask-in-pane-is-the-agent, q.legal-document-apply-suggestion-writes-the-document.
- Example legal-document.apply-suggestion.x.ana-applies-claviass-card: Given in the Northwind NDA's Ask Clavia tab, Clavia answered Ana with a clause card for the Term clause. When Ana presses Apply on the card, as a tracked change. Then the Term clause shows Ana's tracked change; Clavia wrote nothing to the document before she pressed it; read back: Show changes on the document lists no change of Clavia's for this clause.

#### legal-document.apply-suggestion.r.the-comment-is-a-thread · The comment of Apply with comment is a comment thread on the new words
**When** a person applies with a comment, **the system shall** start a comment thread with their comment on the new words, in the document's Comments tab, the same as any comment a legal person starts there and read by the same people; Apply with comment **shall** be off until words are typed; **if** the comment cannot be saved after the words are in, the words **shall** stay and the card **shall** say the comment was not added.
- Status: decided; answered: q.legal-document-apply-suggestion-comment-is-a-thread.
- Example legal-document.apply-suggestion.x.ana-applies-with-a-comment: Given the Liability clause's card on the Northwind NDA. When Ana picks Fallback 1, chooses Apply with comment, types "Our cap, per the playbook" and confirms. Then the clause shows the tracked change, and the Comments tab shows a new thread by Ana on the new words, "Our cap, per the playbook"; read back: the thread is in the Comments tab of the reopened document.
- Example legal-document.apply-suggestion.x.a-comment-left-empty: Given the Liability clause's card on the Northwind NDA, with Apply with comment chosen. When Ana has typed no comment. Then the button to apply with the comment is off, and nothing is written.

#### legal-document.apply-suggestion.r.only-legal-applies · Only the legal side applies
**If** someone who is not on the legal side tries to apply a playbook suggestion or one of Clavia's clause cards, **then the system shall** refuse that call on the server, whatever the screen shows, and leave the document untouched.
- Status: decided; answered: q.legal-document-playbook-who-may-run-and-apply.
- Example legal-document.apply-suggestion.x.priya-cannot-apply: Given Priya created RQ-1750 and is not legal. When a call to apply a suggestion to the Northwind NDA is made as Priya, straight to the server. Then it is refused and the Northwind NDA is unchanged.

#### legal-document.apply-suggestion.r.a-changed-clause-is-refused · A clause that changed since the card was made is not overwritten
**If** the clause's paragraph changed in the live doc after the run or Clavia read it (someone typed in it, accepted a change in it, or applied to it first), **then the system shall** refuse the apply with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run; a write that fails **shall** leave the card open with the reason, and the card's Apply menu **shall** be off while its write runs.
- Status: decided; answered: q.legal-document-apply-suggestion-clause-changed-since.
- Example legal-document.apply-suggestion.x.ben-typed-in-the-clause-first: Given Ana's run read the Term clause; then Ben typed "three years" into it. When Ana applies Fallback 1 to the Term clause. Then Ben's words stay, and Ana's card says the clause changed since, with Re-run; read back: the Term clause still reads Ben's "three years".

#### legal-document.apply-suggestion.r.a-read-only-document-is-refused · A document out for signature or signed cannot take an apply
**If** the document on show is out for signature or signed, **then the system shall** keep Apply off on every card, with the reason the page gives for typing into a locked document (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server **shall** refuse an apply to it, leaving the document unchanged.
- Status: decided; answered: q.legal-document-apply-suggestion-read-only-document, q.legal-document-apply-suggestion-locked-server-refuses.
- Example legal-document.apply-suggestion.x.a-signed-nda: Given the Northwind NDA was signed after Ana's run. When Ana presses Apply on a card. Then Apply is off on every card, with "Out for signature or signed, so it is read only."; read back: a call to apply made as Ana straight to the server is refused, and the signed NDA is unchanged.

#### legal-document.apply-suggestion.r.apply-works-on-the-version-on-show · Apply works on the version on show; an older version stored before every version was editable takes none
**While** an older version that has its own editable doc is on show, **the system shall** apply a card into that version's editable doc, as legal-document.apply-suggestion.r.apply-writes-into-the-live-document says for the newest, and **shall** change no other version; **while** an older version stored before every version was editable is on show, **the system shall** keep Apply off on every card, with the page's own older-version line "This is an older version. Go back to the latest to edit." (legal-document.edit-in-place.r.a-read-only-document-says-why), and **shall** write nothing to any version. Going back to the latest version turns Apply on again. Not built yet: today Apply is off on every older version.
- Status: decided; answered: q.every-version-editable-playbook-and-ask.
- Example legal-document.apply-suggestion.x.ana-applies-on-v1: Given the Northwind NDA has v1 and v2, both added after every version became editable; Ana has gone back to v1 and run the NDA playbook on it. When Ana picks Fallback 1 on the Term clause's card and presses Apply as tracked change. Then v1's Term clause shows its old words struck through and Fallback 1's words inserted, marked as Ana's with the time; the card shows it is applied, with Undo; read back: Ana reloads RQ-1750 and opens v1, and the tracked change is on v1's Term clause; v2's Term clause reads as it did before.
- Example legal-document.apply-suggestion.x.v1-stored-before-takes-no-apply: Given the Acme MSA has v1, stored before every version became editable, and v2, added since; Ana's pane shows a run's cards, and she has gone back to v1. When Ana picks Fallback 1 on the Term clause's card and reaches for Apply as tracked change. Then Apply is off on every card, with "This is an older version. Go back to the latest to edit."; read back: v1 and v2 hold the same words as before; nothing was written; Ana goes back to v2, and Apply is on again.

#### legal-document.apply-suggestion.r.a-document-added-before-editing · A document added before editing was ready takes no apply
**If** a card's Apply is pressed, or called straight on the server, for a document that came in before editing was ready, **then the system shall** keep Apply off on every card with that document's own read-only line (legal-document.edit-in-place.r.a-read-only-document-says-why), and the server **shall** refuse the apply and leave the document as it was.
- Status: decided; answered: q.legal-document-apply-suggestion-added-before-editing.
- Example legal-document.apply-suggestion.x.an-nda-added-before-editing: Given the Northwind NDA was added before editing was ready, and its page says "This document was added before editing was ready. Upload it again as a new version to edit it here.". When Ana looks at a card's Apply menu. Then Apply is off on every card, with "This document was added before editing was ready. Upload it again as a new version to edit it here."; read back: a call to apply made as Ana straight to the server is refused, and the Northwind NDA is unchanged.

#### legal-document.apply-suggestion.r.history · What an apply writes to the request's Activity
**When** an apply lands, **the system shall** write to the request's Activity what typing into the document writes, one line per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), and **shall not** copy any of the clause's words into it.
- Status: decided; answered: q.legal-document-playbook-history.
- Example legal-document.apply-suggestion.x.ana-applies-fallback-1: Given Ana, who has the Legal app role, ran the NDA playbook on RQ-1750's Northwind NDA; the Term clause is red and its card offers Starting Position and Fallback 1. When Ana picks Fallback 1 and presses Apply as tracked change. Then the Term clause shows its old words struck through and Fallback 1's words inserted, marked as Ana's with the time; the card shows it is applied, with Undo; read back: Ana reloads RQ-1750 and the Northwind NDA still shows her tracked change on the Term clause; read back: the request's Activity shows one edit line naming Ana, with none of the Term clause's words.

#### legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position · A suggestion card opens on the playbook's Starting Position
**When** a playbook run lists a clause with a suggestion card, **the system shall** open the card on the playbook's Starting Position wording, so Apply with nothing picked puts that wording in; the wording Clavia suggested (a Fallback 1 or 2, at times) **shall** stay in the card's position list, one click away; **when** the person picks another position, the card **shall** keep their pick; a card with no Starting Position on offer **shall** open on the wording Clavia suggested.
- Status: decided; answered: q.legal-document-apply-suggestion-card-opens-on.
- Example legal-document.apply-suggestion.x.ana-sees-the-starting-position-first: Given Ana runs the NDA playbook on RQ-2048's Mutual NDA, and Clavia suggests the playbook's Fallback 1 for the Term clause. When the run lists the Term clause, and Ana opens its card. Then the card's position reads Starting Position, and its redline shows the Starting Position wording; Fallback 1, the wording Clavia suggested, is in the position list; read back: Ana picks Fallback 1, closes the card and opens it again; it still reads Fallback 1.

#### legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole · The Apply menu shows each choice's words whole
**When** a person opens the Apply menu on a suggestion card or on one of Clavia's clause cards, **the system shall** show each choice (Apply as tracked change, Apply without tracking, Apply with comment) in full, never cut short; the menu **shall** be as wide as its longest choice and no narrower than the card's other menus, and **shall** stay inside the pane.
- Status: decided; answered: q.legal-document-apply-suggestion-apply-menu-width.
- Example legal-document.apply-suggestion.x.ana-reads-every-apply-choice: Given Ana runs the NDA playbook on RQ-2048's Mutual NDA in the Word pane, and the Term clause has a suggestion card. When Ana opens the card's Apply menu. Then the menu reads Apply as tracked change, Apply without tracking and Apply with comment, each in full, with no "…"; the card's position menu next to it is as wide as before.

#### legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone · Each Apply choice says whether it can be undone
**When** a person hovers over or moves to a choice in the Apply menu, on a suggestion card or on one of Clavia's clause cards, **the system shall** show beside the menu what that choice does to the document: "Edits appear as tracked changes and can be undone." for Apply as tracked change, "Edits are applied permanently and can't be undone." for Apply without tracking, and "Edits appear as tracked changes with your comment, and can be undone." for Apply with comment.
- Status: decided; answered: q.legal-document-apply-suggestion-apply-choice-notes.
- Example legal-document.apply-suggestion.x.ana-reads-what-each-apply-does: Given Ana, who has the Legal app role, has the Northwind NDA's Term clause card open, with its suggestion not yet applied. When Ana opens the Apply menu and moves the pointer over Apply without tracking. Then beside the menu she reads "Edits are applied permanently and can't be undone."; over Apply as tracked change she reads "Edits appear as tracked changes and can be undone."; read back: nothing is written to the document until she picks a choice.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.artifact** (legal-document → n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page): **keep**. The platform doc keeps its id and gains the applied words, tracked or plain, at a higher revision; no version is added (dec.2026-11-10.apply-writes-into-the-live-document).
  - Rule [legal-document.apply-suggestion.r.apply-writes-into-the-live-document](../part-4-requests/legal-document/apply-suggestion.md) · Apply writes the picked wording into the document, as the Word add-in writes into Word (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-document.apply-suggestion.r.a-changed-clause-is-refused](../part-4-requests/legal-document/apply-suggestion.md) · A clause that changed since the card was made is not overwritten (decided; answered: q.legal-document-apply-suggestion-clause-changed-since).
- **changed-while-open**: [legal-document.apply-suggestion.r.a-changed-clause-is-refused](../part-4-requests/legal-document/apply-suggestion.md) · A clause that changed since the card was made is not overwritten (decided; answered: q.legal-document-apply-suggestion-clause-changed-since).
- **copy**: n/a, an apply copies nothing, and a document is never copied.
- **deleted-link**: [legal-document.apply-suggestion.r.a-read-only-document-is-refused](../part-4-requests/legal-document/apply-suggestion.md) · A document out for signature or signed cannot take an apply (decided; answered: q.legal-document-apply-suggestion-read-only-document, q.legal-document-apply-suggestion-locked-server-refuses).
- **empty-input**: [legal-document.apply-suggestion.x.a-comment-left-empty](../part-4-requests/legal-document/apply-suggestion.md). Given the Liability clause's card on the Northwind NDA, with Apply with comment chosen. When Ana has typed no comment. Then the button to apply with the comment is off, and nothing is written.
- **input-while-busy**: [legal-document.apply-suggestion.r.a-changed-clause-is-refused](../part-4-requests/legal-document/apply-suggestion.md) · A clause that changed since the card was made is not overwritten (decided; answered: q.legal-document-apply-suggestion-clause-changed-since).
- **outside**: n/a, the words go into the platform's own live doc; nothing goes outside the workspace.
- **outside-value**: n/a, nothing is sent outside the workspace.
- **part-done**: [legal-document.apply-suggestion.r.the-comment-is-a-thread](../part-4-requests/legal-document/apply-suggestion.md) · The comment of Apply with comment is a comment thread on the new words (decided; answered: q.legal-document-apply-suggestion-comment-is-a-thread).
- **same-time**: [legal-document.apply-suggestion.r.a-changed-clause-is-refused](../part-4-requests/legal-document/apply-suggestion.md) · A clause that changed since the card was made is not overwritten (decided; answered: q.legal-document-apply-suggestion-clause-changed-since).
- **server-check**: [legal-document.apply-suggestion.r.only-legal-applies](../part-4-requests/legal-document/apply-suggestion.md) · Only the legal side applies (decided; answered: q.legal-document-playbook-who-may-run-and-apply).
- **time**: n/a, an apply takes effect at once, and a tracked one waits for legal in Show changes with no limit.
- **who-may**: [legal-document.apply-suggestion.r.only-legal-applies](../part-4-requests/legal-document/apply-suggestion.md) · Only the legal side applies (decided; answered: q.legal-document-playbook-who-may-run-and-apply).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-apply-suggestion-writes-the-document](../part-4-requests/legal-document/apply-suggestion.md) (one-way door, answered): Does Apply in a request document's side pane write into the request's live document, as the Word add-in writes into Word: Apply as tracked change in the person's name, Apply without tracking as plain words, Apply with comment as a tracked change with a comment, and Undo takes it back? If no answer: wait.
- [q.legal-document-ask-in-pane-is-the-agent](../part-4-requests/legal-document/ask-in-pane.md) (one-way door, answered): Is the Ask Clavia tab of a request document's side pane the real Clavia agent (clavia_agent) with tools that read the document, answering quoting it and proposing edits as clause cards the person applies, as the Word add-in's Ask tab does? It sends the document's words to the agent, and its cards write nothing until a person applies one. If no answer: wait.
- [q.legal-document-playbook-who-may-run-and-apply](../part-4-requests/legal-document/run-playbook.md) (one-way door, answered): Who may run a playbook on a request's document, and apply, undo or refine its suggestions? The request proposes the person who created the request and legal, checked on the server. Applying writes into the document, and dec.2026-11-03.only-legal-types-into-a-document lets only the legal side type into it. If no answer: wait.
- [q.every-version-editable-playbook-and-ask](../part-0-front/features.md) (two-way door, answered): Playbook and Ask Clavia in the document's side pane, once every version can be edited. Asked in the same comment, question 9. If no answer: a run, Apply and Undo work on the version on show.
- [q.legal-document-apply-suggestion-added-before-editing](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): Apoorva Ankit's "only the older versions" (dec.2026-11-10.apply-only-on-older-versions) answered a follow-up that named three cases: an older version, out for signature, signed. A document added before editing was ready cannot be typed into either, and has no editable doc for an apply to write into. What does Apply do on it? Asked of Apoorva Ankit in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 (2026-11-10). If no answer: Apply is off on every card, with the page's reason, and the server refuses it.
- [q.legal-document-apply-suggestion-apply-choice-notes](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): Should each Apply choice say on hover whether it can be undone, and should an apply without tracking keep its Undo? If no answer: a note beside each choice on hover, and no Undo after Apply without tracking, as the ticket asks.
- [q.legal-document-apply-suggestion-apply-menu-width](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): The Apply menu is a fixed 160px and cuts its longest choice to "Apply as tracked cha…". Should the menu grow so each choice shows whole? If no answer: the menu is as wide as its longest choice, never under the other menus' width and never wider than the pane.
- [q.legal-document-apply-suggestion-card-opens-on](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): Which wording should a playbook suggestion card open on: the playbook's Starting Position, or the wording Clavia suggested (a Fallback 1 or 2, at times)? If no answer: open every card on Starting Position, the suggested wording one click away in the list.
- [q.legal-document-apply-suggestion-clause-changed-since](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): A card's clause changed in the document after the run or Clavia read it, or another person applies to it at the same moment, or the write fails. What does Apply (or Undo) do? If no answer: the Doc API's paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run, a failed write leaves the card open with the reason, the Apply menu is off while its write runs.
- [q.legal-document-apply-suggestion-comment-is-a-thread](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): Apply with comment in Word adds a Word comment. On the request page, where does its comment go, and what if the comment is left empty or cannot be saved? If no answer: a comment thread on the new words in the document's Comments tab, the same as any comment a legal person starts there, Apply with comment is off until words are typed, a comment that cannot be saved leaves the words and says so.
- [q.legal-document-apply-suggestion-locked-server-refuses](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): On a document out for signature or signed, Apply is off on screen (dec.2026-11-10.apply-only-on-older-versions). Should the server also refuse an apply to it, so nothing can change those documents even if someone calls it directly? Asked of Apoorva Ankit in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 (2026-11-10), question 3. If no answer: yes, the server refuses too.
- [q.legal-document-apply-suggestion-older-version-how](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): Apoorva Ankit chose that an older version on show still takes an apply (dec.2026-11-10.apply-only-on-older-versions). The book does not say how: a document has one editable doc (its artifact), which holds the newest version, and an older version is a saved copy the page shows read only with "This is an older version. Go back to the latest to edit." Where do the applied words go? Asked of Apoorva Ankit in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 (2026-11-10). If no answer: a new version is made from the older one with the applied words in it, and becomes the newest version; the older version stays as it was saved.
- [q.legal-document-apply-suggestion-older-version-until-every-version-editable](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): Apoorva Ankit asked for every version of a document to be editable, with all the actions of the latest version (prd-work/pm/request-2026-11-10-every-version-editable.md); Sujal Aggarwal ruled on 2026-11-10 that it is a feature of its own, not built in this one. Until it is built, the book keeps one editable doc per document, the newest version's, and shows an older version read only (legal-document.edit-in-place.r.a-read-only-document-says-why). Until then, what does Apply on a card do while an older version is on show? Sujal Aggarwal's call for this feature is the recommended option; it needs the PM's yes. If no answer: a run reads and an apply writes the live document, which is the newest version, at the same clause, as typing does today.
- [q.legal-document-apply-suggestion-read-only-document](../part-4-requests/legal-document/apply-suggestion.md) (two-way door, answered): A document that cannot be typed into (an older version on show, out for signature or signed, added before editing was ready) still shows a run's cards. What does Apply do there? If no answer: Apply is off on every card, with the same reason the page gives for typing, and the server refuses it too.
- [q.legal-document-playbook-history](../part-4-requests/legal-document/run-playbook.md) (two-way door, answered): What does a playbook run, and an apply or undo from the side pane, write to the request's Activity? If no answer: a run writes nothing, an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor, with no clause words copied.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
