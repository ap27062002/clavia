---
id: google-docs-add-on.settle-their-suggestion
kind: action
thing: google-docs-add-on
verb: domain
title: Accept the other side's suggestions from the Clavia sidebar in Google Docs
feature: feat.contract-review-in-editor.scope.google-docs-their-suggestions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.google-docs-sidebar.their-accept]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [google-docs-add-on.settle-their-suggestion.r.accept-or-reject-in-the-doc -> google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc]
---

# Accept the other side's suggestions from the Clavia sidebar in Google Docs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-settle-their-suggestion.md](../../answers/google-docs-add-on-settle-their-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc · Accept changes settles their suggestions in the Google Doc, as the Word pane does
**When** a person who may apply presses Accept changes on a clause's card, drawn only where the analysis says to accept the other side's changes, **the system shall** accept those suggestions in the Google Doc and turn the button into Undo, as the Word pane does; the sidebar offers no Reject.

```rule
id: google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.settle-their-suggestion.x.ana-accepts-their-cap]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:review/parts/AcceptChangesButton.tsx "Takes the other side's tracked changes on this clause, or puts them back."
  - pm:answers.md "as the Word pane: Accept changes on the clause's card where the analysis says to accept, turning into Undo, and no Reject"
```

#### google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone · A suggestion settled or taken out before the press
**If** the suggestion is no longer in the Google Doc when Accept changes is pressed, **then the system shall** drop it from the card with a line saying so, and change nothing else in the document; a suggestion the person may not edit stays on the card with the reason, and a second press does nothing while the first runs.

```rule
id: google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone
ears: unwanted
uses: []
cases: [deleted-link, read-only, same-time, input-while-busy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.settle-their-suggestion.x.their-suggestion-is-gone, google-docs-add-on.settle-their-suggestion.x.ana-accepts-their-cap]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "a line on the card: a suggestion no longer in the document is dropped from the card; one the person may not edit stays on the card with the reason; a second press does nothing while the first runs"
```

#### google-docs-add-on.settle-their-suggestion.r.undo-an-accept · Undo after Accept changes, and the copy it needs
**When** a person presses Undo on a card whose other-side suggestions they accepted, **the system shall** put the clause back as it was before the accept, from a copy kept in the sidebar's memory only, so Undo goes when the sidebar closes.

```rule
id: google-docs-add-on.settle-their-suggestion.r.undo-an-accept
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.undo-after-accept-keeps-its-copy-in-the-sidebars-memory
questions: []
examples: [google-docs-add-on.settle-their-suggestion.x.ana-undoes-her-accept]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:word/engine/accept/store/savedCopies.ts "export const KEEP_DAYS = 14;"
  - pm:answers.md "a copy in the sidebar's memory only, so Undo goes when the sidebar closes"
```

## 3. Examples

```example
id: google-docs-add-on.settle-their-suggestion.x.ana-accepts-their-cap
rules: [google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc, google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone]
case: n/a: the main path, not a case
states: []
given:
  - Northwind's lawyer suggested a 12-month cap in the Liability clause of the NDA in Google Docs, and Ana ran the Mutual NDA playbook in the sidebar, whose analysis says to accept Northwind's change on the Liability clause
when: Ana presses Accept changes on the Liability card
then:
  - the 12-month cap is part of the clause's text, with no suggestion left on it
  - read back: opening the NDA again in Google Docs shows the clause with the cap and no open suggestion
proof: none
```

```example
id: google-docs-add-on.settle-their-suggestion.x.their-suggestion-is-gone
rules: [google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone]
case: deleted-link
states: []
given:
  - the card shows Northwind's suggestion on the Liability clause, and Northwind's lawyer took it out a minute ago
when: Ana presses Accept changes on it
then:
  - the card drops the suggestion with a line that it is no longer in the document, and nothing else in the document changes
proof: none
```

```example
id: google-docs-add-on.settle-their-suggestion.x.ana-undoes-her-accept
rules: [google-docs-add-on.settle-their-suggestion.r.undo-an-accept]
case: outside
states: []
given:
  - Ana pressed Accept changes on the Liability card, so the 12-month cap is part of the clause
when: Ana presses Undo on the Liability card
then:
  - the Liability clause reads as it did before the accept, with Northwind's suggestion back on it
  - read back: opening the NDA again in Google Docs shows Northwind's suggestion open on the Liability clause
proof: none
```

## 4. Ripple
None: settling changes the Google Doc and stores no link of this book.

