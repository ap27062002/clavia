# gap-confirmer-part-1-chat-outputs

5 rows in, 5 confirmed, 0 dropped, 0 added. All severity `normal`.

## What I checked

- Pack row: re-checked `fe:clavia/artifact/types.ts "export const CanvasType = {"`. It still lists the same 5 canvas kinds
  (Playbook, RequestDraft, ChatRequest, RequestDocument, PlaybookIncoming). The row from
  `prd-work/gaps/done/only-chat-thread.build-a-deal-review-pack-chat-thread.build-a-renewal-calen-0a41025d.json` still holds, reused.
- Four output rows: `backend/docs/agents/clavia-agent.md` (version 124, saved 2026-11-06) lists 6 agent tools. Only
  `createDocxOrPdf` is an output tool. "Other capabilities on" names only executeCodeInSandbox and loadSkill, so
  `renderArtifact` is off. The live agent is at version 161, so `backend/` may be behind (as the book's
  `chat-turn.conflict.the-agent-has-one-of-the-four-output-tools` row says).
- `app/src/components/artifacts.tsx` wraps the platform viewer, but no file in `app/src` imports it (0 uses).
- No code in `app/src` or `backend/docs` says "deal review" (0 hits).

## Notes for the build

- `chat-turn.write-a-document`: the document tool is already on, so its rule `the-agent-may-write-a-document` holds today.
  The gap is the rest: no job asks for the memo, renderArtifact is off, and no screen shows it beside the chat.
- `chat-turn.draft-an-email`: its rule `an-email-is-a-draft-the-person-sends` touches a send to real people, and its status
  is `unknown` today. No code sends any email now, so I did not mark the row one-way-door. Whoever builds the email tool
  must keep it a draft only. That rule needs a PM answer before the build.

## Book work

- The 4 chat-turn output pages are `status: draft`. Not a code gap, just noted.

## Ids I could not place

None.
