---
id: tasks.templates-ui-match-prototype
kind: tasks
slice: slice.templates-ui-match-prototype
change: chg.2026-12-01.templates-ui-match-prototype
planned_by: templates-ui-match (Opus 5.5)
status: draft
---

# Tasks: slice.templates-ui-match-prototype

Front end only. Six areas, built at once in one worktree (app/src/clavia/templates/OWNERS.md).

| task | area | files | proof |
|---|---|---|---|
| t1 | list | list/* | side-by-side shots of every list state; list tests |
| t2 | page shell, header, side, details, activity, versions, publish | page/PageShell.tsx, SidePanel.tsx, header/*, details/*, versions/*, publish/*, shell.css, pageRead.ts | shots; pageRead.test.ts |
| t3 | sheet, fields, placeholders | page/editor/*, fields/*, placeholders/* | shots incl. page breaks |
| t4 | comments, share, suggestions | page/review/* | shots; review.dom.test.ts |
| t5 | Use Template | use/* | shots; readAttached.test.ts |
| t6 | create, describe, upload, extract, Edit with Chat | chat/* | shots of each step |
