---
slice: slice.lb-1168-link-page-is-its-own-page
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1168-reader
made_at: 2026-11-30T14:50:00Z
status: draft
slice_kind: bug
---

# Today: a playbook's link page, and whether the canvas rules own it

Three canvas rules and one screen-text row named a playbook opened full screen "from a list or from
its link", so the book read `/playbooks/<name>/details` as a canvas the Playbooks list opened. The
code draws that page as a page of its own: Home in the header, no Close, no Full screen, and no
`fromList` mark. Engineering decided it on 2026-11-29 (Harshal Kotti, a standard-UI point, two-way):
the link page is a page of its own with Home
(dec.2026-11-29.b-the-playbook-link-page-is-its-own-page). The book's words are changed here; the code
already does what they then say, so this slice holds the book fix alone.

The code was read on origin/main (761d10de5).

## 1. The ask
> Ask PM: should a Playbook's link page have Close back to the list

(Atlas LB-1168, Book id canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list, status
Dev Blocked. It was put to the PM as a question and answered by engineering on 2026-11-29, Harshal
Kotti: the link page is a page of its own with Home, a standard-UI point and a two-way door, so no
person on the PM team needs to answer it.)

The gap row the build first wrote for this ticket is `dropped`: the book was wrong, not the code (the
code already draws the link page with Home and no Close), so the slice holds the book fix alone
(chg.2026-11-29.lb-1168-the-link-page-is-its-own-page) and the QA case that reads it. Nothing is built
and decide-cases does not run.

