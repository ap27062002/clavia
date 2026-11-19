---
slice: slice.lb-927-repo-group-icons
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-927
made_at: 2026-11-19T06:30:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: the Repository's group header pictures and row file tiles are matched in size

Read on branch fix/lb-927-repo-group-icons (PR #802), and on origin/main (9b3a508b) with `git show origin/main:<path>`.
On origin/main a group header drew its building or layers picture in a 24px box with a 1.25 stroke
(`.rp-grp-ic { ... width: 24px; height: 24px; ... }`, `strokeWidth="1.25"`), the LB-853 design's numbers. Each
Repository row drew the shared file tile every list page uses (`.mx-tile` 24 x 29, radius 4, a `var(--line)` border on
#FCFCFB, a 6.5px label), whose border turned the lighter `--line-strong` on row hover. On this branch the pictures are
25px with a 1.5 stroke, and a Repository row's tile is 19 x 23 in a 25 x 25 slot, radius 3.5, a #CAC3B7 border on
white, #D4CEC4 lines and a 5.5px #8D877D label, and it keeps that border on hover. Row height, indent, text, counts,
chevrons and menus are the same as on origin/main.

Step 0 (`skills_todo.py check --work prd-work`) exits 1. W1 counts 220 lines and W4 counts 67, all left by earlier
runs; none comes from this slice (this branch changes nothing in `prd-work/notes/`). As slice.lb-920-chat-boxes-grow
(#797) did, this slice went on, by the coordinator's word.

The inventory was made 2026-11-17, not today. The code reader was not run again. The only code this slice reads is
three frontend files, read directly on this branch, and no automation or stored record is involved.

Bug or feature: a bug, classed `code`. The book is right: the rule and the two screen rows say what each place shows
(a building or layers picture; a document icon), and the rule itself says "The picture and the weight are only how the
header looks". The book holds no pixel sizes; they are look and feel, as #797 kept its corner sizes out of the book.
`bugs.md` cites the origin/main code as its source, not `request`: the 24px, 1.25 look was built on purpose to the
LB-853 design (slice.repository-list-group-look-4), so nothing slipped past the line; LB-927 is a new look ask on top
of it. That is why no similar-bugs hunt runs.

## 1. The ask
> Repository → Group by Counterparty or Type. The group header icons (building, layers) are thin glyphs in a 24 × 24 box, while the file icons in the rows are much bigger 24 × 29 tiles, so headers and rows look mismatched.

> Nothing else changes: row height, row indent, header and row text (size, weight, colour), counts, chevrons and menus stay exactly as they are.

(Atlas LB-927. The ticket then lists the four icons' new values: the two header pictures 25px, stroke 1.5; the row's
DOC and PDF tiles 19 x 23 in a 25 x 25 slot, radius 3.5, border #CAC3B7, white fill, #D4CEC4 lines, 5.5px #8D877D label.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.icon-size | rule-differs | legal-repository-document.r.a-group-header-says-its-name-and-count | On origin/main GroupKindIc drew both pictures in a 24px box (.rp-grp-ic width: 24px; height: 24px) with strokeWidth 1.25, the LB-853 design's numbers, so beside the rows' 24 x 29 file tiles the header pictures looked thin and small. Now 25px, stroke 1.5 |
| rule-differs:screen.repository-list.row-open.file-tile-size | rule-differs | screen.repository-list.row-open | On origin/main a Repository row drew the shared file tile every list page uses (.mx-tile width: 24px; height: 29px; border-radius: 4px, var(--line) border on #FCFCFB, label 6.5px), and on hover its border went to the lighter --line-strong. Now a Repository-only 19 x 23 tile |

Seeds given to find_touched.py: legal-repository-document.r.a-group-header-says-its-name-and-count, screen.repository-list.row-open, screen.repository-list.group-header (the two gap rows' book ids, and the header's screen row).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | thing of the seed rule; no field, state or link of it changes | n/a: look only, nothing read or stored changes |
| legal-repository-document.r.a-group-header-says-its-name-and-count | part-6-vault/legal-repository-document/00-about.md | changes | seed | t.01, t.02, t.03, t.09 |
| screen.repository-list.group-header | screens/part-6-vault.md | changes | seed | t.01, t.02, t.03 |
| screen.repository-list.row-open | screens/part-6-vault.md | changes | seed | t.05, t.06, t.07, t.08, t.10 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: draws the group header (GroupKindIc) and each row's name cell with its file Tile |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the header picture's 25px box and the Repository-only file tile |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: groupPicture picks building or layers from the grouping |
| fe:clavia/shared/cells.tsx | n/a | n/a | yes | added by reader: the shared Tile every list draws |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the shared .mx-tile size and its hover border, which other lists keep |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A group header draws a building when grouped by Counterparty and layers otherwise, each on a 24 grid with a 1.5 stroke, in both places the header is drawn (the live list and the list held while it reloads). | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/repositoryView.ts "(groupBy === 'counterparty' ? 'building' : 'layers')" · fe:clavia/repository/RepositoryListScreen.tsx "groupPicture(by) === 'building' ? (" · fe:clavia/repository/RepositoryListScreen.tsx "them (LB-853, LB-927): 25px on a 24 grid, a 1.5 stroke." · fe:clavia/repository/RepositoryListScreen.tsx "<GroupKindIc by={held.group} />" | yes |
| t.02 | The header picture sits in a 25px box and is drawn 25px, in the light grey #BDB7AD. | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/repository.css "width: 25px; height: 25px; color: #BDB7AD;" · fe:clavia/repository/repository.css ".rp-grp-ic svg { width: 25px; height: 25px; }" | yes |
| t.03 | The header shows, in order, the chevron, the picture, the name, the count and a ⋯ button, and tells screen readers the name and the count in words. | screen.repository-list.group-header | fe:clavia/repository/RepositoryListScreen.tsx "<span className=\"rp-grp-t\">{name}</span>" · fe:clavia/repository/RepositoryListScreen.tsx "aria-label={`${name}, ${documentsWord(g.count)}`}" · fe:clavia/repository/RepositoryListScreen.tsx "label={`Actions for ${name}`}" | yes |
| t.05 | Each Repository row's name cell starts with a file tile that says doc or pdf. | screen.repository-list.row-open | fe:clavia/repository/RepositoryListScreen.tsx "<Tile kind=\"file\" ext={r.fileFormat === 'docx' ? 'doc'" · fe:clavia/shared/cells.tsx "{ext && <span className=\"mx-tile-ext\">{ext}</span>}" | yes |
| t.06 | Inside the Repository list the file tile is 19 x 23 with a 1px by 3px margin, so it fills a 25 x 25 slot, with radius 3.5 and a #CAC3B7 border on white. | screen.repository-list.row-open | fe:clavia/repository/repository.css ".rp-card .mx-tile--file { width: 19px; height: 23px; margin: 1px 3px;" · fe:clavia/repository/repository.css "border-radius: 3.5px; border-color: #CAC3B7; background: #FFF; }" | yes |
| t.07 | On row hover the tile keeps its #CAC3B7 border instead of the shared lighter hover border; the shared 1px lift still applies. | screen.repository-list.row-open | fe:clavia/repository/repository.css ".rp-card .pb-row:hover .mx-tile--file { border-color: #CAC3B7; }" · fe:clavia/clavia.css ".pb-row:hover .mx-tile, .mx-rev-row:hover .mx-tile { border-color: var(--line-strong); transform: translateY(-1px); }" | yes |
| t.08 | The tile's lines are #D4CEC4 and its doc or pdf label is 5.5px in #8D877D. | screen.repository-list.row-open | fe:clavia/repository/repository.css "repeating-linear-gradient(#D4CEC4 0 1px, transparent 1px 4px)" · fe:clavia/repository/repository.css "bottom: 3px; font-size: 5.5px; color: #8D877D;" | yes |
| t.09 | The header stays as tall as a document row (60px), its name semibold at 14px and its count 12px; a grouped row is still indented 46px. None of these lines changed on this branch. | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/repository.css "align-items: center; gap: 8px; min-width: 0; height: 60px; padding: 0;" · fe:clavia/repository/repository.css ".rp-grp-t { min-width: 0; font-size: 14px; font-weight: 600;" · fe:clavia/repository/repository.css ".pb-row.is-in-grp .pb-td-name { padding-left: 46px; }" | yes |
| t.10 | The new tile size is scoped to `.rp-card`, which only the Repository list draws; every other list and the Repository details switcher keep the shared 24 x 29 tile. | screen.repository-list.row-open | fe:clavia/repository/RepositoryListScreen.tsx "<div className=\"pb-card rp-card\">" · fe:clavia/clavia.css "width: 24px; height: 29px; border-radius: 4px;" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the pictures and tiles store nothing | 0 |
| used-by | grep `GroupKindIc`: only RepositoryListScreen, both header renders (live and held). grep `Tile kind="file"`: RepositoryListScreen, RepositoryDocumentPage and nine intake screens; only the first sits inside `.rp-card` | 0 |
| history | a look change writes no history row | 0 |
| timer | none | 0 |
| shared-code | `.mx-tile` and `.mx-tile--file` are shared by every list's Tile (clavia.css); the change overrides them only under `.rp-card` (grep `rp-card` outside CSS: two places, both in RepositoryListScreen) | 1 |
| copy | grep `rp-grp-ic` in prototype/src: the prototype keeps its own older 20px picture (prototype/src/repository.css), outside the code roots, left as is as slice.repository-list-group-look-4 left it | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the shared file Tile | every other list that draws it | none, code only | nothing breaks: the 19 x 23 tile and its kept hover border reach only the Repository list; the Repository details switcher, Requests, Projects and the intake screens keep the 24 x 29 tile | screen.repository-list.row-open | fe:clavia/repository/repository.css ".rp-card .mx-tile--file { width: 19px; height: 23px;" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the header pictures were 24px with a 1.25 stroke and the row tile was the shared 24 x 29 tile with the lighter hover border; t.01, t.02 and t.05 to t.08 hold only on this branch. t.03, t.09 and t.10 hold on both.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
