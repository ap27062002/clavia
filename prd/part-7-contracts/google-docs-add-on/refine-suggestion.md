---
id: google-docs-add-on.refine-suggestion
kind: action
thing: google-docs-add-on
verb: domain
title: Ask Clavia for other wording on a card in the Google Docs sidebar (Edit with AI)
feature: feat.contract-review-in-editor.scope.google-docs-edit-with-ai
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.google-docs-sidebar.edit-with-ai]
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

# Ask Clavia for other wording on a card in the Google Docs sidebar (Edit with AI)

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-refine-suggestion.md](../../answers/google-docs-add-on-refine-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). In the Google Docs sidebar, Edit with AI lets a person tell Clavia
how a card's wording should read instead. Clavia's answer replaces the wording on that card only; the
Google Doc changes only when the person then applies it (google-docs-add-on.apply-suggestion). The Word pane
does it through `Chargepoint || Refine With AI`
(fe:data/wordPlaybooks.ts "Chargepoint || Refine With AI"), which the sidebar would reuse.

## 2. Rules

#### google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card · Edit with AI rewrites the card's wording and writes nothing into the document
**When** someone allowed to apply sends Edit with AI from a sidebar card with their own words, **the system shall** send the clause and those words to the Word pane's refine automation, which reads the playbook's published version when it is called, and put Clavia's reworded position on that card alone, for as long as the sidebar is open, leaving the Google Doc as it was until the person applies; Send stays off while the words are blank.

```rule
id: google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card
ears: event
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [google-docs-add-on.refine-suggestion.x.ana-asks-for-a-shorter-cap, google-docs-add-on.refine-suggestion.x.clavia-gives-nothing-back, google-docs-add-on.refine-suggestion.x.a-blank-instruction]
proofs: []
sources:
  - pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived"
  - fe:data/wordPlaybooks.ts "Chargepoint || Refine With AI"
  - pm:answers.md "yes, as the Word pane"
```

## 3. Examples

```example
id: google-docs-add-on.refine-suggestion.x.ana-asks-for-a-shorter-cap
rules: [google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card]
case: n/a: the main path, not a case
states: []
given:
  - Ana ran the Mutual NDA playbook in the sidebar beside the Northwind NDA; the Liability card shows Fallback 1
when: Ana presses Edit with AI, types "make the cap twelve months of fees" and sends it
then:
  - the card shows Clavia's new Fallback 1 wording, and the Google Doc is unchanged
  - read back: the NDA in Google Docs still reads the Liability clause's old words until Ana applies
proof: none
```

```example
id: google-docs-add-on.refine-suggestion.x.clavia-gives-nothing-back
rules: [google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card]
case: call-fails
states: []
given:
  - the same card
when: Ana sends Edit with AI and Clavia gives back no wording
then:
  - the card keeps Fallback 1's wording and says Edit with AI did not work
proof: none
```

```example
id: google-docs-add-on.refine-suggestion.x.a-blank-instruction
rules: [google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card]
case: empty-input
states: []
given:
  - Ana opened Edit with AI on the Liability card
when: Ana types only spaces
then:
  - Send stays off, and the card keeps Fallback 1's wording
proof: none
```

## 4. Ripple
None: Edit with AI changes only the card in the sidebar; it writes no stored link.

## 5. People part way through
None: Edit with AI puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.refine-suggestion.k.same-time | same-time | n/a: the new wording lives on this person's card only; another person's Edit with AI is on their own card |
| google-docs-add-on.refine-suggestion.k.copy | copy | n/a: nothing is copied |
| google-docs-add-on.refine-suggestion.k.outside | outside | n/a: the call goes to the platform's own refine automation, and nothing is written to Google |
| google-docs-add-on.refine-suggestion.k.who-may | who-may | google-docs-add-on.r.who-may-use-the-sidebar |
| google-docs-add-on.refine-suggestion.k.time | time | google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card |
| google-docs-add-on.refine-suggestion.k.empty-input | empty-input | google-docs-add-on.refine-suggestion.x.a-blank-instruction |
| google-docs-add-on.refine-suggestion.k.deleted-link | deleted-link | google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card |
| google-docs-add-on.refine-suggestion.k.read-cap | read-cap | n/a: it reads one clause of one playbook |
| google-docs-add-on.refine-suggestion.k.server-check | server-check | google-docs-add-on.r.who-may-use-the-sidebar |

## 7. Screen text that must match
None: nothing is built; Edit with AI's words are the Word pane's (google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does).

## 8. Open questions

```question
id: q.google-docs-add-on-refine-suggestion-same-as-word
blocks: [google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card]
ask: Does Edit with AI in the Google Docs sidebar work as in the Word pane: it sends the clause and what the person typed to the same refine automation, which reads the playbook's published version when it is called (fe:data/wordPlaybooks.ts "Edit with AI reads its published version by it."), so a playbook archived or republished since the run reaches it as Word's does; Send stays off while the instruction is blank; it shows the new wording on the card only, lasts while the sidebar is open, and writes nothing into the document until the person applies?
options: [yes, as the Word pane; the new wording is applied as a suggestion straight away]
recommended: yes, as the Word pane
default_if_no_answer: yes, as the Word pane
door: two-way
level: main
who: [product]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-26 - pm:answers.md "yes, as the Word pane"
```
