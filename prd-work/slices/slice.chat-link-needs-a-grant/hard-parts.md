---
id: hard-parts.chat-link-needs-a-grant
kind: hard-parts
slice: slice.chat-link-needs-a-grant
status: draft
---

# Hard parts: slice.chat-link-needs-a-grant

Joined from the code finder (finders/code.md). No PM, decisions or prototype finder ran: this is
a code-error bug fix with no new screen, field or decided rule to re-check — see cases.md §8.

| id | hard part | answer |
|---|---|---|
| code.1 | The record's merged rights answer every right for every signed-in person, owner or stranger, because of the platform's app-wide role; no field there can ever say "not shared with you" | `canRead` is computed only from the chat's own grant lookup (`grantCapabilitiesOf`/`hasChatGrant`'s own-row-or-link-row test), never from `capabilitiesOf`'s merged rights |
| code.2 | The `ROLE_MAPPING` lookup answers empty for anyone but the chat's owner; an empty, successful lookup must not read as "no grant" | reuses the existing record-fallback (`recordGrantsOf`, LB-912) already built for the other capabilities, so the owner's real shares are not denied along with strangers |
| code.3 | Four separate mount points can resume a chat by id, one of them (`AskAboutRequest`'s `?case=`) with no denied check at all before this change | each of the four is updated: `ClaviaCopilot`, `AssistantScreen`'s `Head`, `PlaybookAgentThread` (via `CaseChatHeader`), and `AskAboutRequest`'s resumed branch (via an upgraded `CaseSendWatch`) |
| code.4 | The platform's own `<CopilotChat>` renders itself once `chatId` is set; this app cannot stop it from starting | the wrapping element is kept `hidden` until the grant is known (`hideConversationWhile`), so a denied case paints nothing even for one frame |
| code.5 | A fast record read with a slow grant lookup could let a case read as "not yet denied" before the real grant lands | `loading` now covers both reads (`isLoading \|\| grants.loading`), and every mount hides its conversation while loading, not only once denied |
| code.6 | The platform's own role still grants VIEW on every chat record; a direct API call still reads the same data, UI fix or not | out of scope by the person's own decision (UI only); recorded as a finding, not a question, since it was already decided to defer it |
