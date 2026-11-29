---
id: hard-parts.slice.legal-template-start-editing-with-chat-edge
kind: hard-parts
slice: slice.legal-template-start-editing-with-chat-edge
change: chg.2026-11-30.legal-template-start-editing-with-chat-edge
status: draft
---

# Hard parts: slice.legal-template-start-editing-with-chat-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/start-editing-with-chat.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.answer-with-no-context | The book wants Clavia to answer as an ordinary chat once the template is gone; the canned engine only knows template turns. | the build refuses instead (d.01): it changes nothing, which is safe, but it does not answer | code | today.md section 4 | proof: proof.tec-a-deleted-templates-chat-takes-no-change; out of slice: the real chat agent answers with no template context | kept |
| hp.delete-during-a-reply | A delete can land while a reply is running. | in memory the change is one synchronous step; the real automation must re-read the template before it writes | code | today.md section 4 | proof: proof.tec-a-deleted-templates-chat-takes-no-change | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.answer-with-no-context, hp.delete-during-a-reply |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
