---
slice: slice.obj-lb-playbook-version-rules
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1374
made_at: 2026-11-29T17:00:00Z
status: draft
slice_kind: bug
---

# Today: the Versions list never names who wrote a version

The code was read on origin/main f4982109f.

## 1. The ask
> Version rows do not show who wrote each version

(Atlas LB-1374, from the automated QA run of 2026-11-28, case
qa.access.playbooks-publish.admin-publish-stamps-admin-as-author-r, which expects "screen: the v2 row
names the Admin as its author".)

Seeds given to find_touched.py: obj-lb-playbook-version.f.author,
obj-lb-playbook-version.r.the-author-is-the-platform-stamp, canvas.set-version.t.version-row.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | thing of canvas.set-version.t.version-row | n/a: what the canvas is does not change; only one row of its version list does |
| canvas.set-version | part-1-chat/canvas/set-version.md | reads | action of canvas.set-version.t.version-row; the list is the action's one control | n/a: the action's own rules keep their words; the pick still records which version is read |
| canvas.set-version.t.version-row | part-1-chat/canvas/set-version.md | changes | the screen text row that described the row without its author | t.01, t.02 |
| obj-lb-playbook-version | part-2-playbooks/obj-lb-playbook-version/00-about.md | reads | thing of the field and the rule the ask names | n/a: a version row and how it is written do not change |
| obj-lb-playbook-version.f.author | part-2-playbooks/obj-lb-playbook-version/00-about.md | reads | the field that already says the Versions list shows this person as the author | t.02 |
| obj-lb-playbook-version.r.the-author-is-the-platform-stamp | part-2-playbooks/obj-lb-playbook-version/00-about.md | reads | the rule that says the author is the platform's stamp of who ran the write | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: `VersionRows` draws each version row: its number, its title, the day, `' • '` and the time or Latest, and no author |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | added by reader: `toVersion` reads the author's name from the version row's owner as `by` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A version row draws the number, its title, the day, `' • '` and the time, or Latest on the newest, and nothing after them. | canvas.set-version.t.version-row | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{i === last ? <span className=\"ver-row-latest\">Latest</span> : at?.time}" | no |
| t.02 | The name of the person whose run wrote the version is already read off the version row, ready for a row to draw. | obj-lb-playbook-version.f.author | fe:clavia/playbooks/playbookModel.ts "const by = person(row.ownerUserId, row.by_label)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing on a version row is kept inside a JSON field for this row: the author is the row's own owner field, read straight through `toVersion`; grepped the inventory's json_id_paths for a playbook version holder: none | 0 |
| used-by | a version row is drawn only by `VersionRows`, which both the header switcher's menu and the name menu's Versions use; no other screen reads a version's author | 0 |
| history | a version row is written once and never changed, and drawing it writes no history row | 0 |
| timer | no scheduled job reads or draws a version row | 0 |
| shared-code | `VersionRows` is shared by the two menus but no other feature calls it; changing the words of a row changes both menus alike, which is what the book asks for | 0 |
| copy | a version is never copied; a playbook copy writes its own v1, and this change copies no row | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | canvas.set-version.t.version-row | the row reads v\<number\>, the version's own title, and the day and time it was taken, or Latest on the newest | the row draws exactly that and nothing after it, so it never names the author | wrong-fact |

## 7. Already true?
Answer: no
- t.02 holds; t.01 does not: the row stops at the time or Latest and names no author (d.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Where on the row the author's name sits, and what separates it from the day and time | no | t.01 |