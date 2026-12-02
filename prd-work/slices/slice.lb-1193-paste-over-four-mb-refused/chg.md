---
id: chg.2026-11-29.lb-1193-paste-over-the-limit
kind: change
title: A paste or a drop that would take the document over 4 MB is refused before it lands
slice: slice.lb-1193-paste-over-four-mb-refused
status: open
---

# A paste or a drop that would take the document over 4 MB is refused before it lands

## 1. Why
LB-1193, from the automated QA run of 2026-11-29 (case
qa.flow.every-version-editable.over-four-mb-on-an-older-version): a block of test text pasted into a
version took its editable doc past 4 MB and was saved. Engineering decided the behaviour (Harshal
Kotti, 2026-11-29) and no PM answer is needed: the editor refuses to add copied text that would take
the document over 4 MB, keeps the document as it was, and shows "That paste would take the document
over the 4 MB limit, so nothing was added." The book already said what a refused save does
(legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost) but nothing about a paste or a
drop refused before it lands, so this slice adds that rule and its screen text. It is a code error
(d.01): the book is right, the code follows it. The build is
slice.lb-1193-paste-over-four-mb-refused.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | changed | part-4-requests/legal-document/edit-in-place.md | target text kept; the code must follow it: a paste or a drop that would pass 4 MB adds nothing and says so; why: d.01, t.04, t.06, rule-differs:legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused.lb-1193 |
| legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | changed | part-4-requests/legal-document/edit-in-place.md | target text kept; the code must follow it: a save refused for another reason still stops typing and loses the words typed since the last save; why: t.03, rule-differs:legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost.lb-1193 |
| legal-document.edit-in-place.t.paste-over-limit | changed | part-4-requests/legal-document/edit-in-place.md | target text kept; the code must draw the sentence the ticket names; why: t.04 |
| legal-document.edit-in-place.x.a-paste-over-the-limit-is-refused | changed | part-4-requests/legal-document/edit-in-place.md | target text kept; the example the new vitest drives; why: t.04, t.06 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1193-paste-over-the-limit
why: LB-1193, a paste or a drop that would take the live doc over 4 MB is refused before it lands, and the page says so
decisions: [dec.2026-11-29.a-paste-over-the-limit-is-refused]
added: []
changed: [legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused, legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost, legal-document.edit-in-place.t.paste-over-limit, legal-document.edit-in-place.x.a-paste-over-the-limit-is-refused]
removed: []
```

### part-4-requests/legal-document/edit-in-place.md, 2. Rules

#### legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused · A paste or a drop that would take the document over the 4 MB limit is refused before it lands
**If** a paste or a drop would take the live doc over the 4 MB limit, **then the system shall** add nothing, leave the document exactly as it was, and say "That paste would take the document over the 4 MB limit, so nothing was added.", with no Try again, and the page **shall** keep taking typing.

#### legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost · Words a save can never take are lost, and the page says so
**If** a save is refused because the document is over the 4 MB limit, or because the document was deleted while it was being edited, **then the system shall** stop taking typing on the page and say, with no Try again, "The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost." or "This document was deleted while you were editing, so the words typed since the last save are lost."; the words typed since the last save are not kept.

### part-4-requests/legal-document/edit-in-place.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.edit-in-place.t.paste-over-limit | screen.request-page.live-doc | "That paste would take the document over the 4 MB limit, so nothing was added." | the paste or drop adds nothing and the document is left exactly as it was; the page keeps taking typing | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | yes |

### part-4-requests/legal-document/edit-in-place.md, 3. Examples

```example
id: legal-document.edit-in-place.x.a-paste-over-the-limit-is-refused
rules: [legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused]
case: too-many
states: [legal-document.s.live]
given:
  - Ana is typing into the Northwind NDA on the request page, and the document is just under the 4 MB limit
when: Ana pastes a long clause from another document, and the words she pastes would take it over the limit
then:
  - nothing is added: the document reads exactly as it did before the paste
  - the page says "That paste would take the document over the 4 MB limit, so nothing was added." with no Try again
  - the page keeps taking typing, and Ana's next save writes her words as usual
  - read back: the document pane shows the same words as before the paste
proof: none
```
