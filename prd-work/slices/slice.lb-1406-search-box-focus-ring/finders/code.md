---
finder: code
slice: slice.lb-1406-search-box-focus-ring
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The search box classes are shared by Repository and Intake. | A ring added here shows on Intake too. | fe:clavia/shared/ListPage.tsx "<div className=\"pb-find pb-list-find\">" | closed: Intake's box had the same lost mark; the same keyboard rule asks for it |
| code.2 | focus-within also matches a mouse click into the box. | A ring on click could look like a change of look. | fe:clavia/clavia.css ".pb-bar-list .pb-list-find:focus-within { border-color: var(--line-strong); }" | closed: a text box shows its focus on click too, as the browser draws for any input; the rule's own intent was focus-within |
