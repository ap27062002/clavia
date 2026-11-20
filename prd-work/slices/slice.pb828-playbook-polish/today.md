---
slice: slice.pb828-playbook-polish
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: claude-sonnet-5
made_at: 2026-11-20T14:40:00Z
status: draft
slice_kind: bug
---

# Today: the book catches up with PR #828's playbook polish

## 1. The ask
> From Saumya's Slack thread (20 Nov, #C0CCBJZA7M3), four UI issues on UAT: (1) the playbook
> details page shows a blank white page with one grey line "Opening the playbook…"; (2) the
> Status filter menu has no icons; (3) the chat header's divider does not join a docked canvas;
> (4) the typing dots overlap the jump-to-latest arrow. Round 2, same thread: "what does orange
> mean" (the comment status tabs), "redundant tips" (Publish's held-back tooltip), "why is it copy
> link button name?", and "unpolished readability wise" (Share dialogs, banner text). Round 3:
> "readability of this modal is on the floor" (Share Chat) and "flickering when opening a
> playbook". Round 4 (Sujal): "playbook url not used here" — show the full URL.

(The same round's "send to clavia not working?" report is its own bug, `bug.send-to-clavia-has-no-book-row`,
moved to its own slice, `slice.send-to-clavia-open-chat`, with its own PR, book rows and proofs.)

This slice is not driven by a confirmed row in `prd-work/gaps/gaps.json` (no gap row exists for
`slice.pb828-playbook-polish`): the book pages, examples, questions, decisions and proofs this
change needed were written directly, through write-prd, while PR #828 was built, and are already
on this branch (`prd/part-2-playbooks/obj-lb-playbook/00-about.md`,
`prd/part-2-playbooks/obj-lb-playbook-clause/00-about.md`, `prd/screens/part-1-chat.md`,
`prd/screens/part-2-playbooks.md`, `prd/proofs.md`). This `today.md` re-reads the code against
those already-written rows, for the record the slice-path check asks for.

Seeds given to find_touched.py:
obj-lb-playbook.r.a-link-opens-one-playbook, obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses,
screen.canvas.k.before-first-answer, screen.playbooks-list-screen.status-filter,
screen.thread-screen.comment, screen.url-field, screen.url-field.copied-copy-link,
screen.publish-playbook-dialog.publish-changes-publish.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing both changed rules belong to | n/a: thing row, no behaviour of its own |
| obj-lb-playbook-clause | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | the thing the sheet-read rule belongs to | n/a: thing row, no behaviour of its own |
| obj-lb-playbook.r.a-link-opens-one-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the opening wait now names the frame it shows | t.01 |
| obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | part-2-playbooks/obj-lb-playbook-clause/00-about.md | changes | the sheet's own wait shows the same frame, shimmering | t.02 |
| screen.canvas.k.before-first-answer | screens/part-1-chat.md | changes | the docked canvas's playbook wait also shows the frame | t.03 |
| screen.playbooks-list-screen.status-filter | screens/part-2-playbooks.md | changes | the filter's menu rows now carry the table's own status marks | t.04 |
| screen.thread-screen.comment | screens/part-1-chat.md | changes | the Comment control now draws the bubble-with-lines mark | t.05 |
| screen.url-field | screens/part-2-playbooks.md | changes | the field now shows host + mount path, not a bare path | t.06 |
| screen.url-field.copied-copy-link | screens/part-2-playbooks.md | changes | the control is an icon tipped Copy link, then Copied | t.07 |
| screen.publish-playbook-dialog.publish-changes-publish | screens/part-2-playbooks.md | changes | the held-back tooltip is left out when it repeats the URL line | t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookOpening.tsx | n/a | n/a | yes | the shared opening frame: bar, clause index, sheet, in grey, shimmering, no fade-in |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | uses PlaybookOpening at the row-read and clause-read waits |
| fe:clavia/artifact/ArtifactViewer.tsx | n/a | n/a | yes | docked-canvas Suspense fallback uses PlaybookOpening for a playbook, a bare `<div>Opening…</div>` otherwise |
| fe:clavia/playbooks/PlaybookDetailsPage.tsx | n/a | n/a | yes | "Opening the playbook…" words, passed into PlaybookOpening on the link page |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | `!read.loading && !read.row` gates the gone/broken state after the frame |
| fe:data/playbooks.ts | n/a | n/a | yes | `CLAUSES_LIMIT = 300`; one read of the clauses, in sheet order |
| fe:clavia/clavia.css | n/a | n/a | yes | `.pbv-opening` shimmer keyframes and the no-fade-in rule for the frame and the playbook over it |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | yes | StatusFilter with `statuses={['open', 'resolved']}` |
| fe:data/playbookAccess.ts | n/a | n/a | yes | `path with no scheme` comment for the URL field |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | `STATUS_MARK` map; `setStatus(x.key)`; the status menu's `StatusGlyph` per row |
| fe:clavia/chat/PopMenu.tsx | n/a | n/a | yes | the optional `mark` node a menu entry can draw beside its label |
| fe:clavia/chat/ChatComments.tsx | n/a | n/a | yes | the Comment button now draws the comment-bubble-with-lines mark, `aria-pressed={open}` |
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | n/a | n/a | yes | `UrlField`, `linkHost()`, the Copy link/Copied icon, Publish's held-back tooltip logic |
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | `StatusFilter`: each status tab wrapped in `Tip` with `"${COMMENT_STATUS_LABEL[key]} threads"` |