## 5. People part way through
None: settling puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.settle-their-suggestion.k.same-time | same-time | google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone |
| google-docs-add-on.settle-their-suggestion.k.copy | copy | n/a: settling is never copied; the add-on has no copy control |
| google-docs-add-on.settle-their-suggestion.k.outside | outside | google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc |
| google-docs-add-on.settle-their-suggestion.k.who-may | who-may | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.settle-their-suggestion.k.read-only | read-only | google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone |
| google-docs-add-on.settle-their-suggestion.k.time | time | n/a: Accept changes acts at once; nothing waits on a clock |
| google-docs-add-on.settle-their-suggestion.k.empty-input | empty-input | n/a: Accept changes shows only on a card with the other side's suggestions in it |
| google-docs-add-on.settle-their-suggestion.k.deleted-link | deleted-link | google-docs-add-on.settle-their-suggestion.x.their-suggestion-is-gone |
| google-docs-add-on.settle-their-suggestion.k.server-check | server-check | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.settle-their-suggestion.k.input-while-busy | input-while-busy | google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone |
| google-docs-add-on.settle-their-suggestion.k.outside-value | outside-value | n/a: settling sends no value of the app's; it names suggestions the Google Doc already holds |
| google-docs-add-on.settle-their-suggestion.k.outside-must-not-hold | outside-must-not-hold | n/a: settling writes no text into the document; it only accepts what is there, or puts it back on Undo |

## 7. Screen text that must match
None: nothing is built; the card's words are the Word pane's (google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does).

## 8. Open questions

```question
id: q.google-docs-add-on-settle-their-suggestion-same-as-word
blocks: [google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc]
ask: The Word pane shows one Accept changes button on a clause's card, only where the analysis says to accept the other side's changes, and it turns into Undo once pressed; it has no Reject. Google's pages say a suggestion can be accepted and rejected by its id (a reading, not yet run). What does the Google Docs sidebar offer? Google may give each suggestion's author and time, in the document's suggestions with their author and creation time (the spike's reading, not yet run); when it does not, the card shows the change without a name.
options: [as the Word pane: Accept changes on the clause's card where the analysis says to accept, turning into Undo, and no Reject; the Word pane's Accept changes, plus a Reject beside it on every card that holds the other side's suggestions; Accept and Reject on every card that holds the other side's suggestions, wherever the analysis lands]
recommended: as the Word pane: Accept changes on the clause's card where the analysis says to accept, turning into Undo, and no Reject
default_if_no_answer: as the Word pane: Accept changes on the clause's card where the analysis says to accept, turning into Undo, and no Reject
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "as the Word pane: Accept changes on the clause's card where the analysis says to accept, turning into Undo, and no Reject"
```

```question
id: q.google-docs-add-on-settle-their-suggestion-undo-copy
blocks: [google-docs-add-on.settle-their-suggestion.r.undo-an-accept]
ask: To undo an accept, the Word pane keeps an exact copy of each changed paragraph in the person's browser, compressed, for 14 days, so Undo works after a reload. That keeps contract words on the person's computer. What does the Google Docs sidebar keep for Undo after Accept changes?
options: [as the Word pane: a copy of each changed paragraph in the browser for 14 days; a copy in the sidebar's memory only, so Undo goes when the sidebar closes; no copy: no Undo after Accept changes]
recommended: a copy in the sidebar's memory only, so Undo goes when the sidebar closes
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "a copy in the sidebar's memory only, so Undo goes when the sidebar closes"
```

```question
id: q.google-docs-add-on-settle-their-suggestion-gone
blocks: [google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone]
ask: What does the sidebar show when the other side's suggestion is no longer in the Google Doc (someone accepted, rejected or took it out) by the time Accept changes or Reject is pressed, or when the person has only comment or view access and Google refuses the accept (the Word engine names that refusal: fe:word/engine/accept/acceptChanges.ts "const READ_ONLY_ERROR"), or when the person presses Accept changes again while the first press still runs?
options: [a line on the card: a suggestion no longer in the document is dropped from the card; one the person may not edit stays on the card with the reason; a second press does nothing while the first runs | the card reloads the clause from the document with no line]
recommended: a line on the card: a suggestion no longer in the document is dropped from the card; one the person may not edit stays on the card with the reason; a second press does nothing while the first runs
default_if_no_answer: a line on the card: a suggestion no longer in the document is dropped from the card; one the person may not edit stays on the card with the reason; a second press does nothing while the first runs
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "a line on the card: a suggestion no longer in the document is dropped from the card; one the person may not edit stays on the card with the reason; a second press does nothing while the first runs"
```
