---
id: dec.2026-11-05.a-draft-declares-no-deal-and-draft-files
kind: decision
title: A request declares noDeal and draftFiles, so a draft from Submit with AI can be edited later
status: agreed
---

# A request declares noDeal and draftFiles, so a draft from Submit with AI can be edited later

## 1. Question
`Legal Intake | Update Draft` writes `noDeal` and `draftFiles` onto a `legal_request` row with the shape
check switched off. Neither was declared on the record, so any edit that validated the row was
refused: changing the title of a Submit with AI draft failed with HTTP 500, "Validating entity
legal_request with validationResult add additionalProperties draftFiles" (LB-338). Adding fields to a
stored record changes the stored data shape, so the PM was asked.

## 2. Choice

```decision
id: dec.2026-11-05.a-draft-declares-no-deal-and-draft-files
question: Two fields a draft writes are not declared on legal_request, so a later edit of the draft is refused. What should change?
options: [add both fields to the legal_request record: noDeal and draftFiles are declared | stop writing both fields from Update Draft]
chosen: add both fields to the legal_request record: noDeal and draftFiles are declared
reason: Apoorva Ankit answered on LB-338 on 2026-11-05 — pm:answers.md "Add both fields to the legal_request record (recommended: the app reads noDeal, and Create Request reads draftFiles)". Both fields are read, so stopping the writes would lose what the chat learned.
door: one-way
decided_by: Apoorva Ankit, answering on LB-338 on 2026-11-05
date: 2026-11-05
answers: [q.legal-request-draft-undeclared-fields]
changes: [legal-request.f.no-deal, legal-request.f.draft-files]
may_change_if: Update Draft stops writing either field, or a file entry needs a key the declaration does not allow
```

## 3. Why
**What was done on orbit UAT, 2026-11-05.** `legal_request` v4 declares (the export is v5, which then added `heldFiles`) `noDeal` as a boolean and
`draftFiles` as a list of objects with `name`, `source`, `sourceType`, `fileType` and `mimeType`, more
keys allowed (`be:entities/ENTITY_TYPE/legal_request_29.json "Draft files"`). The 98 rows that already
held these keys all fit. The same title edit that was refused before now saves. The finding
`f.a-draft-writes-two-columns-the-record-does-not-declare` is closed by this, not yet verified on the
deployed app.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
