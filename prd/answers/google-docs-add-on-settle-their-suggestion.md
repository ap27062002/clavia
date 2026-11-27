---
id: book.answer-google-docs-add-on-settle-their-suggestion
kind: generated
title: What happens when someone does this: Accept the other side's suggestions from the Clavia sidebar in Google Docs
status: generated
---

# What happens when: Accept the other side's suggestions from the Clavia sidebar in Google Docs

Action `google-docs-add-on.settle-their-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/settle-their-suggestion.md](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Accept changes, on the other side's suggestions, turning into Undo once pressed" on Clavia sidebar in Google Docs (target, no code yet: on a clause card that holds the other side's suggestions).
- **Where the code starts it:** `screen.google-docs-sidebar.their-accept`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). The Word pane has one button for the other side's tracked
changes on a clause, Accept changes, drawn only where the analysis says to accept them; once pressed
it turns into Undo (fe:review/parts/AcceptChangesButton.tsx "Takes the other side's tracked changes on this clause, or puts them back.").
It has no Reject, and nor has the sidebar: Vinay Khatri kept the Word pane's way on 2026-11-26
(q.google-docs-add-on-settle-their-suggestion-same-as-word).
For Undo after an accept, Word keeps a copy of each changed paragraph in the browser for 14 days
(fe:word/engine/accept/store/savedCopies.ts "export const KEEP_DAYS = 14;"); the sidebar keeps its copy in memory only
(dec.2026-11-26.undo-after-accept-keeps-its-copy-in-the-sidebars-memory). Whether Google gives the author and the time of each suggestion is for the
spike to check (prd-work/research/google-docs-add-in.md).

(from [part-7-contracts/google-docs-add-on/settle-their-suggestion.md](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md))

## 2. Rules it follows

#### google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc · Accept changes settles their suggestions in the Google Doc, as the Word pane does
**When** a person who may apply presses Accept changes on a clause's card, drawn only where the analysis says to accept the other side's changes, **the system shall** accept those suggestions in the Google Doc and turn the button into Undo, as the Word pane does; the sidebar offers no Reject.
- Status: decided.
- Example google-docs-add-on.settle-their-suggestion.x.ana-accepts-their-cap: Given Northwind's lawyer suggested a 12-month cap in the Liability clause of the NDA in Google Docs, and Ana ran the Mutual NDA playbook in the sidebar, whose analysis says to accept Northwind's change on the Liability clause. When Ana presses Accept changes on the Liability card. Then the 12-month cap is part of the clause's text, with no suggestion left on it; read back: opening the NDA again in Google Docs shows the clause with the cap and no open suggestion.

#### google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone · A suggestion settled or taken out before the press
**If** the suggestion is no longer in the Google Doc when Accept changes is pressed, **then the system shall** drop it from the card with a line saying so, and change nothing else in the document; a suggestion the person may not edit stays on the card with the reason, and a second press does nothing while the first runs.
- Status: decided.
- Example google-docs-add-on.settle-their-suggestion.x.their-suggestion-is-gone: Given the card shows Northwind's suggestion on the Liability clause, and Northwind's lawyer took it out a minute ago. When Ana presses Accept changes on it. Then the card drops the suggestion with a line that it is no longer in the document, and nothing else in the document changes.
- Example google-docs-add-on.settle-their-suggestion.x.ana-accepts-their-cap: Given Northwind's lawyer suggested a 12-month cap in the Liability clause of the NDA in Google Docs, and Ana ran the Mutual NDA playbook in the sidebar, whose analysis says to accept Northwind's change on the Liability clause. When Ana presses Accept changes on the Liability card. Then the 12-month cap is part of the clause's text, with no suggestion left on it; read back: opening the NDA again in Google Docs shows the clause with the cap and no open suggestion.

#### google-docs-add-on.settle-their-suggestion.r.undo-an-accept · Undo after Accept changes, and the copy it needs
**When** a person presses Undo on a card whose other-side suggestions they accepted, **the system shall** put the clause back as it was before the accept, from a copy kept in the sidebar's memory only, so Undo goes when the sidebar closes.
- Status: decided.
- Example google-docs-add-on.settle-their-suggestion.x.ana-undoes-her-accept: Given Ana pressed Accept changes on the Liability card, so the 12-month cap is part of the clause. When Ana presses Undo on the Liability card. Then the Liability clause reads as it did before the accept, with Northwind's suggestion back on it; read back: opening the NDA again in Google Docs shows Northwind's suggestion open on the Liability clause.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [google-docs-add-on.history.run](../part-7-contracts/google-docs-add-on/00-about.md): none in the app: Google's own version history is the record (dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app). Copies: n/a: no history row of the app's is written. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: the app writes no history row; Google keeps its own version history.

## 7. Other cases

- **copy**: n/a, settling is never copied; the add-on has no copy control.
- **deleted-link**: [google-docs-add-on.settle-their-suggestion.x.their-suggestion-is-gone](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md). Given the card shows Northwind's suggestion on the Liability clause, and Northwind's lawyer took it out a minute ago. When Ana presses Accept changes on it. Then the card drops the suggestion with a line that it is no longer in the document, and nothing else in the document changes.
- **empty-input**: n/a, Accept changes shows only on a card with the other side's suggestions in it.
- **input-while-busy**: [google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md) · A suggestion settled or taken out before the press (decided).
- **outside**: [google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md) · Accept changes settles their suggestions in the Google Doc, as the Word pane does (decided).
- **outside-must-not-hold**: n/a, settling writes no text into the document; it only accepts what is there, or puts it back on Undo.
- **outside-value**: n/a, settling sends no value of the app's; it names suggestions the Google Doc already holds.
- **read-only**: [google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md) · A suggestion settled or taken out before the press (decided).
- **same-time**: [google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md) · A suggestion settled or taken out before the press (decided).
- **server-check**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).
- **time**: n/a, Accept changes acts at once; nothing waits on a clock.
- **who-may**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 10. Open questions on the way

- [q.google-docs-add-on-settle-their-suggestion-undo-copy](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md) (one-way door, answered): To undo an accept, the Word pane keeps an exact copy of each changed paragraph in the person's browser, compressed, for 14 days, so Undo works after a reload. That keeps contract words on the person's computer. What does the Google Docs sidebar keep for Undo after Accept changes? If no answer: wait.
- [q.google-docs-add-on-settle-their-suggestion-gone](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md) (two-way door, answered): What does the sidebar show when the other side's suggestion is no longer in the Google Doc (someone accepted, rejected or took it out) by the time Accept changes or Reject is pressed, or when the person has only comment or view access and Google refuses the accept (the Word engine names that refusal: fe:word/engine/accept/acceptChanges.ts "const READ_ONLY_ERROR"), or when the person presses Accept changes again while the first press still runs? If no answer: a line on the card: a suggestion no longer in the document is dropped from the card; one the person may not edit stays on the card with the reason; a second press does nothing while the first runs.
- [q.google-docs-add-on-settle-their-suggestion-same-as-word](../part-7-contracts/google-docs-add-on/settle-their-suggestion.md) (two-way door, answered): The Word pane shows one Accept changes button on a clause's card, only where the analysis says to accept the other side's changes, and it turns into Undo once pressed; it has no Reject. Google's pages say a suggestion can be accepted and rejected by its id (a reading, not yet run). What does the Google Docs sidebar offer? Google may give each suggestion's author and time, in the document's suggestions with their author and creation time (the spike's reading, not yet run); when it does not, the card shows the change without a name. If no answer: as the Word pane: Accept changes on the clause's card where the analysis says to accept, turning into Undo, and no Reject.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
