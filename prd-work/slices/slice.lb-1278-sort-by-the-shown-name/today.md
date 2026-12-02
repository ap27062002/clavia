---
slice: slice.lb-1278-sort-by-the-shown-name
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1278-reader
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: sorting the Playbooks list by Name puts every untitled playbook first

## 1. The ask
> Sort by Name puts every Untitled playbook first

Atlas LB-1278, filed from the automated QA run of 2026-11-28, case
qa.flow.playbooks-list.sort-by-name, severity Normal, Type Bug, Dev Category UI.
The Name column shows "Untitled playbook" for a playbook with no name, but the Name sort ordered
by the stored name, which is empty for such a playbook, so Name ascending put every untitled row
first. Checked on the local dev server against QA after the fix, 2026-11-28: Name ascending starts
admin testing, ALoop Pb Plain..., Brambleworth...; descending reads WSP Global..., Vendor MSA...,
Untitled playbook copy, Untitled playbook, so the untitled rows sit under U.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: screen.playbooks-list-screen.sort, feat.playbooks-list.scope.search-and-sort, obj-lb-playbook.f.name.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbooks-list-screen.sort | screens/part-2-playbooks.md | changes | seed; the Name heading sorts the table, and today it sorts by a value the Name column does not show; the book text is kept, the code follows it | t.01, t.02 |
| feat.playbooks-list.scope.search-and-sort | part-2-playbooks/feature-playbooks-list.md | changes | seed; "a sort on each column: Name, ..."; a Name sort that does not follow the Name column misses it; the book text is kept, the code follows it | t.02, t.03 |
| obj-lb-playbook.f.name | part-2-playbooks/obj-lb-playbook/00-about.md | reads | seed; "An empty name shows as Untitled playbook" is the words the Name column shows and the sort must follow | t.01 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing the list rows are | n/a: the thing page is not changed; only the list's sort is |
| obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | reads | added by reader: a copy of an untitled playbook is stored as "Untitled playbook copy", so it already sorted under U and sits beside the untitled rows after the fix | t.05 |
| screen.playbooks-list-screen.search | screens/part-2-playbooks.md | reads | added by reader: the search box reads the stored name too, so "untitled" finds no playbook with no name (o.01) | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: the Playbooks list's columns; the Name column's cell and its sortValue, the code this slice changes |
| fe:clavia/shared/ListPage.tsx | n/a | n/a | yes | added by reader: the shared table; it sorts the rows in the browser by the pressed column's sortValue |
| fe:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | added by reader: the list's pure rules, where the fix adds the shown name |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json | 12 | 12 | yes | added by reader: the playbook object; its name field is shown as Untitled playbook when empty |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Name column's cell showed the stored name, or the words "Untitled playbook" when the name is empty (`p.name \|\| 'Untitled playbook'` before the fix, in the NameCell drawn just above the row's key marker), as the name field's book row says. | obj-lb-playbook.f.name | fe:clavia/playbooks/PlaybooksListScreen.tsx "<i hidden data-pb-key={p.playbook_key} />" | yes |
| t.02 | The Name column's sortValue was the stored name in lower case, `(p.name \|\| '').toLowerCase()` before the fix, so a playbook with no name sorted as the empty string, not as the words its cell shows. | screen.playbooks-list-screen.sort | fe:clavia/playbooks/PlaybooksListScreen.tsx "label: 'Name'," | no |
| t.03 | The table sorts in the browser by comparing the pressed column's sortValue with plain < and >, so the empty string comes before every other name ascending and after every name descending. The other columns sort by what they show (the owner column by the owner's shown name). | feat.playbooks-list.scope.search-and-sort | fe:clavia/shared/ListPage.tsx "(x < y ? -1 : x > y ? 1 : 0)" · fe:clavia/playbooks/PlaybooksListScreen.tsx "sortValue: (p) => p.ownerName.toLowerCase()," | no |
| t.04 | The search box matches the stored name, the owner's name and the description, so a playbook with no name is not found by "untitled". | screen.playbooks-list-screen.search | fe:clavia/playbooks/PlaybooksListScreen.tsx "searchText={(p) => [p.name, p.ownerName, p.description]" | yes |
| t.05 | The list opens sorted on Last updated, newest first; the Name sort is only used once a person presses the heading. | screen.playbooks-list-screen.sort | fe:clavia/playbooks/PlaybooksListScreen.tsx "defaultSort={{ key: 'updated', dir: -1 }}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the sort orders rows already read and stores nothing | 0 |
| used-by | grep app/src for the Name column's sortValue and for shownName: the Playbooks list is the one user; ListPage is shared, but this slice changes only the list's own column | 0 |
| history | the sort writes nothing, so it writes no history | 0 |
| timer | the sort runs on a press in the browser; no timer reads it | 0 |
| shared-code | ListPage's sort is shared by every list; this slice does not change it, only the value one column hands it | 0 |
| copy | grep app/src for "Untitled playbook": ClaviaCopilot, chatStore, projectPlaybooks, ConfirmDeletePlaybook, PlaybookView, PlaybookAgentThread and downloadPlaybook show the same words for an empty name; none of them sorts a list by name | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the sort stores nothing and no other code reads the Name column's sort value.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02, t.03 | screen.playbooks-list-screen.sort | a column heading, Name among them, sorts the table; a playbook with no name shows as "Untitled playbook" | the Name sort orders by the stored name, empty for an untitled playbook, so every untitled row comes first ascending and last descending, apart from where its shown name belongs | wrong-fact |

d.01 is a code error: the book is right, and its text is kept. The code follows it: the Name cell and
its sort value both use the shown name.

## 7. Already true?
Answer: no
- t.02 and t.03: the Name sort compares the stored name, so the untitled rows are not under U.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The search box reads the stored name (t.04), so typing "untitled" finds no playbook with no name, though the list shows those words. The book says search narrows "by name, owner and description" and does not say which name. Left as it is here; a question for the PM if it matters. | no | t.04 |
