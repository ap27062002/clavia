---
id: dec.2026-11-09.the-signing-lock-covers-the-version-sent
kind: decision
title: Only the version sent for signature, or signed, is locked
status: agreed
---

# Only the version sent for signature, or signed, is locked

## 1. Question
While a document is out for signature or signed, is every version of it locked (his "8 A" of
2026-11-10, legal-document.r.the-signing-lock-covers-every-version), or only the version sent? It
decides who may change which words while signers have a document, and what is stored per version,
so it is a one-way door for a person.

## 2. Choice

```decision
id: dec.2026-11-09.the-signing-lock-covers-the-version-sent
question: When a version goes out for signature, is every version of the document locked or only the version sent?
options: [every version of the document is locked while any is out for signature or signed | only the version sent is locked, and every other version stays editable and sendable independently]
chosen: only the version sent is locked, and every other version stays editable and sendable independently
reason: pm:answers.md "only the version sent for signature or signed is locked; every other version of the document stays editable and sendable independently"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-09
answers: [q.legal-document-the-signing-lock-covers-the-version-sent]
changes: [legal-document.r.the-signing-lock-covers-the-version-sent, legal-document.f.locked, feat.every-version-editable.scope.signing, legal-document.edit-in-place.r.a-read-only-document-says-why, legal-document.apply-suggestion.r.a-read-only-document-is-refused, legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file, legal-document.edit-in-place.t.read-only]
may_change_if: the PM wants the whole document locked again while any version is out
```

## 3. Why
Apoorva Ankit answered the question put to him in as many words on 2026-11-09
(pm:request-2026-11-09-versioning-five-rulings.md "Only the version sent >> my answer include this also"),
carried into the book by #496 on 2026-11-11. A declined or voided envelope unlocks the version it
carried; a signed version stays locked for good. legal-request.r.an-envelope-out-blocks-delete-and-new-versions
is not changed by this: a new version may still not land while an envelope is out.

**Until Signing names the version it sent,** the lock still covers the whole document in practice:
the draft code for this ticket takes the lock from each version's own signing state, falling back
to the whole document when the stored lock names no version, and Signing names none yet (LB-595's
work; f.2026-11-12-a-document-lock-naming-no-version-locks-all in `prd-work/findings.md`).

Whether a Word session open on another version still refuses a send is not his ruling:
legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send is an open question.
