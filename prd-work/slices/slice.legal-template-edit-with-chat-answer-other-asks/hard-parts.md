---
id: hard-parts.slice.legal-template-edit-with-chat-answer-other-asks
kind: hard-parts
slice: slice.legal-template-edit-with-chat-answer-other-asks
change: chg.2026-11-30.legal-template-edit-with-chat-answer-other-asks
status: draft
---

# Hard parts: slice.legal-template-edit-with-chat-answer-other-asks

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.undo-after-someone-typed | Undo must not wipe a person's later words. | compares the draft with what Clavia left and asks whose words stay | code | today.md section 4 | proof: proof.tec-undo-asks-whose-words-when-someone-typed-since | kept |
| hp.reading-the-ask | Telling a question, a change and an unrelated ask apart needs the model. | canned word patterns in editTurn(); the agent is owed | code | today.md section 4 | proof: proof.tec-a-question-about-the-template-changes-nothing | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.undo-after-someone-typed, hp.reading-the-ask |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
