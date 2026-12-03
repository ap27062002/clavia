---
id: bugs.lb-2020-remove-the-placeholder-tip
kind: bugs
slice: slice.lb-2020-remove-the-placeholder-tip
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.the-placeholder-tip-still-shows | S1 | The tip "Type [Field name] anywhere to add a placeholder." and its × still show above the wording on every template page until a person closes it, where the team wants neither | fe:clavia/templates/page/editor/WordingEditor.tsx "anywhere to add a placeholder." | code | book is right: screen.template-page.hint; missed by check-today [S1 today reader]: the code reader took the tip for a screen control the book wanted, and nothing compares a positive screen row with a PM answer that takes it out | n/a | n/a |