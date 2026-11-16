---
id: dec.2026-11-16.void-and-edit-is-the-one-void
kind: decision
title: A document's ⋯ menu has one void, Void and Edit; Void signature request leaves it
status: agreed
---

# A document's ⋯ menu has one void, Void and Edit; Void signature request leaves it

## 1. Question
On LB-540 the PM chose to move the old Signatures tab's actions into each document's ⋯ menu
(dec.2026-11-10.signing-moves-to-the-document-row-and-menu), Void signature request among them.
Void and Edit was already in that menu (spec §10.5). So while an envelope is out the menu shows two
voids. On LB-890 QA (Hitansh Chandra) asked for only one of them.

## 2. Choice

```decision
id: dec.2026-11-16.void-and-edit-is-the-one-void
question: While a document's envelope is out, should its ⋯ menu offer both Void and Edit and Void signature request?
options: [only Void and Edit stays; Void signature request leaves the menu | keep both]
chosen: only Void and Edit stays; Void signature request leaves the menu
reason: pm:answers.md "We only want - 'Void and Edit'"
door: two-way
decided_by: person: Hitansh Chandra (QA), 2026-11-16, Atlas LB-890; step: pm answer
date: 2026-11-16
answers: [q.legal-request-doc-menu-one-void]
changes: [screen.request-page.doc-menu-void-signature, screen.request-page.doc-menu-void-and-edit]
may_change_if: the PM wants a void without a new version back
```

## 3. Why
Hitansh Chandra filed LB-890 on 16 Nov 2026 with a screenshot of the menu showing both items and
the words "We only want - 'Void and Edit'". Only the menu item goes. The void itself
(`Legal Intake | DocuSign` `op: "void"`), its reason for the signers
(legal-request.r.void-needs-a-reason-signers-see) and Void and Edit are unchanged. The rest of
dec.2026-11-10.signing-moves-to-the-document-row-and-menu (Change signer…, Send again, Download
certificate, the chip and the warning) stands, so this decision does not replace it.

What goes with it: Void signature request was the way to void without uploading a new version.
Void and Edit voids first and then opens the file chooser, so a person who cancels the chooser has
still voided, but the menu no longer says "void only". Who may void is unchanged: Void and Edit is
for the assignee or a legal admin, as the removed item was (screen.request-page.doc-menu-void-and-edit).
It is written in `may_change_if` and in prd-work/findings/part-4-requests.md.
