---
id: hard-parts.slice.legal-template-edit-with-chat-change-wording-and-fields
kind: hard-parts
slice: slice.legal-template-edit-with-chat-change-wording-and-fields
change: chg.2026-11-30.legal-template-edit-with-chat-change-wording-and-fields
status: draft
---

# Hard parts: slice.legal-template-edit-with-chat-change-wording-and-fields

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | prd/part-3-templates/legal-template/edit-with-chat-change-wording-and-fields.md | n/a: written after the build, no finder file | 0 |
| code | app/src/clavia/templates/api/chat.ts and chat/* | n/a: written after the build, no finder file | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.canned-wording | Real rewording needs the model; the build fakes it. | canned rules in applySmall(); every reply shape and store write is real | code | today.md section 4 | proof: proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | kept |
| hp.field-ripple | Removing a section must remove only fields used nowhere else. | keys left in other paragraphs are kept | code | today.md section 4 | proof: proof.tec-remove-a-section-and-move-another | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what is faked in this build | hp.canned-wording, hp.field-ripple |
| what if two people act at once | see cases.md "two at once" |
| what if a step fails half way | n/a in the build: each in-memory change is one synchronous step; owed to the automation |
| what is kept, what is erased | n/a: no delete in this slice |
