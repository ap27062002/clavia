---
slice: slice.lb-913-one-chat-per-playbook
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb913
made_at: 2026-11-17T22:00:00Z
status: draft
slice_kind: bug
---

# Today: a playbook's chat page checked only the stored chat, a fresh browser could race it into a second chat, and Remove access then a link share read as denied

The code was read on branch `fix/one-chat-per-playbook` (origin/main, HEAD at the time:
0454eecc "Update the book skills ... (#557)"), after PR #777's own first push (the `?case=`
fallback) had already landed, plus the coordinator's follow-up QA matrix findings.

## 1. The ask
LB-913 (verified on QA): playbook `eb-mutual-nda-negotiation-playbook-5` stores chat
`e_6af76d23973924600be86067`; user 518614 is Admin on chat `e_6af7efcb5d7fcd1ed013c51e` (the one
in the URL, which the owner shared) and was refused "You need access". The coordinator's own
reply, mid-task, added two more verified findings:

1. Double-clicking Edit with Chat twice in the same session already reused the stored `chat_id`
   correctly (ruling out the obvious cause) — but a browser with nothing in its own local memory
   of the playbook could still end up with a second, untracked chat.
2. A privacy bug: hk's chat `e_6afc7d10b5ca196e4a95ad30`; hk removed sujal (Share → Remove
   access), then set General access to "Shared via link" (Commenter); sujal opening the chat got
   denied — New Chat — instead of Commenter. Control: a chat sujal was never named on reads the
   link grant straight away (`e_6afc7b970344ec23753c6693`).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.editors-are-the-owner-and-chat-openers.gate-checked-only-the-stored-chat | rule-differs | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | `PlaybookChatGate` read rights off `row?.chat_id` only, never the address's `?case=` |
| rule-differs:obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id.a-fresh-browser-can-race-the-lookup | rule-differs | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | the copilot could mount on `chatId: undefined` and take a first message before the stored-chat lookup answered |
| rule-differs:chat-thread.r.only-the-starter-may-read-it.an-empty-own-row-outranked-the-link | rule-differs | chat-thread.r.only-the-starter-may-read-it | the own-row/link-row pick took an empty, removed `u` row over a real `g` (link) row |

Seed: obj-lb-playbook.save-chat-id (dec.2026-11-02.playbook-stored-shape),
chat-thread.r.only-the-starter-may-read-it (dec.2026-10-27.pm-is-the-reference,
dec.2026-10-31.chat-sharing-follows-the-enterprise-chat).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.save-chat-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | changes | the action this bug's page lives on; gains the fallback rule | t.01, t.02, t.03 |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the ripple note for the fallback (stored id never moves) | t.01 |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the rule the gate was checking; unchanged itself (the gap is in what case it was checked against) | t.02 |
| chat-thread.r.only-the-starter-may-read-it | part-1-chat/chat-thread/00-about.md | reads | the rule the own-row/link-row pick serves; unchanged (code error) | t.04 |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:clavia/playbooks/PlaybookChatGate.tsx | yes | before: `usePlaybookChatRights(row?.chat_id, me.userId)` only; now: `usePlaybookChatAccess(row, playbookKey, me.userId)` |
| fe:clavia/playbooks/usePlaybookChatAccess.ts | yes (new file) | `needsChatFallback`, `usePlaybookChatAccess`: stored chat first, the URL case's own grant second, gated by `fallbackCaseMatches` |
| fe:clavia/playbooks/playbookChat.ts | yes | `fallbackCaseMatches`: same owner, and runtime context or `source_eb_playbook_id` names the playbook |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | yes | the docked panel (`PlaybookArtifact`, `PlaybookArtifactLive`) read `usePlaybookChatRights(row?.chat_id, ...)` on its own, so a person the gate let in by the fallback could still see "you need access" or read-only beside it; now reads the same `usePlaybookChatAccess` |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | yes | `useLatestCase`'s lookup for the stored chat is async; before this fix nothing held the copilot back while it ran, so a fresh browser (`found` starting `undefined`) could mount on `chatId: undefined` and take a message before the lookup corrected it |
| fe:data/chatShare.ts | yes | `grantCapabilitiesOf`/`chatRightsOf` picked `mappings.find(u-row) ?? mappings.find(g-row)` — a `u` row's mere PRESENCE won, even with `roleIds: []` (LB-912 round 2's "remove leaves an empty row") |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `PlaybookChatGate` and the docked `PlaybookArtifact` panel now both read `usePlaybookChatAccess`, which tries the stored chat first and, only if that fails, the URL's own case — admitted only once `fallbackCaseMatches` confirms same owner and a related runtime context or source playbook. | obj-lb-playbook.save-chat-id, obj-lb-playbook.l.chat | fe:clavia/playbooks/usePlaybookChatAccess.ts "export function usePlaybookChatAccess(" | yes |
| t.02 | Before this fix, `PlaybookChatGate` read `usePlaybookChatRights(row?.chat_id, me.userId)` alone — a grant on any other case, however real, was never consulted. | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | fe:clavia/playbooks/PlaybookChatGate.tsx "const chat = usePlaybookChatAccess(row, playbookKey, me.userId)" (post-fix; the prior line read `usePlaybookChatRights`) | no |
| t.03 | `PlaybookAgentThread` now holds the copilot behind a loader (`stillResolving`) while nothing is known locally and the authoritative lookup for the stored chat has not answered, closing the race that could make a second, untracked chat. | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "const stillResolving = chatId === undefined && !live.current && latest === undefined" | yes |
| t.04 | `ownOrLinkGrant` now reads the link (`g`) row whenever the person's own `u` row grants no role at all (`roleIds: []`), instead of the `u` row winning by presence; this is the LB-912-round-2 "remove leaves an empty row" shape meeting a later link share for the first time. | chat-thread.r.only-the-starter-may-read-it | fe:data/chatShare.ts "function ownOrLinkGrant(mappings: readonly RoleMapping[], who: string): RoleMapping | undefined {" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep for `usePlaybookChatRights` and `usePlaybookChatAccess` callers across app/src | 2 call sites before the fix (`PlaybookChatGate`, `PlaybookArtifact`×2), both now on the shared hook |
| used-by | grep for `ownOrLinkGrant`'s two callers (`grantCapabilitiesOf`, `chatRightsOf`) and every caller of those two | `grantCapabilitiesOf` only reached through `caseAccessOf`/`useCaseAccess` (every chat page, request-ask chats, the new fallback itself); `chatRightsOf` only through `usePlaybookChatRights` |
| history | grep for an Activity or history line a chat-access read writes | 0: access checks write nothing |

