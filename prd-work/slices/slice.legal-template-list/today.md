---
slice: slice.legal-template-list
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/slices/slice.legal-template-list/inventory/inventory.json
reader: today-reader-templates-list
made_at: 2026-11-29T13:50:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: the Templates list reads a browser seed, and the stored template cannot carry what the list shows

The code was read on branch batch-a/templates-foundation, cut from origin/main e750d70. The
inventory was read again today for this slice (`prd-work/slices/slice.legal-template-list/inventory/inventory.json`, made
2026-11-29T13:41:39Z, roots `be` = backend and `fe` = app/src), since `prd-work/inventory.json` of
today has no frontend root.

## 1. The ask
> The Templates list (feat.templates-list) reads the stored templates the person may see and shows them as the book says: layout, status view, filters, add filter, clear filters, group, columns, search, table, sort, open a template, row menu, same-as-Intake loading, empty states. Today the screens read a browser seed (legal-template.conflict.screens-read-another-store) and nothing reads the stored legal_template object for the list. This also needs the stored template to carry what the list shows (owner, status, version, last updated, type, jurisdiction, language, fields), as the book's legal-template thing page and the 29 Nov decisions say (dec.2026-11-29.*).

| gap id | kind | book id | code does |
|---|---|---|---|
| access:legal-template.r.a-non-legal-person-sees-published-and-shared-drafts.templates-list-not-built | access | legal-template.r.a-non-legal-person-sees-published-and-shared-drafts | Nothing decides on the server who may see a template. The list shows every seeded template, drafts included, to everyone who opens it; the stored object legal_template grants View to GLOBAL (every signed-in person, every row), and it has no owner, status or sh |
| missing-action:legal-template.r.the-list-loads-as-the-intake-list-does.templates-list-not-built | missing-action | legal-template.r.the-list-loads-as-the-intake-list-does | The Templates list reads no stored template: its rows are the browser store, seeded with 7 built-in templates (templateStore.ts: templates: SEED_TEMPLATES), filtered, searched and sorted in the browser. Nothing in app/src reads legal_template for the list; the |
| reader-misses-shape:legal-template.f.owner.templates-list-not-built | reader-misses-shape | legal-template.f.owner | The stored template has no owner, type, language, jurisdiction, created or last updated field (legal_template v12 ui:order lists key, title, kind, requestType, version, live, description, blocks, fieldList); the list's Owner column shows a name string from the |
| reader-misses-shape:legal-template.f.status.templates-list-not-built | reader-misses-shape | legal-template.f.status | The stored template has no status: legal_template v12 holds key, title, kind, requestType, version, live, description, blocks and fieldList only, so Draft, Published and Archived cannot be stored or read; the browser type has status live or draft only. |
| rule-differs:legal-template.r.a-filter-offers-only-values-in-use-with-counts.templates-list-not-built | rule-differs | legal-template.r.a-filter-offers-only-values-in-use-with-counts | The list has no Type, Owner or Language filter, no + Add (Jurisdiction, Last updated), no Clear filters and no Group By: ListPage is given tabs, a search and a sort only. |
| rule-differs:legal-template.r.dates-in-the-list.templates-list-not-built | rule-differs | legal-template.r.dates-in-the-list | Last updated is shown as day and month only (fmtDay, en-GB day numeric month short): never Today or Yesterday with a time, and never the year. |
| rule-differs:legal-template.r.empty-no-templates-yet.templates-list-not-built | rule-differs | legal-template.r.empty-no-templates-yet | The list has one empty state, No templates yet., for every case: no empty state for a status view, for filters that match nothing (with Clear filters), or New Template for Legal roles only. |
| rule-differs:legal-template.r.every-control-shows-only-to-who-may.templates-list-not-built | rule-differs | legal-template.r.every-control-shows-only-to-who-may | The row menu shows Use Template, Edit, Duplicate and Delete to everyone; it has no Open, Share, Clone, Download, Archive or Restore, no Status cell button, and New Template shows to everyone. |
| rule-differs:legal-template.r.search-matches-name-type-owner-description-and-language.templates-list-not-built | rule-differs | legal-template.r.search-matches-name-type-owner-description-and-language | Search runs in the browser over name, kind, owner and description; language is not searched (the seed has none), and it is not Intake's server search. |
| rule-differs:legal-template.r.the-default-columns.templates-list-not-built | rule-differs | legal-template.r.the-default-columns | The columns are fixed: Name, Type, Status, Version, Used, Owner, Last updated, with no column chooser, no reorder, no hide and no Reset; Used is a column the book does not have, and Type is shown by default. |
| rule-differs:legal-template.r.the-status-view-counts.templates-list-not-built | rule-differs | legal-template.r.the-status-view-counts | The list has no status view: its tabs are the four old kinds (Agreements, Addenda, Order Forms, Letters) after an All tab, not All Status, Draft, Published and Archived with marks and counts. |
| rule-differs:legal-template.r.the-version-cell.templates-list-not-built | rule-differs | legal-template.r.the-version-cell | The Version cell prints the seed's one number (v4), not the version worked out from the published versions. |

