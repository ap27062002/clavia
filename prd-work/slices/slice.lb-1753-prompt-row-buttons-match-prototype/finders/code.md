---
finder: code
slice: slice.lb-1753-prompt-row-buttons-match-prototype
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The acts' `visibility` is what shows and hides them, so a rule that only sets `visibility: visible` on the pinned pin must not also bring the row's edit and delete back | `.prl-acts` is the one hidden box; the prototype hides the box and then un-hides the single pinned pin inside it (`#plmenu .pr .acts [data-a="pin"].pinned{visibility:visible}`). A `.prl-act.is-on { visibility: visible }` on the pin alone leaves the edit and delete hidden | fe:clavia/chat/prompts/prompts.css ".prl-acts { position: absolute; right: 6px" |
| code.2 | The room held for the pinned pin is 30 pixels and the hovered row's is 84, and CSS order decides which wins | the prototype writes `.pr:has(.pinned) .t1{padding-right:30px}` before `.pr:hover .t1,.pr.k .t1{padding-right:84px}`, so a hovered pinned row gets 84. Ours must put the hovering rule after the pinned one, or a pinned row stops making room for its three buttons | fe:clavia/chat/prompts/prompts.css ".prl-row:hover .prl-name, .prl-row:focus-within .prl-name { padding-right: 84px; }" |
| code.3 | The app has no plain `:has()`-free way to know a row is pinned: the pin is a class on the button, not on the row | the row's class is `prl-row act` (the keyboard-active row) and the pin's is `prl-act is-on`, so the room for a pinned row is a `:has(.prl-act.is-on)` on the row. `:has()` is already used in this app's stylesheets | fe:clavia/chat/prompts/PromptLibrary.tsx "className={`prl-row${active ? ' act' : ''}`}" · fe:clavia/templates/page/editor/editor.css ".mx-fi:has(:focus-visible) .mx-fi-acts" |
| code.4 | The row the keyboard has moved to is `.prl-row.act`, the same class that paints its background | the app paints the active row with `.prl-row.act { background: #f0f0f0; }` and the prototype uses one class, `.pr.k`, for both the background and the acts. Adding `.prl-row.act .prl-acts` shows the acts on the active row, and nothing else in the app paints an active row without it being the keyboard's | fe:clavia/chat/prompts/prompts.css ".prl-row.act { background: #f0f0f0; }" |
| code.5 | The acts must not show on a row that is merely the first one, before any key is pressed | the app starts `act` at 0, so the first row already carries `.act`. The prototype starts `plK` at 0 too and paints `.k` on the first row as well, so this matches the prototype, and the check must not read "no row hovered" as "no acts anywhere" | fe:clavia/chat/prompts/PromptLibrary.tsx "useEffect(() => setAct(0), [asked])" |

0 rows on tests: no test in `app/src` reads `prompts.css` or the acts' stylesheet.
