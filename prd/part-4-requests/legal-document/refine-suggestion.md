---
id: legal-document.refine-suggestion
kind: action
thing: legal-document
verb: domain
title: Ask Clavia for other wording on a playbook suggestion (Edit with AI)
feature: feat.request-doc-playbook-ask.scope.edit-with-ai
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-doc-playbook.edit-with-ai]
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

# Ask Clavia for other wording on a playbook suggestion (Edit with AI)

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-refine-suggestion.md](../../answers/legal-document-refine-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On a suggestion card in the Playbook tab of a request document's side pane, a person presses Edit with AI, says what they want changed, and Clavia rewrites the picked position's wording for that clause. The new wording shows on the card; nothing reaches the document until the person applies it (legal-document.apply-suggestion). The Word add-in does it through `Chargepoint || Refine With AI` (fe:data/wordPlaybooks.ts "Edit with AI. Data source"). The code does not do this on the request page yet. Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 that it works as the Word add-in's does, with no change (dec.2026-11-10.the-word-add-in-is-the-reference), and that only the legal side uses it (dec.2026-11-10.only-legal-runs-and-applies-playbooks).

## 2. Rules

#### legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card · Edit with AI rewrites the card's wording and writes nothing into the document
**When** a person who may apply presses Edit with AI on a card, types what they want and sends it, **the system shall** ask Clavia for new wording for that clause's picked position and show it on the card in place of the old wording, as the Word add-in does, and **shall not** write it into the document; **if** Clavia cannot answer, **then** the card **shall** keep its wording and say "Edit with AI did not work. Try again."

```rule
id: legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card
ears: complex
uses: []
cases: [empty-input]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.the-word-add-in-is-the-reference
questions: [q.legal-document-run-playbook-same-as-word]
examples: [legal-document.refine-suggestion.x.ana-asks-for-a-shorter-cap, legal-document.refine-suggestion.x.clavia-does-not-answer]
proofs: []
sources:
  - pm:request-2026-11-10-doc-playbook-ask.md "Edit with AI"
  - fe:word/review/session/useReviewSession.ts "Edit with AI did not work. Try again."
  - proto:src/review.js "el('span', null, 'Edit with AI')"
  - pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
```

#### legal-document.refine-suggestion.r.only-legal-refines · Only the legal side uses Edit with AI
**If** Edit with AI is called on a request's document by someone off the legal side, **then the system shall** refuse the call on the server, so the card gets no new wording.

```rule
id: legal-document.refine-suggestion.r.only-legal-refines
ears: unwanted
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-10.only-legal-runs-and-applies-playbooks
questions: [q.legal-document-playbook-who-may-run-and-apply]
examples: [legal-document.refine-suggestion.x.priya-cannot-refine]
proofs: []
sources:
  - pm:answers.md "the legal side only (the Legal or Admin app role), checked on the server for every call"
```

## 3. Examples

```example
id: legal-document.refine-suggestion.x.ana-asks-for-a-shorter-cap
rules: [legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana ran the NDA playbook on RQ-1750's Northwind NDA; the Liability card shows Fallback 1
when: Ana presses Edit with AI, types "make the cap twelve months of fees" and sends it
then:
  - the card shows Clavia's new Fallback 1 wording; the document is unchanged
  - read back: the document on the page still reads the Liability clause's old words until Ana applies
proof: none
```

```example
id: legal-document.refine-suggestion.x.clavia-does-not-answer
rules: [legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card]
case: empty-input
states: [legal-document.s.live]
given:
  - the same card
when: Ana sends Edit with AI and Clavia gives back no wording
then:
  - the card keeps Fallback 1's wording and says "Edit with AI did not work. Try again."
proof: none
```

```example
id: legal-document.refine-suggestion.x.priya-cannot-refine
rules: [legal-document.refine-suggestion.r.only-legal-refines]
case: who-may
states: [legal-document.s.live]
given:
  - Priya created RQ-1750 and is not legal
when: a call for Edit with AI on the Northwind NDA is made as Priya, straight to the server
then:
  - it is refused
proof: none
```

## 4. Ripple
None: Edit with AI changes only the card in the pane; it writes no stored link.

## 5. People part way through
None: Edit with AI puts nobody into a wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.refine-suggestion.k.same-time | same-time | n/a: the new wording lives on this person's card only; another person's Edit with AI is on their own card |
| legal-document.refine-suggestion.k.copy | copy | n/a: nothing is copied |
| legal-document.refine-suggestion.k.outside | outside | n/a: the call goes to the platform's own refine automation; nothing goes outside the workspace |
| legal-document.refine-suggestion.k.who-may | who-may | legal-document.refine-suggestion.r.only-legal-refines |
| legal-document.refine-suggestion.k.time | time | legal-document.run-playbook.r.the-list-lasts-for-the-pane |
| legal-document.refine-suggestion.k.empty-input | empty-input | legal-document.refine-suggestion.x.clavia-does-not-answer |
| legal-document.refine-suggestion.k.deleted-link | deleted-link | n/a: the card holds the playbook clause's wording it was made with, so a playbook changed or archived since does not stop it |
| legal-document.refine-suggestion.k.read-cap | read-cap | n/a: it reads one clause of one playbook |
| legal-document.refine-suggestion.k.server-check | server-check | legal-document.refine-suggestion.r.only-legal-refines |
| legal-document.refine-suggestion.k.outside-value | outside-value | n/a: nothing is sent outside the workspace |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.refine-suggestion.t.edit-with-ai | screen.request-doc-playbook.edit-with-ai | Edit with AI | not built on the request page; rewrites the card only, as its rule says (dec.2026-11-10.the-word-add-in-is-the-reference) | legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card | yes |

## 8. Open questions
None: the questions this page waits on are on legal-document.run-playbook.
