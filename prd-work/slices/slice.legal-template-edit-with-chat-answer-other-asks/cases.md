---
id: cases.legal-template-edit-with-chat-answer-other-asks
kind: cases
slice: slice.legal-template-edit-with-chat-answer-other-asks
change: chg.2026-11-30.legal-template-edit-with-chat-answer-other-asks
status: draft
---

# Cases: slice.legal-template-edit-with-chat-answer-other-asks

## 1. What changes
Clavia answers questions, undo and unclear asks in a template's chat. No book rows change; this file lists the grid rows the built code touches and the book rule that answers each.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.edit-with-chat-answer-other-asks | legal-template | domain | its rules are built in this slice | yes |

## 3. Grid rows
Each case the brief names, answered by a book rule id or n/a with a reason.

| case | what | answered by |
|---|---|---|
| happy path | each of the ten asks | the ten rules of the page |
| not allowed | publish, share, owner, status, archive, delete | legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does |
| not found | a place the template lacks | legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field |
| bad input | unreadable or wrong-type file | legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording (PM note: says so, changes nothing) |
| empty input | nothing to undo | legal-template.edit-with-chat-answer-other-asks.r.ask-undo ("There is nothing of mine to put back.") |
| too many | several files on one message | legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording (PM note: first read, reply says so) |
| two at once | someone changed the part since Clavia's change | legal-template.edit-with-chat-answer-other-asks.r.ask-undo |
| half-done step | one of several changes refused | legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes |
| linked thing gone | template deleted | see slice.legal-template-start-editing-with-chat-edge |
| part way | - | n/a: the draft is not in use until Publish |
| history | version on each change; none on a question or refusal | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft |
| screen states | question card, suggestions, no Saved line on a question | legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template; legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |

## 4. Part-way rows
See the "part way" rows in section 3; no row needs a person's answer.

## 5. Step kind rows
None: no new step kind.

## 6. History rows
See the "history" rows in section 3.

## 7. Other rows
None: no other rows.

## 8. Questions
See questions.md.
