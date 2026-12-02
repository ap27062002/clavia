---
slice: slice.lb-1733-quill-greet-plays-once
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1733-quill-greet-plays-once
made_at: 2026-12-01T14:32:00Z
status: draft
slice_kind: bug
---

# Today: New Chat's quill greeting plays twice on page load

The code was read on origin/main (c4c32bdb6b).

## 1. The ask
> New Chat home: quill greeting animation plays twice on page load (half, then full).

(Atlas LB-1733, Type Bug, Dev Category UI, book row screen.home-screen.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.home-screen.lb-1733 | rule-differs | screen.home-screen | On New Chat the home quill restarted its greet animation when CopilotDock re-rendered, so a page load played the greet twice: first cut short, then again in full |

Seeds given to find_touched.py: screen.home-screen.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.home-screen | screens/part-1-chat.md | reads | seed: the screen the greeting is drawn on; the code must follow it | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/Quill.tsx | n/a | n/a | yes | added by reader: the quill sets `shown` from `state`, settles to `then` after QUILL_ONCE[state], and draws one svg through dangerouslySetInnerHTML |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: draws the home quill (`state="greet" then="idle"`, `.home-glyph`) while `opening`; a re-render of the dock hands the quill a fresh props object |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The quill's greet is a one-off: it settles to `then` after 2800 ms, and the states are drawn as CSS animations on the svg it holds. | screen.home-screen | fe:clavia/Quill.tsx "const QUILL_ONCE: Partial<Record<QuillState, number>> = { greet: 2800" | yes |
| t.02 | The quill hands React ONE `__html` object, built once beside the drawing, so a re-render keeps the same svg under the span instead of replacing it. A replaced svg restarts the greet's CSS animation — the twice-played greeting (LB-1733). | none | fe:clavia/Quill.tsx "const QUILL_HTML = { __html: quillSVG() }" | not-in-book |
| t.03 | The home quill is drawn by CopilotDock with `state="greet"` and `then="idle"`, class `home-glyph`, while the chat is opening. | screen.home-screen | fe:clavia/chat/CopilotDock.tsx "<ClaviaQuill tone=\"paper\" className=\"home-glyph\" state=\"greet\" then=\"idle\"" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the quill's state is React state only; nothing writes it to a record (grep of app/src for `home-glyph`) | 0 |
| used-by | grep -rn "ClaviaQuill" app/src: CopilotDock.tsx and PlaybookChatGreeting.tsx, both the same greet-then-idle use | 0 |
| history | the quill writes no history row | 0 |
| timer | one 2800 ms setTimeout in Quill.tsx settles the greet; no other timer reads it | 0 |
| shared-code | Quill.tsx is shared by the home quill and a playbook's greeting; the fix keeps both on one greet then idle | 0 |
| copy | the prototype has its own quill (prototype/src/app.js) and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | screen.home-screen | the screen is the agent's copilot over Clavia's home; no row names the greeting's animation | the greet restarted on every re-render, so it played twice | missing-in-book |

## 7. Already true?
Answer: no
- t.02 holds on origin/main: the drawn svg was replaced on a re-render, so the greet restarted (measured 2026-12-01, signed in as qa-legal-admin, `.loop/quill-who.json`: three innerHTML writes into `.home-glyph` and **two** `cqRise` starts on one page load).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Nothing: the change is looks-only, the prototype is the arbiter (prototype/src/app.js "quillEl('greet', { cls: 'home-glyph', then: 'idle' })") | no | t.02 |
