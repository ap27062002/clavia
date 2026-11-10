---
id: tasks.legal-comment-lb-523-reply-reach
kind: tasks
slice: slice.legal-comment-lb-523-reply-reach
change: chg.2026-11-10.lb-523-reply-reach
planned_by: lb-523-part3
status: draft
---

# Tasks: slice.legal-comment-lb-523-reply-reach

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-requester-view | features.md |
| rows to build | 9 | cases.md sections 4 and 7, and the three new rules |
| build items | 3 | section 2 |
| layers | 1 | page (app/src); the server is done in PR #420 |
| data moves | 0 | nothing new is stored |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| RequesterPortal.tsx | page | the Reply under legal's message | fe:clavia/intake/RequesterPortal.tsx "const mayAnswer = mayAnswerLine(a, meId, r.submitter_user_id)" | n/a |
| CommentsPane.tsx | page | the reply's tags and the deal-team step | fe:clavia/intake/CommentsPane.tsx "const throughDealTeam = " | n/a |
| mentions.ts, intakeRecords.ts | page | the pure tests of who and what | fe:clavia/intake/mentions.ts "export function commentNamed" | n/a |

## 3. Tasks
| id | task | rows | proofs | side | order |
|---|---|---|---|---|---|
| task.01 | `mayAnswerLine` in intakeRecords.ts, used by the requester view's line Reply; vitest | legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message, legal-activity.k.who-gets-reply-on-a-line, legal-activity.k.old-messages-answerable | intakeRecords.test.ts "mayAnswerLine" | frontend | 1 |
| task.02 | `replyMentions` and the reply box sending it; the picker line by writer; vitest | legal-comment.r.a-tag-in-legals-reply-is-a-mention, legal-comment.k.non-legal-reply-tags, legal-comment.k.preview-reply-sends-no-tags | mentions.test.ts "replyMentions" | frontend | 2 |
| task.03 | `commentNamed`, `dealTeamAsk`, `dealTeamRefusal`; the pane's step on add, reply and reassign; the note box uses the shared words; vitest | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them, legal-comment.r.a-non-legal-assignee-may-read-and-reply, legal-comment.k.reassign-off-the-deal-team, legal-comment.k.cancel-gives-words-back | mentions.test.ts "commentNamed and the deal-team step for comments" | frontend | 3 |
| task.04 | `useDealTeamStep` (dealTeamStep.tsx) shared by the pane and the requester view's comment reply; the requester view refuses a Non-Legal hand-over off the deal team and offers legal the add; handing back to the thread's author is never asked | legal-comment.k.requester-view-hand-over-asks, legal-comment.k.non-legal-hand-over-tags-on-team | mentions.test.ts "never asks about handing a thread back to its author, who is legal" | frontend | 4 |
| task.05 | Browser check on localhost as a legal user (lead); the Non-Legal refusal and the submitter's Reply need a Non-Legal account, which the lead does not have, so they rest on the vitest cases and are owed to QA with a Non-Legal tester | all of the above | screens | frontend | 5 |
