---
id: hard-parts.slice.legal-template-rework-change-what-it-says
kind: hard-parts
slice: slice.legal-template-rework-change-what-it-says
change: chg.2026-11-30.legal-template-rework-change-what-it-says
status: draft
---

# Hard parts: slice.legal-template-rework-change-what-it-says

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/rework-change-what-it-says.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.not-built | Six legal cases need the real agent and sources; the canned engine has none. | left out of this front-end build; the rework seam (startReworkingWithChat, landed) is ready for them | code | today.md section 4 | out of slice: the real Rework agent | kept |
| hp.health-check-changes-nothing | A health check must only report, with a source per point. | not built | code | today.md section 4 | proof: proof.tec-a-health-check-only-reports-with-a-source-for-each-point | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.not-built, hp.health-check-changes-nothing |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
