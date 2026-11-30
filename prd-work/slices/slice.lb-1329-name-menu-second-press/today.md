---
slice: slice.lb-1329-name-menu-second-press
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1329-reader
made_at: 2026-11-30T15:00:00Z
status: draft
slice_kind: bug
---

# Today: a second press on the name leaves its name menu open

The code was read on origin/main (010d8f8d2).

## 1. The ask
> Not a PM question: standard keys apply here, as decided on LB-1331. A second press on the button that opened a menu closes it.

(Atlas LB-1329, "A second press on the chat title does not close its menu", filed from the chat QA
run of 2026-11-28, case qa.ui.chat-threads.title-transition-menu-opens-and-closes. Decided by
engineering on 2026-11-30, Harshal Kotti — pm:engineering-2026-11-30-lb-1329.md "A second press on
the button that opened a menu closes it." — no PM answer needed.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.title.menu.lb-1329 | rule-differs | screen.title.menu | a second press on the conversation's name, or on a playbook's name in the canvas, leaves the name menu open, because each title handler sets the menu unconditionally (Atlas LB-1329) |
| rule-differs:chat-thread.r.the-name-menu-closes-on-a-second-press.lb-1329 | rule-differs | chat-thread.r.the-name-menu-closes-on-a-second-press | the same: no title handler tests whether its own menu is already open (Atlas LB-1329) |

Seeds given to find_touched.py: screen.title.menu,
chat-thread.r.the-name-menu-closes-on-a-second-press, screen.playbook-artifact.name.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing whose rule this is; the name menu is drawn on it | n/a: the thing page is not changed |
| chat-thread.r.the-name-menu-closes-on-a-second-press | part-1-chat/chat-thread/00-about.md | changes | seed: the rule this slice adds to the book and makes the code follow | t.01, t.02, t.03, t.04 |
| screen.title.menu | screens/part-1-chat.md | changes | seed: the control's action cell gains the closing words | t.01, t.02, t.03 |
| screen.playbook-artifact.name | screens/part-2-playbooks.md | changes | seed: the playbook's own name opens its title menu and must close it on a second press | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: the chat store's header; its Title's press calls openMenu, which sets the menu |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | added by reader: the header of a chat the agent answers; its name button sets the menu |
| fe:clavia/assistant/AssistantScreen.tsx | n/a | n/a | yes | added by reader: the /assistant header; its name button sets the menu through its own open helper |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the canvas; the playbook's name button sets its title menu |
| fe:clavia/chat/PopMenu.tsx | n/a | n/a | yes | added by reader: the menu itself; its two closers, the capture-phase press and the plain document click |
| fe:lib/menuOutside.ts | n/a | n/a | yes | added by reader: isOutsideMenu, which decides whether a press is outside the menu |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat store's header opens the name menu on every press of the name, with no test of whether that menu is already open. | chat-thread.r.the-name-menu-closes-on-a-second-press | fe:clavia/chat/ThreadScreen.tsx "const openMenu = (anchor: HTMLElement, items: MenuEntry[]) => setMenu({ anchor, items })" | no |
| t.02 | The header of a chat the agent answers does the same: its name button sets the menu on every press. | chat-thread.r.the-name-menu-closes-on-a-second-press | fe:clavia/chat/CaseChatHeader.tsx "setMenu({ anchor: e.currentTarget, items })" | no |
| t.03 | The /assistant header's name button does the same, through its own open helper. | chat-thread.r.the-name-menu-closes-on-a-second-press | fe:clavia/assistant/AssistantScreen.tsx "const open = (anchor: HTMLElement, items: MenuEntry[]) => setMenu({ anchor, items })" | no |
| t.04 | The canvas's playbook name button does the same for its title menu. | chat-thread.r.the-name-menu-closes-on-a-second-press | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "setPop({ kind: 'title', anchor: e.currentTarget })" | no |
| t.05 | The menu's capture-phase outside-press listener already excludes its own opener, so that path is not the cause. | chat-thread.r.the-name-menu-closes-on-a-second-press | fe:clavia/chat/PopMenu.tsx "if (isOutsideMenu(e.target as Node \| null, [el.current, subEl.current, anchor])) onClose()" | yes |
| t.06 | isOutsideMenu says a press inside the control that opened the menu is not an outside press. | chat-thread.r.the-name-menu-closes-on-a-second-press | fe:lib/menuOutside.ts "return !inside.some((box) => !!box && box.contains(target))" | yes |
| t.07 | The menu's other closer is a plain document click listener, added on the next tick, which does fire for a press on the opener. | chat-thread.r.the-name-menu-closes-on-a-second-press | fe:clavia/chat/PopMenu.tsx "const t = setTimeout(() => document.addEventListener('click', close))" | no |

t.01 to t.04 are the gap rows' case: the name's own handler is what must close the menu. t.07 is why
that must be so. Each of the four title handlers stops the click from propagating (each holds
`e.stopPropagation()` on its own name button), so the menu's plain document click listener never
hears the second press, and a probe of `PopMenu` alone — an opener with no `stopPropagation` —
showed that listener does close the menu on the second press. So the fix belongs in the four
handlers and not in `PopMenu.tsx`.

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no json_id_paths for these seeds; the change stores nothing | 0 |
| used-by | grep app/src for openMenu: ThreadScreen.tsx only; grep app/src for setPop: PlaybookArtifact.tsx only | 0 |
| history | the change writes no history row: it opens and closes a menu in the page | 0 |
| timer | grep the four files for setTimeout and setInterval: none in the title handlers | 0 |
| shared-code | grep app/src for `<PopMenu`: 30 call sites, of which the four title menus are this slice's; the rest toggle on their own press already | 0 |
| copy | grep app/src for 'thread-title': the three chat headers, so no fourth copy of the name goes stale | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change opens and closes a menu in the page. It writes nothing, links nothing, sends
nothing and moves no other screen.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.r.the-name-menu-closes-on-a-second-press | a second press on the name closes its name menu | the chat store's header opens it again | missing-in-book |
| d.02 | t.02 | chat-thread.r.the-name-menu-closes-on-a-second-press | the same | the agent chat's header opens it again | missing-in-book |
| d.03 | t.03 | chat-thread.r.the-name-menu-closes-on-a-second-press | the same | the /assistant header opens it again | missing-in-book |
| d.04 | t.04 | chat-thread.r.the-name-menu-closes-on-a-second-press | the same | the playbook's name opens its title menu again | missing-in-book |
| d.05 | t.01 | screen.title.menu | the name opens the name menu, and a second press closes it | the press always opens it | missing-in-book |
| d.06 | t.07 | chat-thread.r.the-name-menu-closes-on-a-second-press | the name's own press is what closes the menu | the menu's own document click listener would close it, and never hears the press because the name stops it propagating | missing-in-book |

d.01 to d.06 are the gap rows' case and nothing else: the rule and the control's cell were written
through write-prd in this slice from engineering's own words, and the code now follows them.

## 7. Already true?
Answer: no
- t.01 to t.04: each of the four title handlers sets its menu unconditionally, so a second press
  leaves the menu open (d.01 to d.04).
- t.05 and t.06: the outside-press path already behaves; that part of the rule holds today.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Nothing left to decide: what a second press does, and that the mark-as-unread item and a press on another control's menu stay as they are, are all engineering's own words of 2026-11-30 (pm:engineering-2026-11-30-lb-1329.md). | no | t.01, t.02, t.03, t.04 |
