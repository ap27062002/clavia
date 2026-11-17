---
id: cases.chat-link-needs-a-grant
kind: cases
slice: slice.chat-link-needs-a-grant
change: chg.2026-11-17.chat-link-needs-a-grant
status: draft
---

# Cases: slice.chat-link-needs-a-grant

## 1. What changes
`caseAccessOf` gains a `canRead` field, worked out from the chat's own grant lookup (the existing
`ROLE_MAPPING`-with-record-fallback already used for `canSend`/`canComment`/etc, LB-912), never
from the record's merged rights. `useCaseAccess`'s `denied` now reads `!ownerId || !canRead`
instead of `!ownerId` alone, and its `loading` covers the grant lookup as well as the record
read. Every mount that can resume a chat by id — `ClaviaCopilot`, `AssistantScreen`'s `Head`,
`PlaybookAgentThread` (via `CaseChatHeader`), and `AskAboutRequest`'s `?case=` branch — hides its
conversation element while `loading` or `denied`, and redirects away once `denied` settles
(`AskAboutRequest` drops `?case=` instead of navigating elsewhere, so the ask form shows fresh).

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.ask (open and resume a conversation) | chat-thread | read | `denied`/`canRead` decide whether the conversation is shown at all | yes |

No action is added or removed. No new field, link or state: `canRead` is computed from the
signed-in person's own grant on the chat (read already, for other capabilities), never stored.

## 3. Ripple rows
None: the change adds no link and touches no existing link's ripple. The chat's own grant rows
(`ROLE_MAPPING`, and the case record's own `roleMappings` fallback) are read, not written.

## 4. Part-way rows
None: a chat has no members, run or queue beyond its own role grants, which this change only
reads more carefully.

## 5. Step kind rows
None: no multi-step flow changes. The platform's own copilot block still answers a message the
same way; only whether its message list is shown at all, and when, changes.

## 6. History rows
None: `canRead` writes no history row (a read gate, not a write).

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.r.only-the-starter-may-read-it~platform-app-wide-role | other | the platform's app-wide "everyone" role on `service_hub_case` | n/a: a platform gap, not a book rule | keep | the role still grants VIEW (+CREATE/EDIT/COMMENT) on every chat record to every signed-in person; this fix closes the UI route, by the user's own decision (UI only), but the same data stays readable by a direct, hand-crafted API call outside this app's screens. Recorded as a finding (f.2026-11-17-chat-role-still-grants-view-on-every-chat), not closed here | none | one-way (law/privacy, but explicitly deferred by the person, Sujal Aggarwal) | pm: Sujal Aggarwal, "Decision by Sujal (the user): fix it in the UI only. Do NOT change any backend role/automation." |

## 8. Questions
None: chat-thread.r.only-the-starter-may-read-it is already `status: decided`
(decision: dec.2026-10-27.pm-is-the-reference; mechanism dec.2026-10-31.chat-sharing-follows-the-enterprise-chat).
No new question is opened by this slice; the one open door (the platform role) is a finding, not
a question, because the person who could decide it already decided to defer it for this fix.
