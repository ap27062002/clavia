---
id: book.answer-google-docs-add-on-undo-suggestion
kind: generated
title: What happens when someone does this: Undo an apply from the Clavia sidebar in Google Docs
status: generated
---

# What happens when: Undo an apply from the Clavia sidebar in Google Docs

Action `google-docs-add-on.undo-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/undo-suggestion.md](../part-7-contracts/google-docs-add-on/undo-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Undo" on Clavia sidebar in Google Docs (target, no code yet: on an Ask Clavia clause card once it is applied); "Undo, after an apply" on Clavia sidebar in Google Docs (target, no code yet: on a card the person applied).
- **Where the code starts it:** `screen.google-docs-sidebar.undo`, `screen.google-docs-sidebar.ask-card-undo`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). On a card the person applied, Undo takes the sidebar's own apply
back out of the Google Doc: the suggestion it wrote, and the comment with it. In the Word pane an apply
as a tracked change or with a comment can be undone, and one without tracking cannot
(fe:review/labels.ts "Without tracking writes the wording straight in, and offers no Undo once applied.").
Google gives no OOXML, so once someone accepted the suggestion, putting the old words back has to come
from the sidebar's own copy of the clause, which is less exact than Word's
(prd-work/research/google-docs-add-in.md). So Undo is hidden once the suggestion is accepted (q.google-docs-add-on-undo-suggestion-after-an-accept).

(from [part-7-contracts/google-docs-add-on/undo-suggestion.md](../part-7-contracts/google-docs-add-on/undo-suggestion.md))

## 2. Rules it follows

#### google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back · Undo takes the sidebar's own apply back
**When** a person who may apply presses Undo on a card they applied as a tracked change or with a comment, **the system shall** take that apply's suggestion and its comment out of the Google Doc, as the Word pane does; Undo is not offered after Apply without tracking, it lasts while the sidebar is open, and it is refused like an apply when the clause changed (google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused).
- Status: decided.
- Example google-docs-add-on.undo-suggestion.x.ana-undoes-fallback-1: Given Ana applied Fallback 1 to the Northwind NDA's Liability clause as a suggestion with a comment, and nobody has accepted it. When Ana presses Undo on the Liability card. Then the suggestion and its comment are gone from the Google Doc, and the clause reads as before; read back: opening the NDA again shows no suggestion and no comment on the Liability clause.

#### google-docs-add-on.undo-suggestion.r.after-an-accept · Undo is hidden once the suggestion was accepted
**If** the suggestion the sidebar wrote was already accepted in the Google Doc, **then the system shall** hide Undo on that card and say the suggestion was accepted.
- Status: decided.
- Example google-docs-add-on.undo-suggestion.x.undo-after-raj-accepted: Given Ana applied Fallback 1 to the Liability clause as a suggestion, and Raj accepted it in Google Docs. When Ana looks at the Liability card. Then the Liability card shows no Undo and says the suggestion was accepted; read back: the Liability clause in the NDA still reads Fallback 1's wording.
- Example google-docs-add-on.undo-suggestion.x.ana-undoes-fallback-1: Given Ana applied Fallback 1 to the Northwind NDA's Liability clause as a suggestion with a comment, and nobody has accepted it. When Ana presses Undo on the Liability card. Then the suggestion and its comment are gone from the Google Doc, and the clause reads as before; read back: opening the NDA again shows no suggestion and no comment on the Liability clause.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [google-docs-add-on.history.run](../part-7-contracts/google-docs-add-on/00-about.md): none in the app: Google's own version history is the record (dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app). Copies: n/a: no history row of the app's is written. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: the app writes no history row; Google keeps its own version history.

## 7. Other cases

- **copy**: n/a, an undo is never copied; the add-on has no copy control.
- **deleted-link**: [google-docs-add-on.undo-suggestion.x.undo-after-raj-accepted](../part-7-contracts/google-docs-add-on/undo-suggestion.md). Given Ana applied Fallback 1 to the Liability clause as a suggestion, and Raj accepted it in Google Docs. When Ana looks at the Liability card. Then the Liability card shows no Undo and says the suggestion was accepted; read back: the Liability clause in the NDA still reads Fallback 1's wording.
- **empty-input**: n/a, Undo takes no input; it acts on the card's own apply.
- **input-while-busy**: [google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · Apply and Undo are refused on a clause that changed, and wait for each other (decided).
- **outside**: [google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back](../part-7-contracts/google-docs-add-on/undo-suggestion.md) · Undo takes the sidebar's own apply back (decided).
- **outside-must-not-hold**: [google-docs-add-on.undo-suggestion.r.after-an-accept](../part-7-contracts/google-docs-add-on/undo-suggestion.md) · Undo is hidden once the suggestion was accepted (decided).
- **outside-value**: n/a, an undo sends no new value; it takes out what the apply wrote.
- **same-time**: [google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · Apply and Undo are refused on a clause that changed, and wait for each other (decided).
- **server-check**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).
- **time**: [google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back](../part-7-contracts/google-docs-add-on/undo-suggestion.md) · Undo takes the sidebar's own apply back (decided).
- **who-may**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · Apply and Undo are refused on a clause that changed, and wait for each other (decided).
- [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 10. Open questions on the way

- [q.google-docs-add-on-undo-suggestion-after-an-accept](../part-7-contracts/google-docs-add-on/undo-suggestion.md) (two-way door, answered): Once someone accepted the sidebar's suggestion in Google Docs, Undo can only put the old words back from the sidebar's own copy of the clause, because Google gives no OOXML. Formatting and anything typed into the clause since may be lost, which is less exact than Word. Accept that, or hide Undo once the suggestion is accepted? If no answer: hide Undo once the suggestion is accepted, and say it was accepted.
- [q.google-docs-add-on-undo-suggestion-same-as-word](../part-7-contracts/google-docs-add-on/undo-suggestion.md) (two-way door, answered): Does Undo in the Google Docs sidebar work as in the Word pane: it takes back only the sidebar's own apply, the suggestion and its comment, it is offered after Apply as tracked change and Apply with comment and not after Apply without tracking, and it lasts while the sidebar is open? If no answer: yes, as the Word pane.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
