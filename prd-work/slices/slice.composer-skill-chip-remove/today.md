---
slice: slice.composer-skill-chip-remove
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1219
made_at: 2026-11-28T12:00:00Z
status: draft
slice_kind: bug
---

# Today: a skill chip has no Remove button with its own name

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> The chip's pointer hint is the skill's description, not Remove and its name. The whole chip removes itself when pressed, and it is not a button.

(Atlas LB-1219, from the automated QA run of 2026-11-28, case qa.ui.chat-ask.composer-normal-skill-chip-remove.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.composer.pill-remove.its-own-remove-button | rule-differs | screen.composer.pill-remove | the skill chip is a span with onClick whose title is the skill's description; there is no control named Remove <label>, and Tab cannot reach it |

Seeds: screen.composer.pill-remove (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.composer.pill-remove | screens/part-1-chat.md | reads | seed: "Remove <the chip's own label> (the title)" | t.01 |
| screen.composer.backspace-eats-pill | screens/part-1-chat.md | reads | Backspace at the start still drops the last chip | t.02 |
| chat-thread.ask.r.slash-opens-the-skill-library | part-1-chat/chat-thread/ask.md | reads | a /name chip keeps its description on hover | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/Composer.tsx | main | main | yes | draws each chip of the row; Backspace at caret 0 drops the last chip |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chip is a span; its title is the skill's description, so no control is named Remove /name and Tab skips it. | screen.composer.pill-remove | fe:clavia/chat/Composer.tsx "title={p.description || `Remove ${p.label}`}" | no |
| t.02 | Backspace with the caret at 0 drops the last chip and keeps typed words. | screen.composer.backspace-eats-pill | fe:clavia/chat/Composer.tsx "if (e.key === 'Backspace' && sorted.length" | yes |

## 5. Bug class
Code error: the book is right. Fix: the chip's icon becomes its own button named Remove <label> (aria-label and title), reached by Tab; the chip keeps the description on hover; the box takes the focus after.
