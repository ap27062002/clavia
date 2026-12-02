---
id: feat.review-tables-list
kind: feature
title: Find a review table
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer]
load: [q.feat-review-tables-list-load-and-cost]
cost: [q.feat-review-tables-list-load-and-cost]
---

# Find a review table

## 1. Job
When I need a review table I or my team made, I want to find it among every table I may see by its status, owner, last change or a word of its name, and open it with or without its chat, so I can get back to the answers without hunting through my chats.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-tables-list.scope.menu-item | in | Review Tables is a top-level rail item after the Repository, shown to Legal roles only; the app frame stays as it is, and the navigation folds only when the person folds it (dec.2026-11-30.review-tables-is-in-the-rail) | Review tables are for the Legal team only | pm:request-2026-11-30-review-tables.md "is a top-level item in the navigation, after the Repository, shown to Legal roles only." |
| feat.review-tables-list.scope.layout | in | the list page, top to bottom: the header row (the title Review Tables, New Review Table), the toolbar (status view, Owner, + Add filter, search) and the table, one row per review table | the same frame as every other list in the app | pm:request-2026-11-30-review-tables.md "the status view, the Owner filter, **+ Add filter**, and search on the right." |
| feat.review-tables-list.scope.new-review-table-menu | in | New review table, the page's only primary button, for every Legal role, opens a menu of two ways: Start in chat and Start from a template (Start from the Repository goes; Review a Vault is hidden until the Vault exists); it closes on a click outside, Escape or a second click | a table is started in one place, two ways (dec.2026-12-02.new-review-table-has-two-ways) | pm:request-2026-11-30-review-tables.md "the page's only primary button, for every Legal role." · pm:request-2026-12-02-review-tables-new-design.md "The New review table menu has two choices: Start in chat, and Start from a template." |
| feat.review-tables-list.scope.status-view | in | a single-choice status view, All status (the default), Active, Archived, each with a count; Archived is offered only to the owner of an archived table and to Legal Admins; the button reads the chosen view | archived tables are seen only by their owner and Legal Admins | pm:request-2026-11-30-review-tables.md "Archived is offered only to the owner of an archived table and to Legal Admins." · pm:request-2026-12-02-review-tables-new-design.md "the list's status counts and its + Add filter › Last updated filter;" |
| feat.review-tables-list.scope.owner-filter | in | Owner, a multi-select menu with its own search: the signed-in person first as <Name> (You), the rest A to Z, each with a count; several ticks mean OR, and the status view, filters and search combine with AND | people look for their own tables and a colleague's | pm:request-2026-11-30-review-tables.md "Multi-select. Several ticks mean OR. The status view, filters and search combine with AND." |
| feat.review-tables-list.scope.add-filter | in | + Add filter offers Last updated only (This week, This month, Past 3 months, Older, Custom range… with the Templates list's calendar); Clear filters empties the filters and keeps the status view, search and sort | one more filter in this version, kept from the design (round 7, S5) | pm:request-2026-11-30-review-tables.md "Offers **Last updated** only, in this version." · pm:request-2026-11-30-review-tables.md "S5 Keep + Add filter with Last updated." · pm:request-2026-12-02-review-tables-new-design.md "the list's status counts and its + Add filter › Last updated filter;" |
| feat.review-tables-list.scope.search | in | a search box that matches the table's name and its owner's name, upper and lower case the same, as Intake's search; Escape clears it, and Clear filters does not | the name is what people remember | pm:request-2026-11-30-review-tables.md "Matches the table's **name** and its **owner's name**, upper and lower case the same, as Intake's search does." |
| feat.review-tables-list.scope.table | in | the six columns, Name, Status, Source, Documents, Owner, Last updated; the N new mark beside the name for who may add documents (no changed mark: legal-review-table.r.the-changed-mark-on-the-list); cut text shows in full on hover; a table just made is highlighted once | the list says which tables have new files waiting (dec.2026-12-02.sync-replaces-the-watched-folder-bar) | pm:request-2026-11-30-review-tables.md "Text that does not fit is cut with" · pm:request-2026-11-30-review-tables.md "When anyone last changed anything in the table (documents, columns, answers, review states, comments)" |
| feat.review-tables-list.scope.sort | in | Last updated, newest first, by default; every column heading sorts, a second click reverses, and Status sorts Active, Archived | the table touched last is usually the one wanted | pm:request-2026-11-30-review-tables.md "**Default: Last updated, newest first.**" |
| feat.review-tables-list.scope.open-a-table | in | a row click or Enter opens the table with its chat hidden; a new mark opens it with its Sync in view | a table is often read without its chat | pm:request-2026-11-30-review-tables.md "opens the table **with its chat hidden**" |
| feat.review-tables-list.scope.row-menu | in | the row ⋯: Open, Edit with Chat (not for View), Duplicate (owner, Edit, Legal Admin; Active tables only), Archive or Restore and Delete (owner, Legal Admin); Rename, Share and Export are in the table itself | every item shows only to who may use it (round 7, S3) | pm:request-2026-11-30-review-tables.md "Each item shows only to the people who may use it:" · pm:request-2026-11-30-review-tables.md "Rename, Share and Export are in the table itself (11, 25, 26)." |
| feat.review-tables-list.scope.same-as-intake | in | the list behaves as the Intake list: how it loads and scrolls, what the page address keeps, when search runs, how sorting refreshes rows, and its loading and error states; dates read as on the Templates list | one list behaviour across the app | pm:request-2026-11-30-review-tables.md "The list behaves as the Intake list" |
| feat.review-tables-list.scope.empty-states | in | the four empty states: no tables at all, a status view with nothing in it, filters that match nothing (with Clear filters), and a search that matches nothing | an empty list says why it is empty | pm:request-2026-11-30-review-tables.md "Wording specific to Review tables:" |
| feat.review-tables-list.scope.source-column | in | a Source column on the list, listing every way the table's documents were brought in, in the order first used, such as Uploaded, SharePoint; never Mixed | the Source column is back (dec.2026-12-02.the-source-column-is-back) | pm:request-2026-12-02-review-tables-new-design.md "**The Source column is back on the list.**" · pm:request-2026-12-02-review-tables-new-design.md "It never says " |
| feat.review-tables-list.scope.columns-menu-and-group-by | out | a Columns menu, Group By, list columns and more filters on the list | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "Group By, list columns and more filters on the list." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-tables-list.step.open-the-list | open Review Tables from the rail | screen.rail | n/a: it opens the list, which writes nothing |
| feat.review-tables-list.step.new-review-table | open New review table's menu of two ways | screen.review-tables-list.new-review-table | n/a: it opens a menu |
| feat.review-tables-list.step.status-view | pick the Active or Archived view | screen.review-tables-list.status-option | n/a: a read; the list's rules are on legal-review-table/00-about.md |
| feat.review-tables-list.step.owner | tick an owner in the Owner menu | screen.review-tables-list.owner-option | n/a: a read |
| feat.review-tables-list.step.last-updated | add Last updated and pick a range | screen.review-tables-list.last-updated-option | n/a: a read |
| feat.review-tables-list.step.search | search by a word of a table's name or its owner's name | screen.review-tables-list.search | n/a: a read |
| feat.review-tables-list.step.open | open a table with its chat hidden | screen.review-tables-list.row-open | legal-review-chat.open-a-table |
| feat.review-tables-list.step.edit-with-chat | open a table beside its chat | screen.review-tables-list.row-edit-with-chat | legal-review-chat.open-a-table |
| feat.review-tables-list.step.open-at-new-files | open a table with its Sync in view from its 3 new mark | screen.review-tables-list.row-mark-new | legal-review-chat.open-a-table |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-tables-list.work.new-files-marked | new and changed files in a table's watched folders are counted, for the marks beside its name | actor.folder-watcher | legal-review-watched-folder.notice-changes |

## 5. Targets
None: no target is set for the list yet; its load and cost are asked in q.feat-review-tables-list-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-tables-list-load-and-cost
blocks: [feat.review-tables-list]
ask: How many people have the Review Tables list open at once, how many list loads a day, and what may one load cost? A load reads the tables the person may see, with the counts of the status view and the Owner menu, and calls no model. The request gives no number.
options: [30 people at once, 600 list loads a day, a load under 0.1 cent; 100 people at once, 3000 list loads a day, a load under 0.5 cent]
recommended: 30 people at once, 600 list loads a day, a load under 0.1 cent
default_if_no_answer: 30 people at once, 600 list loads a day, a load under 0.1 cent
door: two-way
level: main
who: [engineering]
status: open
```
