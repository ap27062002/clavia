---
id: chg.2026-11-15.repository-switcher-tick
kind: change
title: The switcher keeps the open document, with a tick at the end of its row
slice: slice.repository-details-switcher-tick
status: open
---

# The switcher keeps the open document, with a tick at the end of its row

## 1. Why
QA (Atlas LB-858, under LB-843 Repository QA) found the switcher lists the document already open,
where the design lists only the others; the open row carried no visible mark. The book said the
switcher lists added documents and nothing of the open one. Hitansh Chandra answered on the ticket
(pm:answers.md "Option A, just a tick mark at the end of selected document would suffice."): keep
it in the list, with a tick at the end of its row. The book is fixed first (t.01, d.01). The
chevron after the name was already added by PR #653. The fix touches app/src only; the prototype
already draws the tick. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.what-the-switcher-lists | changed | part-6-vault/legal-repository-document/00-about.md | the open document stays in the list, with a tick at the end of its row; why: rule-differs:legal-repository-document.r.what-the-switcher-lists.open-document-tick, t.01, d.01 |
| legal-repository-document.x.the-open-document-is-ticked | changed | part-6-vault/legal-repository-document/00-about.md | an example of the ticked row; why: t.01 |
| q.legal-repository-document-switcher-keeps-the-open-document | changed | part-6-vault/legal-repository-document/00-about.md | the PM's answered question (LB-858); why: request |
| screen.repository-details.switcher-item | changed | screens/part-6-vault.md | the open document's row ends in a tick; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-switcher-tick
why: the switcher keeps the open document and ticks it at the end of its row, as the PM answered on LB-858
bug: bug.repository-switcher-open-unmarked
decisions: []
added: []
changed: [legal-repository-document.r.what-the-switcher-lists, screen.repository-details.switcher-item, legal-repository-document.x.the-open-document-is-ticked, q.legal-repository-document-switcher-keeps-the-open-document]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.what-the-switcher-lists · The switcher lists added documents, 25 at a time
**The system shall** list in the switcher only added documents, never In process ones, the open document among them with a tick at the end of its row, read 25 at a time as it scrolls, with its search run on the server.

### screens/part-6-vault.md

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-details.switcher-item | a document's name, then its counterparty · type; the open document's row ends in a tick | ours: the switcher's list | no action: opens that document's details page in place | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one opens that document's details page in place." · pm:answers.md "just a tick mark at the end of selected document would suffice" |
