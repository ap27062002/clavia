---
id: cases.lb-1711-extract-context-hint
kind: cases
slice: slice.lb-1711-extract-context-hint
change: chg.2026-12-01.lb-1711-extract-context-hint
status: done
---

# Cases: slice.lb-1711-extract-context-hint

The change is one placeholder string in a dialog shared by Upload and Extract. It stores nothing, sends nothing,
and changes who may see nothing. size_slice.py said full only because the copied book row names "Legal roles only"
(its who-sees-it cell); that cell is not changed.

| id | case | answer | where |
|---|---|---|---|
| c.extract-hint | Extract from signed contracts: the Context box, empty | the hint reads `e.g. Keep the most recent wording where they differ` (screen.extract-contracts-dialog.context) | browser, stage 5 |
| c.upload-hint | Upload Templates: the Context box, empty (the same textarea) | unchanged: `e.g. Keep governing law as a field` (screen.upload-templates-dialog.context) | browser, stage 5 |
| c.typed | a note is typed | the hint hides, the note is kept and becomes the first message, as before (legal-template.start-extracting.r.continue-in-chat-opens-a-chat) | unchanged code path |
| c.no-playbook | anything in the Extract dialog names a playbook | nothing (feat.template-extract.scope.playbook-wording-option, out) | grep of app/src/clavia/templates |
| c.part-way | people part way through | none: a placeholder holds nobody | n/a |
| c.history | history | none: a placeholder writes no row | n/a |
| c.links | links | none: nothing is stored | n/a |
