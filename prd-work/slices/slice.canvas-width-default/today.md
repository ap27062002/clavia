---
slice: slice.canvas-width-default
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb525
made_at: 2026-11-10T12:00:00Z
status: draft
slice_kind: bug
---

# Today: the canvas opens at 54% of the main area

The width was read on `main` before PR #433 (origin/main, 2026-11-10). The quotes are on the PR branch, where the
default is 70% and a dragged width is unchanged.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.f.width.default-width | rule-differs | canvas.f.width | the layout's own width was 54% of the main area, so the canvas opened narrower and the chat wider than the PM asked for (LB-525) |

Seeds given to find_touched.py: canvas.f.width, canvas.set-width.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | the thing whose field holds the width; the fix changes only the default the field names | n/a: the fix changes only the default width |
| canvas.f.width | part-1-chat/canvas/00-about.md | changes | seed and gap row; its empty value means the layout's own width, now 70% | t.01, t.02 |
| canvas.x.nothing-stores-it | part-1-chat/canvas/00-about.md | changes | added by reader: its example says a reload puts the canvas back at the layout's own width | t.01 |
| canvas.set-width.r.neither-side-may-be-squeezed-away | part-1-chat/canvas/set-width.md | reads | added by reader: the 360-pixel floor the new default keeps for the conversation | t.03 |
| canvas.set-width.r.the-width-is-kept-when-the-drag-ends | part-1-chat/canvas/set-width.md | reads | added by reader: a dragged width still wins over the default | t.04 |
| canvas.set-width.x.the-width-is-kept-when-the-drag-ends | part-1-chat/canvas/set-width.md | changes | added by reader: its example starts at the layout's own width | t.01 |
| canvas.set-width.x.each-tab-keeps-its-own-width | part-1-chat/canvas/set-width.md | changes | added by reader: its example starts and stays at the layout's own width | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: `.main`'s `--artifact-w`, the grid columns that use it, and the comments-open layout that takes 0.75 of it |
| fe:clavia/artifact/ArtifactPanel.tsx | n/a | n/a | yes | added by reader: the split's drag, which sets `--artifact-w` in pixels and keeps the conversation at 360 |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: a width once dragged is put back on `.main` as `--artifact-w` in pixels |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | With no width dragged, the canvas takes the layout's own width: 70% of the main area on the PR branch (54% on main). | canvas.f.width | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" | yes |
| t.02 | The canvas column is the third grid column, sized by `--artifact-w`. | canvas.f.width | fe:clavia/clavia.css ".main[data-artifact=\"open\"] { grid-template-columns: minmax(0, 1fr) 7px var(--artifact-w); }" | yes |
| t.03 | A drag never leaves the conversation under 360 pixels, and the default keeps the same floor. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/artifact/ArtifactPanel.tsx "const w = Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360))" | yes |
| t.04 | A width once dragged is set on `.main` in pixels and wins over the default. | canvas.set-width.r.the-width-is-kept-when-the-drag-ends | fe:clavia/Shell.tsx "style={artifactW ? ({ '--artifact-w': `${artifactW}px` } as React.CSSProperties) : undefined}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the width is a CSS value and a number in the artifact store; nothing stores it on a record | 0 |
| used-by | grep for artifact-w in app/src: clavia.css (three rules), ArtifactPanel.tsx, Shell.tsx; the readers outside the canvas column are the comments-open layout, counted under shared-code | 0 |
| history | changing the layout's width writes nothing (canvas.history.none) | 0 |
| timer | none | 0 |
| shared-code | the comments-open layout takes 0.75 of `--artifact-w`, so it widens with the default | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the default canvas width | the chat's Comments pane layout | clavia.css | with Comments open the canvas is about 52% instead of about 40%; the conversation keeps its own minmax(0, 1fr) | canvas.f.width | fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 7px minmax(0, calc(var(--artifact-w) * 0.75)) var(--comments-w);" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the canvas opened at 54% (the old default the book named); the PM asked for about 70%, and the book and the code change together (t.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