Seeds given to find_touched.py: canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list, canvas.close.t.close, canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.open-playbook.r.a-list-opens-it-full-screen.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | part-1-chat/canvas/close.md | changes | seed and gap row; the rule's words named the link page and no longer do, so a playbook opened from a list goes back to the list and the link page is left to its own rule | t.03, t.04 |
| canvas.close.t.close | part-1-chat/canvas/close.md | changes | seed; the Close row said "from a list or from its link" and now says "from a list", since no Close is drawn on the link page | t.02 |
| canvas.close.t.back | part-1-chat/canvas/close.md | reads | names the close rule; its words "Back to Playbooks" hold on a canvas opened from a list, unchanged | n/a: the row is not changed |
| canvas.close.x.a-canvas-opened-from-a-list-closes-back-to-the-list | part-1-chat/canvas/close.md | reads | the rule's example; it gives a playbook opened from the Playbooks list, so its words hold unchanged | n/a: the example is not changed |
| canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen | part-1-chat/canvas/set-expanded.md | changes | seed; drops "or from its link" and names the new decision | t.01, t.05 |
| canvas.set-expanded.t.missing-on-a-list-canvas | part-1-chat/canvas/set-expanded.md | changes | names the rule this decision changes, so it names the decision too; its own words about a canvas opened from a list are unchanged | t.01 |
| canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen | part-1-chat/canvas/set-expanded.md | reads | the rule's example; it opens PB-1 from the Playbooks list, so its words hold | n/a: the example is not changed |
| canvas.open-playbook.r.a-list-opens-it-full-screen | part-1-chat/canvas/open-playbook.md | changes | seed; the link page leaves the list of ways in that open full screen over the list, and the rule says in one line that it is a page of its own with Home | t.06 |
| canvas.open-playbook.x.a-list-opens-it-full-screen | part-1-chat/canvas/open-playbook.md | reads | the rule's example; Priya opens PB-1 from the Playbooks list, so its words hold | n/a: the example is not changed |
| canvas.close | part-1-chat/canvas/close.md | reads | the action the close rule belongs to; its who_may and started_from are unchanged | n/a: the action is not changed |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | reads | the action the open rule belongs to; unchanged | n/a: the action is not changed |
| canvas.set-expanded | part-1-chat/canvas/set-expanded.md | reads | the action the full-screen rule belongs to; unchanged | n/a: the action is not changed |
| canvas | part-1-chat/canvas/00-about.md | reads | the thing all three rules belong to; unchanged | n/a: the thing is not changed |
| canvas.f.from-list | part-1-chat/canvas/00-about.md | reads | named by the close rule; the mark is set by the list's own way in and by a project page's item, never by the link page | t.04 |
| canvas.f.expanded | part-1-chat/canvas/00-about.md | reads | named by the full-screen rule and the open rule; unchanged | t.01 |
| canvas.s.full-screen | part-1-chat/canvas/00-about.md | reads | named by the full-screen rule and the open rule; the link page is full:true too, but it is not a from-list canvas | t.01 |
| canvas.s.closed | part-1-chat/canvas/00-about.md | reads | named by the close rule; unchanged | t.03 |
| dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list | decisions/dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list.md | reads | the earlier decision of the same day: it settles where the link page's own Home goes (the Playbooks list), and this slice's decision keeps it | t.03 |
| dec.2026-11-29.b-the-playbook-link-page-is-its-own-page | decisions/dec.2026-11-29.b-the-playbook-link-page-is-its-own-page.md | not touched | the decision this ticket carries; it names the rows whose words change and settles the ask | n/a: a decision page carries no claim of the code |
| q.canvas-a-list-canvas-can-never-leave-full-screen | part-1-chat/canvas/set-expanded.md | reads | names the full-screen rule; the question is about a canvas opened from a list, which the link page is not, so the question still stands for the list canvases | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookDetailsPage.tsx | n/a | n/a | yes | added by reader: the link page's address; it opens the artifact with page: true, which is what makes the page a page of its own rather than a canvas the list opened |
| fe:clavia/artifact/viewers/leadButton.ts | n/a | n/a | yes | added by reader: the one helper that picks the header's lead button and where a close goes, by `page` and `fromList` |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the header itself — the lead button, the Close button drawn only when the page flag is false, the full-screen control drawn only when the canvas is neither a page nor a from-list canvas |
| fe:clavia/screens/PlaybooksScreen.tsx | n/a | n/a | yes | added by reader: the way in from the Playbooks list, which sets fromList: true |
| fe:clavia/projects/ProjectPage.tsx | n/a | n/a | yes | added by reader: the project page's own item, the second way in that sets fromList: true |
| fe:clavia/artifact/ArtifactPanel.tsx | n/a | n/a | yes | added by reader: the frame that closes the canvas on a page move, the rule beside this one |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: a list row's own click, which for anyone but the owner navigates to the link page and marks the navigation state as from the list |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A playbook's link page opens the canvas frame as a page: `page: true` with `published: true`, so it is read-only and its header carries the page's own lead button. | canvas.open-playbook.r.a-list-opens-it-full-screen | fe:clavia/playbooks/PlaybookDetailsPage.tsx "published: true, page: true, fromList" | yes |
| t.02 | No Close button is drawn on the link page: the Close control is drawn only where the open artifact's `page` flag is false, and the link page sets it true. | canvas.close.t.close | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{!open.page && (" | yes |
| t.03 | The link page's lead button reads either Back or Home; it reads Home when the page was not opened from a list. | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | fe:clavia/artifact/viewers/leadButton.ts "if (open.page) return open.fromList ? { label: 'Back', icon: 'back' } : { label: 'Home', icon: 'home' }" | yes |
| t.04 | What the link page's lead button closes to is the Playbooks list, and so does a canvas opened from the list: one helper sends both there and a canvas beside a chat nowhere. | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "closeTo(open, close, navigate)" | yes |
| t.05 | The full-screen control is not drawn on the link page, and not on a canvas that is both from a list and full screen. | canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{!full && !open.page && (" | yes |
| t.06 | The list's own way in sets both `full: true` and `fromList: true` on the playbook's own address, which is what marks a canvas as opened from a list. | canvas.open-playbook.r.a-list-opens-it-full-screen | fe:clavia/screens/PlaybooksScreen.tsx "openArtifact(playbookArtifact(playbookId), { route: pathname, full: true, fromList: true })" | yes |
| t.07 | A project page's own item opens the same address with `full: true, fromList: true`, so it is one of the from-list ways in as well. | canvas.open-playbook.r.a-list-opens-it-full-screen | fe:clavia/projects/ProjectPage.tsx "openArtifact(playbookArtifact(it.ref), { route: `/playbooks/${it.ref}`, full: true, fromList: true })" | yes |
| t.08 | The link page never passes `fromList: true` by itself: its flag comes only from what a row of the list put in the navigation state, so an address typed or opened from a link reaches it with no from-a-list mark. | canvas.open-playbook.r.a-list-opens-it-full-screen | fe:clavia/playbooks/PlaybookDetailsPage.tsx "const fromList = !!(navState as { fromList?: boolean } \| null)?.fromList" | yes |
| t.09 | A move to another page closes the canvas frame, whichever page it was opened for. | canvas.close.r.any-route-change-closes-it | fe:clavia/artifact/ArtifactPanel.tsx "if (o && pathname !== o.route) close()" | yes |
| t.10 | A list row's own click by anyone but the owner goes to the link page and marks the navigation state as from the list, so that page's lead control reads Back rather than Home and goes back to the list. | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ state: { fromList: true } }," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep the app and the inventory's json_id_paths for `fromList`, `page` and the playbook key kept in a stored field | 0 |
| used-by | grep the app for every reader of `open.page` and `open.fromList` | 0 |
| history | the three rules write no activity or audit row and the playbook's own history is untouched | 0 |
| timer | no scheduled job reads the canvas frame or the playbook's link page | 0 |
| shared-code | the lead button and the close helper are shared by the list canvas, the page and the gone page, and this change reads them only | 0 |
| copy | Clone carries no canvas flag: a copy is made on the list or in the chat gate, not from the frame | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: no hidden link of any kind reaches this change. The frame lives in the browser's own memory for
one tab, and no stored row holds a canvas flag.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the book's words were changed by this slice and the code already did what they now say, so no
disagreement is left.

## 7. Already true?
Answer: yes
- Every claim holds, and they are the ones the gap row named: t.01 to t.08 show the link page drawn as a
  page of its own with Home and no Close and no Full screen, while the ways in that set the from-a-list
  mark are the Playbooks list (t.06) and a project page's item (t.07) alone. The code needs no change, so
  this slice holds the book fix (chg.2026-11-29.lb-1168-the-link-page-is-its-own-page) and the QA case
  that reads it.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the ask has one settled answer, dec.2026-11-29.b-the-playbook-link-page-is-its-own-page, and
no case of the change is left to decide.
