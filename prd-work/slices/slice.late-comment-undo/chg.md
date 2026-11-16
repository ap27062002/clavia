---
id: chg.2026-11-16.late-comment-undo
kind: change
title: A late comment on an applied card no longer makes Undo refuse, and Undo takes every comment back (late-comment-undo)
slice: slice.late-comment-undo
status: open
skill_version: git:746d10f0 files:882d9a07
---

# A late comment on an applied card no longer makes Undo refuse, and Undo takes every comment back

## 1. Why
QA (real Word on the web, 16 Nov 2026, v113, NDA copy C, clause 2.1, found by the Addin test
session for Sujal): Apply with comment, then Add comment on the applied card, then Undo was
refused as "changed since", though no word of the clause had changed. Behind it, Undo removed only
the latest comment. Both rules already say what the code must do — this is a **code** bug, not a
book bug: the Word add-in's B1.11 changed-since guard (slice.b1-11-a-changed-clause-is-refused,
PR #721) took Word's own comment-anchor control character as a changed word, and the apply record
kept only the most recent comment's text. No book row's text changes; the row below keeps its
text exactly as the book already has it, so decide-cases and plan-tasks can point at the fixed code
against the same unchanged rule. `legal-document.undo-suggestion.r.undo-takes-the-apply-back`
("the words and their comment, whichever it wrote") is not listed as changed here: its own text
already fully covers the comment-retention gap (d.02 below), so the code now simply follows it; it
is a `reads` row in today.md, not `changes`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the Word add-in's changed-since guard must leave Word's own comment-anchor control characters out of the compare, so a later comment is never read as a changed word; why: d.01, d.02, rule-differs:legal-document.undo-suggestion.r.a-changed-clause-is-not-undone.comment-anchor-read-as-a-changed-word, rule-differs:legal-document.undo-suggestion.r.undo-takes-the-apply-back.only-the-latest-comment-undone |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.late-comment-undo
why: QA (v113, NDA copy C), Apply with comment then Add comment then Undo was wrongly refused as changed-since, and Undo took back only the latest comment; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.undo-suggestion.r.a-changed-clause-is-not-undone]
removed: []
```

### part-4-requests/legal-document/undo-suggestion.md, 2. Rules

#### legal-document.undo-suggestion.r.a-changed-clause-is-not-undone · Words changed since the apply are not overwritten by Undo
**If** the applied words changed after the apply (someone typed in them, or accepted or rejected the tracked change), **then the system shall** refuse the undo with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run.
