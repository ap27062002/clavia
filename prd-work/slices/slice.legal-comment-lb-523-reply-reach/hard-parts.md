---
id: hard-parts.slice.legal-comment-lb-523-reply-reach
kind: hard-parts
slice: slice.legal-comment-lb-523-reply-reach
change: chg.2026-11-10.lb-523-reply-reach
status: done
---

# Hard parts: slice.legal-comment-lb-523-reply-reach

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | legal-comment section 9, the add-note rules, the requester view's screen rows | (inline) | 3 |
| code | Add Note v7, Change Comment v18, CommentsPane.tsx, RequesterPortal.tsx, mentions.ts | (inline) | 4 |
| findings | f.a-non-legal-assignee-cannot-reach-their-thread | (inline) | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.screen-must-match-the-run | The Reply under a line must show for exactly the callers Add Note v7 accepts | too wide and a press is refused; too narrow and the answer cannot be given. The run tests `ev`, `internal`, no `replyTo`, the submitter id and the author including `onBehalfOf` | code | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "boolean addressed = meId && str(toLine.ev) == 'reply' && toLine.internal == false && !str(toLine.replyTo) &&" | legal-activity.k.who-gets-reply-on-a-line; test: mayAnswerLine cases in intakeRecords.test.ts | kept |
| hp.dialog-holds-the-send | The deal-team question sits between the press and the write, while the composer has already emptied | the words must come back on Cancel or a failed add, and must not come back after a send that went | code | fe:clavia/intake/dealTeamStep.tsx "return new Promise<boolean>((settle) => setHeld({ outside: gate.outside, what, go, settle }))" | legal-comment.k.cancel-gives-words-back | kept |
| hp.server-stores-anything | Change Comment stores whatever mentions it is sent, so the deal-team boundary is the app's alone | a caller that skips the pane skips the step, as with the note box | code | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "if (rAdd) set('mentions', rHad + rAdd" | stated on legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them; no server change asked | kept |
| hp.old-assignments | Threads assigned before v13 do not name their Non-Legal assignee | the PM's words do not say whether old threads are tagged, and a back-fill writes stored data for people part way through | book | legal-comment.r.resolving-clears-the-assignee | legal-comment.k.threads-assigned-before-v13; q.legal-comment-threads-assigned-before-the-tag | asked |
| hp.hand-back-to-the-author | A Non-Legal hand-over to a lawyer off the deal team (the thread's author, who is not the request's assignee) would be refused by the deal-team step | the app cannot read another person's roles; the author of a thread is always legal, since only legal starts one | decision review round 2 (N3) | fe:clavia/intake/mentions.ts "const handOver = assignTo && assignTo.userId !== author ? [assignTo] : []" | the step never asks about the thread's author; test in mentions.test.ts | kept |
