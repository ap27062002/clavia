---
nebula: 3
slug: "lb-chat-comments"
name: "LB | chat.comments"
summary: "Callable automation that lets the Legal Brain code app read, add and delete comments on a chat (a service_hub_case record) as the signed-in person; only a comment's author may delete it."
entities: [{"kind":"automation","name":"LB | chat.comments"}]
planIds: []
updatedAt: "2026-10-31T12:30:00.000Z"
---
Automation id `6ae5f8112d67f044db3938c9`, saved version 1, deployed (deployedVersion 1, definitionVersion 1) on 2026-10-31. Linked to the Legal Brain solution by `solution_linked_assets` row `e_6ae5f887417713780e1fbc77`.

## What it does

A chat in Legal Brain is a platform `service_hub_case` record. Its comments live in the platform's comments app (`comments_by_unifyapps`). The code app (`app-7d0745e1e831`) cannot call that app directly (the platform answers "forbidden datasource: not found"), so it calls this automation with an `op`.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `op` | string | required; `find`, `add` or `delete` |
| in | `case_id` | string | required; the `service_hub_case` id (`e_…`) |
| in | `content` | string | `add` only; the comment text |
| in | `user_id` | integer | optional; when sent it must equal the signed-in person, else refused |
| in | `comment_id` | string | `delete` only |
| out | `comments` | array | `find` only; each `{id, content, ownerUserId, createdTime, replyCount}` |
| out | `hasMore` | boolean | `find` only |
| out | `success` | boolean | `true` on every answer that comes back |

A refusal is not an answer. The run FAILS at a code node, and that node's error message is the plain sentence listed below, so the caller gets an error instead of `success:false`. The automation checks its inputs again itself, because the platform does not enforce a callable's `required` flag when it is called.

## Business rules

- Identity comes from the run, not the caller: the author of an added comment and the person checked on delete is `RUN.userId`. `user_id` is kept for the app's contract; a value that differs from `RUN.userId` is refused ("user_id must be the signed-in person."). Blank or missing `user_id` is allowed.
- Validation, in order: `op` not one of the three → "Unknown op" (a blank payload ends here too); blank `case_id` → "A chat id (case_id) is required."; no signed-in user → "Only a signed-in person can use chat comments."; `add` with blank or whitespace `content` → "A comment cannot be empty."; `add` over 10000 characters → "A comment can be at most 10000 characters."; `delete` with blank `comment_id` → "A comment id (comment_id) is required to delete a comment."
- Access: the chat is read with `storage_by_unifyapps_get_record_by_id` (`object_type: service_hub_case`, `includeCurrentUserPermissions: true`). No record, `_hasPermission: false`, or no `VIEW` (or `ALL`) in `currentUserPermissions` → "This chat was not found, or you cannot see it." `add` also needs `COMMENT` (or `ALL`) → "You can read this chat but not comment on it."
- `find`: `comments_by_unifyapps_find_comments` with `assetId = case_id`, `assetClass = service_hub_case`, page `{offset 0, limit 1000}`; returns only the five listed fields per comment, plus `hasMore`.
- `add`: `comments_by_unifyapps_add_comment` with `assetId`, `assetClass = service_hub_case`, the trimmed `content`, `userId = RUN.userId`, `synchronous: true`.
- `delete`: reads the chat's comments the same way, finds `comment_id` among them, and deletes it with `comments_by_unifyapps_delete_comment` only when its `ownerUserId` equals `RUN.userId`. A comment that is not on this chat, not among its first 1000 comments, or written by someone else → "Only the person who wrote a comment can delete it."

## How it was proved

Version 1, test lane, run user 51870 (`RUN.userId`), test chat `e_6ae5db7f33185c43abac1b7d` ("TEST share chat", owner 116306):

- Find, run `6ae5f8493687116aede22845`: `{"comments":[],"hasMore":false,"success":true}`.
- Add as 116306, run `6ae5f84ebd879d19208698b1`: FAILED "user_id must be the signed-in person." (the run user was 51870); nothing written.
- Add as 51870, run `6ae5f8561e12162b2eadcaa6`: `{"success":true}`.
- Find, run `6ae5f85b662b51356c421286`: `comments:[{"id":"6ae5f8564a8adc3b2be931ef","content":"TEST comment from LB | chat.comments test run","ownerUserId":51870,"createdTime":1793456214790,"replyCount":0}]`, `hasMore:false`.
- Delete of a comment id not on the chat, run `6ae5f85c2d67f044db394671`: FAILED "Only the person who wrote a comment can delete it."
- Delete of `6ae5f8564a8adc3b2be931ef` as 51870, run `6ae5f8616c50a7193cb0253a`: `{"success":true}`.
- Find, run `6ae5f8663687116aede23098`: `{"comments":[],"hasMore":false,"success":true}`; the comment is gone.
- Blank payload, run `6ae5f84a3687116aede22854`: FAILED "Unknown op". Unknown op `edit`, run `6ae5f84b662b51356c420f46`: FAILED "Unknown op". Whitespace content, run `6ae5f84d3687116aede22cb5`: FAILED "A comment cannot be empty." Unknown chat `e_000000000000000000000000`, run `6ae5f8671e12162b2eadcf7f`: FAILED "This chat was not found, or you cannot see it."

Best practice score 88 (performance 100, usability 100, security 36). The four rows that fail are all CHECK_2, "Disable Input/Output Visibility for Sensitive Fields". They sit on the trigger, the input check, Add Comment and the author check, which are the nodes that carry a user id. A user id is not a secret, and the DSL has no switch that turns off logging for one node.

## Not yet proved

- The deny paths for access have not run against a real person who lacks access. Run user 51870 has `ALL` on the test chat even though it is neither the owner (116306) nor in the chat's grant (116396). The likely reason is that 51870 is a tenant admin. The test-lane read also reports `sessionBacked: false`. A call from the app by a user who has no grant on a chat would settle whether `currentUserPermissions` there belongs to the app user.
- No run has come from the app yet: every run here was on the test lane. The app also has no data source for this automation yet. The app reaches the other LB callables through `callables_call_automation` data sources on its global page, listed in `app/src/data/callables.ts`.
- This automation does not return comments past the first 1000 on one chat (`hasMore` says so), and it cannot delete them.
