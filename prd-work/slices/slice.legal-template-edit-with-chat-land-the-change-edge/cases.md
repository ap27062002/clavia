---
id: cases.legal-template-edit-with-chat-land-the-change-edge
kind: cases
slice: slice.legal-template-edit-with-chat-land-the-change-edge
change: chg.2026-11-30.legal-template-edit-with-chat-land-the-change-edge
status: draft
---

# Cases: slice.legal-template-edit-with-chat-land-the-change-edge

## 1. What changes
Clavia changes a template at once, even while it is open in Word. No book rows change; this file lists the grid rows the built code touches and the book rule that answers each.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change | legal-template | domain | its rules are built in this slice | yes |

## 3. Grid rows
Each case the brief names, answered by a book rule id or n/a with a reason.

| case | what | answered by |
|---|---|---|
| happy path | Editor asks a small change | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply |
| happy path | Editor asks a change of country, Change this one | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply |
| two at once | someone has it open in Word | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word |
| two at once | they change the same paragraph | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| half-done step | Word sync fails | n/a in the build: no real Word session (hp.word-session-faked) |
| not allowed / not found / empty | - | n/a: covered by slice.legal-template-start-editing-with-chat |
| part way | person in Word | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word |
| history | - | n/a: same activity row as the main slice |
| screen states | reply ending words | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply |

## 4. Part-way rows
See the "part way" rows in section 3; no row needs a person's answer.

## 5. Step kind rows
None: no new step kind.

## 6. History rows
See the "history" rows in section 3.

## 7. Other rows
None: no other rows.

## 8. Questions
None: no questions.