### Found
None beyond the callers above: the fix only widens which case a READ consults, and corrects an
existing read's own-row-vs-link-row pick; nothing new is written.

## 6. Bug class
Code error, all three. The book is right in every case:
- obj-lb-playbook.r.editors-are-the-owner-and-chat-openers already said the chat kept on the
  playbook decides who edits; the code just never looked past the STORED one, which is a new case
  (a playbook with several pre-existing chats) the original build did not anticipate — closing it
  needed a new rule (`an-earlier-chat-still-opens-by-its-own-grant`), not a changed one, so it is
  filed as a one-way door decided by Sujal Aggarwal (dec.2026-11-17.one-chat-per-playbook), not a
  silent code fix.
- obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id already said the stored chat
  opens for any editor on any device; the race was a timing bug in how that lookup was awaited,
  with no book change needed.
- chat-thread.r.only-the-starter-may-read-it already said sharing is the starter's own grant; the
  own-row/link-row pick just read the wrong row when an old, emptied grant and a new link grant
  both existed on the same chat.

The step that should have caught the first one: write-proofs, with a proof row for a playbook
that already has more than one chat before the owner shares — no such row existed, only ones for
a playbook with exactly one chat (LB-637's `proof.playbook-chat-*` rows). The second and third
were timing/precedence bugs no proof row's static setup would have forced open; they were found
by QA running the real flow twice, once per browser state.

## 7. Already true?
No for all three. t.02 and the LB-913 repro (owner ≠ stored-chat scenario) show the first gap;
t.01 closes it. t.03's race is now blocked by `stillResolving`. t.04's own-row precedence bug is
now fixed by `ownOrLinkGrant`.

## 8. Open points for decide-cases
- The fallback's "same owner and related" test (`fallbackCaseMatches`) is a one-way door
  (permissions): decided directly by Sujal Aggarwal in chat, 17 Nov 2026
  (dec.2026-11-17.one-chat-per-playbook). No PM question is open.
- `ownOrLinkGrant`'s choice NOT to combine a weaker own role with a stronger link role is left
  explicitly undecided — recorded, not a blocker, since the existing behaviour (own row wins
  whenever it grants anything) is a safe default and nobody has asked for a different one.
- The docked `PlaybookArtifact` panel's `canEdit` now also follows the fallback (shared hook);
  this closes the split-screen gap the coordinator flagged (the gate let someone in, the panel
  beside it still said "you need access").

## Round 3 (found on QA by Sujal Aggarwal, 17 Nov, on the local build): two more bugs, same area

Setup: playbook `eb-mutual-nda-playbook-chargepoint` (draft, owner hk 520375, `chat_id` =
`e_6afc7e8c34491665447175a3`). On that chat, sujal's own `u` row is EMPTY (removed), the link
`g` row = Commenter. So sujal is a Commenter by link — on the STORED chat itself, not a
fallback case. `/chat/c/<caseId>` (the generic chat screen) reads it fine, read-only; the
playbook's own chat page did not.

**Bug 1 — the chat area spun forever.** `PlaybookChatGate` let sujal in (`opens: true`), but
`PlaybookAgentThread`'s own chat body never showed. Two candidate causes, both real but neither
provably THE one without a browser (none was run, per the brief): `useLatestCase`'s lookup for
the playbook's conversation (`useRecentCases`, reading only the SIGNED-IN person's own cases,
never hk's) has no bound — if it, or `readConversation`, never settles for a non-owner for any
reason, `stillResolving`'s `PageLoader` never clears; separately, `PlaybookCopilot`'s own
`hiding` (cleared only once `CaseChatHeader` calls back) has the identical shape and the
identical risk. Fixed both the same way: a bounded guard that must always resolve
(`useGiveUpAfter`, `app/src/clavia/shared/useGiveUpAfter.ts`), and a shorter, more targeted
timeout inside `useLatestCase` itself that gives up in favour of the playbook's own STORED
chat id — never a blank mount that would go on to make a second, untracked chat (the very bug
round 1 fixed).

**Bug 2 — the panel showed the PUBLISHED version to a non-editor, on a draft that was never
published.** `PlaybookArtifact`'s `current = open.vi ?? (owner ? last : (pb.published ?? last))`:
for a non-owner on a playbook with `published: null` (never published) AND `versions: []` (no
version row exists — versions are only ever created by Publish), `?? last` fell through to `-1`,
an index into an EMPTY array. `PlaybookView`'s `vi` then took the "a real, numbered version"
branch instead of the "live draft" branch (`vi === null`), landing on `{ clauses: [] }` — the
EMPTY state, with the wording for a version that WAS published once, "It was published before
any clause was written," on a playbook that was never published at all.

Fixed: `viewedVersionIndex` (new, `app/src/clavia/playbooks/playbookModel.ts`) returns `null`
(the live draft) rather than `last` when the viewer may not edit AND nothing has been published —
exactly obj-lb-playbook.c.may-see's own words: a draft read-only, the same content the owner
sees, just no fields to change it. `PlaybookView` now distinguishes this from a real numbered
version (`isReadOnlyDraftView`), so its empty-state wording is also fixed for the (rarer) case
of a truly empty, never-published draft.

Bug class, both: code error. obj-lb-playbook.c.may-see already said a chat-shared reader sees
the draft in every state; obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id
already said the stored chat opens for any editor (or, since round 2, any viewer it is shared
with) on any device. Neither rule changes; the code just mishandled "no real version exists yet"
as "open an invalid index" rather than "there is nothing to index — show the draft."

## Round 4 (found by the coordinator's security review of round 3's own fix)

Round 3's fix for Bug 1 had a real flaw: `useGiveUpAfter`, applied to `PlaybookCopilot`'s
`hiding`, FAILS OPEN — once it gives up, it shows the content it was guarding, whatever the real
answer turns out to be. That is only safe for a guard that may fall back to a known-safe DEFAULT
CHOICE; `stillResolving` (which chat to open) is exactly that, and keeps `useGiveUpAfter`. `hiding`
is different: it is the access check itself (chat-thread.r.only-the-starter-may-read-it, the
mechanism PR #774 built). Giving up on an UNKNOWN answer and showing the conversation anyway would
have handed a stranger's chat to anyone, the moment that check genuinely hung — the exact hole
#774 closed, reopened by round 3's own fix.

Fixed: every access-related guard now fails CLOSED. `useAccessCheckTimedOut` (new, beside
`useGiveUpAfter`) reports whether a condition has run past its bound WITHOUT ever touching the
condition itself — the caller keeps the content hidden throughout, on its own unmodified
`hiding`, and shows an error ("This chat could not be checked", with Retry) once the check has
taken too long. Retry remounts `CaseChatHeader` (its own `key`) for a fresh attempt and restarts
the timeout's own clock. The composer (`CopilotDock`) is hidden by the same `hiding`, not only by
`canSend` (which the platform defaults to `true` while access is still unknown — found reading
`CaseChatHeader`, `const canSend = chatCase?.can.canSend ?? true`, a second place that could have
shown a composer before access was confirmed).

Open point, left for Sujal to decide, not answered here: the Playbooks list and the playbook's
link page do not know a non-stored chat's grants at all — they read `usePlaybooksChatAccess`/
`rightsFor` off `row.chat_id` only, with no equivalent of the chat page's own `?case=` fallback.
A playbook shared only through an older, unstored chat would not show as "Shared" on the list, or
open via the list's own row click, even though its chat page (this slice's fallback) would let
the same person in by address. Whether the list and link page should gain the same fallback, or
whether "one chat per playbook" should mean the list only ever reflects the STORED chat on
purpose, is a product question, not a code error — recorded here, not guessed.
