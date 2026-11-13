---
slice: slice.lb-627-playbook-mark-in-canvas
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-627
made_at: 2026-11-13T10:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.copilot-canvas-ruled-sheet
skill_version: git:24bf3033 files:c680f140
---

# Today: a playbook in the copilot's own canvas wears the ruled-sheet mark

Read on branch fix/lb-627-playbook-icon. When the agent opens a playbook in a chat, the platform copilot draws its own
floating canvas and heads it with the platform's blue playbook image, an img from
.../enterprise-search/playbook-artifact-*.svg inside its Rename button. LB-233 already swapped that glyph on the playbook
cards in a reply (PlaybookCards draws PlaybookMark in a slot of its own); nothing covered the canvas header. This branch
adds two stylesheet rules: the image is hidden, and its parent box paints the Playbooks list's ruled sheet behind it.

## 1. The ask
> Icon for playbook wrong

(Atlas LB-627, filed by Nishtha Sharma, 13 Nov 2026: current, the blue file icon in the canvas header; expected, the plain ruled sheet. Sujal Aggarwal took it.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet.blue-playbook-image | rule-differs | canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet | only the reply's playbook cards wear the ruled sheet; the copilot's canvas header shows the blue image |

Seeds given to find_touched.py: canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (thing of a seed); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.c.kind-opens-beside | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.c.on-its-own-page | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.history.none | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (history row written by canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.keep.lives-in-the-browser | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (keep rule of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.l.request-draft | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (seed action); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.k.changed-while-open | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.k.copy | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.k.input-while-busy | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.k.outside | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.k.same-time | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.k.time | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.k.who-may | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.r.a-list-opens-it-full-screen | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.r.always-starts-at-the-latest-version | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet | part-1-chat/canvas/open-playbook.md | changes | the gap row's rule: the copilot's canvas wears the ruled sheet; target text kept | t.01, t.02, t.03 |
| canvas.open-playbook.r.ties-the-canvas-to-the-page-it-opened-on | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.t.back-to-playbooks | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.t.gone | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook.t.shortcut | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | reached through canvas.open-playbook (row of canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.s.beside | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.s.closed | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.s.full-screen | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| canvas.s.older-version | part-1-chat/canvas/00-about.md | not touched | reached through canvas.open-playbook (row of canvas); the change is which mark the copilot draws, on screen only | n/a: not touched |
| kind.canvas.playbook | part-1-chat/kinds-canvas.md | not touched | reached through canvas.open-playbook (kind calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| kind.chat-artifact.playbook | part-1-chat/kinds-chat-artifact.md | not touched | reached through canvas.open-playbook (kind calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.bot-turn.artifact-card | screens/part-1-chat.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.canvas.edit-with-chat | screens/part-1-chat.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.playbook-chat.reply-card | screens/part-2-playbooks.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.playbooks-list-screen.edit-with-chat | screens/part-2-playbooks.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.playbooks-list-screen.open-playbook | screens/part-1-chat.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.playbooks-list-screen.row | screens/part-2-playbooks.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.playbooks-list-screen.view | screens/part-2-playbooks.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.project-page.open-playbook | screens/part-1-chat.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |
| screen.thread-screen.artifact-shortcut | screens/part-1-chat.md | not touched | reached through canvas.open-playbook (control calls canvas.open-playbook); the change is which mark the copilot draws, on screen only | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | n/a | n/a | yes | the two new rules hide the platform's playbook image and paint the ruled sheet on its parent box |
| fe:clavia/artifact/components/icons.tsx | n/a | n/a | yes | PlaybookMark, the ruled sheet the Playbooks list and the reply cards draw; the new background is the same svg |
| fe:clavia/chat/PlaybookCards.tsx | n/a | n/a | yes | LB-233's swap on the reply cards, unchanged; it never reads the copilot's img |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The platform's blue playbook image, wherever the copilot draws it, is hidden but keeps its box, so the header does not shift. | canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet | fe:clavia/clavia.css "img[src*=\"/enterprise-search/playbook-artifact\"] { visibility: hidden; }" | yes |
| t.02 | The box that holds that image paints the ruled sheet behind it, centred at 20px. | canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet | fe:clavia/clavia.css "background: center / 20px 20px no-repeat url(" | yes |
| t.03 | The painted sheet is PlaybookMark's own drawing: the same page outline and three rules. | canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet | fe:clavia/clavia.css "<path d='M7.8 7.6h8.4M7.8 10.6h8.4M7.8 13.6h8.4' stroke='%23DDD8D1'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON paths; the mark is a stylesheet rule and reads no record | 0 |
| used-by | grep for playbook-artifact and enterprise-search in app/src: only the two new rules and composerAttachments.ts's GLYPH_BASE, which builds other glyph addresses and never this image | 0 |
| history | the mark writes no history row | 0 |
| timer | none | 0 |
| shared-code | the rules match any img from that address, so every copilot list that shows a playbook's image changes the same way, as the rule asks; LB-233's card rules hide an svg, not this img, and are unchanged | 0 |
| copy | PlaybookMark in icons.tsx is copied as a data url, not imported; a change to the mark must change both | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the copilot's canvas header shows the platform's blue image; t.01 to t.03 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