None of these files are versioned (`<name>_<n>.<ext>`) book sources; they are plain frontend
files, so T5 (highest version) does not apply to them.

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The link page's opening wait shows the playbook's own frame (bar, clause index, sheet) in grey, with "Opening the playbook…" on the sheet, not a bare line. | obj-lb-playbook.r.a-link-opens-one-playbook | fe:clavia/playbooks/PlaybookDetailsPage.tsx "Opening the playbook…" · fe:clavia/playbooks/PlaybookOpening.tsx "A playbook while it opens: its own frame — the bar, the clause index and the sheet — drawn" | yes |
| t.02 | The sheet's own clause read (up to 300 rows, one read) shows the same frame, shimmering, while it waits, with no fade-in once it answers. | obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | fe:data/playbooks.ts "CLAUSES_LIMIT = 300" · fe:clavia/clavia.css "its frame in grey, shimmering, with the words on the sheet" | yes |
| t.03 | The docked canvas's Suspense fallback draws the same PlaybookOpening frame for a playbook (a bare "Opening…" line for every other artifact kind). | screen.canvas.k.before-first-answer | fe:clavia/artifact/ArtifactViewer.tsx "artifact.type === CanvasType.Playbook ? <PlaybookOpening>" | yes |
| t.04 | The status filter's menu rows carry the same StatusGlyph mark as the table's own Status cell, keyed off a status-to-mark map; "Any status" carries an empty ring. | screen.playbooks-list-screen.status-filter | fe:clavia/playbooks/PlaybooksListScreen.tsx "const STATUS_MARK: Record<PlaybookStatus \| 'any', StatusMark> = { any: 'ring', live: 'done', draft: 'half', archived: 'dash' }" | yes |
| t.05 | The chat header's Comment control draws the same comment-bubble-with-lines mark the playbook and request Comment buttons draw. | screen.thread-screen.comment | fe:clavia/chat/ChatComments.tsx "the comment bubble with lines the playbook's and the request's Comment buttons draw; a" | yes |
| t.06 | The Publish dialog's Playbook URL field shows the whole link (host and mount path, no scheme, then the name) rather than a bare path. | screen.url-field | fe:data/playbookAccess.ts "path with no scheme, so the field reads as the whole link Copy link copies, not a bare path." | yes |
| t.07 | Copy link stays an icon before and after publish; its tooltip reads "Copy link" and switches to "Copied" once pressed, held back (disabled) until the link has a name. | screen.url-field.copied-copy-link | fe:clavia/playbooks/PublishPlaybookDialog.tsx "aria-label={copied ? 'Copied' : 'Copy link'} data-copied={copied \|\| undefined} disabled={!copyName} onClick={() => void copy()}>" | yes |
| t.08 | Publish's held-back tooltip is left out when the line under the URL already gives the same reason, so the two do not repeat each other. | screen.publish-playbook-dialog.publish-changes-publish | fe:clavia/playbooks/PublishPlaybookDialog.tsx "why Publish is held back, in its tooltip — unless the line under the URL already says it" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grepped `clavia/` for other callers of `PlaybookOpening`, `PopMenu`'s `mark` prop, `.cv-case-head`, and `StatusFilter` | 0 |
| history | grepped `clavia/playbooks/` and `data/playbooks.ts` for a history or audit write touched by this slice's rows | 0 |
| timer | grepped for a scheduled job, poll or timeout that reads any of these rows | 0 |
| shared-code | `StatusFilter` (CommentsPane.tsx) is shared by the Request intake pane and the Playbook comments panel; `PopMenu`'s new `mark` prop is optional and every other caller passes none | 1 |
| copy | none of the touched rows are a copy/duplicate of another thing | 0 |
| json | grepped the inventory's `json_id_paths` and the touched files for a playbook, clause or chat id kept inside a stored JSON blob (a filter's rule tree, a header id); none of this slice's rows touch a filter, automation config or anything that stores one | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | CommentsPane.tsx StatusFilter | PlaybookComments.tsx, CommentsPane's own request-intake caller | the `Tip` wrapper this slice adds inside `StatusFilter` | the new tooltip wrapping applies to every caller of `StatusFilter`, not only playbooks; the request intake pane's own status tabs (open, replied, resolved) now also get a tooltip, which the book has not written a row for on that screen | none | fe:clavia/intake/CommentsPane.tsx "Tip key={key} label={`${COMMENT_STATUS_LABEL[key]} threads`}" |

## 6. Book and code disagree
No claim's `agree` is `no` or `not-in-book`: t.01 through t.08 all agree with the book, because the
book pages for this slice were written from this same code while PR #828 was built. The
shared-code consequence found in section 5 (h.01) is not a disagreement about what any row says —
no row exists yet, on either screen, for the tooltip `StatusFilter` now draws — so it is carried
as open point o.01 instead, for decide-cases to turn into a screen row or merge into the existing
one.

## 7. Already true?
Answer: no
- The code already does what the book's new and changed rows say (t.01 through t.08, all `agree: yes`), because the book pages for this slice were written from this same code while PR #828 was built. What the book does not yet say is the shared-code side effect in section 5 (h.01): the request-intake pane's status tabs picked up the same tooltip as the playbook panel's, with no row of their own.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Should the request-intake comments pane's status tabs get their own screen row for the new "<Status> threads" tooltip (same shared control, a different screen), or is one shared `screen` row across both panes enough? | no | h.01 |
