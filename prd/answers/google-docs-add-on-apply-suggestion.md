---
id: book.answer-google-docs-add-on-apply-suggestion
kind: generated
title: What happens when someone does this: Apply a playbook suggestion to the Google Doc, as a suggestion, with a comment or without tracking
status: generated
---

# What happens when: Apply a playbook suggestion to the Google Doc, as a suggestion, with a comment or without tracking

Action `google-docs-add-on.apply-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/apply-suggestion.md](../part-7-contracts/google-docs-add-on/apply-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add comment" on Clavia sidebar in Google Docs (target, no code yet: on a card already applied); "Add as tracked change, Add without tracking, Add with comment" on Clavia sidebar in Google Docs (target, no code yet: the Add menu on a missing clause's card); "Apply as tracked change" on Clavia sidebar in Google Docs (target, no code yet: the card's Apply menu); "Apply without tracking" on Clavia sidebar in Google Docs (target, no code yet: the card's Apply menu); "Apply with comment" on Clavia sidebar in Google Docs (target, no code yet: the card's Apply menu); "Apply, with the same menu as a Playbook card" on Clavia sidebar in Google Docs (target, no code yet: the foot of one of Clavia's clause cards in the Ask Clavia chat).
- **Where the code starts it:** `screen.google-docs-sidebar.apply-tracked`, `screen.google-docs-sidebar.apply-with-comment`, `screen.google-docs-sidebar.apply-untracked`, `screen.google-docs-sidebar.add-missing`, `screen.google-docs-sidebar.add-comment`, `screen.google-docs-sidebar.ask-card-apply`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). On a clause card in the Clavia sidebar, a person picks a position
and applies its wording to the clause in the open Google Doc, one of three ways. These are the three
choices of the Word pane's Apply menu (fe:review/labels.ts "/** The Apply menu, in order. */").
In Google, a tracked change is a suggestion. Google's release notes most likely let the Docs API write an
edit as a suggestion since 30 Sep 2026, and add a comment anchored to a range; these are readings, not yet
run (prd-work/research/google-docs-add-in.md). How
each way maps is dec.2026-11-26.the-three-ways-to-apply-in-google-docs. A missing clause's card offers
the same three choices as Add, and an applied card offers Add comment, as in the Word pane
(dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar).

(from [part-7-contracts/google-docs-add-on/apply-suggestion.md](../part-7-contracts/google-docs-add-on/apply-suggestion.md))

## 2. Rules it follows

#### google-docs-add-on.apply-suggestion.r.three-ways-to-apply · The three ways to apply, in Google's terms
**When** a person who may apply picks a position on a card and presses one of the three Apply choices, **the system shall** write that position's wording into the clause in the Google Doc: Apply as tracked change writes a Google suggestion, Apply with comment writes the suggestion and a comment anchored to the clause in the words the person types in a box on the card, as Word, and Apply without tracking writes a plain edit with no mark.
- Status: decided.
- Example google-docs-add-on.apply-suggestion.x.ana-applies-fallback-1: Given Ana ran the Mutual NDA playbook in the Clavia sidebar beside the Northwind NDA, and the Liability card shows Fallback 1. When Ana presses Apply as tracked change on the Liability card. Then the Liability clause in the Google Doc shows Fallback 1's wording as a suggestion under Ana's name; the card shows Undo; read back: opening the NDA again in Google Docs shows the suggestion, for anyone to accept or reject.

#### google-docs-add-on.apply-suggestion.r.under-whose-name · The suggestion and the comment carry the signed-in Google user's own name
**When** an apply writes a suggestion or a comment into the Google Doc, **the system shall** write it under the signed-in Google user's own name, as Word writes under the Word user's name.
- Status: decided.
- Example google-docs-add-on.apply-suggestion.x.ana-applies-fallback-1: Given Ana ran the Mutual NDA playbook in the Clavia sidebar beside the Northwind NDA, and the Liability card shows Fallback 1. When Ana presses Apply as tracked change on the Liability card. Then the Liability clause in the Google Doc shows Fallback 1's wording as a suggestion under Ana's name; the card shows Undo; read back: opening the NDA again in Google Docs shows the suggestion, for anyone to accept or reject.

#### google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed · A clause where Google allows no suggestion
**If** the clause sits where Google allows no suggestion, **then the system shall** turn Apply as tracked change and Apply with comment off on that card, with the reason, and keep Apply without tracking.
- Status: decided.
- Example google-docs-add-on.apply-suggestion.x.a-clause-in-a-table-column: Given the Northwind NDA's Governing law clause sits in a table's column, where Google allows no suggestion. When Ana opens the Apply menu on the Governing law card. Then Apply as tracked change and Apply with comment are off on the card, with the reason, and Apply without tracking stays; read back: the Governing law clause in the NDA is unchanged.
- Example google-docs-add-on.apply-suggestion.x.ana-applies-fallback-1: Given Ana ran the Mutual NDA playbook in the Clavia sidebar beside the Northwind NDA, and the Liability card shows Fallback 1. When Ana presses Apply as tracked change on the Liability card. Then the Liability clause in the Google Doc shows Fallback 1's wording as a suggestion under Ana's name; the card shows Undo; read back: opening the NDA again in Google Docs shows the suggestion, for anyone to accept or reject.

#### google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused · Apply and Undo are refused on a clause that changed, and wait for each other
**If** the clause's words changed in the Google Doc since the run, or the person has only comment or view access and Google refuses the edit, **then the system shall** refuse Apply and Undo with the reason on the card, as the Word pane does; **while** an apply or an undo runs, the card's buttons are off.
- Status: decided.
- Example google-docs-add-on.apply-suggestion.x.raj-changed-the-clause: Given Ana ran the Mutual NDA playbook beside the Northwind NDA, and Raj then typed new words into the Liability clause. When Ana presses Apply as tracked change on the Liability card. Then the card says the clause changed since the run, and nothing is written into the NDA; read back: the Liability clause still reads Raj's words, with no suggestion from Ana.

#### google-docs-add-on.apply-suggestion.r.add-a-missing-clause · Add writes a missing clause in, the same three ways
**When** a person who may apply presses one of the three Add choices on a missing clause's card, **the system shall** write the playbook's wording in after the section the run named, or at the document's end when it named none, in the same way the matching Apply choice writes, under the signed-in Google user's own name, as the Word pane's Add does.
- Status: decided.
- Example google-docs-add-on.apply-suggestion.x.ana-adds-the-missing-non-solicit: Given Ana ran the Mutual NDA playbook beside the Northwind NDA, and the run shows Non-solicitation as missing, after section 7. When Ana presses Add as tracked change on the Non-solicitation card. Then the playbook's Non-solicitation wording shows after section 7 of the NDA as a suggestion under Ana's name; read back: opening the NDA again in Google Docs shows that suggestion.

#### google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause · Add comment writes a comment on a clause already applied
**When** a person who may apply types a comment on a card already applied and presses Add comment, **the system shall** write it into the Google Doc as a comment anchored to the clause, under the signed-in Google user's own name, as the Word pane's Add comment does.
- Status: decided.
- Example google-docs-add-on.apply-suggestion.x.ana-adds-a-comment-after-applying: Given Ana applied Fallback 1 to the Liability clause as a suggestion. When Ana types "we can go to 12 months" on the Liability card and presses Add comment. Then a comment reading "we can go to 12 months" is anchored to the Liability clause under Ana's name; read back: opening the NDA again in Google Docs shows the comment on the Liability clause.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [google-docs-add-on.history.run](../part-7-contracts/google-docs-add-on/00-about.md): none in the app: Google's own version history is the record (dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app). Copies: n/a: no history row of the app's is written. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: the app writes no history row; Google keeps its own version history.

## 7. Other cases

- **copy**: n/a, an apply is never copied; the add-on has no copy control.
- **deleted-link**: [google-docs-add-on.apply-suggestion.x.raj-changed-the-clause](../part-7-contracts/google-docs-add-on/apply-suggestion.md). Given Ana ran the Mutual NDA playbook beside the Northwind NDA, and Raj then typed new words into the Liability clause. When Ana presses Apply as tracked change on the Liability card. Then the card says the clause changed since the run, and nothing is written into the NDA; read back: the Liability clause still reads Raj's words, with no suggestion from Ana.
- **empty-input**: n/a, an apply always has the card's picked position; the card offers no empty wording.
- **input-while-busy**: [google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · Apply and Undo are refused on a clause that changed, and wait for each other (decided).
- **outside**: [google-docs-add-on.apply-suggestion.r.three-ways-to-apply](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · The three ways to apply, in Google's terms (decided).
- **outside-must-not-hold**: [google-docs-add-on.apply-suggestion.r.three-ways-to-apply](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · The three ways to apply, in Google's terms (decided).
- **outside-value**: [google-docs-add-on.apply-suggestion.r.under-whose-name](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · The suggestion and the comment carry the signed-in Google user's own name (decided).
- **read-cap**: n/a, it reads one clause of one playbook, the card's own.
- **same-time**: [google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused](../part-7-contracts/google-docs-add-on/apply-suggestion.md) · Apply and Undo are refused on a clause that changed, and wait for each other (decided).
- **server-check**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).
- **time**: n/a, an apply writes at once; nothing waits on a clock.
- **who-may**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 10. Open questions on the way

- [q.google-docs-add-on-apply-suggestion-three-ways](../part-7-contracts/google-docs-add-on/apply-suggestion.md) (one-way door, answered): How do the Word pane's three Apply choices map in Google Docs? They decide what the other side sees in a shared contract. Google's release notes say that since 30 Sep 2026 the Docs API can write an edit as a suggestion (suggest mode) and add a comment anchored to a range (a reading of Google's pages, not yet run; prd-work/research/google-docs-add-in.md). In Word, Apply with comment opens a box on the card where the person types the comment (fe:review/parts/CommentComposer.tsx "A Word comment drafted on the card"), and the comment is visible to anyone who opens the file. Apply without tracking writes the words in with no mark. If no answer: wait.
- [q.google-docs-add-on-apply-suggestion-under-whose-name](../part-7-contracts/google-docs-add-on/apply-suggestion.md) (one-way door, answered): Whose name do the suggestion and the comment carry in the Google Doc, which the other side may see? The add-on acts as the signed-in Google user. In Word the pane writes under the Word user's name (dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name). If no answer: wait.
- [q.google-docs-add-on-apply-suggestion-clause-changed](../part-7-contracts/google-docs-add-on/apply-suggestion.md) (two-way door, answered): What do Apply and Undo do when the clause changed or went away in the Google Doc since the run (Word refuses them then: fe:review/session/useWordActions.ts "a clause whose paragraph changed since the run is refused, not written over (B1.11)"), when someone else edits it at the same moment, when the person presses Apply or Undo again before the first ends, or when the person has only comment or view access to the Google Doc and Google refuses the edit? If no answer: as the Word pane: Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run, the card's buttons are off while an apply or an undo runs, and a refusal for read-only access is said on the card.
- [q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed](../part-7-contracts/google-docs-add-on/apply-suggestion.md) (two-way door, answered): Google's release notes say suggest mode is refused for a change to a tab, a header, a footer, a named range or a table's columns (prd-work/research/google-docs-add-in.md; not yet run). What does Apply as tracked change, or Apply with comment, do on a clause there? How suggestions and comments behave in a document with tabs is for the spike to check. If no answer: Apply as tracked change and Apply with comment are off on that card, with the reason, and Apply without tracking stays.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
