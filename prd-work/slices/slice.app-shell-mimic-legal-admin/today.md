---
slice: slice.app-shell-mimic-legal-admin
kind: today
from: pm-ask
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: hand-written with the PR (no gap row behind it)
made_at: 2026-11-10T00:00:00Z
status: draft
slice_kind: dev-tool
---

# Today: there is no way to walk the app as the legal admin without swapping accounts

## 1. The ask

Apoorva (PM), in chat, 2026-11-10: a button in the sidebar to mimic being the legal admin.
Clicking it saves a flag in sessionStorage so a reload keeps it, and while it is set the whole
app's UI layer treats the signed-in person as a legal admin. A dev and demo convenience, not a
product feature: no book page asks for it, and no gap row names it.

## 2. Rows it touches

No book row is added, changed or removed. The rules the switch plays with stay exactly as
decided — it only makes the UI answer them as a legal admin would:

| id | page | role | why |
|---|---|---|---|
| dec.2026-11-02.who-may-change-a-request | part-3-intake | reads | `isLegalAdmin` (Legal team AND the Teams-by-Roles Admin role) is what the widened session now passes |
| legal-request.r.roles-widen-who-may-read | part-3-intake | reads | `requestView` answers `legal` while the switch is on |
| legal-document.open-in-editor.r.who-may | part-4-documents | reads | `isLegalUser` passes: the widened roles include an Admin role in `LEGAL_ROLE_IDS` |
| legal-email.create.r.who-may | part-3-intake | reads | `canEmail` passes: the widened roles include `ADMIN_ROLE_IDS` |

Every one of these is enforced again by its automation on the server, and the switch does not
reach the server: the session the automations read is the real one.

## 3. Code read

| file | read | what it does here |
|---|---|---|
| fe:data/signedInUser.ts | yes | the one hook every screen test reads the session's roles and teams from |
| fe:data/members.ts | yes | the role and team ids, and the tests themselves (isLegalAdmin, onLegalTeam, requestView, canAssign, canWorkRequest, canEmail, isLegalUser) |
| fe:clavia/Shell.tsx | yes | the rail, where the switch sits above the signed-in person |
| fe:clavia/railStore.ts | yes | the house pattern for a storage-backed zustand store, which the new store follows |

## 4. What the code does now

| id | claim | source | agree |
|---|---|---|---|
| t.01 | Every screen test of who the person is reads `useSignedInUser`; nothing else calls `useGetApiUserContext` | grep: the only caller outside tests is fe:data/signedInUser.ts | yes |
| t.02 | On the PR branch, the switch widens that one hook's roleIds with `TEAM_ADMIN_ROLE_ID` and `ADMIN_ROLE_IDS`, and its teamIds with `LEGAL_TEAM_ID`, while `clavia.mimic-legal-admin` is `on` in sessionStorage | fe:data/signedInUser.ts "if (mimic)" | yes |
| t.03 | The switch is drawn at the rail's foot, above the signed-in person, with an On/Off pill and aria-pressed | fe:clavia/Shell.tsx "className=\"rail-admin\"" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the switch stores one sessionStorage key, `clavia.mimic-legal-admin`; nothing else reads it | 0 |
| used-by | grep for useMimicLegalAdmin in app/src: signedInUser.ts and Shell.tsx | 0 |
| shared-code | useSignedInUser is read by every role test, which is the point; the widening is behind the flag and off by default | 1 |

### Found
| id | kind | from | to | what breaks |
|---|---|---|---|---|
| h.01 | shared-code | the switch | every consumer of useSignedInUser | with the switch OFF the hook returns exactly what it returned before (same values, same memo); with it ON the UI draws legal-admin controls whose server calls can still refuse |

## 6. Book and code disagree

None. The book's who-may rules are unchanged and still enforced where they are decided to be
enforced — on the server. The UI layer's reading of them is what the switch widens, for the
signed-in tab only.

## 7. Already true?

Answer: no. Before the PR the only way to see the legal admin's UI was to hold the Legal team
and the Admin role on the real session.
