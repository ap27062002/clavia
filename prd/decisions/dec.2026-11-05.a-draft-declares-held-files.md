---
id: dec.2026-11-05.a-draft-declares-held-files
kind: decision
title: A draft request also declares its held files
status: agreed
---

# A draft request also declares its held files

## 1. Question
On LB-338 the PM said the record gains `noDeal` and `draftFiles`, so Submit with AI drafts stay editable. While building that, one more undeclared key turned up in what Update Draft saves: `heldFiles`, a waiting list for a second file until the person tells Clavia what it is. A draft with something on that list still failed any later edit.

## 2. Choice

```decision
id: dec.2026-11-05.a-draft-declares-held-files
question: Declare heldFiles on legal_request too, or ask the PM first?
options: [declare it, the same way as the two fields the PM named | ship the two named fields and ask the PM about heldFiles]
chosen: declare it, the same way as the two fields the PM named
reason: Vinay Khatri chose it on 2026-11-05 while building LB-338, following the PM's answer that a draft's fields are declared so it can be edited (pm:answers.md "Add both fields to the legal_request record"). It changes no stored value; all 9 rows that hold it fit.
door: one-way
decided_by: Vinay Khatri, building LB-338 on 2026-11-05
date: 2026-11-05
answers: []
changes: [legal-request.f.held-files]
may_change_if: the PM rules that held files must not be kept on the request record
```

## 3. Why
**Done on orbit UAT, 2026-11-05.** Before: a title-only edit of a QA draft holding a file was refused with HTTP 500 "Validating entity legal_request with validationResult add additionalProperties heldFiles". `legal_request` version 5 declares `heldFiles` as a list of objects with string name, source, sourceType, fileType and turn (more keys allowed, so the numeric `at` is kept). After: the same edit saves.
