---
id: dec.2026-11-01.download-asset-retention-is-the-developers-call
kind: decision
title: How long a Download's per-person e_asset is kept is the developers' call
status: agreed
---

# How long a Download's per-person e_asset is kept is the developers' call

## 1. Question
legal-document.download.r.a-word-copy-made-for-the-person-who-pressed says the copy is "stored
nowhere" — not referenced on the document's own record. A 2026-11-01 Claude Code audit (reported
by Vinay Khatri) found that every `write` op nonetheless makes a new per-person `e_asset` platform
file underneath, and nothing ever deletes it. How long should these be kept?

## 2. Choice

```decision
id: dec.2026-11-01.download-asset-retention-is-the-developers-call
question: How long should the per-person e_asset files a Download write makes be kept?
options: [a short retention window, then swept; kept forever, same as everything else this book keeps for good; deleted right after the download link has been opened, or expires shortly after; leave it for devs]
chosen: leave it for devs
reason: pm:answers.md:178 "leave it for devs"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-document-download-asset-retention]
changes: [q.legal-document-download-asset-retention]
may_change_if: the accumulated e_asset count or storage cost becomes a problem worth a number, at which point a figure is asked for directly
```

## 3. Why

**Left for whoever owns storage cost and the platform's own asset lifecycle**, the same way
`q.legal-document-open-in-editor-folder-made-then-file-fails` left a two-step write's own cleanup
to whoever reads the real behaviour. `legal-document.download.r.a-word-copy-made-for-the-person-who-pressed`
is unchanged: the product-level claim that nothing is "stored" in the sense a person can reach
stands; what the platform does with the underlying file afterward is this gap, left open rather
than guessed at.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
