---
slice: slice.lb-1277-read-only-playbook-shows-its-version
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1277-reader
made_at: 2026-11-30T07:00:00Z
status: draft
slice_kind: bug
---

# Today: a read-only playbook shows no version mark, and the list counts clauses the reader cannot open

## 1. The ask
> LB-1277: a Playbook opened read only shows a small version mark in its header, like v1. It is the same as the list's Version column. For someone who is not the owner, the list's Clauses number counts the clauses of the published version they can open. So it matches what they see.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.open-playbook.r.always-starts-at-the-latest-version.lb-1277 | rule-differs | canvas.open-playbook.r.always-starts-at-the-latest-version | A playbook opened read-only shows no version mark in its header, and the Playbooks list's Clauses figure counts every clause row of the playbook rather than the published version's clauses, so it can differ from the version the person is shown (Atlas LB-1277) |
| rule-differs:canvas.set-version.r.an-older-version-is-read-only.lb-1277 | rule-differs | canvas.set-version.r.an-older-version-is-read-only | the same: the read-only mark is drawn as a read-only state and puts no version number on the header |
| rule-differs:obj-lb-playbook.r.the-list-figures.lb-1277 | rule-differs | obj-lb-playbook.r.the-list-figures | the same: the Clauses figure counts every clause row of every listed playbook, whatever version the reader is shown |

