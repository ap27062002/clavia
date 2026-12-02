---
id: hard-parts.slice.legal-template-start-reworking-with-chat
kind: hard-parts
slice: slice.legal-template-start-reworking-with-chat
change: chg.2026-11-30.legal-template-start-reworking-with-chat
status: draft
---

# Hard parts: slice.legal-template-start-reworking-with-chat

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/start-reworking-with-chat.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.new-template-path | A new template must go through Describe in a new chat owned by the asker, and only for a Legal role. | built as an in-place makeDraft (d.01) | code | today.md section 4 | proof: proof.tec-a-new-template-from-the-conversation-opens-describe-in-a-new-chat | kept |
| hp.canned-research | Six steps with real sources need the agent and the Repository. | canned steps and texts | code | today.md section 4 | out of slice: the real Rework agent | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.new-template-path, hp.canned-research |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
