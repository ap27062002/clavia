---
id: chg.2026-11-12.apply-suggestion-late-comment
kind: change
title: A comment added to a card already applied lands on the new words
slice: slice.apply-suggestion-late-comment
status: open
skill_version: git:24bf3033 files:c680f140
---

# A comment added to a card already applied lands on the new words

## 1. Why
LB-607: Nishtha Sharma found on 2026-11-12 that Add comment on a card already applied wrote nothing after a big change of wording. The rule is in the book; the code follows it with PR #530.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.the-comment-is-a-thread | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: rule-differs:legal-document.apply-suggestion.r.the-comment-is-a-thread.late-comment-not-added, t.03, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.apply-suggestion-late-comment
why: a comment on a card already applied follows legal-document.apply-suggestion.r.the-comment-is-a-thread
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.the-comment-is-a-thread]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.the-comment-is-a-thread · The comment of Apply with comment is a comment thread on the new words
**When** a person applies with a comment, **the system shall** start a comment thread with their comment on the new words, in the document's Comments tab, the same as any comment a legal person starts there and read by the same people; Apply with comment **shall** be off until words are typed; **if** the comment cannot be saved after the words are in, the words **shall** stay and the card **shall** say the comment was not added.
