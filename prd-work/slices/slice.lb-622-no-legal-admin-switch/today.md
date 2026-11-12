---
slice: slice.lb-622-no-legal-admin-switch
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-622
made_at: 2026-11-12T18:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.no-legal-admin-switch
skill_version: git:24bf3033 files:c680f140
---

# Today: the rail has no Legal admin switch; the screens follow the person's own access

Read on branch fix/lb-622-remove-legal-admin-toggle. On main the rail's foot drew a Legal admin switch, and while it was
on, useSignedInUser widened the session's teams and access with the Legal team and the Admin ones, so every screen that
reads that hook drew a legal admin's controls. On this branch the switch, its store and its styles are gone, and
useSignedInUser returns only what the platform session says.

## 1. The ask
> Please remove this toggle and keep permissions according to assigned user role as was done before.

(Atlas LB-622, QA, 12 Nov 2026, urgent.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.r.the-screens-follow-the-persons-own-access.a-switch-widens-the-screens | rule-differs | chat-thread.r.the-screens-follow-the-persons-own-access | a rail switch widens the session's teams and access, so the screens draw a legal admin's controls |

Seeds given to find_touched.py: chat-thread.r.the-screens-follow-the-persons-own-access (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | not touched | reached through chat-thread (thing of a seed); the change is which controls the screens draw, on screen only, and stores nothing on a conversation | n/a: not touched |
| chat-thread.r.the-screens-follow-the-persons-own-access | part-1-chat/chat-thread/00-about.md | changes | seed | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/signedInUser.ts | n/a | n/a | yes | useSignedInUser returns the session's own roleIds and teamIds, widened by nothing |
| fe:clavia/Shell.tsx | n/a | n/a | yes | the rail's foot draws only the signed-in person; the Legal admin switch is gone |
| fe:data/index.ts | n/a | n/a | yes | no longer re-exports the switch's store |
| fe:clavia/clavia.css | n/a | n/a | yes | the switch's styles are gone |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The roles the screens test are the session's own, with nothing added. | chat-thread.r.the-screens-follow-the-persons-own-access | fe:data/signedInUser.ts "const roleIds = data?.user?.roleIds ?? []" | yes |
| t.02 | The teams the screens test are the session's own user groups, with nothing added. | chat-thread.r.the-screens-follow-the-persons-own-access | fe:data/signedInUser.ts "const teamIds = (data?.user as { userGroups?: string[] } \| undefined)?.userGroups ?? []" | yes |
| t.03 | The rail's foot draws the signed-in person and no switch above them. | chat-thread.r.the-screens-follow-the-persons-own-access | fe:clavia/Shell.tsx "<RailUser name={signedInName} />" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the switch stored no record, only one sessionStorage key, `clavia.mimic-legal-admin` | 0 |
| used-by | grep for useMimicLegalAdmin, mimicLegalAdmin, rail-admin and clavia.mimic-legal-admin in app/src, tests included: signedInUser.ts, Shell.tsx, index.ts and clavia.css only, all changed; no test read the switch | 0 |
| history | the switch wrote no history row, and nothing on this branch writes one | 0 |
| timer | none | 0 |
| shared-code | useSignedInUser is read by 25 other files (requests, playbooks, chat, review); each already tested the session's own roles and teams, and now gets them unwidened, which is what the ticket asks | 0 |
| copy | a tab that had the switch on keeps a stale `clavia.mimic-legal-admin` key in sessionStorage until it closes; nothing reads it any more | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the rail's switch widens the session's teams and access; t.01 to t.03 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
