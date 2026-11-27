---
id: google-docs-add-on.apply-suggestion
kind: action
thing: google-docs-add-on
verb: domain
title: Apply a playbook suggestion to the Google Doc, as a suggestion, with a comment or without tracking
feature: feat.contract-review-in-editor.scope.google-docs-apply
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.google-docs-sidebar.apply-tracked, screen.google-docs-sidebar.apply-with-comment, screen.google-docs-sidebar.apply-untracked, screen.google-docs-sidebar.add-missing, screen.google-docs-sidebar.add-comment, screen.google-docs-sidebar.ask-card-apply]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Apply a playbook suggestion to the Google Doc, as a suggestion, with a comment or without tracking

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-apply-suggestion.md](../../answers/google-docs-add-on-apply-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### google-docs-add-on.apply-suggestion.r.three-ways-to-apply · The three ways to apply, in Google's terms
**When** a person who may apply picks a position on a card and presses one of the three Apply choices, **the system shall** write that position's wording into the clause in the Google Doc: Apply as tracked change writes a Google suggestion, Apply with comment writes the suggestion and a comment anchored to the clause in the words the person types in a box on the card, as Word, and Apply without tracking writes a plain edit with no mark.

```rule
id: google-docs-add-on.apply-suggestion.r.three-ways-to-apply
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-three-ways-to-apply-in-google-docs
questions: []
examples: [google-docs-add-on.apply-suggestion.x.ana-applies-fallback-1]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:review/labels.ts "tracked: 'Apply as tracked change',"
  - pm:answers.md "Apply as tracked change writes a Google suggestion; Apply with comment writes the suggestion and a comment anchored to the clause, in the words the person types in a box on the card, as Word; Apply without tracking writes a plain edit with no mark"
```

#### google-docs-add-on.apply-suggestion.r.under-whose-name · The suggestion and the comment carry the signed-in Google user's own name
**When** an apply writes a suggestion or a comment into the Google Doc, **the system shall** write it under the signed-in Google user's own name, as Word writes under the Word user's name.

```rule
id: google-docs-add-on.apply-suggestion.r.under-whose-name
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-google-docs-sidebar-writes-under-the-google-users-name
questions: []
examples: [google-docs-add-on.apply-suggestion.x.ana-applies-fallback-1]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "the signed-in Google user's own name, as Word writes under the Word user's name"
```

#### google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed · A clause where Google allows no suggestion
**If** the clause sits where Google allows no suggestion, **then the system shall** turn Apply as tracked change and Apply with comment off on that card, with the reason, and keep Apply without tracking.

```rule
id: google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed
ears: unwanted
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.apply-suggestion.x.a-clause-in-a-table-column, google-docs-add-on.apply-suggestion.x.ana-applies-fallback-1]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "Apply as tracked change and Apply with comment are off on that card, with the reason, and Apply without tracking stays"
```

#### google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused · Apply and Undo are refused on a clause that changed, and wait for each other
**If** the clause's words changed in the Google Doc since the run, or the person has only comment or view access and Google refuses the edit, **then the system shall** refuse Apply and Undo with the reason on the card, as the Word pane does; **while** an apply or an undo runs, the card's buttons are off.

```rule
id: google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused
ears: unwanted
uses: []
cases: [same-time, deleted-link, input-while-busy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.apply-suggestion.x.raj-changed-the-clause]
proofs: []
sources:
  - pm:answers.md "as the Word pane: Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run, the card's buttons are off while an apply or an undo runs, and a refusal for read-only access is said on the card"
  - fe:review/session/useWordActions.ts "a clause whose paragraph changed since the run is refused, not written over (B1.11)"
```

#### google-docs-add-on.apply-suggestion.r.add-a-missing-clause · Add writes a missing clause in, the same three ways
**When** a person who may apply presses one of the three Add choices on a missing clause's card, **the system shall** write the playbook's wording in after the section the run named, or at the document's end when it named none, in the same way the matching Apply choice writes, under the signed-in Google user's own name, as the Word pane's Add does.

```rule
id: google-docs-add-on.apply-suggestion.r.add-a-missing-clause
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar
questions: []
examples: [google-docs-add-on.apply-suggestion.x.ana-adds-the-missing-non-solicit]
proofs: []
sources:
  - pm:answers.md "in, all of them, as the Word pane has them"
  - fe:review/labels.ts "/** The same three choices on a missing clause's card, which adds the clause (LB-632). */"
```

#### google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause · Add comment writes a comment on a clause already applied
**When** a person who may apply types a comment on a card already applied and presses Add comment, **the system shall** write it into the Google Doc as a comment anchored to the clause, under the signed-in Google user's own name, as the Word pane's Add comment does.

```rule
id: google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-11-26.the-word-panes-extras-are-in-the-google-docs-sidebar
questions: []
examples: [google-docs-add-on.apply-suggestion.x.ana-adds-a-comment-after-applying]
proofs: []
sources:
  - pm:answers.md "in, all of them, as the Word pane has them"
  - fe:review/parts/CommentComposer.tsx "A Word comment is visible to anyone who opens the file."
```

## 3. Examples

```example
id: google-docs-add-on.apply-suggestion.x.ana-applies-fallback-1
rules: [google-docs-add-on.apply-suggestion.r.three-ways-to-apply, google-docs-add-on.apply-suggestion.r.under-whose-name, google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed]
case: n/a: the main path, not a case
states: []
given:
  - Ana ran the Mutual NDA playbook in the Clavia sidebar beside the Northwind NDA, and the Liability card shows Fallback 1
when: Ana presses Apply as tracked change on the Liability card
then:
  - the Liability clause in the Google Doc shows Fallback 1's wording as a suggestion under Ana's name
  - the card shows Undo
  - read back: opening the NDA again in Google Docs shows the suggestion, for anyone to accept or reject
proof: none
```

```example
id: google-docs-add-on.apply-suggestion.x.a-clause-in-a-table-column
rules: [google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed]
case: outside
states: []
given:
  - the Northwind NDA's Governing law clause sits in a table's column, where Google allows no suggestion
when: Ana opens the Apply menu on the Governing law card
then:
  - Apply as tracked change and Apply with comment are off on the card, with the reason, and Apply without tracking stays
  - read back: the Governing law clause in the NDA is unchanged
proof: none
```

```example
id: google-docs-add-on.apply-suggestion.x.raj-changed-the-clause
rules: [google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused]
case: same-time
states: []
given:
  - Ana ran the Mutual NDA playbook beside the Northwind NDA, and Raj then typed new words into the Liability clause
when: Ana presses Apply as tracked change on the Liability card
then:
  - the card says the clause changed since the run, and nothing is written into the NDA
  - read back: the Liability clause still reads Raj's words, with no suggestion from Ana
proof: none
```

```example
id: google-docs-add-on.apply-suggestion.x.ana-adds-the-missing-non-solicit
rules: [google-docs-add-on.apply-suggestion.r.add-a-missing-clause]
case: outside
states: []
given:
  - Ana ran the Mutual NDA playbook beside the Northwind NDA, and the run shows Non-solicitation as missing, after section 7
when: Ana presses Add as tracked change on the Non-solicitation card
then:
  - the playbook's Non-solicitation wording shows after section 7 of the NDA as a suggestion under Ana's name
  - read back: opening the NDA again in Google Docs shows that suggestion
proof: none
```

```example
id: google-docs-add-on.apply-suggestion.x.ana-adds-a-comment-after-applying
rules: [google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause]
case: outside
states: []
given:
  - Ana applied Fallback 1 to the Liability clause as a suggestion
when: Ana types "we can go to 12 months" on the Liability card and presses Add comment
then:
  - a comment reading "we can go to 12 months" is anchored to the Liability clause under Ana's name
  - read back: opening the NDA again in Google Docs shows the comment on the Liability clause
proof: none
```

## 4. Ripple
None: an apply changes the Google Doc and stores no link of this book.

## 5. People part way through
None: an apply puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.apply-suggestion.k.same-time | same-time | google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused |
| google-docs-add-on.apply-suggestion.k.copy | copy | n/a: an apply is never copied; the add-on has no copy control |
| google-docs-add-on.apply-suggestion.k.outside | outside | google-docs-add-on.apply-suggestion.r.three-ways-to-apply |
| google-docs-add-on.apply-suggestion.k.who-may | who-may | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.apply-suggestion.k.time | time | n/a: an apply writes at once; nothing waits on a clock |
| google-docs-add-on.apply-suggestion.k.empty-input | empty-input | n/a: an apply always has the card's picked position; the card offers no empty wording |
| google-docs-add-on.apply-suggestion.k.deleted-link | deleted-link | google-docs-add-on.apply-suggestion.x.raj-changed-the-clause |
| google-docs-add-on.apply-suggestion.k.read-cap | read-cap | n/a: it reads one clause of one playbook, the card's own |
| google-docs-add-on.apply-suggestion.k.server-check | server-check | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.apply-suggestion.k.input-while-busy | input-while-busy | google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused |
| google-docs-add-on.apply-suggestion.k.outside-value | outside-value | google-docs-add-on.apply-suggestion.r.under-whose-name |
| google-docs-add-on.apply-suggestion.k.outside-must-not-hold | outside-must-not-hold | google-docs-add-on.apply-suggestion.r.three-ways-to-apply |

## 7. Screen text that must match
None: nothing is built; the three choices' words are the Word pane's (google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does).

## 8. Open questions

```question
id: q.google-docs-add-on-apply-suggestion-three-ways
blocks: [google-docs-add-on.apply-suggestion.r.three-ways-to-apply]
ask: How do the Word pane's three Apply choices map in Google Docs? They decide what the other side sees in a shared contract. Google's release notes say that since 30 Sep 2026 the Docs API can write an edit as a suggestion (suggest mode) and add a comment anchored to a range (a reading of Google's pages, not yet run; prd-work/research/google-docs-add-in.md). In Word, Apply with comment opens a box on the card where the person types the comment (fe:review/parts/CommentComposer.tsx "A Word comment drafted on the card"), and the comment is visible to anyone who opens the file. Apply without tracking writes the words in with no mark.
options: [Apply as tracked change writes a Google suggestion; Apply with comment writes the suggestion and a comment anchored to the clause, in the words the person types in a box on the card, as Word; Apply without tracking writes a plain edit with no mark | the same, but Apply without tracking is not offered in Google Docs]
recommended: Apply as tracked change writes a Google suggestion; Apply with comment writes the suggestion and a comment anchored to the clause, in the words the person types in a box on the card, as Word; Apply without tracking writes a plain edit with no mark
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "Apply as tracked change writes a Google suggestion; Apply with comment writes the suggestion and a comment anchored to the clause, in the words the person types in a box on the card, as Word; Apply without tracking writes a plain edit with no mark"
```

```question
id: q.google-docs-add-on-apply-suggestion-under-whose-name
blocks: [google-docs-add-on.apply-suggestion.r.under-whose-name]
ask: Whose name do the suggestion and the comment carry in the Google Doc, which the other side may see? The add-on acts as the signed-in Google user. In Word the pane writes under the Word user's name (dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name).
options: [the signed-in Google user's own name, as Word writes under the Word user's name; the Google user's name, with Clavia named in the comment's text]
recommended: the signed-in Google user's own name, as Word writes under the Word user's name
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "the signed-in Google user's own name, as Word writes under the Word user's name"
```

```question
id: q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed
blocks: [google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed]
ask: Google's release notes say suggest mode is refused for a change to a tab, a header, a footer, a named range or a table's columns (prd-work/research/google-docs-add-in.md; not yet run). What does Apply as tracked change, or Apply with comment, do on a clause there? How suggestions and comments behave in a document with tabs is for the spike to check.
options: [Apply as tracked change and Apply with comment are off on that card, with the reason, and Apply without tracking stays; the sidebar asks first, then writes a plain edit with a comment that says what changed]
recommended: Apply as tracked change and Apply with comment are off on that card, with the reason, and Apply without tracking stays
default_if_no_answer: Apply as tracked change and Apply with comment are off on that card, with the reason, and Apply without tracking stays
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "Apply as tracked change and Apply with comment are off on that card, with the reason, and Apply without tracking stays"
```

```question
id: q.google-docs-add-on-apply-suggestion-clause-changed
blocks: [google-docs-add-on.apply-suggestion.r.three-ways-to-apply, google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back]
ask: What do Apply and Undo do when the clause changed or went away in the Google Doc since the run (Word refuses them then: fe:review/session/useWordActions.ts "a clause whose paragraph changed since the run is refused, not written over (B1.11)"), when someone else edits it at the same moment, when the person presses Apply or Undo again before the first ends, or when the person has only comment or view access to the Google Doc and Google refuses the edit?
options: [as the Word pane: Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run, the card's buttons are off while an apply or an undo runs, and a refusal for read-only access is said on the card; Apply asks for a new run first]
recommended: as the Word pane: Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run, the card's buttons are off while an apply or an undo runs, and a refusal for read-only access is said on the card
default_if_no_answer: as the Word pane: Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run, the card's buttons are off while an apply or an undo runs, and a refusal for read-only access is said on the card
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "as the Word pane: Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run, the card's buttons are off while an apply or an undo runs, and a refusal for read-only access is said on the card"
```
