---
id: hard-parts.slice.legal-template-rework-make-variants-and-versions
kind: hard-parts
slice: slice.legal-template-rework-make-variants-and-versions
change: chg.2026-11-30.legal-template-rework-make-variants-and-versions
status: draft
---

# Hard parts: slice.legal-template-rework-make-variants-and-versions

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/rework-make-variants-and-versions.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.new-template-path | A new template from a variant, country or language must open Describe in a new chat. | built as an in-place makeDraft (see slice.legal-template-start-reworking-with-chat d.01) | code | today.md section 4 | proof: proof.tec-a-new-template-from-the-conversation-opens-describe-in-a-new-chat | kept |
| hp.canned-translation | Real clause-by-clause translation needs the agent. | canned marker text, honest "not certified" line | code | today.md section 4 | out of slice: the real Rework agent | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.new-template-path, hp.canned-translation |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
