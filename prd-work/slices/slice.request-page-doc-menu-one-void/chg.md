---
id: chg.2026-11-16.request-page-doc-menu-one-void
kind: change
title: A document's ⋯ menu has one void, Void and Edit
slice: slice.request-page-doc-menu-one-void
status: open
skill_version: git:none files:e3b0c442
---

# A document's ⋯ menu has one void, Void and Edit

## 1. Why
Hitansh Chandra (QA) asked on LB-890 for Void and Edit only. The book changed first
(chg.2026-11-16.lb-890-void-and-edit-only); the code follows it. The fix touches
`fe:clavia/intake/RequestPage.tsx` and `fe:clavia/intake/envelopeCard.ts`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.doc-menu-void-and-edit | changed | screens/part-4-requests.md | added to the book by chg.2026-11-16.lb-890-void-and-edit-only; the code already draws it, unchanged; why: t.01, t.04 |
| screen.request-page.doc-menu-void-signature | changed | screens/part-4-requests.md | already changed in the book by chg.2026-11-16.lb-890-void-and-edit-only; the code follows it; why: rule-differs:screen.request-page.doc-menu-void-signature.gone, t.02, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.request-page-doc-menu-one-void
why: the document's menu drew Void signature request beside Void and Edit
decisions: []
added: []
changed: [screen.request-page.doc-menu-void-and-edit, screen.request-page.doc-menu-void-signature]
removed: []
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.doc-menu-void-and-edit | Void and Edit | a document's ⋯ menu on the Documents tab, after Upload a New Version, drawn only while the document is out for signature and a live envelope carries it (spec §10.5). Since LB-890 it is the menu's one void (dec.2026-11-16.void-and-edit-is-the-one-void). What it does: opens the void dialog, which needs a reason the signers are sent (legal-request.r.void-needs-a-reason-signers-see); Void calls `Legal Intake \| DocuSign` `op: "void"`, the documents unlock, it says Voided. Choose the new version with a Choose file button, and opens the file chooser for the new version | legal-document.legal-intake-signing | the assignee, or a legal admin (legal-request.r.the-assignee-and-legal-admins-send-and-manage) · actor.lawyer when assignee, actor.legal-admin | pm:answers.md "We only want - 'Void and Edit'" · fe:clavia/intake/RequestPage.tsx "label: 'Void and Edit'" · fe:clavia/intake/RequestPage.tsx "toast.success('Voided. Choose the new version'" |
| screen.request-page.doc-menu-void-signature | Void signature request, in red | **gone from the menu, and gone on purpose (LB-890).** LB-540 drew it in each document's ⋯ menu, after Download certificate, while the newest envelope carrying that document was out for signature, and it opened Void the signature request? (a reason for the signers, then `Legal Intake \| DocuSign` `op: "void"`). QA asked for one void only (dec.2026-11-16.void-and-edit-is-the-one-void): Void and Edit, higher in the same menu, is the menu's one void. The row stays as the record of a control that was | no action: gone: dec.2026-11-16.void-and-edit-is-the-one-void | actor.lawyer, actor.legal-admin | pm:request-2026-11-16-lb-890-void-and-edit-only.md "We only want - 'Void and Edit'" · pm:answers.md "We only want - 'Void and Edit'" |
