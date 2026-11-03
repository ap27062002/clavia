---
slice: slice.conv-deleted-link-gone-person
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb291
made_at: 2026-11-02T22:15:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a person who is gone reads "Unknown user", not "Deleted user", on the Playbooks screens

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| seed:obj-lb-playbook-a-person-the | rule-differs | conv.deleted-link.r.a-gone-person-reads-deleted-user | userLabel answers "Unknown user" for any id the platform does not name, and the owner cell in the dialogs does the same, so a gone person reads "Unknown user". |

Seeds given to find_touched.py: conv.deleted-link.r.a-gone-person-reads-deleted-user.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| conv.deleted-link.r.a-gone-person-reads-deleted-user | conventions/deleted-link.md | changes | seed; the code shows "Unknown user" for a gone person | t.01, t.04, t.05, t.06 |
| conv.deleted-link.r.a-person-not-named-reads-unknown-user | conventions/deleted-link.md | reads | added by reader: the sibling rule keeps "Unknown user" for a person who is not gone, so the fix must tell the two apart | t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/users.ts | n/a | n/a | yes | added by reader: the name lookup, `UNKNOWN_USER` and `userLabel` |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: the list's Owner column |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | added by reader: the playbook's owner, last editor and each version's author |
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | added by reader: the Share dialog's owner row and people list |
| fe:clavia/chat/ChatComments.tsx | n/a | n/a | yes | added by reader: the comments panel the playbook chat also shows |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `userLabel` answers "Unknown user" for every id the lookup did not name, whether the person is gone or not. | conv.deleted-link.r.a-gone-person-reads-deleted-user | fe:data/users.ts "return names.get(v) ?? UNKNOWN_USER" | no |
| t.02 | The lookup asks the platform for app users by id and keeps only the ones it names; a gone person and a person the platform will not name are both simply absent. Nothing in users.ts reads a deleted or erased flag (grep for "delet" and "erase" finds none in code). | none | fe:data/users.ts "filter: { field: 'id', op: 'IN', values: ids }" | not-in-book |
| t.03 | A person the platform will not name reads "Unknown user", as the sibling rule wants. | conv.deleted-link.r.a-person-not-named-reads-unknown-user | fe:data/users.ts "export const UNKNOWN_USER = 'Unknown user'" | yes |
| t.04 | While the names are loading, or when every lookup page fails, the names map is empty, so every person reads "Unknown user" for that time. | none | fe:data/users.ts "const names = data?.names ?? NO_ONE" | not-in-book |
| t.05 | The list's Owner column reads through `userLabel`. | conv.deleted-link.r.a-gone-person-reads-deleted-user | fe:clavia/playbooks/PlaybooksListScreen.tsx "ownerName: userLabel(names, p.ownerUserId)," | no |
| t.06 | The playbook's owner and last editor fall back to `UNKNOWN_USER`; a version's author falls back to the stored `by_label`, then to `UNKNOWN_USER`. | conv.deleted-link.r.a-gone-person-reads-deleted-user | fe:clavia/playbooks/playbookModel.ts "owner: userName(row.ownerUserId) \|\| UNKNOWN_USER," | no |
| t.07 | The Share dialog's owner row has its own "Unknown user" words, and a shared person the lookup does not name is dropped from the list rather than shown as gone. | conv.deleted-link.r.a-gone-person-reads-deleted-user | fe:clavia/playbooks/playbookRowDialogs.tsx "if (!name && !namesLoading) return []" | no |
| t.08 | The ids '', '0' and '-1' (the platform itself) are never looked up, so they also read "Unknown user". | none | fe:data/users.ts "const NOT_A_USER = new Set(['', '0', '-1'])" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON id path; grep for ownerUserId and shared_with in the playbook files: ids live on the row, not in JSON | 0 |
| used-by | grep for used_by and in-use checks around users: none | 0 |
| history | read toVersion: a version row keeps a stored `by_label` beside the user id | 1 |
| timer | inventory automations that read users: none on a timer | 0 |
| shared-code | grep for UNKNOWN_USER, userLabel and the literal 'Unknown user' in app/src | 1 |
| copy | grep for copies of user names: none copied into playbook rows | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | history | version row | person | `by_label` on the version row | a gone author with a stored label reads the label, not "Deleted user"; the fix must decide which wins | conv.deleted-link.r.a-gone-person-reads-deleted-user | fe:clavia/playbooks/playbookModel.ts "const by = userName(row.ownerUserId) \|\| row.by_label?.trim() \|\| UNKNOWN_USER" |
| h.02 | shared-code | ChatComments, ShareChat | person | their own 'Unknown user' literals | the playbook chat's comments panel (part-1 code) keeps "Unknown user" for a gone author unless it is changed too | conv.deleted-link.r.a-gone-person-reads-deleted-user | fe:clavia/chat/ChatComments.tsx "const name = (id && names.get(id)) \|\| 'Unknown user'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.05, t.06, t.07 | conv.deleted-link.r.a-gone-person-reads-deleted-user | a gone person reads "Deleted user" on every Playbooks screen (target rule, decided) | every unnamed person reads "Unknown user"; the Share dialog drops a gone shared person | wrong-fact |
| d.02 | t.02, t.04, t.08 | conv.deleted-link.r.a-person-not-named-reads-unknown-user | "Deleted user" only for a person really gone; "Unknown user" for one not named | the code cannot tell gone from not named, nor from names still loading or a failed lookup | missing-in-book |

## 7. Already true?
Answer: no
- A gone person reads "Unknown user" everywhere (t.01, t.05, t.06), and is dropped from the Share list (t.07).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | How does the app know a person is gone, not just unnamed? The platform lookup answers the same (absent) for both. It needs a platform signal (a lookup that returns deleted users, or a flag), or a PM call on what to show when it cannot tell. | no | t.02, t.08 |
| o.02 | While names load or the lookup fails, what shows: a placeholder, or "Unknown user"? Never "Deleted user". | no | t.04 |
| o.03 | Does a stored `by_label` on a version win over "Deleted user" for a gone author, and is the playbook chat's comments panel in scope? | no | h.01, h.02 |
