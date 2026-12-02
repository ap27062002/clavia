---
id: hard-parts.slice.legal-template-edit-with-chat-land-the-change
kind: hard-parts
slice: slice.legal-template-edit-with-chat-land-the-change
change: chg.2026-11-30.legal-template-edit-with-chat-land-the-change
status: draft
---

# Hard parts: slice.legal-template-edit-with-chat-land-the-change

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/edit-with-chat-land-the-change.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.change-and-version-together | The change, the version and the activity row must land together or not at all. | one synchronous in-memory step today; the automation must write them in one run | code | today.md section 4 | proof: proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | kept |
| hp.suggestions-marked | A chat change over a waiting suggestion must mark it. | not built (d.01) | code | today.md section 4 | proof: a waiting suggestion on a paragraph Clavia rewrites shows as changed since | kept |
| hp.in-memory-only | Nothing persists across a reload. | by design for this phase (OWNERS.md) | code | today.md section 4 | out of slice: the real automations | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.change-and-version-together, hp.suggestions-marked, hp.in-memory-only |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
