---
id: dec.2026-11-01.word-author-exact-name-matching-allowed
kind: decision
title: A Word comment's author may match a Clavia member by an exact, unambiguous full name
status: agreed
---

# A Word comment's author may match a Clavia member by an exact, unambiguous full name

## 1. Question
`Legal Document | Word Comments` matches a Word comment's author to a Clavia member by the email
the file gives for them, and only when exactly one member has it; its own code comment says
matching by name "is not decided and is not done." A 2026-11-01 Claude Code audit (reported by
Vinay Khatri) asked the PM to settle it. The risk of name-matching: an outside person who shares a
member's exact full name is stored as that member, who can then edit or delete words they did not
write.

## 2. Choice

```decision
id: dec.2026-11-01.word-author-exact-name-matching-allowed
question: May a Word comment's author, with no email match, be matched by an exact full name that only one member shares?
options: [email only, as today (recommended); allow exact unique-name matching too, the same way the file's own @mention matcher already does for a different field]
chosen: allow exact unique-name matching too, the same way the file's own @mention matcher already does for a different field
reason: pm:answers.md:179 "allow exact unique-name matching too, widening matching to full name when it is unambiguous"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-comment-word-author-name-matching]
changes: [legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name]
may_change_if: a case surfaces where an exact full-name match is wrong — an outside person sharing a member's name is treated as that member — in which case this reverts to email only
```

## 3. Why

**Not the recommended option.** Email-only would have kept the narrower, safer rule the code
already has. The PM's answer widens it, on the same pattern the automation's own `@mention`
matcher already uses for a different field (a comment's mentions, not its author): one full name,
held by one member alone, is enough; two members sharing it, or nobody matching it, both land on
External the same as today.

**Not first-name matching.** The `@mention` matcher this pattern borrows from also falls back to an
unambiguous first name when no full name matches; this decision does not go that far for an
author's identity — only an exact full name, because a wrongly-matched author (not just a mention)
can edit or delete the comment.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
