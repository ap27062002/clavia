---
slice: slice.chat-link-needs-a-grant
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-chat-link
made_at: 2026-11-17T00:00:00Z
status: draft
slice_kind: bug
---

# Today: a chat link opens a chat that was never shared with you

The code was read on branch `fix/playbook-visibility-every-surface` (origin/main, PR #768 merged:
`caseAccessOf` falls back to the case record's own `roleMappings` when the `ROLE_MAPPING` lookup is
empty, and a row with empty `roleIds` is no grant).

## 1. The ask
Privacy bug, verified on QA 17 Nov by the coordinator: any signed-in user who opens a chat link
`/chat/c/<caseId>` sees that chat's whole conversation, attached files included, even when the
chat was never shared with them or their access was removed.

- As sujal (user 518614, non-Legal, not Admin): `/chat/c/e_6afa3b281108c81509a4c733` (apoorva's
  "create playbook" chat, never shared with sujal) showed the full conversation, including
  Brambleworth_Mutual_NDA_Version_A/B.docx.
- `/chat/c/e_6afc2fd96e72532f2505b752` (hk's chat, sujal's access removed) showed the full
  conversation too; only the playbook panel beside it said "You need access".

| gap id | kind | book id | code does |
|---|---|---|---|
| bug:chat-link-needs-a-grant | access | chat-thread.r.only-the-starter-may-read-it | `useCaseAccess`'s `denied` trusted only whether the case record carried an owner, which the platform's app-wide VIEW role makes true for everyone; it never asked whether this person held a grant on the chat itself |

Seed: chat-thread.r.only-the-starter-may-read-it and its mechanism,
dec.2026-10-31.chat-sharing-follows-the-enterprise-chat.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.r.only-the-starter-may-read-it | part-1-chat/chat-thread/00-about.md | reads | the rule this bug breaks: nobody but the starter, or someone they shared the chat with, has any route to it | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/chatShare.ts | n/a | n/a | yes | `caseAccessOf`/`useCaseAccess`: read the case record and the `ROLE_MAPPING` lookup, with its record fallback, and decide `denied` |
| fe:clavia/chat/caseControls.tsx | n/a | n/a | yes | `useCaseControls`: `denied: access.denied \|\| (missing && !busy)`, read by the header |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | `CaseChatHeader` navigates away on `denied`; `CaseSendWatch` (no header) read only `canSend`, with no denied check at all |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | mounts the copilot's own message list (`<CopilotChat>`) unconditionally once `chatId` is set |
| fe:clavia/assistant/AssistantScreen.tsx | n/a | n/a | yes | `Head()` calls `useCaseControls` for the title menu, but never read or acted on `denied` |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | uses `CaseChatHeader`, same redirect-only gap |
| fe:clavia/assistant/AskAboutRequest.tsx | n/a | n/a | yes | the RESUMED branch (`?case=`) mounts a chat by id with only `CaseSendWatch` for `canSend`, no denied check |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `denied` is true only when the case read answers with no owner at all (`isSuccess && !access.ownerId`); the platform's app-wide "everyone" role answers VIEW (+CREATE/EDIT/COMMENT) on every `service_hub_case` record, so `ownerId` is always present for any signed-in person, shared or not, and the chat is never denied on this ground. | chat-thread.r.only-the-starter-may-read-it | fe:data/chatShare.ts "denied: isSuccess && !access.ownerId" | no |
| t.02 | `CaseSendWatch` (the header-less mount used by a resumed Submit-with-AI chat and Ask About Request's `?case=`) reads only `canSend`; nothing in it checks whether the platform will show the chat to this person at all, so a resumed chat nobody shared renders in full there too. | chat-thread.r.only-the-starter-may-read-it | fe:clavia/chat/CaseChatHeader.tsx "export function CaseSendWatch({ onCanSend }" | no |

## 5. Bug class
Code error: the book is right (chat-thread.r.only-the-starter-may-read-it, decided
2026-10-27, its mechanism decided 2026-10-31). `denied` read the wrong signal — whether the
record carried an owner, not whether this person holds a grant on it — because the platform's
own app-wide role makes an owner always present. The step that should have caught it:
write-proofs, with a proof row for a chat opened by its address alone, by someone it was never
shared with and by someone whose share was removed, run as that person. No such row existed;
only the Share dialog's own writes were proved. Found by a person (the coordinator, on QA).

## Follow-up (17 Nov, after QA): the playbook chat route

Found by Sujal on QA after #774, as a person removed from the chat, on `/chat/pb-ses-<key>?case=<id>`:

- the playbook showed in the side panel for a moment, then "You need access" replaced it:
  `PlaybookArtifact` blocked only once the chat rights had loaded (`!chat.loading`), and drew the
  playbook while they loaded;
- "You need access" showed twice: `PlaybookChatGate` refused the chat, and the playbook the route
  docks beside it (`ThreadScreen`'s `openArtifact(playbookArtifact(pbId))`) refused it again.

Fixed: the panel shows "Opening the playbook…" until the person and their chat rights are known;
the gate closes the docked playbook when it refuses, so one message shows. An Admin who may see the
playbook but not use its chat keeps it beside "This chat is the owner's".

Why missed: the #774 browser test opened only `/chat/c/<id>`, read the page text after ~10 s, and
matched words — it never opened the playbook chat route, never looked at the first second, and never
looked at the whole page for a second message.
