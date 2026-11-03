---
slice: slice.obj-lb-playbook-list-row-menu
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb309
made_at: 2026-11-02T22:25:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Playbooks list row menu holds six items, not Copy Link and Download

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| seed:obj-lb-playbook-the-list-row | rule-differs | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | The row menu holds View, Edit with Chat, Rename, Share, Duplicate and Delete, and no Copy Link or Download. Every copy is already named "<name> copy" (useClonePlaybook.ts clonedName), so that part is fixed. |

Seeds given to find_touched.py: obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | thing of the seed | n/a: the thing page itself; its rows are listed one by one |
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | part-2-playbooks/obj-lb-playbook/00-about.md | changes | seed; the menu holds six other items | t.01, t.02 |
| screen.playbooks-list-screen.copy-link | screens/part-2-playbooks.md | reads | added by reader: marked not built; write-back gives it a code source once built | t.04 |
| screen.playbooks-list-screen.download | screens/part-2-playbooks.md | reads | added by reader: marked not built, the code exists unmounted | t.03 |
| screen.playbooks-list-screen.row | screens/part-2-playbooks.md | reads | added by reader: the row itself still opens the playbook once View leaves the menu | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: the list and its row menu |
| fe:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | added by reader: `NOT_FOR_ARCHIVED`, the archived row filter |
| fe:clavia/playbooks/downloadPlaybook.tsx | n/a | n/a | yes | added by reader: `PlaybookDownload`, built and never mounted |
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: the copy-link helpers |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the title menu that keeps Rename, Clone, Restore and Delete |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every row's menu holds View, Edit with Chat, Rename, Share, Duplicate and Delete; the owner-only items are greyed for anyone else. | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'View', icon: 'look', onSelect: view }," | no |
| t.02 | An archived row drops Edit with Chat and Share. | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | fe:clavia/playbooks/PlaybooksListScreen.tsx "return archived ? items.filter((it) => !NOT_FOR_ARCHIVED.has(it.label)) : items" | no |
| t.03 | `PlaybookDownload` builds a Word file of the playbook, the owner's current text or else the published version, and nothing on main mounts it (grep for "<PlaybookDownload" finds none). | screen.playbooks-list-screen.download | fe:clavia/playbooks/downloadPlaybook.tsx "export function PlaybookDownload({ row, mine, onDone }" | yes |
| t.04 | `copyPlaybookListLink` copies a published playbook's link page, and nothing calls it; `copyPlaybookPageLink` copies the playbook's own page. The list has no Copy Link. | screen.playbooks-list-screen.copy-link | fe:data/playbookAccess.ts "copyUrl(listDetailsUrl(uniqueName), say)" | yes |
| t.05 | A row click opens the playbook, exactly as View does, so View can leave the menu with nothing lost. | screen.playbooks-list-screen.row | fe:clavia/playbooks/PlaybooksListScreen.tsx "const openRow = view" | yes |
| t.06 | The playbook's own title menu already holds Rename, Clone, Restore to drafts (archived) and Delete for the owner, and Clone for anyone else. | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "run: () => confirmDelete.ask(pb.name, onDelete) }," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON id path; the menu writes nothing | 0 |
| used-by | grep for callers of the list's Rename and Share dialogs | 1 |
| history | Copy Link and Download write nothing and no history row | 0 |
| timer | none: the menu has no timer | 0 |
| shared-code | `NOT_FOR_ARCHIVED` is read only by the list; `ListPage` rowMenu is shared with other lists, read | 0 |
| copy | Duplicate in the row menu copies a playbook; the title menu's Clone does the same | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | list row menu | Share dialog | `SharePlaybookDialog` | the list's Share is the only place that opens the Share dialog, which the PM decided to remove; it is left unused once Share leaves the menu | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | fe:clavia/playbooks/PlaybooksListScreen.tsx "{sharingKey && <SharePlaybookDialog playbookKey={sharingKey} onClose={closeShare} />}" |
| h.02 | copy | list row menu | playbook copy | Duplicate | Duplicate leaves the list; Clone in the title menu and on the link page stays | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'Duplicate', icon: 'copy', onSelect: (r) => void duplicateRow(r) }," |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | a row's menu holds Copy Link and Download only (target rule, decided) | six other items; Download and Copy Link are built but not in the menu | wrong-fact |

## 7. Already true?
Answer: no
- The menu holds six other items (t.01, t.02). Download and Copy Link exist but are not offered (t.03, t.04). The title menu part is already true (t.06).

Open PR #258 (branch fix/playbooks-list-menu-and-roles, not merged) already builds this menu: `playbookRowMenu` returns Copy Link and Download only, `copyRowLink` and `downloadsCurrent` in playbookListRules.ts, and the list mounts `PlaybookDownload`. It cannot be reused as-is: the same commits also add role gates (New Playbook for the Legal team only, an Admin sees every playbook), remove the Share dialog and edit prd/ pages, which are other book rows. The menu part (playbookListRules.ts menu functions, the list's rowMenu and the download mount) can be lifted onto a branch from main.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | What does Copy Link copy for a draft or archived playbook, which has no working link page? PR #258 copies the playbook's own page; the findings file lists it as a PM question (f.playbook-row-copy-link-on-a-draft). | no | t.04 |
| o.02 | What does Download give someone who is not the owner: the published version (as `PlaybookDownload` and PR #258 do), never the draft? It decides who can take draft text out of the app. | yes | t.03 |
