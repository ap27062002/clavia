---
id: hard-parts.slice.lb-1711-extract-context-hint
kind: hard-parts
slice: slice.lb-1711-extract-context-hint
change: chg.2026-12-01.lb-1711-extract-context-hint
status: done
---

# Hard parts: slice.lb-1711-extract-context-hint

| id | hard part | why | becomes | status |
|---|---|---|---|---|
| hp.shared-dialog | FileDialog.tsx draws both the Upload and the Extract dialog; one ternary picks the hint | changing the wrong branch would change Upload's hint | only the Extract branch changes; Upload checked in the browser | done |
| hp.prototype-copy | the prototype (prototype/src/template-new.js) keeps the old example | the prototype is a screens source edited by the team; the book already replaced its example (pm:request-2026-11-26-templates.md "(The design's example mentions the playbook — replaced, since playbooks are out.)") | the prototype is left alone | done |
