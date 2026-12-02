---
id: hard-parts.slice.legal-template-start-editing-with-chat
kind: hard-parts
slice: slice.legal-template-start-editing-with-chat
change: chg.2026-11-30.legal-template-start-editing-with-chat
status: draft
---

# Hard parts: slice.legal-template-start-editing-with-chat

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/start-editing-with-chat.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.server-check-is-in-memory | The book wants the server to refuse a hand-made call; the build has no server. | the refusal lives in api/chat.ts, which the real automation replaces function for function | code | today.md section 4 | proof: proof.tec-someone-not-shared-gets-no-edit-with-chat on QA once the automation exists | kept |
| hp.commenter-before-a-chat | The book does not say whether a Commenter sees the button before any conversation exists. | the button is hidden until there is something to read (PM note in EditWithChatButton.tsx) | code | today.md section 4 | q.legal-template-commenter-button-before-a-chat | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.server-check-is-in-memory, hp.commenter-before-a-chat |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
