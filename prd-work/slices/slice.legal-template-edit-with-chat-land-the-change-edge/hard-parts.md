---
id: hard-parts.slice.legal-template-edit-with-chat-land-the-change-edge
kind: hard-parts
slice: slice.legal-template-edit-with-chat-land-the-change-edge
change: chg.2026-11-30.legal-template-edit-with-chat-land-the-change-edge
status: draft
---

# Hard parts: slice.legal-template-edit-with-chat-land-the-change-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/edit-with-chat-land-the-change.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.word-session-faked | Live sync into an open Word file needs the SharePoint / Word session. | faked: openedBy on the template's editorFile drives the reply sentence only | code | today.md section 4 | proof: proof.tec-in-word-mode-the-chat-adds-a-field-live-into-the-open-word-file on QA with a real Word file | kept |
| hp.same-paragraph-in-word | Whose words win when Clavia and a Word user change one paragraph. | not built (d.01) | code | today.md section 4 | out of slice: the backend Word sync | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.word-session-faked, hp.same-paragraph-in-word |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
