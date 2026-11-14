---
id: review-cases.slice.lb-621-commenter-chat
kind: review-cases
slice: slice.lb-621-commenter-chat
round: 2
status: done
checked: [chat-thread.ask.k.rights-not-yet-read, chat-thread.ask.k.role-changed-while-open, legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies, legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments, chat-thread.ask.k.commenter-other-send-controls]
skill_version: git:a264ba28 files:829bc25f
---

# Review of cases: slice.lb-621-commenter-chat (round 2)

## 1. Sample
Rows checked: 5. One-way rows checked: 4 (every one-way row now in `cases.md` section 7:
`chat-thread.ask.k.rights-not-yet-read`, `chat-thread.ask.k.role-changed-while-open`,
`legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies`,
`legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments`; section 1 has no
`<row id> is two-way: no one is part way through` line to add any more). Round 1's sample is
fixed: `review-cases-round-1.md`'s `checked:` list, less `chat-thread.ask.k.team-grant` (the
decider removed that row and its question from `cases.md` on round 1's finding r1.01), leaves
exactly these same 5 rows — all 4 one-way rows plus `chat-thread.ask.k.commenter-other-send-controls`
— so no row outside this set needed a first check this round. The decider changed no other row.

## 2. Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.ask.k.team-grant | wrong-fact | fe:data/users.ts "Teams are not offered: the chat's dialog is users-only." | yes | fixed |

## 3. Notes on the findings

### r1.01 — fixed
The row `chat-thread.ask.k.team-grant` and the question it blocked
(`q.lb-621-team-grant-gives-its-role`) are gone from `cases.md`; `hard-parts.md`'s
`hp.team-and-space-grants-give-nothing` is now `status: dropped`, its `becomes` cell reading
"dropped: the chat's Share dialog offers people only, so no chat holds a team or space grant to
lose its role: fe:data/users.ts \"Teams are not offered: the chat's dialog is users-only.\" (review
r1.01)", and the "Different behaviour per kind" line of the prompt list now says the same and
names the drop. Re-read: `app/src/data/users.ts:265` still carries that exact sentence, right
above the picker `ShareChat.tsx` uses, and `grep -rn "team\|ug\|space"` over `cases.md` and
`hard-parts.md` turns up only this dropped row and the "Admin on the Legal team" wording of the
unrelated `hp.admin-refused-draft-comments` — no brother of the team/space claim survives
elsewhere in either file. The fix holds: marked `fixed`.

### The sample, re-checked
- `chat-thread.ask.k.rights-not-yet-read` (keep, one-way): `fe:data/chatShare.ts`'s `caseAccessOf`
  still returns the merged rights alone exactly when `!r || !me || !grants ||
  (ownerId === String(me))` — a record not yet read, `me` unknown, the grants hook not yet
  mounted, or the owner — and otherwise, while `grants.loading`, holds the non-owner to
  `COMMENT_ONLY` (`both(merged, COMMENT_ONLY)`). The row's reason matches the source read after
  the change; no counter-scenario (a cold open, a failed record read, two reads landing out of
  order) escapes it.
- `chat-thread.ask.k.role-changed-while-open` (old-for-started, one-way): `useChatRoleMappings`
  is one `useQuery` keyed only by `caseId` (`mappingKey`), invalidated by `useChatShare`'s
  `onSettled` and by nothing else — no interval, no event tied to another person's write. A
  person whose role is changed by someone else while their own tab sits on that `caseId` gets no
  signal to refetch from this code; the claim holds against the source.
- `legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies` (keep,
  one-way): read back the deployed gate (QA export
  `6ae85901f6f76639f80ab5ec_5.json`, node `n_drvmy`) — the single `callerOwns || visible || onChat`
  check at the top of the automation is the only gate before the `switch (op)` in `n_djccd`; `reply`,
  `resolve` and `reopen` run with no author check, while `edit`, `delete`, `edit_reply` and
  `delete_reply` each call `mine(...)` first and `refuse(notAuthor)` otherwise. The row's "every op
  but edit and delete stay the author's own" is exactly what the deployed code does.
- `legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments` (keep, one-way):
  same `n_drvmy` code — inside `onChat`'s role-mapping scan, `if (type == 'g') return true` fires
  with no further check once any `g` row carries one of the three chat-role ids, so the link's row
  counts for anyone who reaches the automation signed in, not only named people. Matches.
- `chat-thread.ask.k.commenter-other-send-controls` (block, two-way): all four sites the row names
  now pass `hidden={!canSend}` (or mount `CaseSendWatch`) to `CopilotDock` —
  `AssistantScreen.tsx:344`, the resumed branch of `AskAboutRequest.tsx:255`,
  `PlaybookAgentThread.tsx:310`, and `ClaviaCopilot.tsx:139` plus its headerless branch via
  `CaseSendWatch`. `AskAboutRequest.tsx:229`'s other `<CopilotDock />` (no `hidden`) is the
  "asking" branch — a brand-new chat the current person is starting, never someone else's shared
  chat — so its being ungated is not a gap the row's wording ("ClaviaCopilot … PlaybookAgentThread,
  AssistantScreen and a resumed Ask About Request") already excludes it correctly. No new
  counter-scenario found; the deferred paths (a suggested follow-up, an edit, a retry) are already
  carried as open work by `hp.commenter-sends-without-the-composer`'s proof and the named
  out-of-slice server-refusal slice, as the row says.

No new finding. Both this round's checked rows and the carried-forward r1.01 close with nothing
blocking left open.
