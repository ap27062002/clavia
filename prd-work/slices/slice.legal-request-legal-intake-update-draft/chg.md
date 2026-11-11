---
id: chg.2026-11-05.a-draft-declares-its-fields
kind: change
title: A Submit with AI draft declares the fields it writes, so it can be edited later
slice: slice.legal-request-legal-intake-update-draft
status: done
---

# A Submit with AI draft declares the fields it writes

## 1. Why
Apoorva Ankit answered on LB-338 on 2026-11-05: pm:answers.md "Add both fields to the legal_request record".

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.f.no-deal | added | part-4-requests/legal-request/00-about.md | the no-deal mark is a declared field |
| legal-request.f.draft-files | added | part-4-requests/legal-request/00-about.md | the files noted in the chat are a declared field |
| legal-request.f.held-files | added | part-4-requests/legal-request/00-about.md | a second file waiting for an answer is a declared field |
| legal-request.legal-intake-update-draft | changed | part-4-requests/legal-request/legal-intake-update-draft.md | every column the run writes is declared, so a later edit saves |

## 3. New and changed rows in full

```change
id: chg.2026-11-05.a-draft-declares-its-fields
why: the PM's LB-338 answer declares the fields a draft writes
decisions: [dec.2026-11-05.a-draft-declares-no-deal-and-draft-files, dec.2026-11-05.a-draft-declares-held-files]
added: [legal-request.f.no-deal, legal-request.f.draft-files, legal-request.f.held-files]
changed: [legal-request.legal-intake-update-draft]
removed: []
```
