---
id: today.legal-comment-word-tags-and-deal-team
kind: today
slice: slice.legal-comment-word-tags-and-deal-team
status: draft
---

# Today: Word tags and the "Add to deal team?" prompt

Read from the code on branch `phase1/word-comment-people` (PR 605, not yet deployed) merged with main, 2026-11-14.

## 1. What the code does now
| # | what | evidence |
|---|---|---|
| 1 | In Phase 1 nobody writes a comment in the app: COMMENT_WRITING and SIDE_PANE are off by default. | fe:clavia/intake/commentWriting.ts "export const COMMENT_WRITING: boolean = import.meta.env.VITE_COMMENT_WRITING === '1'" |
| 2 | "Add to the deal team?" is asked only when a comment or reply is sent from the app (`useDealTeamStep.through`), so in Phase 1 it is never reached. | fe:clavia/intake/dealTeamStep.tsx "const through = (named" |
| 3 | The deal team, for that step, is the person who asked, the assignee and the stakeholders, by user id or email. | fe:clavia/intake/mentions.ts "export function outsideDealTeam" |
| 4 | On main a Word @mention names nobody (the user search found nobody inside a run). With PR 605 a Word @mention is matched to an app user, who may be off the deal team, and is stored as a mention with no prompt to anyone. | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "a mention, which is what lets a requester read it" |
| 5 | The gated comments read gives a reader outside legal only the threads that mention them, and refuses anyone not legal, not the person who asked and not on the deal team. A person tagged off the deal team sees nothing until added, and nobody is told. | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "allowed: signedIn && exists && (legal || submitter || dealTeam)" |
| 6 | A tagged person outside legal finds a thread in the requester view's Messages list. | fe:clavia/intake/RequesterPortal.tsx "<h2 className=\"rqo-h\">Messages</h2>" |
| 7 | A mention is drawn as a name only where the text holds "@" and the stored full name, so a typed "@Riya" matched to Riya Sen is plain words. | fe:clavia/intake/mentions.ts "function mentionIndex" |
| 8 | No notification of any kind is sent for a tag. | fe:clavia/intake/RequestPage.tsx "NOBODY IS TOLD" |

## 2. Class
Feature: the book had the rule for a comment written in the app (legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them) but nothing for a tag written in Word. Book miss: the Phase 1 change (comments written only in Word) did not carry the deal-team step over to Word. The step that should have caught it is decide-cases' ripple of a disabled control: when a control is turned off, every rule only it reaches must say where it goes.
