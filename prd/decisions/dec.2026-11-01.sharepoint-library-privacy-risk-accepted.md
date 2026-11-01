---
id: dec.2026-11-01.sharepoint-library-privacy-risk-accepted
kind: decision
title: The SharePoint library behind Word sync is not restricted to legal, and the file is not filtered
status: agreed
---

# The SharePoint library behind Word sync is not restricted to legal, and the file is not filtered

## 1. Question
The shared .docx that backs Word sync holds every comment thread on it, including ones legal keeps
to itself. Anyone with access to the SharePoint library can open the file and read them, and they
show under the shared service account's name rather than the real author. A 2026-11-01 Claude Code
audit (reported by Vinay Khatri) flagged this as a privacy gap. Should the library be restricted to
legal, should the file itself leave out threads a reader isn't meant to see, or is the risk
accepted as it stands?

## 2. Choice

```decision
id: dec.2026-11-01.sharepoint-library-privacy-risk-accepted
question: Should the SharePoint library behind Word sync be restricted to legal, should the file itself be filtered, or is the current risk accepted?
options: [restrict the library to legal only; filter the file itself to only the threads the opener may read, mirroring legal-document.download.r.the-copy-holds-only-threads-the-person-may-read (recommended); both; accept the risk for now]
chosen: accept the risk for now
reason: pm:answers.md:176 "accept the risk for now"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-comment-sharepoint-library-privacy]
changes: [q.legal-comment-sharepoint-library-privacy]
may_change_if: the library or the shared file is ever opened to a wider audience than it is today, at which point an unfiltered file carrying every thread under the service account's name reaches further than it does now
```

## 3. Why

**Not the recommended option, and a conscious gap left open rather than closed.** The recommended
option would have mirrored the already-decided rule for Download copies — each copy holds only the
threads its opener may read
(legal-document.download.r.the-copy-holds-only-threads-the-person-may-read). The PM's answer leaves
the live SharePoint file as it is instead: every thread, visible to the whole library, under the
service account's name.

**Nothing on this page changes.** No rule of legal-comment.sync-comment is rewritten by this
decision; it exists so the gap `f.comment-resolve-reopen-status-test-nobody`'s neighbours in
`prd-work/findings.md` are not the only record of a privacy question that was actually asked and
actually answered, rather than merely noticed and left silent.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