Seeds given to find_touched.py: canvas.open-playbook.r.always-starts-at-the-latest-version,
obj-lb-playbook.r.the-list-figures, canvas.set-version.r.an-older-version-is-read-only.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | reads | the thing both canvas rules are rules of | n/a: the frame's own shape does not change |
| canvas.f.vi | part-1-chat/canvas/00-about.md | reads | the version being read, which both rules read and this change marks on the header | t.01, t.05 |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | reads | the action whose rule gains the mark; the action itself opens the same way | n/a: no field, trigger or ripple of the open changes |
| canvas.open-playbook.r.always-starts-at-the-latest-version | part-1-chat/canvas/open-playbook.md | changes | the rule gains the header mark and becomes decided under the decision | t.01, t.02 |
| canvas.open-playbook.t.playbook-chat-shortcut | part-1-chat/canvas/open-playbook.md | reads | the screen-text row that names this rule; its words are unchanged | n/a: the row's words stay |
| canvas.open-playbook.x.always-starts-at-the-latest-version | part-1-chat/canvas/open-playbook.md | reads | the example of the rule; its "read back" line already reads the version tag | t.01 |
| canvas.s.older-version | part-1-chat/canvas/00-about.md | reads | the state both rules hold, and the state a read-only canvas is in | t.01, t.05 |
| canvas.set-version | part-1-chat/canvas/set-version.md | reads | the action that records the version the mark reads; it writes the same field as before | n/a: the pick and the field are unchanged |
| canvas.set-version.r.an-older-version-is-read-only | part-1-chat/canvas/set-version.md | changes | the rule says what the read-only mark puts on the screen | t.05 |
| canvas.set-version.t.version-row | part-1-chat/canvas/set-version.md | reads | the screen-text row that says the version tag reads v\<number\> of the version being read; it already matched | t.01 |
| canvas.set-version.x.an-older-version-is-read-only | part-1-chat/canvas/set-version.md | reads | the example of the read-only rule; it names no header mark | t.05 |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | reads | the ripple row: nothing happens to the playbook, and this change writes nothing | n/a: no link's answer changes |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing whose list figures rule changes | n/a: no field, state or link of the playbook changes |
| obj-lb-playbook.r.the-list-figures | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the rule says whose clauses the Clauses figure counts | t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | the playbook canvas: it resolves the version on screen, draws the header, and draws the one version mark the header had inside the switcher |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | the stored rows mapped onto the editor's view model; `viewedVersionIndex` and the new `listedVersionNumber` / `viewedVersionNumber` / `snapshotClauseCount` live here |
| fe:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | the list's per-row rules; `clauseCell` is the Clauses cell and `clauseCountFor` picks the count a row shows |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | the list: it reads the rows, the clause counts and the versions, and builds each row's Clauses and Version cells |
| fe:data/playbooks.ts | n/a | n/a | yes | the reads behind the list: the playbooks, the clause counts, and the new published-version read |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A read-only canvas marks the version on screen in its header as v\<n\>, and the number is the version's own, falling back to the number the Playbooks list's Version cell shows for that playbook, so the open playbook and its row cannot name two versions. | canvas.open-playbook.r.always-starts-at-the-latest-version | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const readOnlyVersion = latest ? null : viewedVersionNumber({ index: current, versions, fallback: row ? listedVersionNumber(row) : 1 })" · fe:clavia/playbooks/playbookModel.ts "return row.status === 'live' && row.published_version != null ? row.published_version : (row.version ?? 1)" | yes |
| t.02 | Before this change the header's only version tag was drawn inside the switcher, and the switcher is drawn only once there are two versions to switch between and never for the owner on the full page, so a read-only playbook with one version showed no mark at all. | canvas.open-playbook.r.always-starts-at-the-latest-version | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const switcher = versions.length >= 2 && !open.published" | no |
| t.03 | For a row that is not the reader's own, the Clauses figure counts the clauses of the published version's saved text — the version the row's Version cell names — and is a dash when that version is not in the read or its saved text cannot be read, never a number that may be wrong. | obj-lb-playbook.r.the-list-figures | fe:clavia/playbooks/playbookListRules.ts "const published = (args.versions.get(args.row.playbook_key) ?? []).find((v) => v.number === args.row.published_version)" · fe:clavia/playbooks/playbookListRules.ts "return snapshotClauseCount(published) ?? 'unknown'" | yes |
| t.04 | Before this change the figure counted every clause row of the playbook, so a playbook edited after it was published showed more clauses than the published version a non-owner is shown holds. | obj-lb-playbook.r.the-list-figures | fe:data/playbooks.ts "by.set(clause.playbook, (by.get(clause.playbook) ?? 0) + 1)" | no |
| t.05 | The read-only canvas is marked read-only on the shell, and until this change the rule named no version number on the header: the mark put nothing but the read-only state on the screen. | canvas.set-version.r.an-older-version-is-read-only | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON id path for these rows, and the change writes no record: grep app/src for `ver-tag` shows the mark is markup, and no stored field holds a version tag | 0 |
| used-by | grep app/src for `clauseCell`, `clauseCountFor`, `usePlaybookClauseCounts`, `usePlaybookPublishedVersions`, `listedVersionNumber`, `viewedVersionNumber`: the list and the review pane's `usePlaybookLibrary` are the callers; the pane reads the same counts and is left as it was, and the new helpers have one caller each | 0 |
| history | the change writes no record, so no history row and no Activity line: grep app/src for `history` in the files read shows none of them writing one | 0 |
| timer | no timer is involved: grep the files read for `setTimeout` shows the one 300 ms warm-up on the list, which no row figure and no canvas mark touches | 0 |
| shared-code | `clauseCell` and `clauseCountFor` are the list's own (`playbookListRules`), and `usePlaybookClauseCounts` is shared with `usePlaybookLibrary` (the review pane) whose rows are built by `toPlaybookRows` — it passes a count through unchanged, so nothing there moves; `usePlaybookPublishedVersions` is new and read by the list alone | 0 |
| copy | a copy of a playbook copies rows, never the list's cells or a canvas's header mark: `useClonePlaybook` and the duplicate automation are untouched | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: this change writes no record and reaches no stored id. What it changes is which already-read
number two screens show.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | canvas.open-playbook.r.always-starts-at-the-latest-version | before this change: which version a person is shown, and nothing about the canvas saying so on the screen | the header marked a version only inside the switcher, so a read-only playbook with one version showed none | missing-in-book |
| d.02 | t.04 | obj-lb-playbook.r.the-list-figures | before this change: the number of its clauses, counted from one read of the clause rows of every listed playbook | every clause row of the playbook was counted, whatever version the reader is shown | wrong-fact |
| d.03 | t.05 | canvas.set-version.r.an-older-version-is-read-only | before this change: the canvas is marked read-only and shows no banner, no way back and no restore | the same, and the mark put no version number on the header | missing-in-book |

d.01, d.02 and d.03 are book bugs: the code follows the decision of 2026-11-29 (Harshal Kotti,
Atlas LB-1277), which is now written on the three rows.

## 7. Already true?
Answer: part
- t.01: the owner's canvas already marks the version it is reading, in the switcher, beside a conversation and for anyone but the owner on the full page; a read-only canvas marks nothing.
- t.03: the list already names the published version in its Version cell (listedVersionNumber), so the version half was true and the Clauses half was not.
- t.02, t.04, t.05: not true; the two figures and the header mark are what this slice builds.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | No proof row in prd/proofs.md reads the header mark or the published-version clause count: the QA case qa.flow.playbooks-list.open-anothers-published-row-shows-published is the only statement of either, and a proof row is owed to write-proofs. | no | t.01, t.03 |
