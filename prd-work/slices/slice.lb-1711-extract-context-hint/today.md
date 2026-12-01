---
slice: slice.lb-1711-extract-context-hint
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1711-extract-context-hint
made_at: 2026-12-01T08:30:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: the Extract dialog's Context hint still names the playbook

The code was read on origin/main (8dcee95e5).

## 1. The ask
> Extract dialog: the Context hint still names the playbook.

(Atlas LB-1711, from the QA run 2026-12-01-1051, case qa.ui.template-extract.dialog-context-hint-names-no-playbook.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.extract-contracts-dialog.context.lb-1711 | rule-differs | screen.extract-contracts-dialog.context | The Extract dialog's Context hint reads 'e.g. Prefer our playbook where they differ' |
| rule-differs:feat.template-extract.scope.playbook-wording-option.lb-1711 | rule-differs | feat.template-extract.scope.playbook-wording-option | The Extract dialog's Context hint reads 'e.g. Prefer our playbook where they differ' |

Seeds given to find_touched.py: screen.extract-contracts-dialog.context, feat.template-extract.scope.playbook-wording-option.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.extract-contracts-dialog.context | screens/part-3-templates.md | reads | seed: the hint the Context box must show; the code must follow it | t.01 |
| feat.template-extract.scope.playbook-wording-option | part-3-templates/feature-template-extract.md | reads | seed: a context example that names a playbook is out | t.01 |
| screen.upload-templates-dialog.context | screens/part-3-templates.md | reads | added by reader: the same textarea shows Upload's hint, which must stay as it is | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/chat/FileDialog.tsx | n/a | n/a | yes | added by reader: the Upload and Extract dialogs share one Context textarea; its placeholder picks the hint by mode |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | In Extract mode the Context box's hint names our playbook. | screen.extract-contracts-dialog.context | fe:clavia/templates/chat/FileDialog.tsx "'e.g. Prefer our playbook where they differ'" | no |
| t.02 | In Upload mode the Context box's hint is about governing law, as the book says. | screen.upload-templates-dialog.context | fe:clavia/templates/chat/FileDialog.tsx "placeholder={up ? 'e.g. Keep governing law as a field'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the hint is a placeholder only; nothing stores it (grep of app/src for the hint words) | 0 |
| used-by | grep -rn "Prefer our playbook" app/src: FileDialog.tsx only | 0 |
| history | the hint is never written to a history row | 0 |
| timer | no timer reads a placeholder | 0 |
| shared-code | FileDialog.tsx serves Upload and Extract; Upload's hint is t.02 and is not changed | 0 |
| copy | grep of app/src for the hint words; the prototype (screens source) keeps its own copy and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.extract-contracts-dialog.context | the hint `e.g. Keep the most recent wording where they differ` | the hint 'e.g. Prefer our playbook where they differ' | wrong-fact |

## 7. Already true?
Answer: no
- t.01: the Extract hint still names the playbook. Code error: the book is right; the fix is the code.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
