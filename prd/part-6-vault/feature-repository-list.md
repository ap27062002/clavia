---
id: feat.repository-list
kind: feature
title: Find a signed document
part: part-6-vault
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin]
load: [q.feat-repository-list-load-and-cost]
cost: [q.feat-repository-list-load-and-cost]
---

# Find a signed document

## 1. Job
When I need a contract the company has signed, I want to find it among every signed document by its counterparty, its type, its status, when it ends, where it came from, or a word from its name, so I can open it, download it, or see what is due to end soon.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.repository-list.scope.menu-item | in | Repository is a top-level item in the rail, after Intake where the Vault was, shown to people on the Legal side only, at any level. People on the Non-Legal side, at any level, do not see it at all; the side is the Legal access or Non-Legal access role a person's team gives (dec.2026-11-19.side-and-level-roles-given-by-six-teams) | the person put it in the menu now and in place of the Vault (dec.2026-11-12.repository-is-in-the-menu-now, dec.2026-11-12.repository-replaces-vault) | pm:request-2026-11-12-repository.md "is added to the navigation as a new top-level item" · pm:request-2026-11-12-repository.md "Yes, add it now" |
| feat.repository-list.scope.table | in | one row per signed document: Name, Counterparty, Type, Status, End date and Source, and a row menu with View details, Share, Download and Delete. A row opens its details page. Nothing is edited in the list | the list is where a Legal user finds what was agreed | pm:request-2026-11-12-repository.md "Nothing is edited in the list." · pm:request-2026-11-12-repository.md "opens its details page. Enter on a focused row does the same." |
| feat.repository-list.scope.count | in | All N, the number of documents the person can see. Clicking it clears the filters and nothing else | a person needs one click back to everything without losing their search | pm:request-2026-11-12-repository.md "Clicking it clears all filters. It does not clear the search, the grouping or the sort." |
| feat.repository-list.scope.filters | in | five chips, Counterparty, Type, Status, End date and Source. Each menu lists only values some document has, with its count; ticks inside one chip are OR, chips are AND; Clear filters empties all five | people narrow a long list by the facts they know | pm:request-2026-11-12-repository.md "only the values that exist in the Repository's documents" · pm:request-2026-11-12-repository.md "Several ticks in one chip mean OR" |
| feat.repository-list.scope.end-date-range | in | the End date windows, in the next 90 days, later, already passed and no End date, and a custom range picked on a calendar | what ends soon is the question legal asks most of a contract list | pm:request-2026-11-12-repository.md "Several windows can be ticked together, and together with a custom range." |
| feat.repository-list.scope.group | in | one level of grouping, by Counterparty or by Type, with group headers, counts, and Collapse all or Expand all | a person reads all of one counterparty's papers together | pm:request-2026-11-12-repository.md "One level of grouping only. Default: no grouping." |
| feat.repository-list.scope.search | in | one search box over the name, the counterparty and the type, combined with the filters | a person often knows only a word of the name | pm:request-2026-11-12-repository.md "Search combines with the filters (AND)." |
| feat.repository-list.scope.sort | in | every heading sorts; the default is newest first by when the document entered the Repository; blanks stay last both ways | the newest arrivals are what a person checks first | pm:request-2026-11-12-repository.md "Every column heading sorts." · pm:request-2026-11-12-repository.md "Empty values stay at the bottom both ways." |
| feat.repository-list.scope.in-process-rows | in | a file still being checked shows in no row of the list, to anyone, and in no count, search or group; it shows on its uploader's corner card and in Upload details, and joins the list when its upload ends, together with the upload's other added files | the list holds only documents, and an upload's documents show together when it ends (dec.2026-11-18.files-appear-together-at-the-end) | pm:request-2026-11-17-repository-upload-one-by-one.md "A file still being checked shows nowhere in the list, only in the card and in Upload details." · pm:request-2026-11-18-repository-upload-together-and-notice.md "but in the list view they would only be shown once whole processing is ending" |
| feat.repository-list.scope.same-as-intake | in | how the list loads and scrolls, what the address keeps, when search runs, and the loading and error states, as the Intake list does | the two lists should feel like one app | pm:request-2026-11-12-repository.md "The list behaves the same as the Intake list in the app" |
| feat.repository-list.scope.share | in | Share in a row's menu, for the owner and Legal Admins: a copy of Playbook Share without Publish, where they add and remove Viewers, set General access and copy the link. Owner and Legal Admin edit; everyone else views | a document seen by its owner only must be able to reach the other Legal users who need it | pm:request-2026-11-14-repository-hitansh-answers.md "add a Share option in the three-dot menu of each row in the Repository list." · pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook" |
| feat.repository-list.scope.empty-states | in | the two nothing-matches states: one for filters, with Clear filters, and one for a search | an empty list must say why it is empty | pm:request-2026-11-12-repository.md "Take a filter off, or clear them all to see every document in this view." · pm:request-2026-11-12-repository.md "Try another word, or clear the search." |
| feat.repository-list.scope.terminate-from-row-menu | out | Terminate from a row's menu | planned for later; Terminated is set on the details page in this version | pm:request-2026-11-12-repository.md "Terminate from the row ⋯ menu." |
| feat.repository-list.scope.counterparty-parent-groups | out | grouping related legal entities under one parent, so filters and groups roll a company and its subsidiaries up | planned for later; each counterparty stands alone in this version | pm:request-2026-11-12-repository.md "a settings screen where related legal entities can be grouped under one parent" |
| feat.repository-list.scope.search-custom-fields | out | searching or filtering by custom field values, such as governing law or contract value | not for now, planned for later (Atlas LB-793) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |
| feat.repository-list.scope.export | out | exporting the list, as filtered, to a CSV file | not for now, kept in the plan for later (Atlas LB-795) | pm:request-2026-11-14-repository-hitansh-answers.md "A: not for now. Keep it in the plan for later." |
| feat.repository-list.scope.bulk-row-actions | out | picking several rows to delete, download, or set a type or counterparty on all of them at once | not for now; a group's .zip already covers downloading many at once (Atlas LB-796) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |
| feat.repository-list.scope.phones | out | the Repository drawn for a phone screen | computer screens only, like Intake, as a scope row rather than a miss (Atlas LB-799) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |
| feat.repository-list.scope.review-in-a-table | out | Review in a table from the Repository list: documents ticked there start a new review table | later: section 31 of the Review tables request; until then a table takes Repository documents from its own Create page and Add from Repository (part-10) | pm:request-2026-11-30-review-tables.md "from the Repository list (documents ticked there start a new table)." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.repository-list.step.open | open the Repository from the rail | screen.rail | n/a: it opens screen.repository-list and writes nothing |
| feat.repository-list.step.filter | tick a value in one of the five chips | screen.repository-list.filter-option-tick | n/a: it narrows the rows read and writes nothing |
| feat.repository-list.step.end-date-range | pick a custom End date range and apply it | screen.repository-end-date-calendar.apply | n/a: it adds a filter and writes nothing |
| feat.repository-list.step.group | group the list by Counterparty | screen.repository-list.group-counterparty | n/a: it groups the rows read and writes nothing |
| feat.repository-list.step.share | add a Legal user as a Viewer | screen.repository-share-dialog.invite | legal-repository-document.share |
| feat.repository-list.step.search | type a word from the name, the counterparty or the type | screen.repository-list.search | n/a: it narrows the rows read and writes nothing |
| feat.repository-list.step.sort | sort by a column | screen.repository-list.column-sort | n/a: it orders the rows read and writes nothing |
| feat.repository-list.step.clear | clear the filters | screen.repository-list.clear-filters | n/a: it empties the chips and writes nothing |
| feat.repository-list.step.open-a-document | open the document you want | screen.repository-list.row-open | n/a: it opens screen.repository-details and writes nothing |

