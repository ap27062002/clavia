---
id: cases.legal-template-edit-with-chat-change-wording-and-fields
kind: cases
slice: slice.legal-template-edit-with-chat-change-wording-and-fields
change: chg.2026-11-30.legal-template-edit-with-chat-change-wording-and-fields
status: draft
---

# Cases: slice.legal-template-edit-with-chat-change-wording-and-fields

## 1. What changes
Asking Clavia changes a template's wording, fields or name. No book rows change; this file lists the grid rows the built code touches and the book rule that answers each.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.edit-with-chat-change-wording-and-fields | legal-template | domain | its rules are built in this slice | yes |

## 3. Grid rows
Each case the brief names, answered by a book rule id or n/a with a reason.

| case | what | answered by |
|---|---|---|
| happy path | each of the ten asks | the ten rules of the page |
| not allowed | not may-change | legal-template.start-editing-with-chat.r.who-may-send |
| not allowed | rename a Published template to a taken name | legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template |
| not found | a section or field the template lacks | legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field / legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |
| bad / empty input | - | legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |
| too many | several changes in one message | legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes |
| two at once | someone types in the same paragraph | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| half-done step | one of several changes refused | legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes (the others still made) |
| ripple | a field used only in a removed section | legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section (legal-template-field.delete) |
| part way | documents already drafted | n/a: the draft is not in use until Publish |
| history | version and activity | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft |
| screen states | reply words per ask | the .t rows of the page |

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
