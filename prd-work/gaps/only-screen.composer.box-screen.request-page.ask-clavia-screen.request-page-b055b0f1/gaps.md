# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/harshalkotti/Desktop/Legal brain/lb-composer-grow/prd`
- As-built book: `none`
- Inventory: `/Users/harshalkotti/Desktop/Legal brain/lb-composer-grow/prd-work/inventory.json`
- Made: 2026-11-18T23:23:10Z

**3 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 3 |

| kind | rows |
|---|---|
| rule-differs | 3 |

| slice | rows |
|---|---|
| slice.lb-920-chat-boxes-grow | 3 |

| part | rows |
|---|---|
| screens | 3 |

## Confirmed: normal (3)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| seed:screen-composer-box-only-the-box | rule-differs | screen.composer.box | It starts at one line, or at the height its host gives it (New Chat's greeting box, Projects, a new playbook), and grows with each line up to 168 pixels, then scrolls inside itself, in every place that draws it (Atlas LB-920). | On origin/main only the box docked under a conversation grows: the fit effect in Composer.tsx returns at once when the box is not mini (if (!mini \|\| !el) return), so New Chat's greeting box, Projects and a new playbook keep their starting height and scroll from the first extra line instead of growing to 168 pixels. | fe:clavia/chat/Composer.tsx "rows={rows ?? (mini ? 1 : 2)}" | slice.lb-920-chat-boxes-grow |
| seed:screen-request-page-ask-clavia-the | rule-differs | screen.request-page.ask-clavia | Shift+Enter starts a new line instead, and the box grows with each line up to 168 pixels, then scrolls, as screen.composer.box does; the ask screen's own first box, under What would you like to ask about <request key>?, does the same (Atlas LB-920). | On origin/main the request page's Ask about <request key> box is an <input type=text> whose key handler asks on any Enter (e.key === 'Enter' && askClavia()), and the ask screen's first box in AskAboutRequest.tsx is also an <input> (if (e.key === 'Enter') ask()); neither takes a new line on Shift+Enter nor grows past one line. | fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" | slice.lb-920-chat-boxes-grow |
| seed:screen-request-page-tab-comments-the | rule-differs | screen.request-page.tab-comments | The document switcher's list opens below its button, or above it when it does not fit below and there is more room above; it never runs past the edge of the window, and past 320 pixels, or past the room it has, it scrolls inside itself | On origin/main PopMenu flips the list above its button whenever it does not fit below (const flip = innerHeight - r.bottom < m.offsetHeight + 16), whatever the room above, and sets its top to r.top - m.offsetHeight - 6 with no height cap; the .menu style has no max-height and the cmtdoc PopMenu passes none, so a request with many documents pushes the list off the top of the window. | fe:clavia/chat/PopMenu.tsx "const r = anchor.getBoundingClientRect()" | slice.lb-920-chat-boxes-grow |