## 4. Work with no screen
None: the list starts nothing on its own. What it reads and how is on legal-repository-document/00-about.md.

## 5. Targets
None: no target with a number is set for the Repository yet. How many people use the list at once, how often, and what a load may cost is the question below.

## 6. Slices
None: no slice is written yet for part-6-vault.

## 7. Questions about scope
Depth: full, by [dec.2026-11-12.repository-depth](../decisions/dec.2026-11-12.repository-depth.md) (q.repository-depth on [features.md](../part-0-front/features.md)). How the list behaves, and what is still asked about it, is on legal-repository-document/00-about.md.

```question
id: q.feat-repository-list-load-and-cost
blocks: [feat.repository-list]
ask: How many Legal users use the Repository list at once, how many times a day is it loaded, and what may one load cost? The list reads every signed document the company keeps, counts each chip's values on the server, and loads 25 rows at a time as the Intake list does. The person handed these numbers to the developers, answering Dev team on the card pm:request-2026-11-12-repository.md "Expected load and cost for the Repository list, adding files, the details page, and download and delete:".
options: [20 people at once, 500 list loads a day, a load under 0.1 cent; 100 people at once, 5000 list loads a day, a load under 0.5 cent]
recommended: 20 people at once, 500 list loads a day, a load under 0.1 cent
default_if_no_answer: 20 people at once, 500 list loads a day, a load under 0.1 cent
door: two-way
level: main
who: [engineering]
status: open
answer: none
```
