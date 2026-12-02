---
id: hard-parts.slice.legal-template-start-describing-edge
kind: hard-parts
slice: slice.legal-template-start-describing-edge
change: chg.2026-11-30.legal-template-start-describing-edge
status: draft
---

# Hard parts: slice.legal-template-start-describing-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/start-describing.md` | finders/book.md (not written: done after the build) | 1 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 1 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.privacy-of-a-draft | Who sees the draft | a privacy door: the PM decided the chat's people see it (dec.2026-11-27.a-shared-chats-people-share-the-template-made-in-it); the build copies only that list | book.1 | fe:clavia/templates/api/chat.ts "Clavia shares with no one; a chat already shared starts the template shared with the same people" | proof: Ravi, who had the chat, sees the draft and the reply names him | kept |
| hp.no-screen-path | No screen hands a shared chat's people to Describe | only the redline entry runs Describe in an existing chat, and it is not on a screen | code.1 | fe:clavia/templates/chat/templateChat.ts "const id = newTemplateChatId()" | out of slice: slice.legal-template-start-describing | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | does not apply: covered by a decided rule in cases.md section 7 |
| a step that fails half way | does not apply: one call, one write |
| nothing stored yet | does not apply here; see the backend tasks in tasks.md |
