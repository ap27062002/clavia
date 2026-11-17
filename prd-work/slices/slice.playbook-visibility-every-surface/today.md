---
slice: slice.playbook-visibility-every-surface
kind: today
from: code
book: prd
as_built: differs from book
inventory: n/a
reader: coordinator (verified on QA 17 Nov), agent (fix)
status: draft
slice_kind: bug
---

# Today: a Legal Admin and a chat sharer are refused a playbook the book already lets them see

Verified on QA on 17 Nov: hk (Legal Admin) sees Rohith's published, restricted playbook "Mutual
NDA Negotiation Playbook (Sunnova Energy - Counterparty-Friendly Section 1)" in the Playbooks
list, but its link page `/playbooks/mutual-nda-negotiation-playbook-s-energy/details` shows "You
need access to this artifact".

## 1. The ask

Fix the link page (and any other surface with the same miss) so a Legal Admin, and anyone the
playbook's chat is shared with, see a playbook there exactly as the book's decided rule says.

## 2. What the book says

`obj-lb-playbook.r.who-may-see-a-playbook` (decided, prd/part-2-playbooks/obj-lb-playbook/00-about.md):
a playbook is shown, in the list, on its page, on its link page and to any direct call, only to a
person who may see it (`obj-lb-playbook.c.may-see`) — the owner; anyone who may edit it; anyone the
playbook's chat is shared with, in any role, a Commenter included; an Admin on the Legal team; or
the published audience. `obj-lb-playbook.r.an-admin-reads-drafts-too` (decided) repeats the Admin
case for drafts and archive.

## 3. What the code did

