---
finder: code
slice: slice.lb-1754-pinned-prompt-always-shows-its-pin
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The pin sits inside the same `.prl-acts` span as Edit and Delete, so leaving the pin visible cannot be done by un-hiding the group: the other two controls must stay hover-only. | A rule that shows `.prl-acts` at all times would put Edit and Delete on every row, which is not what the prototype draws. | fe:clavia/chat/prompts/prompts.css ".prl-acts { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: inline-flex; gap: 2px; visibility: hidden; }" | closed: `visibility` is set on the pin itself (`.prl-act.is-on`), and `visibility: visible` on a child overrides the parent's hidden, so the group stays hidden while its pinned pin shows |
| code.2 | The row's name padding was written for the hover case only (84px), so with the pin always visible the name would run under it. | Without a resting padding the pin overlaps the ellipsized name on a long prompt name. | fe:clavia/chat/prompts/prompts.css ".prl-row:hover .prl-name, .prl-row:focus-within .prl-name { padding-right: 84px; }" | closed: a `:has(.prl-act.is-on)` rule gives the name 30px at rest, and the hover rule still wins while hovered |
| code.3 | The pinned state is drawn by a class on the button (`is-on`), not by a data attribute on the row, so the CSS has to key off the child. | The prototype keys off `.pinned` on the button inside `:has()`, which needs the same shape here. | fe:clavia/chat/prompts/PromptLibrary.tsx "className={`prl-act${p.pinned ? ' is-on' : ''}`}" | closed: both rules use `:has(.prl-act.is-on)` and the button class, as the prototype does |
| code.4 | The pin is drawn on every row, pinned or not, and only a pinned one is marked `is-on`; a house prompt a person may not edit or delete still draws the pin alone. | Hiding the group at rest must leave a row with nothing at its right when it is not pinned. | fe:clavia/chat/prompts/PromptLibrary.tsx "className={`prl-act${p.pinned ? ' is-on' : ''}`}" | closed: nothing shows at rest on an unpinned row, because the group is still hidden |
