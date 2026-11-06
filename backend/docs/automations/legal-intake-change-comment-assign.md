---
nebula: 3
slug: "legal-intake-change-comment-assign"
name: "Legal Intake | Change Comment: op assign"
summary: "Change Comment v15 adds op 'assign': hand an existing thread to someone, or to nobody, with no reply; status unchanged; an activity line is written."
entities: [{"kind":"automation","name":"Legal Intake | Change Comment"}]
planIds: []
updatedAt: "2026-11-02T00:00:00.000Z"
---
Automation id `6add009cf14ba609d4f88640`, deployed version 15. Export: `backend/entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json` (version 16 adds LB-434's mentions on edit, see `legal-intake-change-comment-edit-mentions.md`; version 18 tags a Non-Legal assignee, see `legal-intake-lb-523-reply-and-assign-reach.md`). Already linked to the Legal Brain solution (unchanged by this version).

## What changed in v15

Before v15 a thread could only change hands by replying (`op: 'reply'` with `assignTo`). The Comments tab's "Assigned to ▾" menu on a thread card (spec `prd-work/spec/requests-prd-2026-10-30.md` §8.8, Reassign with Undo) needs to hand a thread over with no reply, and its Undo needs to put back "nobody". v15 adds one op for that. No other op changed.

## Contract (op `assign`)

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `op` | string | `assign` |
| in | `commentId` | string | the thread |
| in | `assignTo` | `{userId, name}` | optional; missing, or a blank `userId`, unassigns |

## Business rules

- Who may: legal (an app Legal role) or the thread's author. Anyone else is refused with "only legal can resolve or reopen a comment" (the same sentence the status ops use).
- `assignTo.userId` set: `assignee` and `assigneeName` are set; the activity line is "handed a comment on v<N> to <name>".
- No `assignTo.userId`: `assignee` and `assigneeName` are both unset; the activity line is "unassigned a comment on v<N>".
- The thread's `status` is not touched.
- A thread that is removed, or not found, is refused with "no such comment".

## Known gap

A thread held by a name only (`assigneeName` with no `assignee`, as Word sync can leave it) cannot be put back by Undo: `assign` needs a `userId` to set anything, so the Undo unassigns it. Restoring by name alone is a stored-data change and is left for a PM decision.

## How the app calls it

`app/src/clavia/intake/CommentsPane.tsx` `reassign`: sends `assign` with the chosen person (or none), then shows "Assigned to you / <name>" or "Unassigned" for 10 seconds with Undo, which sends `assign` with whoever had the thread before.

## How it was proved

Live on RQ-1138 (UAT): assigned a thread held by Sujal Aggarwal to me, then Undo put Sujal back; Unassign, then Undo put Sujal back. Each change re-read through Get Request.
