---
slice: slice.canvas-older-version-no-banner
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1223
made_at: 2026-11-28T12:00:00Z
status: draft
slice_kind: bug
---

# Today: an older version shows a read-only band and Back to latest

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> After picking v1 from Switch version, the tag read v1, but a band read Viewing v1 read-only with a Back to latest button.

(Atlas LB-1223, from the automated QA run of 2026-11-28, case qa.ui.chat-canvas.canvas-older-version-shows-no-banner.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.set-version.r.an-older-version-is-read-only.no-banner-no-way-back | rule-differs | canvas.set-version.r.an-older-version-is-read-only | an older version shows a 'Viewing vN · read-only' band with a Back to latest button under the canvas header |

Seeds: canvas.set-version.r.an-older-version-is-read-only (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.set-version.r.an-older-version-is-read-only | part-1-chat/canvas/set-version.md | reads | seed: "show no banner, no way back and no restore beside it" | t.01 |
| canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it | part-1-chat/canvas/set-version.md | reads | superseded: Back to latest is gone | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | main | main | yes | draws the canvas header, the version switcher and the banners under the header |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Viewing an older version draws a role=status band 'Viewing vN · read-only' with Back to latest. | canvas.set-version.r.an-older-version-is-read-only | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Back to latest" | no |
| t.02 | The archived band shows only when not viewing an older version. | canvas.set-version.r.an-older-version-is-read-only | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "archived && !viewingOld" | yes |

## 5. Bug class
Code error: the book is right (the 2026-10-31 parity pass took the banner away); PB-16's band was left in. Fix: the older-version band and Back to latest are removed; the archived band now shows on any version of an archived playbook.
