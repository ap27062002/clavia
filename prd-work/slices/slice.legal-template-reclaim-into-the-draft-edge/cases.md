---
id: cases.legal-template-reclaim-into-the-draft-edge
kind: cases
slice: slice.legal-template-reclaim-into-the-draft-edge
change: chg.2026-11-30.legal-template-reclaim-into-the-draft-edge
status: draft
---

# Cases: slice.legal-template-reclaim-into-the-draft-edge

## 1. What changes
When a session comes back, names typed in brackets become placeholders and fields, Word comments become threads, and a file that cannot be read keeps the session open.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.reclaim-into-the-draft | legal-template | update | its edge rules | yes |
| legal-template-comment.add | legal-template-comment | create | Word comments | yes |
| legal-template-field.add | legal-template-field | create | names typed in brackets | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft~legal-template-field.l.template | ripple | legal-template-field | a field emptied in Word stays | keep | stays as not in the document yet | none | two-way | fe:clavia/templates/api/word.ts "f = { key, name, example: '' }" |

## 4. Part-way rows
None: a file that cannot be read keeps the session open for the next try (t.05)

## 5. Step kind rows
None: no step kinds

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft~legal-template-comment.history | history | Activity | silent | copy | decided in the build: "commented" by the comment's author; waits on o.01 | none | two-way | fe:clavia/templates/api/word.ts "for (const c of threads) logActivity(id, 'commented', { who: c.authorId, at, threadId: c.id })" |

## 7. Other rows
None: none

## 8. Grid by case
Every case the brief names, answered by a book row or n/a.

| case | answered by |
|---|---|
| happy path | legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word, legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read |
| not allowed | n/a: no person calls it |
| not found | legal-template.reclaim-into-the-draft.k.deleted-link |
| bad / empty input | an empty Word comment is dropped (word.ts filters c.text.trim()) |
| too many | n/a: names are capped at 60 characters between brackets |
| two at once | n/a: see the main slice |
| half-done step | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read (unreadable keeps it open) |
| linked thing gone | a comment on a paragraph Word removed comes back with no quote |
| part way | session kept open on a failed read |
| history | "commented" per Word comment (decided in the build) |
| screen states | toast names new fields; Fields lists a new field with an empty example |

## 9. Questions
None: no new questions; the open ones are in questions.md.
