---
id: cases.lb-913-one-chat-per-playbook
kind: cases
slice: slice.lb-913-one-chat-per-playbook
change: chg.2026-11-17.lb-913-one-chat-per-playbook
status: draft
---

# Cases: slice.lb-913-one-chat-per-playbook

## 1. What changes
Three independent fixes, in one PR because the coordinator's QA matrix test surfaced all three
in the same area within one review pass:

1. `PlaybookChatGate` and the docked `PlaybookArtifact` panel both move from reading
   `usePlaybookChatRights(row?.chat_id, me)` directly to a new shared hook,
   `usePlaybookChatAccess(row, playbookKey, me)` (`fe:clavia/playbooks/usePlaybookChatAccess.ts`).
   That hook tries the stored chat first, exactly as before; only once that fails AND the address
   names a different case does it also try that case's own grant, admitted only when
   `fallbackCaseMatches` (same owner as the playbook, and the case's runtime context or
   `source_eb_playbook_id` names this playbook) says yes.
2. `PlaybookAgentThread` gains `stillResolving`: a guard that holds the copilot behind a loader
   while nothing local is known (`found` still `undefined`) and the authoritative lookup for the
   stored chat has not answered (`latest === undefined`), so typing can never outrun that lookup
   into a second, untracked case.
3. `chatShare.ts` gains `ownOrLinkGrant`, used by both `grantCapabilitiesOf` and `chatRightsOf`:
   a person's own `u` row wins only when it actually grants a role; an emptied row (Remove
   access, LB-912 round 2) now falls through to the link's `g` row instead of outranking it by
   presence alone.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.save-chat-id | obj-lb-playbook | domain | gains the new rule (an earlier chat still opens by its own grant); its first-turn rule's own timing is fixed, with no new rule needed | yes |
| chat-thread.ask (open and resume a conversation) | chat-thread | read | the own-row/link-row pick decides what the reader may do once the chat is open | yes |

No action is added or removed, and no new field, link or state is introduced. `fallbackCaseMatches`
reads data already fetched for other purposes (the case's own access, and its conversation read
already made for the stored-chat lookup); it stores nothing new.

## 3. Ripple rows
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.save-chat-id~obj-lb-playbook.l.chat | obj-lb-playbook.l.chat | keep | unchanged by the fallback: the stored chat id is set once and never moves, however the chat page was opened | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | decided | written into save-chat-id.md directly (see its §4) |

No other link changes. The chat-sharing fix (3, above) touches no link at all: it only reads the
grants a chat's own `ROLE_MAPPING` lookup and case record already carry.

## 4. Part-way rows
None. A playbook has no part-way state (obj-lb-playbook §4), and a chat's role grants are not a
run, a queue or a membership list with people "already inside" — they are read fresh on every
access check.

## 5. Step kind rows
None. No multi-step flow changes: opening a chat page, or reading someone's rights on one, stays
a single read, now consulting one more case in the narrow failure path.

## 6. History rows
None. Neither fix writes a history row: both are read-time decisions (who may open a chat page;
what a person's own grant computes to), never a write.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant~screen.playbook-chat-gate | other | screen.playbook-chat-gate | the gate shows "You need access" to someone who holds no right at all, even through the fallback | keep | unchanged: the fallback only widens WHO reaches "opens", never changes what the gate shows once it has decided | none | n/a (not a new door; the gate's own wording is untouched) | fe:clavia/playbooks/PlaybookChatGate.tsx |
| chatShare.ownOrLinkGrant~platform-role-combination | other | a person's own role vs. the link's role, when both exist and both grant something | n/a: no book rule picks a combining rule today | keep (own row wins whenever it grants anything, however small) | nobody has asked for the two to combine (a person's own Commenter topped up by a link Admin, say); the existing "own row wins if it grants anything" default is kept, recorded as a finding, not reopened here | none | one-way (permissions), explicitly left undecided | fe:data/chatShare.ts "function ownOrLinkGrant" |

## 8. Questions
None open for the PM. The one door near this slice (whether an own grant and a link grant should
ever combine) was already within scope of a safe default (own row wins if it grants anything),
recorded as a finding rather than reopened — see decisions-review.md.
