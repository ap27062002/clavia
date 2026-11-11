---
slice: slice.obj-lb-playbook-comments-version-on-view
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb602
made_at: 2026-11-11T15:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-11.obj-lb-playbook-comments-version-on-view
---

# Today: a playbook's comments panel holds only the version on view

Read on `main` (2026-11-11) and on the fix branch. Apoorva Ankit chose A on LB-602; the rule is in the book first
(obj-lb-playbook 00-about, with its question and dec.2026-11-11.playbook-comments-show-the-version-on-view).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view.other-versions-shown | rule-differs | obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | the panel listed every other version's threads under On other versions, split by the newest version rather than the version on view, and the count took them all (LB-602) |

Seeds given to find_touched.py: the gap row's obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: the new rule from Apoorva Ankit's answer on LB-602 | t.01, t.02, t.03 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view; the change is which threads the panel shows, nothing stored | n/a: the change is in the browser only |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | yes | added by reader: the comments panel and the count helper |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the playbook canvas: which version is on view, the Comment button and the panel |
| fe:data/playbookComments.ts | n/a | n/a | yes | added by reader: reads the threads and the playbook's current version from the server |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The panel puts every thread whose version is not the one on view after the others, under its own heading, and the button counts every version's threads; it splits them by the playbook's newest version, so an older version on view shows the newest's threads first. | obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last" | no |
| t.02 | After the change the panel and the button take only the threads of the version on view; a thread with no version belongs to the newest. | obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | fe:clavia/playbooks/PlaybookComments.tsx "version == null ? true : t.version == null ? newest : t.version === version" | yes |
| t.03 | The canvas works out the version on view: the server's own number on the newest, the stored number on an older one. | obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const viewVersion = viewNewest ? (comments.currentVersion ?? versions[last]?.number) : versions[current]?.number" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | threads keep their version as before; nothing stored changes. none are the JSON paths near it; the change reads none | 0 |
| used-by | grep for PlaybookCommentsPane, openCount and usePlaybookComments in app/src: PlaybookArtifact only | 0 |
| history | the change writes no history row | 0 |
| timer | none | 0 |
| shared-code | the pane's card and status filter are shared with the request pane; their props are unchanged | 0 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | the panel holds only the threads of the version on view, and the count is that version's | every version's threads are listed, other versions under On other versions, and counted | wrong-fact |

## 7. Already true?
Answer: part
- t.02 and t.03 are the change on the fix branch; on main the code did otherwise (t.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
