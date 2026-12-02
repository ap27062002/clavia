---
id: chg.2026-12-01.lb-1711-extract-context-hint
kind: change
title: The Extract dialog's Context hint names no playbook
slice: slice.lb-1711-extract-context-hint
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# The Extract dialog's Context hint names no playbook

## 1. Why
LB-1711 (QA run 2026-12-01): the Extract dialog's Context hint named the playbook. The fix is one placeholder in `fe:clavia/templates/chat/FileDialog.tsx`. No backend change, and the book's words are kept.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.extract-contracts-dialog.context | changed | screens/part-3-templates.md | target text kept; the code must follow it; why: rule-differs:screen.extract-contracts-dialog.context.lb-1711, t.01, d.01 |
| feat.template-extract.scope.playbook-wording-option | changed | part-3-templates/feature-template-extract.md | target text kept; the code must follow it; why: rule-differs:feat.template-extract.scope.playbook-wording-option.lb-1711, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1711-extract-context-hint
why: the Extract dialog's Context hint names no playbook; the book is kept
decisions: []
added: []
changed: [screen.extract-contracts-dialog.context, feat.template-extract.scope.playbook-wording-option]
removed: []
```

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.extract-contracts-dialog.context | Context (optional), with the hint `e.g. Keep the most recent wording where they differ` | ours: under the files | no action: holds the note, which becomes the person's first chat message | actor.lawyer, actor.legal-admin: Legal roles only (legal-template.start-extracting.r.who-may) | pm:request-2026-11-26-templates.md "(The design's example mentions the playbook — replaced, since playbooks are out.)" |

### part-3-templates/feature-template-extract.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-extract.scope.playbook-wording-option | out | the prototype's wording option Our playbook position, and a context example that names a playbook | templates use no playbooks in any way | pm:request-2026-11-26-templates.md "(The design's example mentions the playbook — replaced, since playbooks are out.)" |
