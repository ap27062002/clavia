---
slice: slice.lb-1151-a-gone-playbook-keeps-its-way-back
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1151-reader
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a playbook that is gone has no way back

## 1. The ask
> A playbook that is not there shows only "This playbook no longer exists." with no Back to Playbooks and no Close

Atlas LB-1151, filed from the automated QA run of 2026-11-28, case
qa.flow.chat-canvas.never-made-key-says-gone, severity Normal, Type Bug, Dev Category UI.
Reproduced on a local dev server against QA as hk: /playbooks/qa-test-only-chat-canvas-never-made
shows only the words "This playbook no longer exists." on a full-screen page with no header and no
button, so the only way out is the browser's own back or the address bar.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list.gone-playbook-has-no-way-out | rule-differs | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | for a playbook that is not there, and for a failed read, the panel draws a bare line of words with no canvas header, so the full-screen page has no Back to Playbooks and no Close |

Seeds given to find_touched.py: canvas.r.the-frame-never-checks-what-it-points-at, canvas.open-playbook.t.gone, canvas.close.t.back, screen.canvas.back, canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | part-1-chat/canvas/close.md | changes | seed and gap row; the way out of a full-screen playbook is missing when the playbook is gone; the book text is kept, the code follows it, and the rule's source line moves with the shared close | t.02, t.04 |
| canvas.close.t.back | part-1-chat/canvas/close.md | changes | seed; Back to Playbooks is not drawn on the gone page; the book text is kept, the code follows it | t.02, t.06 |
| canvas.open-playbook.t.gone | part-1-chat/canvas/open-playbook.md | changes | seed; its words are right, but today they are drawn with no frame around them; the book text is kept | t.01, t.02 |
| canvas.r.the-frame-never-checks-what-it-points-at | part-1-chat/canvas/00-about.md | reads | seed; the canvas stays open on its handle, and the panel says on screen that the record is not there | t.01, t.07 |
| screen.canvas.back | screens/part-1-chat.md | reads | seed; the control's place: top left of a playbook canvas opened from a list | t.06 |
| canvas | part-1-chat/canvas/00-about.md | reads | the thing of the seeds | t.07 |
| canvas.close | part-1-chat/canvas/close.md | reads | the action of the close rule and its screen text | t.04 |
| canvas.close.t.close | part-1-chat/canvas/close.md | reads | names the close rule; Close is not drawn on the gone page either | t.02, t.05 |
| canvas.close.x.a-canvas-opened-from-a-list-closes-back-to-the-list | part-1-chat/canvas/close.md | reads | the close rule's example: the back arrow closes and goes to the Playbooks list | t.04 |
| canvas.f.from-list | part-1-chat/canvas/00-about.md | reads | named by the close rule; it picks Back to Playbooks and the list to go back to | t.06 |
| canvas.s.closed | part-1-chat/canvas/00-about.md | reads | named by the close rule; the state a close ends in | t.04 |
| canvas.s.full-screen | part-1-chat/canvas/00-about.md | reads | named by the close rule; the gone page is full screen from the list or the link | t.06 |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | reads | the action of the gone text | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: PlaybookArtifactLive, which draws the gone and failed-read words, and PlaybookArtifact, whose header has Back to Playbooks and Close; the file this slice changes |
| fe:clavia/artifact/viewers/leadButton.ts | n/a | n/a | yes | added by reader: picks Back to Playbooks, Back or Home for the header's lead button from how the canvas was opened |
| fe:clavia/artifact/artifactStore.ts | n/a | n/a | yes | added by reader: the canvas frame (handle, route, fromList, page) and its close |
| fe:clavia/artifact/ArtifactViewer.tsx | n/a | n/a | yes | added by reader: draws PlaybookArtifactLazy on the frame's handle, with no check that the record exists |
| fe:clavia/playbooks/ArtifactBlocked.tsx | n/a | n/a | yes | added by reader: the page for a playbook this person may not see, which has its own way back |
| fe:clavia/playbooks/PlaybookOpening.tsx | n/a | n/a | yes | added by reader: the grey frame drawn while the playbook reads, with a header bar of its own |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | When the read is done and there is no playbook row, PlaybookArtifactLive draws the words "This playbook no longer exists." and the canvas stays open on its handle. | canvas.open-playbook.t.gone | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook no longer exists." | yes |
| t.02 | Before the fix those words, and the failed-read words, were returned as a bare div with class pbv-gone, outside any header. The lead button and Close are drawn only in PlaybookArtifact's header, which is rendered only when a playbook was read, so the gone page had neither Back to Playbooks nor Close. | canvas.close.t.back | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "return <PlaybookArtifact key={playbookKey} pb={playbook} editor={editor} />" | no |
| t.03 | A failed read draws "This playbook could not be loaded. Check your connection and try again." the same way: before the fix, a bare div with no header. | canvas.r.the-frame-never-checks-what-it-points-at | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook could not be loaded. Check your connection" | no |
| t.04 | On an open playbook, Back to Playbooks and Close call the same close: close the canvas, then go to /playbooks when it was opened from a list (the link page goes to the list or to Home). | canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (open.fromList) navigate('/playbooks')" | yes |
| t.05 | Close is drawn on every playbook canvas but the link page. | canvas.close.t.close | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "aria-label=\"Close\" title=\"Close\" onClick={doClose}" | yes |
| t.06 | The lead button is Back to Playbooks over the list, Back or Home on the link page, and none beside a chat. | screen.canvas.back | fe:clavia/artifact/viewers/leadButton.ts "{ label: 'Back to Playbooks', icon: 'back' }" | yes |
| t.07 | Opening the canvas only stores the frame (handle, route, fromList, page); nothing checks that the record exists. | canvas.r.the-frame-never-checks-what-it-points-at | fe:clavia/artifact/artifactStore.ts "open: { artifact, vi: null, route, fromList, published, page }" | yes |
| t.08 | A playbook this person may not see draws ArtifactBlocked, which has its own button back to the Playbooks list, so that page is not a dead end. | canvas.r.the-frame-never-checks-what-it-points-at | fe:clavia/playbooks/ArtifactBlocked.tsx "onClick={onBack ?? (() => navigate('/playbooks'))}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the canvas frame is a browser store and holds only the handle | 0 |
| used-by | grep app/src for PlaybookArtifactLazy and viewers/PlaybookArtifact: ArtifactViewer draws it, and PlaybookIncomingArtifact preloads it; both get the gone page from the same component | 0 |
| history | the canvas writes no history (canvas.close writes_history is empty) | 0 |
| timer | grep PlaybookArtifact.tsx for setTimeout or setInterval on the gone path: none | 0 |
| shared-code | leadButton.ts is shared by the header and now the gone page; it is only called, not changed | 0 |
| copy | grep app/src for other panels that end on words with no way out: ArtifactBlocked has Back to artifacts; PlaybookOpening is a wait with its own header bar and is replaced when the read ends | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change is in what the panel draws; nothing keeps an id of it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | canvas.close.t.back | Back to Playbooks, top left of a playbook canvas opened from a list, does what Close does | on the gone page neither Back to Playbooks nor Close is drawn | wrong-fact |
| d.02 | t.03 | canvas.r.the-frame-never-checks-what-it-points-at | the canvas stays open on its handle and the panel says on screen which of a failed read or a missing record it got | it says so, but with no header, so the open canvas has no way to be closed | wrong-fact |

d.01 and d.02 are code errors: the book is right, and its text is kept. The code follows it.

## 7. Already true?
Answer: no
- t.02 and t.03: the gone and failed-read pages draw no header, so the full-screen canvas has no way out (d.01, d.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The rule canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list cites the source line "const doClose = () => {", which the fix keeps: its body now calls the shared closeTo, so the quote still matches. | no | t.04 |
