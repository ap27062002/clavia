---
id: chg.2026-12-01.lb-1714-a-gone-template-refuses-a-change
kind: change
title: A write refused for a gone template turns the page into the deleted state
slice: slice.lb-1714-a-gone-template-refuses-a-change
status: open
---

# A write refused for a gone template turns the page into the deleted state

## 1. Why
Atlas LB-1714, from the QA run 2026-12-01-1051 (case
qa.flow.template-page.a-detail-change-after-the-template-is-deleted): someone deletes a template in
another tab; a person who then changes a detail on the open page sees the change quietly go back, with
no word that the template is gone. The book's rule is right and already decided
(legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends, decision
dec.2026-10-27.pm-is-the-reference; the PM's answer q.legal-template-a-gone-template-on-an-open-page),
and the page already has the state it asks for. The book text is kept; the code follows it: a write the
server refuses for a gone template re-reads the page, which answers not-found and becomes the deleted
state, and the person sees "This template has been deleted." with Back to Templates. Nothing stored,
sent or deleted changes; no new row and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | changed | part-3-templates/legal-template/delete.md | target text kept; the refusal of a write for a gone template re-reads the page, so the page shows "This template has been deleted." with the way back to the list; why: d.01, t.01, t.02 |
| legal-template.delete.x.matt-types-in-a-deleted-template | changed | part-3-templates/legal-template/delete.md | target text kept; Matt's page now reads the deleted words with the way back after the refused save, as the example's `then` says; why: d.01, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1714-a-gone-template-refuses-a-change
why: a write refused for a template another tab already deleted left the page as it was, with no word; the book text is kept and the code follows it
decisions: []
added: []
changed: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends, legal-template.delete.x.matt-types-in-a-deleted-template]
removed: []
```

### part-3-templates/legal-template/delete.md, 2. Rules

#### legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends · A gone template refuses what a page still showing it sends
**If** a change, a publish, an archive, a share, a download, a Use Template or a second delete arrives for a template that is already deleted, **then the system shall** refuse it, change nothing, and the page that sent it shall show "This template has been deleted." with the way back to the list.

### part-3-templates/legal-template/delete.md, 3. Examples

```example
id: legal-template.delete.x.matt-types-in-a-deleted-template
rules: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends]
case: deleted-link
states: []
given:
  - Matt Rivera has "DPA (EU)" open; Roger deletes it and the message goes
when: Matt types in clause 2 and the page saves
then:
  - the save is refused and no suggestion is made
  - Matt's page reads "This template has been deleted." with ‹ Back to Templates
proof: none
```
