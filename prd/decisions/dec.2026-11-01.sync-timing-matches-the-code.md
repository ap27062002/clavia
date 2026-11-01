---
id: dec.2026-11-01.sync-timing-matches-the-code
kind: decision
title: Word comment sync follows the code's own timing, not a fixed "within a minute"
status: agreed
---

# Word comment sync follows the code's own timing, not a fixed "within a minute"

## 1. Question
legal-comment.sync-comment's rules, written before any of it was built, said a change reaches the
other side "within a minute," both directions. A 2026-11-01 Claude Code audit (reported by Vinay
Khatri) found the live code does something else: the pull direction waits on legal-document.reclaim-as-version's
own idle window before reading native comments in, and the push direction does not go through
until Word has nothing left unsaved. Which timing should the book say?

## 2. Choice

```decision
id: dec.2026-11-01.sync-timing-matches-the-code
question: What timing does Word comment sync follow, in each direction?
options: [match the code: no "within a minute" promise — pull waits for the same 10-minute idle window reclaim already uses, and push waits while Word has unsaved changes (recommended); keep "within a minute" as the target, and treat the code's waits as a bug to close; leave it for devs]
chosen: match the code: no "within a minute" promise — pull waits for the same 10-minute idle window reclaim already uses, and push waits while Word has unsaved changes
reason: pm:answers.md:175 "match the code: no"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-comment-sync-timing-matches-the-code]
changes: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread, legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one, legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways, q.legal-comment-sync-timing-matches-the-code, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~legal-comment.l.document, legal-comment.sync-comment~legal-comment.l.request]
may_change_if: the idle window or the unsaved-changes hold themselves change in a later pass; this decision names today's shape of each, not a fixed number that stands apart from reclaim's own
```

## 3. Why

**The recommended option, and it already matches two things that were decided separately.** Pull's
10-minute idle window is not new: `q.legal-document-reclaim-idle-minutes` already settled it for
reclaiming a session as a version. This decision carries the same number into the sync rules rather
than inventing a second, different timing for the same underlying wait. Push's "no unsaved changes"
hold has no separate precedent; it is accepted here because it is already how the code behaves, and
the PM's answer did not ask for it to be rebuilt.

**What this replaces.** Every "within a minute" sentence across legal-comment.sync-comment.r.a-native-comment-becomes-a-thread,
.r.a-clavia-comment-becomes-a-native-one and .r.reply-resolve-and-delete-sync-both-ways, and their
examples, is rewritten to the real timing. Nothing about which changes sync, or what each rule
writes, changes — only when.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