`canSee(row, me, chat?, admin?)` in `app/src/data/playbookAccess.ts` took `chat` and `admin` as
OPTIONAL trailing arguments. LB-766 (PR #638) added `admin` and updated 3 of 5 call sites:

| caller | had `admin` | had `chat` | correct? |
|---|---|---|---|
| `PlaybooksListScreen.tsx:146` | yes | no | no — a draft shared through its chat with a non-Admin never showed on the list for them |
| `PlaybookArtifact.tsx:741` | yes | yes | yes |
| `PlaybookChatGate.tsx:29` | yes | yes | yes |
| `playbookAccess.ts:280` `linkPageState` (used by `PlaybookDetailsPage.tsx`) | no | no | no — THE BUG: an Admin or a chat sharer opening the link page read "you need access" |
| `review/logic/livePlaybooks.ts:37` (the Word pane's review picker) | no | no | intended: this picker's own rights are left as they are (see "Not changed" below) |

So two of `canSee`'s five callers compiled fine while silently leaving a right out — the optional
trailing parameters let that happen with no type error.

## 4. Class

**Code error.** The book's rule is right and already decided; the code did not fully apply it.
`canSee`'s two optional trailing parameters, added by LB-766 without a type that forces every
caller to supply them, are why it was missed: nothing failed to compile when `linkPageState` and
the list kept calling it with the old, narrower shape. There was also no proof row exercising the
link page or the list against an Admin or a chat sharer together, so neither surface's gap showed
up as a failing test either.

## 5. Why missed, and the brothers hunted

- `canSee`'s `chat` and `admin` were optional (`chat?: PlaybookChatRights, admin?: boolean`), so a
  caller leaving one out still type-checked. Fixed by making the viewer a single required object
  (`PlaybookViewer`), so a caller that leaves a right out now fails to compile instead of failing
  to show the playbook.
- No proof row exercised `obj-lb-playbook.r.who-may-see-a-playbook` for the link page or the list
  against an Admin or a chat sharer; `proofs: []` on the rule. Fixed: proof rows added
  (`proof.playbook-admin-opens-a-restricted-playbooks-link`,
  `proof.playbook-outsider-is-refused-the-same-link`,
  `proof.playbook-chat-sharer-sees-a-draft-on-list-and-link`).
- Hunted for the same miss elsewhere: every other `canSee(` call site in `app/src` was checked
  (above table) — no further caller was missing a right. `canEdit`'s own optional `chat` parameter
  was not touched; every one of its callers already passes it, so it carries no equivalent gap today.

## 6a. A second bug, found browser-testing this PR (17 Nov)

The coordinator browser-tested #768 against QA (the branch running locally, signed in as hk and
as sujal) and found: hk (owner) shared a chat with sujal as Contributor; sujal, a plain user, did
not see hk's playbook on the Playbooks list at all, and opening the chat directly showed it
read-only — no composer, no edit fields, though a Contributor should get both.

Captured with a real call in the browser as sujal:
`POST /api/lookup?ByQuery=ROLE_MAPPING {scopeType:'service_hub_case', scopeId:'e_6afc2fd9…'}` →
`{"response":{"hasMore":false,"objects":[],"type":"HITS"}}` — HTTP 200, no error, completely
empty. The SAME lookup, asked by hk (who owns the chat), lists both rows (the app-wide team row
and sujal's own `u_518614_…` Contributor row). The platform only lists a chat's role mappings in
full to someone who may share it (its owner, in practice); everyone else's lookup always answers
empty, whether or not they personally hold a grant.

Also captured for sujal: the CASE RECORD read (`caseAccessRequest`, `storage_by_unifyapps_get_record_by_id`
with `includeRoleMappings: true`) returns `roleMappings: [{roleIds:["6ae5d9499bb47a32e2e92166"],
id:"u_518614_service_hub_case_e_6afc2fd9…", userId:"518614"}]` — sujal's own Contributor row,
scoped to him, readable by him even though the ROLE_MAPPING lookup is not.

**Root cause:** `caseAccessOf` (and so `usePlaybookChatRights`, used by the playbook page, the
chat gate and the link page), and the list's own `usePlaybooksChatAccess`, all read the
ROLE_MAPPING lookup and only fell back to the case record's own grants (`recordGrantsOf`) when the
lookup FAILED — never when it succeeded with an empty list. An empty list read as "holds no
grant" for anyone who is not the chat's owner.

**Class: code error.** `obj-lb-playbook.c.may-edit` / `obj-lb-playbook.r.editors-are-the-owner-and-chat-openers`
already say a Contributor edits a playbook they do not own; the book is right. Its existing proof
rows (`proof.playbook-chat-contributor-edits-commenter-reads` and its siblings) already use
non-Admin actors (Cara, Ben, Eli, Fay, Gus — Legal Seniors/Juniors, none a Legal Admin), so the
rows themselves were never the gap. The miss was in how they were actually run on QA: with an
Admin account standing in for the shared person (Admin's own lookup is readable, so the
empty-lookup path is never exercised). No book change needed; a note for the next QA pass on a
chat-sharing rule is in `bugs.md`.

**Fix:** `caseAccessOf` now treats an empty, succeeded lookup the same as a failed one — fall back
to the case record's own `roleMappings`. `usePlaybookChatRights` now reads `useCaseAccess`'s own
(now-correct) `canSend`/`canComment` directly instead of recomputing them from the raw lookup a
second time (dropping its own, separately-buggy `chatRightsOf(grants.mappings, …)` call and an
extra `grants.error` special case made redundant by the fallback). The list's
`usePlaybooksChatAccess` now reads the case record per distinct chat instead of the ROLE_MAPPING
lookup — the same one-request-per-distinct-chat cost as before, reading data this person can
actually see.

## 6. Not changed (left exactly as it stood)

The Word add-in's review picker (`app/src/review/logic/livePlaybooks.ts`, `visiblePlaybooks`) does
not check the Admin flag or a shared chat either, and this fix leaves that as it is: whether a
review may pick a PUBLISHED playbook the person can only see because they are an Admin or a chat
sharer is a product question this fix does not decide, per the coordinator (Sujal Aggarwal,
17 Nov): the picker's current behaviour stands.

## 6b. A third bug, found verifying the fix for 6a's REMOVED step (same day)

Browser-testing round 2 of 6a's fix (Contributor → Commenter → removed, non-Legal sujal), the
REMOVED step failed: after a Legal Admin removed sujal's access to the chat entirely, sujal still
saw the owner's playbook on the Playbooks list. The CONTRIBUTOR and COMMENTER steps had already
passed with the 6a fix in place.

**Captured with a real call:** the case record's `roleMappings`, read as sujal after removal, kept
his row — `{"roleIds":[],"id":"u_518614_service_hub_case_…","userId":"518614"}` — not deleted,
just emptied of roles. "Remove access" in the Share Chat dialog empties a role mapping row rather
than deleting it.

**Root cause:** `canSee`'s chat check (`if (viewer.chat) return true`) tested only whether a
`PlaybookChatRights` object was handed in, never what it granted. `usePlaybookChatRights` always
resolves to such an object once the case record loads (even `{canSend: false, canComment: false}`)
— it only returns `undefined` when the read itself fails or is denied, not when the person's own
row is simply empty. The list's `hasChatGrant`/`recordGrantsOf` had the identical gap at the row
level: they matched a row by its principal, never checked whether that row still names a role.

**Class: code error**, found immediately after fixing 6a — fixing the empty-lookup bug is what
made this one's own test case (REMOVED, re-tested after the fix) reachable for the first time; it
was not reachable before because the CONTRIBUTOR/COMMENTER steps were already broken. No book
change: `obj-lb-playbook.c.may-see` already means an actual grant, not a named-but-empty row.

**Fix:** `canSee` now checks `viewer.chat.canSend || viewer.chat.canComment`, never bare
truthiness. `recordGrantsOf` drops any row with an empty `roleIds`. `hasChatGrant` also guards on
`roleIds.length` directly, so it stays correct even if a future caller hands it rows from
somewhere other than `recordGrantsOf`. Re-tested: CONTRIBUTOR, COMMENTER and REMOVED all pass.
