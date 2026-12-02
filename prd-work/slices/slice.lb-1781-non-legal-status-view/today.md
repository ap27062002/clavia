---
slice: slice.lb-1781-non-legal-status-view
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop-lb1781
made_at: 2026-12-02T06:55:00Z
status: draft
slice_kind: bug
---

# Today: the Templates status view offers a Non-legal person Draft and Archived with no template in them

The code was read on origin/main 95b6e3c6f, at the highest saved version of every file below.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-template.r.the-status-view-counts.lb-1781 | rule-differs | legal-template.r.the-status-view-counts | The Templates status menu offers All Status, Draft, Published and Archived to everyone, each with the server's count, so a Non-legal person who may see no draft or archived template is offered Draft 0 and Archived 0 (Atlas LB-1781) |
| rule-differs:screen.templates-list.status-option.lb-1781 | rule-differs | screen.templates-list.status-option | The status menu's rows are built from the status order alone, with no reading of the person, so the row that says a Non-legal person gets All Status and Published and Draft or Archived only while one is shared with them is not followed (Atlas LB-1781) |

Seeds given to find_touched.py: legal-template.r.the-status-view-counts, screen.templates-list.status-option.

Atlas LB-1781 (parent LB-1587, Type Bug, Dev Category UI): a Non-legal person sees "Draft 0" and "Archived 0" in the Templates status menu. Hitansh Chandra decided on 2026-12-02 that the menu hides those rows from them (prd-work/pm/request-2026-12-02-templates-status-menus.md "Hide these details from them", dec.2026-12-02.non-legal-status-view-hides-draft-and-archived); the book rows are already written and this slice builds the code that follows them.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template | part-3-templates/legal-template/00-about.md | reads | the thing of the seed rule; no field, link or state of it changes | n/a: nothing stored changes |
| legal-template.r.the-status-view-counts | part-3-templates/legal-template/00-about.md | changes | seed; the book text is kept and the code follows it: the view's rows are matched to the person | t.01, t.02 |
| screen.templates-list.status-option | screens/part-3-templates.md | changes | seed; the book text is kept and the code follows it: the menu draws the rows that row names for this person | t.01, t.02 |
| legal-template.x.nora-sees-no-draft-view | part-3-templates/legal-template/00-about.md | reads | added by reader: the example the seed rule names, which the decision's `changes` lists | t.01 |
| feat.templates-list.scope.status-view | part-3-templates/feature-templates-list.md | reads | added by reader: the feature row the seed rule's home page carries, changed by the same decision | t.01 |
| dec.2026-12-02.non-legal-status-view-hides-draft-and-archived | decisions/dec.2026-12-02.non-legal-status-view-hides-draft-and-archived.md | reads | added by reader: the decision this slice serves | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | builds the status menu's rows from `viewChoices(list.me.legal, counts)`, draws the view button's words and the row marks |
| fe:clavia/templates/list/listModel.ts | n/a | n/a | yes | `viewChoices` decides which status rows one person is offered; `STATUS_ORDER`, `STATUS_LABEL`, `viewLabel` and `EMPTY_STATE` sit beside it |
| fe:clavia/templates/list/listRead.ts | n/a | n/a | yes | `ListMe { legal, admin, canCreate }` and `counts: Record<StatusView, number>` are the server's answer |
| fe:clavia/templates/list/toolbar.tsx | n/a | n/a | yes | added by reader: `FilterMenu` draws the rows (box, mark, name, count); the Status cell's own change menu uses `STATUS_ORDER` and is not this slice |
| fe:clavia/templates/list/statusViewMenu.dom.test.ts | n/a | n/a | yes | added by reader: the new dom test of this slice's four cases |
| fe:clavia/templates/list/listModel.test.ts | n/a | n/a | yes | added by reader: the layout tests beside `viewChoices`, none of which reads it yet |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The status view's rows are All Status, then the statuses a Legal person is offered in order, and a Non-legal person is offered Published, and Draft or Archived only while the server's count for that row is above 0. | legal-template.r.the-status-view-counts | fe:clavia/templates/list/listModel.ts "export function viewChoices(legal: boolean, counts" · fe:clavia/templates/list/TemplatesListScreen.tsx "viewChoices(!!list.me?.legal, counts)" | yes |
| t.02 | Before this slice the rows were built by spreading the whole status order after All Status, with nothing read about the person, so a Non-legal person who may see no draft or archived template was offered Draft 0 and Archived 0. | legal-template.r.the-status-view-counts | fe:clavia/templates/list/TemplatesListScreen.tsx "const choices: MenuChoice[]" · fe:clavia/templates/list/listModel.ts "export const STATUS_ORDER: TemplateStatus[] = ['draft', 'published', 'archived']" | no |
| t.03 | Each row's count is the server's own count for that status, read with the list, and the row reads zero in a lighter ink when it is not the chosen one. | legal-template.r.the-status-view-counts | fe:clavia/templates/list/TemplatesListScreen.tsx "count: counts[v]," | yes |
| t.04 | Who is Legal comes from the server's answer on the list read, not from the browser's own idea of the person. | legal-template.r.the-status-view-counts | fe:clavia/templates/list/listRead.ts "export interface ListMe {" | yes |
| t.05 | The view button reads the chosen view's label, and All Status is what an address with no view names. | legal-template.r.the-status-view-counts | fe:clavia/templates/list/TemplatesListScreen.tsx "className=\"mx-dd is-view\" type=\"button\"" · fe:clavia/templates/list/listModel.ts "export const EMPTY_STATE: ListState = { view: 'all'" | yes |
| t.06 | Each status row carries its own mark beside its name: the Draft, Published and Archived glyphs. | screen.templates-list.status-option | fe:clavia/templates/list/TemplatesListScreen.tsx "mark: v === 'all' ? undefined : <StatusMarkIcon status={v} />" | yes |
| t.07 | The Status cell's own change menu still offers every status change it did; this slice does not touch it (the ticket's `out` ask). | screen.template-page.detail-status-option | fe:clavia/templates/list/toolbar.tsx "ways={STATUS_ORDER.map((s) => ({" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | read `touched.json`'s `json_paths` (0) and grepped the code roots for `counts.draft`, `counts.archived`, `me.legal` | 0 |
| used-by | grep -rn for `viewChoices`, `STATUS_ORDER`, `viewLabel`, `viewLabel(state.view)` across app/src: the toolbar's Status cell is the only other reader of the order, and it is not this slice | 0 |
| history | showing or picking a view writes no history row: the view lives in the page address alone | 0 |
| timer | no timer reads the view or its rows | 0 |
| shared-code | `FilterMenu` in toolbar.tsx draws the rows for every filter menu as well as the view; the change is in the rows the caller builds, so no other filter menu is reached | 0 |
| copy | the four labels are drawn in the menu only; no copy or clone carries a view row | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the view is a choice on the screen, kept in the page address, and nothing here stores a link or copies a row.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-template.r.the-status-view-counts | shall offer a Non-legal person only All Status and Published, and the Draft or the Archived row only while they are on the share list of a template that row holds | the rows were the whole status order for everyone, so a Non-legal person who may see no draft or archived template was offered Draft 0 and Archived 0 | wrong-fact |

d.01 is a code error: the book is right and its text is kept; the code follows it.

## 7. Already true?
Answer: part
- t.01, t.03, t.04, t.05 and t.06: the rows, their counts, their marks, the button's words and the person the server names are all in place; only the choice of rows ignored the person.
- t.02: the whole status order was offered to everyone, so this slice is the fix.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the rule is decided (dec.2026-12-02.non-legal-status-view-hides-draft-and-archived, status agreed, decided by Hitansh Chandra) and the ticket's other ask — the Status cell and the Details Status row offering only the allowed changes — is marked `out`, a separate ticket from the same request.
