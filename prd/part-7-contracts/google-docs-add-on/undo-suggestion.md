---
id: google-docs-add-on.undo-suggestion
kind: action
thing: google-docs-add-on
verb: domain
title: Undo an apply from the Clavia sidebar in Google Docs
feature: feat.contract-review-in-editor.scope.google-docs-apply
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.google-docs-sidebar.undo, screen.google-docs-sidebar.ask-card-undo]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
undoes: google-docs-add-on.apply-suggestion
ours: no-code-yet
status: draft
old_ids: []
---

# Undo an apply from the Clavia sidebar in Google Docs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-undo-suggestion.md](../../answers/google-docs-add-on-undo-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). On a card the person applied, Undo takes the sidebar's own apply
back out of the Google Doc: the suggestion it wrote, and the comment with it. In the Word pane an apply
as a tracked change or with a comment can be undone, and one without tracking cannot
(fe:review/labels.ts "Without tracking writes the wording straight in, and offers no Undo once applied.").
Google gives no OOXML, so once someone accepted the suggestion, putting the old words back has to come
from the sidebar's own copy of the clause, which is less exact than Word's
(prd-work/research/google-docs-add-in.md). So Undo is hidden once the suggestion is accepted (q.google-docs-add-on-undo-suggestion-after-an-accept).

## 2. Rules

#### google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back · Undo takes the sidebar's own apply back
**When** a person who may apply presses Undo on a card they applied as a tracked change or with a comment, **the system shall** take that apply's suggestion and its comment out of the Google Doc, as the Word pane does; Undo is not offered after Apply without tracking, it lasts while the sidebar is open, and it is refused like an apply when the clause changed (google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused).

```rule
id: google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.undo-suggestion.x.ana-undoes-fallback-1]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:review/labels.ts "Without tracking writes the wording straight in, and offers no Undo once applied."
  - pm:answers.md "yes, as the Word pane"
  - pm:answers.md "as the Word pane: Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run, the card's buttons are off while an apply or an undo runs, and a refusal for read-only access is said on the card"
```

#### google-docs-add-on.undo-suggestion.r.after-an-accept · Undo is hidden once the suggestion was accepted
**If** the suggestion the sidebar wrote was already accepted in the Google Doc, **then the system shall** hide Undo on that card and say the suggestion was accepted.

```rule
id: google-docs-add-on.undo-suggestion.r.after-an-accept
ears: unwanted
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.undo-suggestion.x.undo-after-raj-accepted, google-docs-add-on.undo-suggestion.x.ana-undoes-fallback-1]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - pm:answers.md "hide Undo once the suggestion is accepted, and say it was accepted"
```

## 3. Examples

```example
id: google-docs-add-on.undo-suggestion.x.ana-undoes-fallback-1
rules: [google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back, google-docs-add-on.undo-suggestion.r.after-an-accept]
case: n/a: the main path, not a case
states: []
given:
  - Ana applied Fallback 1 to the Northwind NDA's Liability clause as a suggestion with a comment, and nobody has accepted it
when: Ana presses Undo on the Liability card
then:
  - the suggestion and its comment are gone from the Google Doc, and the clause reads as before
  - read back: opening the NDA again shows no suggestion and no comment on the Liability clause
proof: none
```

```example
id: google-docs-add-on.undo-suggestion.x.undo-after-raj-accepted
rules: [google-docs-add-on.undo-suggestion.r.after-an-accept]
case: outside
states: []
given:
  - Ana applied Fallback 1 to the Liability clause as a suggestion, and Raj accepted it in Google Docs
when: Ana looks at the Liability card
then:
  - the Liability card shows no Undo and says the suggestion was accepted
  - read back: the Liability clause in the NDA still reads Fallback 1's wording
proof: none
```

## 4. Ripple
None: an undo changes the Google Doc and stores no link of this book.

## 5. People part way through
None: an undo puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.undo-suggestion.k.same-time | same-time | google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused |
| google-docs-add-on.undo-suggestion.k.copy | copy | n/a: an undo is never copied; the add-on has no copy control |
| google-docs-add-on.undo-suggestion.k.outside | outside | google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back |
| google-docs-add-on.undo-suggestion.k.who-may | who-may | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.undo-suggestion.k.time | time | google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back |
| google-docs-add-on.undo-suggestion.k.empty-input | empty-input | n/a: Undo takes no input; it acts on the card's own apply |
| google-docs-add-on.undo-suggestion.k.deleted-link | deleted-link | google-docs-add-on.undo-suggestion.x.undo-after-raj-accepted |
| google-docs-add-on.undo-suggestion.k.server-check | server-check | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.undo-suggestion.k.input-while-busy | input-while-busy | google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused |
| google-docs-add-on.undo-suggestion.k.outside-value | outside-value | n/a: an undo sends no new value; it takes out what the apply wrote |
| google-docs-add-on.undo-suggestion.k.outside-must-not-hold | outside-must-not-hold | google-docs-add-on.undo-suggestion.r.after-an-accept |

## 7. Screen text that must match
None: nothing is built; Undo's words are the Word pane's (google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does).

## 8. Open questions

```question
id: q.google-docs-add-on-undo-suggestion-same-as-word
blocks: [google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back]
ask: Does Undo in the Google Docs sidebar work as in the Word pane: it takes back only the sidebar's own apply, the suggestion and its comment, it is offered after Apply as tracked change and Apply with comment and not after Apply without tracking, and it lasts while the sidebar is open?
options: [yes, as the Word pane; Undo is also offered after Apply without tracking, putting the old words back from the sidebar's own copy]
recommended: yes, as the Word pane
default_if_no_answer: yes, as the Word pane
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "yes, as the Word pane"
```

```question
id: q.google-docs-add-on-undo-suggestion-after-an-accept
blocks: [google-docs-add-on.undo-suggestion.r.after-an-accept]
ask: Once someone accepted the sidebar's suggestion in Google Docs, Undo can only put the old words back from the sidebar's own copy of the clause, because Google gives no OOXML. Formatting and anything typed into the clause since may be lost, which is less exact than Word. Accept that, or hide Undo once the suggestion is accepted?
options: [hide Undo once the suggestion is accepted, and say it was accepted; keep Undo after an accept, putting the old words back from the sidebar's copy as a new suggestion, with a line that formatting may not come back]
recommended: hide Undo once the suggestion is accepted, and say it was accepted
default_if_no_answer: hide Undo once the suggestion is accepted, and say it was accepted
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "hide Undo once the suggestion is accepted, and say it was accepted"
```
