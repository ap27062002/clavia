---
slice: slice.lb-1734-new-chat-box-glow
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1734
made_at: 2026-12-01T13:55:00Z
status: draft
slice_kind: bug
---

# Today: New Chat's opening ground carries the prototype's white patch layers

Read on origin/main c4c32bdb6bca: New Chat's opening drew its ground with two layers only — the
faint 10px dot grid and the white-to-grey wash — so the dots ran right up to the ask box and
nothing lifted the box off the dotted ground. The prototype the book reads as a screens source
(prototype/chat-input-v1/chat-input.html, the copy made 2026-11-30 from Apoorva Ankit's artifact)
draws two more layers over the same ground: `.main:not(.wide)::before` glints a second, brighter
dot layer through three soft radial masks, and `.main:not(.wide)::after` floats six white patches
of the ground colour over the dots, so the dots fade in and out and the box sits on a light field.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.home-screen.lb-1734 | rule-differs | screen.home-screen | New Chat's opening draws only the dot grid and the wash, so the dots run right up to the ask box with no white patch layer to lift it (Atlas LB-1734) |

Seeds given to find_touched.py: screen.home-screen (the gap row's own book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.home-screen | screens/part-1-chat.md | changes | seed and gap row; its text is kept and the opening's ground must follow the screens source | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/chat-input.css | n/a | n/a | yes | added by reader: the opening's ground, the box and the row under it; the file the fix changes |
| proto:chat-input-v1/chat-input.html | n/a | n/a | yes | added by reader: the screens source for the look (lines 756-791) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The opening's ground drew the faint 10px dot grid over the white-to-grey wash and nothing over it, so the dots ran up to the ask box with no white patch layer between them. | screen.home-screen | fe:clavia/chat/chat-input.css "rgba(28, 31, 38, .12) .65px, transparent .9px" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape; every item is a look on the ground | 0 |
| used-by | grep for `is-opening` in app/src: CopilotDock.tsx draws it, clavia.css and prompts.css style it, and composerBox.dom.test.ts reads it; the new `::before`/`::after` are scoped to `.is-opening`, so no other screen changes | 0 |
| history | a look writes no history row | 0 |
| timer | none | 0 |
| shared-code | the new layers ride `.thread-dock.lb-copilot-dock.is-opening` only; the docked box, the thread and every other composer are untouched | 0 |
| copy | the prototype is the screens source for this look; it changes with it, not after | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.home-screen | the screen is the copilot with its own greeting and ask box (screens/part-1-chat.md), whose box and ground follow the prototype the book reads as a screens source | the ground drew only the dot grid and the wash; the prototype's white patch layers were missing | wrong-fact |

## 7. Already true?
Answer: no
- t.01 does not hold: the opening's ground carried no second dot layer and no white patches, so the box had no light field under it.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
