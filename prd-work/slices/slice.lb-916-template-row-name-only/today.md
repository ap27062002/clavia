---
slice: slice.lb-916-template-row-name-only
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb916
made_at: 2026-11-18T05:00:00Z
status: draft
slice_kind: bug
book_change: none (the book is right; code error)
---

# Today: the template picker shows kind and version under each template's name (Atlas LB-916)

Read on branch fix/lb-916-template-name-only, off origin/main (4f20271e).

## 1. The ask
> While adding templates, we see two more fields - kind and version (Agreement . v4, Order form . v5, etc). These two need to be reemoved, we should only see the Template name.

(Atlas LB-916, in the description.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-form.template-row.name-only | rule-differs | screen.request-form.template-row | each picker row shows the name and, under it, "<kind> · v<version>" |

Seeds: screen.request-form.template-row.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-form.template-row | screens/part-4-requests.md | follows | seed; its control is "the template's name", nothing more | t.01 |
| screen.request-form.remove-item | screens/part-4-requests.md | follows | the chosen template's line under the Documents label; the book names no kind or version there | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestForm.tsx | n/a | n/a | yes | TemplatePicker draws each row; `items` draws each chosen template and file |

## 4. Claims
- t.01: `TemplatePicker` draws `<span className="mx-rqf-pick-s">{t.kind} · v{t.version}</span>` under `{t.name}` on every row.
- t.02: a chosen template's line is `${PAPER_LABEL.ours} · ${t.kind} · v${t.version}`, so the same kind and version show again once picked.

## 5. Why the book missed it
The book did not miss it: screen.request-form.template-row already names only the template's name. The code added the kind and version line on its own. Code error.
