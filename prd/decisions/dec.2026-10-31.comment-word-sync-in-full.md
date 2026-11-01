---
id: dec.2026-10-31.comment-word-sync-in-full
kind: decision
title: Comments sync with Word and Google Docs, both directions, both editors
status: agreed
---

# Comments sync with Word and Google Docs, both directions, both editors

## 1. Question
LB-162 shipped a real comment thread on a document's version, but it is Clavia's own thread only:
nothing in it reads or writes an actual Word or Google file. The PM asked for the comments
feature to fetch, for a version, the comments already in the Word file for that version, and to
send a comment made in Clavia back onto that version in Word
([q.legal-comment-word-sync-scope](../part-4-requests/legal-comment/00-about.md)). A fuller
two-way sync had already been sketched once, in the 2026-10-30 Intake spec's section 9.9, as
requirement WD-3, alongside WD-1 and WD-2 (SharePoint Word and Google Docs editing). How far does
the sync go: the full two-way, one editor first, a fetch-only slice, or held until Open in Word
itself exists?

## 2. Choice

```decision
id: dec.2026-10-31.comment-word-sync-in-full
question: How far does the comments feature's Word/Google sync go: WD-3 in full and both editors, fetch-only, one editor first, or held until Open in Word (WD-1/WD-2) exists?
options: [WD-3 in full: both directions, both editors, as the 2026-10-30 spec's section 9.9 lays it out; fetch only — Word/Google comments show in Clavia's panel, tagged where they came from, with nothing sent back; one editor only for now, both directions, with the other editor's sync a later slice; hold this open until Open in Word itself is built]
chosen: WD-3 in full: both directions, both editors, as the 2026-10-30 spec's section 9.9 lays it out
reason: pm:answers.md:99 "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out". The same answer carries WD-1 and WD-2 in with it — pm:answers.md:99 "because two-way comment sync has nothing to sync with until a document can actually be opened and edited in one of the two; Open in Word stays a stub otherwise"
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-31
answers: [q.legal-comment-word-sync-scope]
changes: []
may_change_if: the SharePoint or Google connector work (WD-1/WD-2) turns out to need its own scope call first, in which case comment sync is re-sequenced behind it rather than re-decided
```

## 3. Why

**What this settles, and what it does not.** This closes the depth question the book asked: the
comments feature is not a narrower fetch-only slice, not one editor first, and not held back
behind Open in Word as a separate later call — it is WD-3 in full, and that pulls WD-1 and WD-2 in
as its precondition, because a comment cannot sync with an editor nothing can open a file in.
It does **not** write a single rule of the sync itself. The 2026-10-30 spec's section 9.9 sketches
seven sync rows and six edge cases, sized at roughly two new things, four actions and two kinds of
value in [prd-work/notes/spec-vs-book-2026-10-30.md](../../prd-work/notes/spec-vs-book-2026-10-30.md)
(row 3.9) — none of it is a book row yet, and none of it is written by this decision. That is a
pass of its own, the same way the seven `legal-document` action pages were left owed when
[dec.2026-10-30.intake-documents-back-in](dec.2026-10-30.intake-documents-back-in.md) brought
documents back into scope without writing them.

**What changes on the page today.** Only
[q.legal-comment-word-sync-scope](../part-4-requests/legal-comment/00-about.md) moves from `open`
to `answered`, quoting this decision. No thing, action or rule row is added or changed by this
pass; `changes: []` above is deliberate, not an omission.

**What is owed next, and is not done here.** Before the sync itself can be written as rules
rather than a sketch, the book needs: the two things (an external editor file per document, an
external comment thread or its equivalent fields on `legal_comment`); the four actions (open in an
editor, reclaim the result as a version, sync a comment, reconnect after a token expires); the two
kinds of value (which editor, and a comment's origin — internal, in Word, in Google, or External);
and the roughly 25 rules the spec's seven sync rows and six edge cases imply. Each one-way door
inside that set — chiefly how an externally-made comment's visibility interacts with
[legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned](../part-4-requests/legal-comment/00-about.md),
and whether a synced comment is a new `legal_comment` row or a widened one — still needs its own
question to the PM. This decision answers the scope question only; it does not pre-empt those.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
