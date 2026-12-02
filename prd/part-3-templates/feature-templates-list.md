---
id: feat.templates-list
kind: feature
title: Find a template
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester]
load: [target.templates-list-load]
cost: [cost.templates-list-load]
old_ids: [feat.templates-library.scope.clone -> feat.templates-list.scope.clone]
---

# Find a template

## 1. Job
When I need the company's own paper for a deal, or need to look after the templates legal keeps, I want to find the template among every one I may see by its status, type, owner, language, jurisdiction or a word of its name, so I can open it, use it, or put it away.

## 2. In and out
Nothing of the list is built; today's screens keep a browser list of their own (legal-template.conflict.screens-read-another-store). Each row here is the request's (dec.2026-11-26.templates-is-written-from-the-request).

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.templates-list.scope.menu-item | in | Templates is a top-level item in the rail, between Playbooks and Intake, shown to everyone signed in. The rule of LB-573 that hid it this phase is lifted for Templates (dec.2026-11-26.templates-is-in-the-menu-now) | everyone may see and use a published template, so everyone needs the way in | pm:request-2026-11-26-templates.md "is a top-level navigation item, between Playbooks and Intake, shown to **everyone** signed in." · pm:request-2026-11-26-templates.md "(The PRD today hides Templates this phase; that rule is lifted.)" |
| feat.templates-list.scope.layout | in | three rows, top to bottom: the header (the title Templates, and New Template on the right for Legal roles), the toolbar (the status view, the Type, Owner and Language filters, added filters, + Add and Clear filters on the left; Group By, Columns and Search on the right), and the table | the list looks and behaves as the Intake list, so the pages feel like one app | pm:request-2026-11-26-templates.md "The list's look and behaviour follow the Intake list, so the pages feel like one app" · pm:request-2026-11-26-templates.md "a heading row, then one row per template (or group headings with their templates)." |
| feat.templates-list.scope.new-template-menu | in | New Template, the page's only primary button, for Legal roles only, opens a menu of three ways, each with its line: Describe a template, Upload templates and Extract from signed contracts. Non-legal people are not offered it | any Legal role makes templates, and each way is one of Clavia's flows (feat.template-describe, feat.template-upload, feat.template-extract) | pm:request-2026-11-26-templates.md "the page's only primary button, for Legal roles. It opens a menu of three ways:" · pm:request-2026-11-26-templates.md "Non-legal people are not offered New Template" |
| feat.templates-list.scope.drop-files | in | files dragged onto the list open Upload templates with them in it | a person with files in hand should not have to find the menu first | pm:request-2026-11-26-templates.md "Dragging files onto the list opens Upload templates with them." |
| feat.templates-list.scope.status-view | in | a single-choice menu: All Status (the default), Draft, Published and Archived, each with its mark and a count, and a search box at its top. The button reads the chosen view. All Status shows archived templates too. A Non-legal person is offered only All Status and Published, and Draft or Archived only while a template of that status is shared with them (dec.2026-12-02.non-legal-status-view-hides-draft-and-archived) | the status says whether a template is in use, so it is the first thing people narrow by | pm:request-2026-11-26-templates.md "each with its mark and a count. A search box sits at the top of the menu." · pm:request-2026-11-26-templates.md "All Status shows every template the person may see, archived ones included." · pm:request-2026-12-02-templates-status-menus.md "Hide these details from them" |
| feat.templates-list.scope.filters | in | the Type, Owner and Language filters. Each menu has a search box and lists only the values on templates the person can see, each with its count. Multi-select: ticks in one filter are OR, filters, the status view and search are AND. Owner lists the signed-in person first as <Name> (You), Language lists English first, the rest A–Z | people narrow by what they know of the paper they need | pm:request-2026-11-26-templates.md "A value no template has is not offered." · pm:request-2026-11-26-templates.md "Ticking applies at once; several ticks in one filter mean OR; different filters, the status view and the search combine with AND." |
| feat.templates-list.scope.add-filter | in | + Add offers the filters not yet on the bar: Jurisdiction (multi-select, with flags and counts) and Last updated (This week, This month, Past 3 months, Older and a custom range on a calendar in the menu, Monday first). An added filter closed with nothing chosen comes off the bar again | two more facts people narrow by, kept off the bar until wanted | pm:request-2026-11-26-templates.md "Offers the filters not yet on the bar:" · pm:request-2026-11-26-templates.md "closing it with nothing chosen takes it off again." |
| feat.templates-list.scope.clear-filters | in | Clear filters, shown once any filter is set, empties every filter and keeps the status view, search, grouping and sort | one click back to every template without losing the rest of the view | pm:request-2026-11-26-templates.md "It keeps the status view, search, grouping and sort." |
| feat.templates-list.scope.group | in | Group By: No grouping, Status, Type, Owner, Language or Jurisdiction, one level only, no grouping by default. A heading per value with its mark, its name (None when empty) and its count, which folds or opens on a click | a person reads all of one type or one owner's templates together | pm:request-2026-11-26-templates.md "One level only. Default: no grouping." · pm:request-2026-11-26-templates.md "clicking a heading folds or opens it." |
| feat.templates-list.scope.columns | in | default columns Name (always first, never hidden), Status, Version, Owner and Last updated; Type, Jurisdiction, Language and Fields can be added (Drafts made was taken out on 2026-11-28, dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out); drag to reorder, × to hide, Reset to default once changed. The choice is kept for the person (where it is kept: q.legal-template-where-a-persons-choices-are-kept) | people who look after the library want other facts in view than people who only use it | pm:request-2026-11-26-templates.md "Can be added: **Type**, **Jurisdiction**, **Language**, **Fields** (count), **Drafts made**." · pm:request-2026-11-26-templates.md "The choice is kept for the person." |
| feat.templates-list.scope.search | in | the glass opens Search templates. It matches the name, type, owner, description and language, upper and lower case the same, and runs as Intake's search does. Escape clears it; it combines with the filters, and Clear filters leaves it | a person often knows only a word of what they need | pm:request-2026-11-26-templates.md "Matches the template's **name, type, owner, description and language**, upper and lower case the same." · pm:request-2026-11-26-templates.md "Search combines with the filters (AND); Clear filters does not clear it." |
| feat.templates-list.scope.table | in | one row per template with the cells of the request's section 7.1. Text that does not fit is cut with … and shows in full on hover. A template just made by Clavia, Clone or an Undo is highlighted once | the row is where a person sees, at a glance, whether a template is the one they want | pm:request-2026-11-26-templates.md "Text that does not fit is cut with" · pm:request-2026-11-26-templates.md "A template just made (by Clavia, Clone or an Undo) is highlighted once." |
| feat.templates-list.scope.sort | in | newest Last updated first by default; every heading sorts, a second click reverses; Status sorts Draft, Published, Archived | what changed last is what a person checks first | pm:request-2026-11-26-templates.md "Default: Last updated, newest first." · pm:request-2026-11-26-templates.md "Every column heading sorts; first click A→Z" |
| feat.templates-list.scope.open-a-template | in | clicking a row (not its ⋯ or its Status button), or Enter on a focused row, opens the template page | the list is the way in to one template (feat.template-page) | pm:request-2026-11-26-templates.md "Clicking a row (not its ⋯ or Status button) or Enter on a focused row opens the template page." |
| feat.templates-list.scope.row-menu | in | the row ⋯: Open, Share, Clone, Download, then Archive or Restore and Delete, each shown only to the people who may use it (its Use Template, section 12 of the request, is the Intake part's since 2026-11-27); and the Status cell, which for the owner and Legal Admins opens the status changes that make sense | the common jobs on one template, without opening it | pm:request-2026-11-26-templates.md "Each item shows only to the people who may use it:" · pm:request-2026-11-26-templates.md "For the owner and Legal Admins it is a button that opens the allowed status changes (2.4)" |
| feat.templates-list.scope.clone | in | Clone from the row ⋯ for Legal roles, the one place it starts: a dialog with the name as <name> (copy); the copy is a draft at v1 owned by the person cloning, with the wording, fields, details and placeholder style and nothing else. Someone who is not the owner copies the published version | a lawyer starts a variant from the company's paper without changing the original | pm:request-2026-11-26-templates.md "It carries **no** comments, activity, versions or sharing." |
| feat.templates-list.scope.same-as-intake | in | how the list loads and scrolls, what the page address keeps, when search runs, how sorting refreshes rows, and the loading and error states, as the Intake list does | the two lists should feel like one app, so one behaviour is written once, on Intake | pm:request-2026-11-26-templates.md "The list behaves as the Intake list: how it loads and scrolls" |
| feat.templates-list.scope.empty-states | in | the four empty states: no templates at all (with New Template for Legal roles), a status view with nothing in it, filters that match nothing (with Clear filters), and a search that matches nothing | an empty list must say why it is empty and what to do | pm:request-2026-11-26-templates.md "with New Template for Legal roles." · pm:request-2026-11-26-templates.md "Take a filter off, or clear them all to see every template." · pm:request-2026-11-26-templates.md "Try another word, or clear the search." |
| feat.templates-list.scope.in-approval-view | out | an In Approval view in the status menu | later: feat.templates-library.scope.approval-flow (section 15 of the request); until then the status view has three statuses | pm:request-2026-11-26-templates.md "is not shown in this version. It comes with the approval flow in Settings (section 15)." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.templates-list.step.open | open Templates from the rail | screen.rail | n/a: it opens screen.templates-list and writes nothing |
| feat.templates-list.step.new-template | pick Describe a template from New Template | screen.templates-list.new-describe | n/a: it opens screen.create-template-page; making the template is feat.template-describe |
| feat.templates-list.step.drop-files | drop files on the list | screen.templates-list.drop-files | n/a: it opens screen.upload-templates-dialog with the files; the upload is feat.template-upload |
| feat.templates-list.step.status-view | pick the Published view | screen.templates-list.status-option | n/a: it shows that view and writes nothing |
| feat.templates-list.step.filter | tick a type in the Type filter | screen.templates-list.filter-type | n/a: it narrows the rows read and writes nothing |
| feat.templates-list.step.add-filter | add the Jurisdiction filter with + Add | screen.templates-list.add-jurisdiction | n/a: it puts the filter on the bar and writes nothing |
| feat.templates-list.step.custom-range | pick a custom Last updated range and apply it | screen.templates-range-calendar.apply | n/a: it applies the range and writes nothing |
| feat.templates-list.step.clear | clear the filters | screen.templates-list.clear-filters | n/a: it empties the filters and writes nothing |
| feat.templates-list.step.group | group the list by Type | screen.templates-list.group-option | n/a: it groups the rows read and writes nothing |
| feat.templates-list.step.columns | add the Fields column | screen.templates-list.column-add | n/a: it shows the column; where the choice is kept is q.legal-template-where-a-persons-choices-are-kept |
| feat.templates-list.step.search | type a word of the name in Search templates | screen.templates-list.search | n/a: it narrows the rows read and writes nothing |
| feat.templates-list.step.sort | sort by Last updated | screen.templates-list.col-last-updated | n/a: it orders the rows read and writes nothing |
| feat.templates-list.step.open-a-template | open the template you want | screen.templates-list.row-open | n/a: it opens screen.template-page (feat.template-page) |
| feat.templates-list.step.download | download a template from its row | screen.templates-list.row-download | legal-template.download |
| feat.templates-list.step.archive | archive a template from its row | screen.templates-list.row-archive | legal-template.archive |
| feat.templates-list.step.clone | clone a template from its row ⋯ in the Clone dialog | screen.template-clone-dialog.clone | legal-template.clone |
| feat.templates-list.step.status-cell | restore an archived template from its Status cell | screen.templates-list.status-cell-option | legal-template.restore |

## 4. Work with no screen
None: the list starts nothing on its own. What it reads, and for whom, is on legal-template/00-about.md.

## 5. Targets
| target | why it matters here |
|---|---|
| target.templates-list-load | The Templates list carries its expected use with no load refused or queued for load: 50 people at once; 1000 list loads a day; the cost of one is cost.templates-list-load (dec.2026-11-29.templates-list-load-and-cost) |

## 6. Slices
None: no slice is written yet for part-3-templates.

## 7. Questions about scope
Depth: full ([dec.2026-11-26.templates-depth](../decisions/dec.2026-11-26.templates-depth.md), q.templates-full-run). Open points of the list itself sit on legal-template/00-about.md.

```question
id: q.feat-templates-list-load-and-cost
blocks: [feat.templates-list]
ask: How many people use the Templates list at once, how many times a day is it loaded, and what may one load cost? Everyone signed in sees Templates, the list counts each filter's values and the status view on the server for what the person may see, and it loads as the Intake list does. The request gives no number.
options: [50 people at once, 1000 list loads a day, a load under 0.1 cent; 300 people at once, 10000 list loads a day, a load under 0.5 cent]
recommended: 50 people at once, 1000 list loads a day, a load under 0.1 cent
default_if_no_answer: 50 people at once, 1000 list loads a day, a load under 0.1 cent
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "50 people at once, 1000 list loads a day, a load under 0.1 cent". Carried by dec.2026-11-29.templates-list-load-and-cost
```
