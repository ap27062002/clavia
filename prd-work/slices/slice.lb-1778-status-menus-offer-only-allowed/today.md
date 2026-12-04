---
slice: slice.lb-1778-status-menus-offer-only-allowed
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1778
made_at: 2026-12-02T06:45:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: the Status cell's menu and the Status row's menu offer every status and then refuse the pick

The code was read on origin/main 95b6e3c6f3e, at the highest saved version of every file below.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-template.r.only-the-allowed-status-changes-are-offered.lb-1778 | rule-differs | legal-template.r.only-the-allowed-status-changes-are-offered | the Status cell on the Templates list and the Status row in Details offer every status — Published on a Draft, Draft on a Published template and Published on an Archived one — and then refuse the pick (Atlas LB-1778) |
| rule-differs:screen.templates-list.status-cell-option.lb-1778 | rule-differs | screen.templates-list.status-cell-option | the Status cell's menu draws all three statuses, the current one ticked, instead of Archived alone for a Draft or a Published template and Draft (Restore) alone for an Archived one (Atlas LB-1778) |

Seeds given to find_touched.py: legal-template.r.only-the-allowed-status-changes-are-offered, screen.templates-list.status-cell-option.

Atlas LB-1778: a person opens the Status cell of a Draft template, sees Published offered, picks it, and the app answers "Use Publish to publish this template." The book's rule said until 2 Dec that this was the shape; Hitansh Chandra answered on 2026-12-02 that a change that is not allowed is not offered at all (dec.2026-12-02.status-menus-offer-only-allowed-changes), and the rule now reads that way.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template | part-3-templates/legal-template/00-about.md | reads | the thing of the seed rule; nothing about a template record is changed by this fix | n/a: the change is the two menus' rows, not the record |
| legal-template.r.only-the-allowed-status-changes-are-offered | part-3-templates/legal-template/00-about.md | changes | seed; the rule is decided and right, and the code must follow it: the menus offer only the allowed changes | t.01, t.02, t.03, t.04, t.05 |
| screen.templates-list.status-cell-option | screens/part-3-templates.md | changes | seed; the control row already says only the allowed changes are offered, and the menu draws all three | t.01, t.02 |
| screen.template-page.detail-status-option | screens/part-3-templates.md | changes | added by reader: the decision names it and the same StatusMenu draws the Details row's menu | t.03 |
| dec.2026-12-02.status-menus-offer-only-allowed-changes | decisions/dec.2026-12-02.status-menus-offer-only-allowed-changes.md | reads | added by reader: the decision this change carries, named by the seed rule | n/a: the decision is the record of the choice, not a row the code changes |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/list/toolbar.tsx | n/a | n/a | yes | StatusButton (the list's Status cell) and StatusMenu, which maps every STATUS_ORDER entry |
| fe:clavia/templates/list/statusActions.tsx | n/a | n/a | yes | statusPick's three refusals, pickStatus, and statusEntries for Name ▾ |
| fe:clavia/templates/list/listModel.ts | n/a | n/a | yes | STATUS_ORDER = ['draft', 'published', 'archived'] |
| fe:clavia/templates/page/details/DetailsTab.tsx | n/a | n/a | yes | the Details Status row, which opens the same StatusMenu and keeps its own STATUS_REFUSAL map |
| fe:clavia/templates/api/list.test.ts | n/a | n/a | yes | the test that pins statusPick's three refusals and the allowed picks |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this change the Status menu's rows were built from STATUS_ORDER, the list of all three statuses, so a Draft was offered Published and an Archived template was offered Published. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/list/listModel.ts "export const STATUS_ORDER: TemplateStatus[] = ['draft', 'published', 'archived']" | no |
| t.02 | The menu now draws only the changes the template's status allows, from STATUS_CHANGES: Archived for a Draft or a Published template and the way back for an Archived one. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/list/toolbar.tsx "ways={STATUS_CHANGES[status].map((c) => ({" | yes |
| t.03 | The offered row for an Archived template carries the words Draft (Restore), so the row that restores is not read as a change into Draft. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/list/statusActions.tsx "archived: [{ status: 'draft', name: 'Draft (Restore)' }]," | yes |
| t.04 | The list's Status cell opens that same menu, and picking a status there goes through pickStatus. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/list/toolbar.tsx "StatusMenu anchor={at} status={t.status} onPick" | yes |
| t.05 | The Details Status row opens the same StatusMenu, so it offers the same allowed changes only. | screen.template-page.detail-status-option | fe:clavia/templates/page/details/DetailsTab.tsx "StatusMenu anchor={at} status={t.status} onPick={pick}" | yes |
| t.06 | A pick that is not allowed is still refused with one of the three book messages and changes nothing; the three are the server's answer to a change sent anyway. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/list/statusActions.tsx "if (from === 'draft' && to === 'published') return { refuse: 'Use Publish to publish this template.' }" | yes |
| t.07 | pickStatus toasts that refusal and runs nothing, and the refusals are untouched by this change. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/list/statusActions.tsx "if ('refuse' in p) return void toast(p.refuse)" | yes |
| t.08 | The Details Status row keeps its own refusal map before it archives or restores, for a pick made on a page left open. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/page/details/DetailsTab.tsx "if (refusal) return void toast(refusal)" | yes |
| t.09 | Name ▾ already offers only Archive or Restore, never a third status: it is not the menu this ticket changes. | legal-template.r.only-the-allowed-status-changes-are-offered | fe:clavia/templates/list/statusActions.tsx "if (may('archive')) out.push({ label: 'Archive', icon: 'archive', run: () => void archive(t) })" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path for these rows; grep app/src for STATUS_ORDER, STATUS_REFUSAL and data-way: no store holds a menu's rows | 0 |
| used-by | grep -rn "StatusMenu" app/src: toolbar.tsx (its own StatusButton), DetailsTab.tsx, and two same-named controls in other areas (intake CommentsPane, projects ProjectsListScreen) that are different components | 0 |
| history | neither menu writes a history row; a status change's Activity line is written by the server through archive/restore | 0 |
| timer | nothing here is timed: the menu opens and closes on a press, an outside press or Escape | 0 |
| shared-code | StatusMenu in toolbar.tsx is shared by the list's Status cell and Details' Status row, so both menus move together | 0 |
| copy | the prototype (proto:#templates, modules.js mxStatusBtn) draws all three statuses in its menu; it is a screens source, and the book's decided rule says otherwise (rule 5B of the prototype compare) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the menus' rows are drawn from a constant and no id is kept inside stored data.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-template.r.only-the-allowed-status-changes-are-offered | offer only the changes allowed for its status, Archived for a Draft or a Published template and Draft (Restore) for an Archived one, and never offer Published on a Draft, Draft on a Published template or Published on an Archived one | the menu maps every status and offers all three, so a Draft is offered Published | wrong-fact |
| d.02 | t.01 | screen.template-page.detail-status-option | the Status row's menu offers Archived, or Draft for an Archived template: only the changes its status allows, never Published | the same StatusMenu drew all three statuses there too | wrong-fact |

Both are code errors: the rule and both control rows are decided (dec.2026-12-02.status-menus-offer-only-allowed-changes) and their words are right; the code now follows them (t.02, t.03, t.05).

## 7. Already true?
Answer: no
- t.01: both menus drew every status before this change, so the decided rule was not held by the code. The rest of the rule (the refusals, the server's check, the plain mark for everyone else) already held.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the rule is decided, the change is which rows two menus draw, and it stores nothing, sends nothing and changes no permission.
