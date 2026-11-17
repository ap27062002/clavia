---
slice: slice.obj-lb-playbook-list-row-menu-owner-archive
kind: today
from: gaps
book: prd
as_built: same as book, before this slice's book change
inventory: prd-work/inventory.json
status: draft
slice_kind: bug
book_change: chg.2026-11-17.obj-lb-playbook-list-row-menu-owner-archive
---

# Today: the Playbooks list row menu offers Archive/Restore to a Legal Admin on a row they do not own, but not to the owner on their own row

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| found:playbooks-list-row-menu-owner-archive-restore | rule-differs | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | `rowMenuItems` in `fe:clavia/playbooks/playbookListRules.ts` computes `adminArchiver = !mine && mayDeletePlaybook(s.row, s.me)`, so Archive/Restore shows only for a Legal Admin on a row they do not own, never on the viewer's own row |

Found by Sujal Aggarwal reviewing #768 (LB-912, which added the non-owner Admin case but left the
owner's own row behind).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | part-2-playbooks/obj-lb-playbook/00-about.md | changes | seed; the row menu's Archive/Restore excludes the owner's own row | t.01 |
| screen.playbooks-list-screen.archive | screens/part-2-playbooks.md | changes | names who the item is shown to | t.01 |
| screen.playbooks-list-screen.restore | screens/part-2-playbooks.md | changes | names who the item is shown to | t.01 |
| screen.playbook-artifact.archive | screens/part-2-playbooks.md | reads | the title menu already offers the owner Archive on their own row — the standard this fix brings the list row menu up to | n/a |
| screen.playbook-artifact.restore-to-drafts | screens/part-2-playbooks.md | reads | the title menu already offers the owner Restore on their own archived row | n/a |

## 3. Code read
| file | read | what it does here |
|---|---|---|
| fe:clavia/playbooks/playbookListRules.ts | yes | `rowMenuItems`'s `adminArchiver` test; `playbookListRules.test.ts` |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | yes | mounts the row menu, wires `archive`/`restore` to `archiveOrRestoreRow`, already generic over owner and non-owner rows |
| fe:clavia/playbooks/playbookTitleMenu.ts | yes | the title menu's `titleMenuItems`, which already offers Archive/Restore to the owner on `mine` and to a non-owner Admin via `deleter` |
| fe:data/playbookAccess.ts | yes | `mayDeletePlaybook` (owner or Legal Admin) — the test Delete already uses on this same row menu |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `adminArchiver = !mine && mayDeletePlaybook(s.row, s.me)`; Archive/Restore is excluded whenever the viewer owns the row, even though the title menu offers the owner Archive/Restore on that same playbook and Delete on this same row menu uses `mayDeletePlaybook` with no owner exclusion | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | fe:clavia/playbooks/playbookListRules.ts "const adminArchiver = !mine && mayDeletePlaybook(s.row, s.me)" | no |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep for callers of `rowMenuItems` and `playbookRowMenu` | 1 (`PlaybooksListScreen.tsx`; `RepositoryListScreen.tsx` uses the sibling `repositoryRowMenu`, unrelated) |
| json | the menu writes nothing | 0 |

### Found
None beyond the one caller, already generic over who owns the row.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | "each item [is shown] only to whoever the same action lets in where the playbook itself offers it" — the title menu offers the owner Archive/Restore on their own row | the row menu's `adminArchiver` explicitly excludes the owner's own row | wrong-fact |

## 7. Already true?
Answer: no. The title menu side (`playbookTitleMenu.ts`) already matches the decided rule; only the
list row menu's `rowMenuItems` carries the gap.

## 8. Class
Code error, not a book error: the rule's words ("each item shown only to whoever the same action
lets in where the playbook itself offers it") already cover the owner's own row; `rowMenuItems`
simply added an extra `!mine` exclusion the rule never asked for when LB-912 first wired in the
non-owner Admin case. No sibling of this miss was found elsewhere in the book (searched every other
`r.the-list-row-menu-holds-copy-link-and-download`-style per-item gate in this file; each already
reads the owner in via its own `mine` branch, not an exclusion).