Seeds given to find_touched.py: the 14 batch-A scope rows of feat.templates-list, the 35 list and who-may-see rules of legal-template (section 9, "The list" and "Who may see and do what", plus three-statuses and only-the-allowed-status-changes-are-offered), the fields title, status, type, language, jurisdiction, owner, last-updated, field-list, description and versions, legal-template.c.may-see, legal-template.c.may-see-the-draft and legal-template.conflict.screens-read-another-store; with --gaps, the book ids of the 12 gap rows above.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.templates-list.scope.add-filter | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| feat.templates-list.scope.clear-filters | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| feat.templates-list.scope.columns | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.16 |
| feat.templates-list.scope.empty-states | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.24 |
| feat.templates-list.scope.filters | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| feat.templates-list.scope.group | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| feat.templates-list.scope.layout | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.26, t.14, t.15 |
| feat.templates-list.scope.open-a-template | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.23 |
| feat.templates-list.scope.row-menu | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.22 |
| feat.templates-list.scope.same-as-intake | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.03, t.04, t.06 |
| feat.templates-list.scope.search | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.17 |
| feat.templates-list.scope.sort | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.18, t.19 |
| feat.templates-list.scope.status-view | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.14, t.13 |
| feat.templates-list.scope.table | part-3-templates/feature-templates-list.md | changes | seed; the book row is the target, the code does not follow it yet | t.01, t.20, t.21 |
| legal-template | part-3-templates/legal-template/00-about.md | changes | thing of the seed rules and fields; the book row is the target, the code does not follow it yet | t.07, t.08 |
| legal-template.c.may-see | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.11, t.12 |
| legal-template.c.may-see-the-draft | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.11, t.12 |
| legal-template.conflict.screens-read-another-store | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.01, t.02, t.27 |
| legal-template.f.description | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.09 |
| legal-template.f.field-list | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.09 |
| legal-template.f.jurisdiction | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.08 |
| legal-template.f.language | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.08 |
| legal-template.f.last-updated | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.08, t.21 |
| legal-template.f.owner | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.08 |
| legal-template.f.status | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.07, t.13 |
| legal-template.f.title | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.09 |
| legal-template.f.type | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.08 |
| legal-template.f.versions | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.10, t.20 |
| legal-template.r.a-filter-menu-closes | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.a-filter-offers-only-values-in-use-with-counts | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.a-filter-reads-its-ticks | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.a-new-template-is-highlighted-once | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.02 |
| legal-template.r.a-non-legal-person-sees-published-and-shared-drafts | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.12, t.11 |
| legal-template.r.a-published-template-is-seen-by-everyone | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.12 |
| legal-template.r.all-status-shows-archived-too | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.13, t.14 |
| legal-template.r.an-added-filter-left-empty-goes | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.clear-filters-keeps-view-search-group-and-sort | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.dates-in-the-list | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.21 |
| legal-template.r.dates-on-the-template-page | part-3-templates/legal-template/00-about.md | not touched | built by slice.legal-template-page: a Details row of the template page, not the list (feat.template-page) | n/a: not touched by this slice |
| legal-template.r.empty-no-templates-match-these-filters | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.24 |
| legal-template.r.empty-no-templates-yet | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.24 |
| legal-template.r.empty-nothing-matches-the-search | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.24 |
| legal-template.r.empty-nothing-under-a-status | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.24 |
| legal-template.r.escape-clears-search-and-clear-filters-keeps-it | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.17 |
| legal-template.r.every-control-shows-only-to-who-may | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.22, t.26 |
| legal-template.r.every-heading-sorts | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.19 |
| legal-template.r.filters-tick-at-once-or-within-and-across | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.grouped-headings-and-their-order | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.long-text-is-cut-and-shown-on-hover | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.01 |
| legal-template.r.only-the-allowed-status-changes-are-offered | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.22 |
| legal-template.r.owner-and-language-filter-order | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.search-matches-name-type-owner-description-and-language | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.17 |
| legal-template.r.the-column-choice-is-kept-for-the-person | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.16 |
| legal-template.r.the-custom-range-calendar | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15 |
| legal-template.r.the-default-columns | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.16 |
| legal-template.r.the-list-counts-follow-the-other-narrowing | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.15, t.06 |
| legal-template.r.the-list-loads-as-the-intake-list-does | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.03, t.04, t.06 |
| legal-template.r.the-list-sorts-newest-updated-first | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.18 |
| legal-template.r.the-server-checks-every-action | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.11, t.22 |
| legal-template.r.the-status-view-counts | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.14 |
| legal-template.r.the-version-cell | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.20 |
| legal-template.r.the-version-detail | part-3-templates/legal-template/00-about.md | not touched | built by slice.legal-template-page: the Version row in Details on the template page, not the list (feat.template-page) | n/a: not touched by this slice |
| legal-template.r.three-statuses | part-3-templates/legal-template/00-about.md | changes | seed; the book row is the target, the code does not follow it yet | t.13, t.07 |
| legal-request.r.the-intake-list-loads-in-three-reads | part-4-requests/legal-request/00-about.md | reads | added by reader: the reference the list must match (legal-template.r.the-list-loads-as-the-intake-list-does uses it) | t.04 |
| legal-template.f.live | part-3-templates/legal-template/00-about.md | reads | added by reader: the removed field today's only stored read filters on | t.05 |
| feat.templates-list.scope.menu-item | part-3-templates/feature-templates-list.md | changes | added by reader: not named in the ask, but the list cannot be reached, used or proved until the rail shows it and the address opens (t.25), so this slice builds it | t.25 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/TemplatesListScreen.tsx | n/a | n/a | yes | added by reader: the list screen; rows, tabs, columns, search, sort, row menu, empty label |
| fe:clavia/data/templateStore.ts | n/a | n/a | yes | added by reader: the browser store the list reads, seeded |
| fe:clavia/data/templates.ts | n/a | n/a | yes | added by reader: the seed and the browser Template type |
| fe:clavia/templates/TemplatePage.tsx | n/a | n/a | yes | added by reader: opens a row by id from the same store |
| fe:clavia/screens/TemplatesScreen.tsx | n/a | n/a | yes | added by reader: routes /templates to the list and the page |
| fe:clavia/railNav.ts | n/a | n/a | yes | added by reader: /templates is in HIDDEN_THIS_PHASE |
| fe:App.tsx | n/a | n/a | yes | added by reader: ThisPhaseOnly sends hidden addresses to New Chat |
| fe:clavia/shared/ListPage.tsx | n/a | n/a | yes | added by reader: the shared list the screen renders (tabs, search, sort, empty state) |
| fe:clavia/shared/cells.tsx | n/a | n/a | yes | added by reader: fmtDay, the Last updated format |
| fe:clavia/intake/RequestForm.tsx | n/a | n/a | yes | added by reader: the picker reads the same store (shared code) |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | added by reader: the Intake list the book says to match |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: useRequestsPage, batches of 25 through the gated read |
| fe:data/gatedReads.ts | n/a | n/a | yes | added by reader: the gated reads; none for templates |
| fe:data/bindings.ts | n/a | n/a | yes | added by reader: names legal_template, read by no list |
| fe:data/intakeActions.ts | n/a | n/a | yes | added by reader: RequestForm passes the seed row id as templateKey |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | yes | added by reader: the stored template object, its columns and grant |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | yes | added by reader: Legal Intake / List Templates, the one stored read of templates |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Templates list takes its rows from the browser store `useTemplateStore`, not from any stored read: the screen hands `templates` straight to ListPage as `items`. | legal-template.conflict.screens-read-another-store | fe:clavia/templates/TemplatesListScreen.tsx "const templates = useTemplateStore((s) => s.templates)" | yes |
| t.02 | The browser store starts from the 7 built-in seed templates and keeps every change (update, edit, duplicate, remove, add) in browser memory only; a reload brings the seed back. | legal-template.conflict.screens-read-another-store | fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES," · fe:clavia/data/templateStore.ts "remove: (id) => set((s) => ({ templates: s.templates.filter((t) => t.id !== id) }))" | yes |
| t.03 | Nothing in app/src reads the stored `legal_template` object for the list: the binding name exists, but no list read, no gated read and no callable for templates uses it (grepped app/src for `legalTemplate`, `legal_template` and `6add09274c0e205463f33859`: only the binding, two comments in intakeActions/automationTypes, and no read). | legal-template.r.the-list-loads-as-the-intake-list-does | fe:data/bindings.ts "legalTemplate: 'legal_template'," · fe:data/gatedReads.ts "requests: LEGAL_INTAKE_LIST_REQUESTS_GATED," | no |
| t.04 | The Intake list, the reference the book names, reads its rows in batches of 25 through the gated automation `Legal Intake / List Requests (gated)`, with the filters, the search and the sort sent to the server. | legal-request.r.the-intake-list-loads-in-three-reads | fe:data/intakeRecords.ts "export const REQUESTS_PAGE_SIZE = 25" · fe:data/intakeRecords.ts "object: ENTITY.legalRequest, where, search, sort" | yes |
| t.05 | The one stored read of templates, `Legal Intake / List Templates` (v18, the highest), starts only when another automation calls it, and fetches only rows whose `live` is true, at most 50 of them. | legal-template.f.live | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "\"type\": \"CALLABLE\"" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "\"property\": \"properties_live\"" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "\"limit\": 50," | yes |
| t.06 | That automation returns each row as key, title, kind, version, request type, description and fields, sorted by title; it returns no owner, status, last updated, language or jurisdiction, takes no filter, search, sort or offset, counts nothing, and tests no person, so the list could not use it as it stands. | legal-template.r.the-list-loads-as-the-intake-list-does | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "return [templates: rows.sort { str(it.title) }]" | no |
| t.07 | The stored object `legal_template` v12 has no status column: it holds key, title, kind, requestType, version, live, description, blocks and fieldList only, and `live` is a true or false (grepped the file for `status`: none). | legal-template.f.status | be:entities/ENTITY_TYPE/legal_template_12.json "\"ui:order\": [" · be:entities/ENTITY_TYPE/legal_template_12.json "\"title\": \"Live\"," | no |
| t.08 | The stored object has no owner, type, language, jurisdiction, created or last updated field (grepped the file for `owner\"`, `language`, `jurisdiction`, `lastUpdated`, `createdOn`: none in its schema); its `kind` is the four old kinds. The browser seed carries the owner as a person's name and `updated` as a date text. | legal-template.f.owner | be:entities/ENTITY_TYPE/legal_template_12.json "\"const\": \"order_form\"," · fe:clavia/data/templates.ts "owner: string" | no |
| t.09 | Name, description and fields are stored: `title`, `description` and `fieldList` (each field a key, a label and a `from`) are columns of `legal_template` v12. | legal-template.f.field-list | be:entities/ENTITY_TYPE/legal_template_12.json "\"title\": \"Fields\"," | yes |
| t.10 | No version rows exist: the object keeps one `version` integer, overwritten, and the seed one `version` number; nothing reads published versions. | legal-template.f.versions | be:entities/ENTITY_TYPE/legal_template_12.json "\"title\": \"Version\"," · fe:clavia/data/templates.ts "version: number" | no |
| t.11 | The stored object lets every signed-in person view every row: its one grant is View to GLOBAL, so a draft is as readable as a published template by a hand-sent read. | legal-template.c.may-see | be:entities/ENTITY_TYPE/legal_template_12.json "\"principalType\": \"GLOBAL\"" | no |
| t.12 | The list shows every template in the store to everyone who opens it, drafts included: no test of role, owner or share list sits between the store and the rows (grepped TemplatesListScreen and templateStore for `role`, `isLegal`, `owner ===`, `share`: none). | legal-template.r.a-non-legal-person-sees-published-and-shared-drafts | fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES," · fe:clavia/templates/TemplatesListScreen.tsx "const templates = useTemplateStore((s) => s.templates)" | no |
| t.13 | The browser template has two statuses, `live` and `draft`; there is no Published or Archived. | legal-template.r.three-statuses | fe:clavia/data/templates.ts "status: 'live'" | no |
| t.14 | The list has no status view: its tabs are the four old kinds (Agreements, Addenda, Order Forms, Letters), after ListPage's own All tab, with no Draft, Published or Archived and no marks. | legal-template.r.the-status-view-counts | fe:clavia/templates/TemplatesListScreen.tsx "const tabs = [kindTab('Agreement', 'Agreements')," | no |
| t.15 | The list has no Type, Owner or Language filter, no + Add (Jurisdiction, Last updated), no Clear filters and no Group By: ListPage is given tabs, a search and a default sort only, and the file has no `filters`, `group` or `FilterPop` (grepped). | legal-template.r.a-filter-offers-only-values-in-use-with-counts | fe:clavia/templates/TemplatesListScreen.tsx "const tabs = [kindTab('Agreement', 'Agreements')," | no |
| t.16 | The columns are fixed: Name, Type, Status, Version, Used, Owner, Last updated; there is no chooser, reorder, hide or Reset, Used is a column the book does not have, and Type shows by default. | legal-template.r.the-default-columns | fe:clavia/templates/TemplatesListScreen.tsx "{ key: 'used', label: 'Used', num: true," | no |
| t.17 | Search runs in the browser over name, kind, owner and description; language is not searched, and it is not the Intake list's server search. | legal-template.r.search-matches-name-type-owner-description-and-language | fe:clavia/templates/TemplatesListScreen.tsx "searchText={(t) => [t.name, t.kind, t.owner, t.description].join(' ')}" | no |
| t.18 | The list opens sorted by Last updated, newest first. | legal-template.r.the-list-sorts-newest-updated-first | fe:clavia/templates/TemplatesListScreen.tsx "defaultSort={{ key: 'updated', dir: -1 }}" | yes |
| t.19 | Every column has a sort value and ListPage sorts the rows in memory; Status sorts by the raw words `draft` and `live`, so there is no Archived place in the order and no server sort. | legal-template.r.every-heading-sorts | fe:clavia/templates/TemplatesListScreen.tsx "sortValue: (t) => t.status" | no |
| t.20 | The Version cell prints the seed's one number as v<n>, not the version worked out from published versions. | legal-template.r.the-version-cell | fe:clavia/templates/TemplatesListScreen.tsx "render: (t) => `v${t.version}`" | no |
| t.21 | Last updated is shown as day and month only, never Today or Yesterday with a time, and never with the year. | legal-template.r.dates-in-the-list | fe:clavia/shared/cells.tsx "toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })" | no |
| t.22 | The row menu offers Use Template, Edit, Duplicate and Delete to everyone; it has no Open, Share, Clone, Download, Archive or Restore, Delete removes the row from browser memory with no check, and the Status cell is not a button. | legal-template.r.every-control-shows-only-to-who-may | fe:clavia/templates/TemplatesListScreen.tsx "{ label: 'Duplicate', onSelect: (row) => duplicate(row.id) }," | no |
| t.23 | A row opens /templates/<id>, and the template page finds that id in the same browser store. | feat.templates-list.scope.open-a-template | fe:clavia/templates/TemplatesListScreen.tsx "rowHref={(t) => `/templates/${t.id}`}" · fe:clavia/templates/TemplatePage.tsx "s.templates.find((x) => x.id === templateId)" | yes |
| t.24 | The list has two empty states: a search that finds nothing shows ListPage's shared Nothing matches with Try another word, or clear the search.; every other empty list (an empty store, an empty kind tab) shows No templates yet. There is none for an empty status view, for filters that match nothing (with Clear filters), and none with New Template for Legal roles. | legal-template.r.empty-no-templates-yet | fe:clavia/templates/TemplatesListScreen.tsx "emptyLabel=\"No templates yet.\"" · fe:clavia/shared/ListPage.tsx "line=\"Try another word, or clear the search.\"" | no |
| t.25 | The address /templates is out of this phase: the rail does not show Templates and the router sends /templates and every page under it to New Chat, so nobody can reach the list today. | feat.templates-list.scope.menu-item | fe:clavia/railNav.ts "new Set(['/templates', '/agents', '/requests', '/projects'])" · fe:App.tsx "return inHiddenSection(pathname) ? <Navigate to=\"/\" replace /> : children" | no |
| t.26 | New Template shows on the list for everyone, with no Legal role test. | feat.templates-list.scope.layout | fe:clavia/templates/TemplatesListScreen.tsx "newLabel=\"New Template\"" | no |
| t.27 | The New Request form's template picker reads the same browser store, filtered to `live`, so changing the store's shape or source changes the picker too. | legal-template.conflict.screens-read-another-store | fe:clavia/intake/RequestForm.tsx "all.filter((t) => t.status === 'live')" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id paths; read legal_template v12 for lists kept inside the row: `fieldList` and `blocks` (dec.2026-11-29.template-fields-stay-in-the-row keeps fields in the row) | 1 |
| used-by | grepped app/src for `useTemplateStore` and `data/templates`: the list, TemplatePage, NewTemplateDialog, readDeal, RequestForm, requestDraft and chatStore read the one browser store | 1 |
| history | the list writes nothing; grepped the list and store for activity or history writes: none | 0 |
| timer | grepped the list, the store and List Templates for intervals, polls and schedules: none | 0 |
| shared-code | the list renders the shared ListPage, also used by Playbooks, Projects, Contracts and Repository; Intake uses only its ListTable | 1 |
| copy | grepped app/src for `templateKey`: RequestForm passes the seed's row id where Legal Document Add matches `legal_template.key` | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-template | legal-template-field | `legal_template.fieldList[]` | the Fields column counts items of the row's own list; no separate read is needed, and a change to the list's shape changes the count | legal-template.f.field-list | be:entities/ENTITY_TYPE/legal_template_12.json "\"fieldList\": {" |
| h.02 | used-by | legal-template | legal-request | the browser store `useTemplateStore` | moving the list to a stored read while the request form's picker, the template page and Clavia's chat still read the seed leaves two lists that disagree (the seed's ids are not stored keys) | legal-template.conflict.screens-read-another-store | fe:clavia/intake/RequestForm.tsx "const all = useTemplateStore((s) => s.templates)" |
| h.03 | shared-code | legal-template | obj-lb-playbook | `clavia/shared/ListPage.tsx` | the list renders the shared ListPage; adding filters, grouping or batches there changes Playbooks, Projects and Contracts too, so the list should use Intake's own controls (ListTable, FilterPop) instead | legal-template.r.the-list-loads-as-the-intake-list-does | fe:clavia/templates/TemplatesListScreen.tsx "import ListPage, { type ListColumn, type ListTab }" |
| h.04 | copy | legal-request | legal-template | `templateKey` sent to Legal Document Add | the picker sends the seed row id, the automation matches `legal_template.key`; a stored list must hand on the stored key | legal-template.f.key | fe:data/intakeActions.ts "set modelled as `LegalTemplateKey`. But RequestForm passes `t.id` — a template row id" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.03 | t.03 | legal-template.r.the-list-loads-as-the-intake-list-does | the list loads, scrolls, searches and sorts as the Intake list does, from a read of the templates the person may see | no list read of stored templates exists; the rows are a browser seed | wrong-fact |
| d.06 | t.06 | legal-template.r.the-list-loads-as-the-intake-list-does | the list reads, for the person, every template they may see, with its owner, status, version and last updated, and counts each filter value on the server | the only stored read is callable from automations only, live rows only, 50 at most, sorted by title, with no owner, status, updated, filter, search, sort, offset, count or person test | wrong-fact |
| d.07 | t.07 | legal-template.f.status | Status is stored as `status`: draft, published or archived | legal_template v12 has no status column, only a `live` true or false | wrong-fact |
| d.08 | t.08 | legal-template.f.owner | the owner (an id), type (the contract types), language, jurisdiction, created and last updated are stored on the template | none of these columns exists on legal_template v12; kind is the four old kinds | wrong-fact |
| d.10 | t.10 | legal-template.f.versions | versions are rows of their own, one per version, written once (dec.2026-11-29.a-template-version-is-its-own-row) | one `version` integer on the row, overwritten | wrong-fact |
| d.11 | t.11 | legal-template.c.may-see | a person sees a Published template, or a draft or archived one they own, administer or are shared on | View is granted to GLOBAL: every signed-in person, every row | wrong-fact |
| d.12 | t.12 | legal-template.r.a-non-legal-person-sees-published-and-shared-drafts | a Non-legal person sees published templates and the drafts shared with them; a draft is seen only by its owner, Legal Admins and its share list | every seeded template, drafts included, is shown to everyone who opens the list | wrong-fact |
| d.13 | t.13 | legal-template.r.three-statuses | three statuses: Draft, Published, Archived | two: live and draft | wrong-fact |
| d.14 | t.14 | legal-template.r.the-status-view-counts | a status view: All Status, Draft, Published, Archived, with marks and counts | tabs of the four old kinds | wrong-fact |
| d.15 | t.15 | legal-template.r.a-filter-offers-only-values-in-use-with-counts | Type, Owner and Language filters with counts, + Add (Jurisdiction, Last updated), Clear filters and Group By | none of these exists | wrong-fact |
| d.16 | t.16 | legal-template.r.the-default-columns | default Name, Status, Version, Owner, Last updated; Type, Jurisdiction, Language, Fields can be added; reorder, hide, Reset, kept for the person | fixed Name, Type, Status, Version, Used, Owner, Last updated | wrong-fact |
| d.17 | t.17 | legal-template.r.search-matches-name-type-owner-description-and-language | search matches name, type, owner, description and language, and runs as Intake's | browser search over name, kind, owner and description | wrong-fact |
| d.19 | t.19 | legal-template.r.every-heading-sorts | every heading sorts, a second click reverses; Status sorts Draft, Published, Archived | an in-memory sort; Status by the raw words draft and live | wrong-fact |
| d.20 | t.20 | legal-template.r.the-version-cell | the Version cell is worked out from the published versions | v<n> of the seed's one number | wrong-fact |
| d.21 | t.21 | legal-template.r.dates-in-the-list | Today, 14:05 / Yesterday, 09:10 / 24 Sep, with the year when not this year | day and month only | wrong-fact |
| d.22 | t.22 | legal-template.r.every-control-shows-only-to-who-may | Open, Share, Clone, Download, Archive or Restore, Delete, each only to who may; the Status cell a button for the owner and Legal Admins | Use Template, Edit, Duplicate, Delete to everyone; no Status button | wrong-fact |
| d.24 | t.24 | legal-template.r.empty-no-templates-yet | four empty states: no templates (New Template for Legal roles), an empty status view, filters that match nothing (Clear filters), a search that matches nothing | No templates yet. for an empty store or kind tab, and the shared search line for a search that finds nothing; no status-view or filter empty state, no New Template | wrong-fact |
| d.25 | t.25 | feat.templates-list.scope.menu-item | Templates is a top-level rail item for everyone | /templates is hidden this phase and redirects to New Chat | wrong-fact |
| d.26 | t.26 | feat.templates-list.scope.layout | New Template is for Legal roles only | New Template shows to everyone | wrong-fact |

## 7. Already true?
Answer: no
- Nothing of the list is built as the book says. Only the default sort (t.18) and opening a row (t.23) match, and both work on the browser seed (t.01, t.02), behind an address hidden this phase (t.25).
- The stored template cannot carry what the list shows: no status, owner, type, language, jurisdiction or last updated (t.07, t.08), no version rows (t.10), and every row is readable by everyone (t.11).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The browser seed is the only source of the request form's picker, the template page and Clavia's chat (h.02): does the list's move to the stored object take them along in this slice, or does the list read stored rows while they keep the seed until their own slices | no | t.27 |
| o.02 | Whether the list's read is a new gated automation (as Intake's List Requests (gated)) or a new version of Legal Intake / List Templates, which the Slack form calls today with its own row shape | no | t.05, t.06 |
