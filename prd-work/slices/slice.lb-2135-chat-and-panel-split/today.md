---
slice: slice.lb-2135-chat-and-panel-split
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lead-lb-2135-s1
made_at: 2026-12-03T12:05:00Z
status: draft
slice_kind: feature
book_change: chg.2026-12-03.lb-2135-chat-and-panel-split
---

# Today: the canvas beside a chat opens at 70% with pixel floors, not between 30/70 and 50/50

The code was read on origin/main before the change (6863cc440). The checker ran with a copy of the inventory whose
code roots point at that copy.

## 1. The ask
> When the panel is expanded to its widest, the chat takes 30% and the template 70%. At its narrowest, the chat and the template take 50% each. The same split applies wherever a chat sits left and what it opened sits right.

(Atlas LB-2135, Vinay Khatri, 3 Dec 2026: "change the book where it disagrees. Not a PM question." The book was
changed first: chg.2026-12-03.lb-2135-chat-and-panel-split, dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest.lb-2135 | rule-differs | canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest | the panel opens at 70% only while the chat keeps 360px; a drag holds the chat at 360px and the panel at 380px or more |
| rule-differs:canvas.set-width.r.neither-side-may-be-squeezed-away.lb-2135 | rule-differs | canvas.set-width.r.neither-side-may-be-squeezed-away | a drag holds pixel floors, not 50% to 70% shares, and a dragged width is kept in pixels on a window resize |

Seeds given to find_touched.py: the book ids of the two gap rows (--gaps).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | reads | the thing of both seed rules | n/a: the thing itself is unchanged |
| canvas.f.expanded | part-1-chat/canvas/00-about.md | reads | full screen is unchanged by the ticket | t.06 |
| canvas.f.width | part-1-chat/canvas/00-about.md | changes | the width is now held between 50% and 70% of the shared space | t.01, t.03 |
| canvas.lay-out-the-chat-and-the-panel | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | reads | the action of the seed rule | n/a: its other rows are unchanged |
| canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | changes | the panel opens at 70%, a drag stops at 30/70 and 50/50 | t.01, t.02 |
| canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor | part-1-chat/canvas/lay-out-the-chat-and-the-panel.md | changes | its split now reads 30/70 and stops at 50/50 | t.01, t.02 |
| canvas.s.beside | part-1-chat/canvas/00-about.md | reads | the state the split applies in | n/a: unchanged |
| canvas.set-width | part-1-chat/canvas/set-width.md | reads | the action of the seed rule | n/a: its other rows are unchanged |
| canvas.set-width.r.neither-side-may-be-squeezed-away | part-1-chat/canvas/set-width.md | changes | shares replace the pixel floors, kept on a window resize | t.02, t.03, t.04 |
| canvas.set-width.t.no-limit-shown | part-1-chat/canvas/set-width.md | changes | the limits are named as shares | t.02 |
| canvas.set-width.x.neither-side-may-be-squeezed-away | part-1-chat/canvas/set-width.md | changes | the drags stop at 50/50 and 70/30 | t.02 |
| dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50 | decisions/dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50.md | changes | the decision the book change added | t.01 |
| q.canvas-the-rail-and-full-width-as-outputs-open | part-1-chat/canvas/00-about.md | reads | names the layout rule; not about the split | n/a: unchanged |
| screen.document-editor.k.where-items-show | screens/part-1-chat.md | reads | names the layout rule; where items show is unchanged | n/a: unchanged |
| screen.output-panel.k.where-items-show | screens/part-1-chat.md | reads | names the layout rule; where items show is unchanged | n/a: unchanged |
| q.canvas-playbook-beside-its-chat-width | part-1-chat/canvas/00-about.md | changes | added by reader: answered by the decision (a playbook beside its chat splits the same way) | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the opening width, the narrow window and the Comments-open width |
| fe:clavia/shared/splitDrag.ts | n/a | n/a | yes | added by reader: the drag's pixel floors |
| fe:clavia/artifact/ArtifactPanel.tsx | n/a | n/a | yes | added by reader: the chat's split drag |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: writes the kept dragged width |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: a request page's own split uses the same drag; not a chat, kept as is |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The canvas opens at 70% of the main area, but less when the chat would keep under 367px (360 plus the 7px line). | canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest | fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 367px));" | no |
| t.02 | A drag holds the canvas at 380px or more and the chat at 360px or more, with no share limit. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/shared/splitDrag.ts "return Math.max(PANE_MIN, Math.min(right - x, hostWidth - PAGE_MIN))" | no |
| t.03 | The dragged width is kept as a bare pixel width, so a later window resize does not hold it to any share. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/Shell.tsx "'--artifact-w': `${artifactW}px`" | no |
| t.04 | With Comments open, the canvas gives up a quarter of its width, never under 380px. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/clavia.css "minmax(0, min(max(380px, calc(var(--artifact-w) * 0.75))" | no |
| t.05 | The chat's drag is the same function a request page uses, so the same pixel floors hold both. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/artifact/ArtifactPanel.tsx "move: (w) => main.style.setProperty('--artifact-w', `${w}px`)," | no |
| t.06 | Below a 1000px window the canvas takes the whole main area. | canvas.f.expanded | fe:clavia/clavia.css "@media (max-width: 1000px) {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the width is tab memory only (artifactStore width, useState-like); grep for artifact-w and setWidth in app/src | 0 |
| used-by | grep dragSplit and clampPaneWidth in app/src: ArtifactPanel.tsx and intake/RequestPage.tsx; the request page is not a chat and keeps its floors | 0 |
| history | the width is not stored and writes no history | 0 |
| timer | none: nothing waits on the width | 0 |
| shared-code | splitDrag.ts is shared with the request page; the change must leave the request page's floors (chg.md section 1) | 0 |
| copy | grep for 367px and 380px in clavia.css: the opening width and the Comments-open width only | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest | the panel opens at 70%, the chat 30%, of the space beside the rail less the line | 70% of the main area, capped so the chat keeps 367px | wrong-fact |
| d.02 | t.02 | canvas.set-width.r.neither-side-may-be-squeezed-away | a drag stops at 50/50 and 30/70 | a drag stops at pixel floors, 380 and 360 | wrong-fact |
| d.03 | t.03 | canvas.set-width.r.neither-side-may-be-squeezed-away | a resize after a drag keeps the width inside the same two limits | the pixel width is kept as is | wrong-fact |
| d.04 | t.04 | canvas.set-width.r.neither-side-may-be-squeezed-away | the canvas 50% to 70% of the space it shares with the chat | with Comments open, three quarters of the width, at least 380px | wrong-fact |
| d.05 | t.05 | canvas.set-width.r.neither-side-may-be-squeezed-away | no pixel floor beside a chat | the chat's drag uses the request page's pixel floors | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.05: the code holds pixel floors and opens at 70% only while the chat keeps 367px; t.06 (the narrow window) is already true and unchanged.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | chg.md section 1 says the Comments column still narrows the canvas to three quarters of its width; the rule as changed holds the canvas at 50% to 70% of the space it shares with the chat, Comments open or not. Which one does the build follow? | no | t.04 |
