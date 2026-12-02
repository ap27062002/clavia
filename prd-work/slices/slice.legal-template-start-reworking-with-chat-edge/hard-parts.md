---
id: hard-parts.slice.legal-template-start-reworking-with-chat-edge
kind: hard-parts
slice: slice.legal-template-start-reworking-with-chat-edge
change: chg.2026-11-30.legal-template-start-reworking-with-chat-edge
status: draft
---

# Hard parts: slice.legal-template-start-reworking-with-chat-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/start-reworking-with-chat.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.word-session-faked | Live sync into Word needs the real Word session. | faked by editorFile.openedBy | code | today.md section 4 | proof: proof.tec-a-rework-goes-live-into-word-and-keeps-the-word-users-words on QA | kept |
| hp.test-name-overclaims | The unit test carries the proof id but checks no Word behaviour. | recorded here; the proof row stays owed | code | today.md section 4 | proof: proof.tec-a-rework-goes-live-into-word-and-keeps-the-word-users-words | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.word-session-faked, hp.test-name-overclaims |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
