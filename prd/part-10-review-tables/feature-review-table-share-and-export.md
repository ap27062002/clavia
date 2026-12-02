---
id: feat.review-table-share-and-export
kind: feature
title: Share and export
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer]
load: [q.feat-review-table-share-and-export-load-and-cost]
cost: [q.feat-review-table-share-and-export-load-and-cost]
---

# Share and export

## 1. Job
When others in Legal need a table, I want to share it with each person in the role they need, or with everyone in Legal as View, and take its answers out as Excel, CSV or a PDF report with each answer's status and clause, so the review reaches the people and the files it is for.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-share-and-export.scope.share-tab | in | Share ▾, for the owner, Edit and Legal Admins, opens a box with the Share and Export tabs, in the new design's words: Add people with the role, People with access, General access, Copy link and Done; the roles stay Edit, Review and View, though the design shows Owner, Editor and Viewer, because assigning rows needs Review (dec.2026-12-02.review-tables-follow-the-new-design); Add people, Legal people only and no teams (dec.2026-11-30.no-teams-in-review-tables), with a role for the new people (View by default; Edit, Review, View with their lines); chips; People with access, the owner first and never changeable, each other person with a role menu and Remove access; Edit people can give any role | who sees a table is a person's choice (dec.2026-11-30.review-table-roles) | pm:request-2026-11-30-review-tables.md "Edit people can give any role, Edit included; nobody can remove or change the owner." · pm:request-2026-12-02-review-tables-new-design.md "**Share roles.** Keep Edit, Review and View." · pm:request-2026-12-02-review-tables-new-design.md "with the role, People with access, General access, Copy link and Done." |
| feat.review-table-share-and-export.scope.general-access | in | General access: Restricted (only the people above, the default) or Everyone in Legal (every Legal person can view it, as View); there is no Anyone at the company | a table can be open to all of Legal without naming each person; review tables stay Legal-only (dec.2026-12-02.review-tables-follow-the-new-design) | pm:request-2026-11-30-review-tables.md "Only the people above can open it" · pm:request-2026-12-02-review-tables-new-design.md "Keep Restricted, or Everyone in Legal." |
| feat.review-table-share-and-export.scope.after-done | in | Done saves the people, roles and General access, with the message; only people newly added are told, in the app and by email, and people already on the table are not told again; a removed person loses the table at once, a Review person's rows are unassigned, and their work stays; a new person other than View joins the table's chat (dec.2026-11-30.review-table-notices) | sharing tells exactly the people it reaches for the first time | pm:request-2026-11-30-review-tables.md "People already on the table are not told again. (Fixes the prototype.)" |
| feat.review-table-share-and-export.scope.copy-link | in | Copy link copies the table's address and says who can open it, for the setting currently chosen in the box | the words match what the person is about to save | pm:request-2026-11-30-review-tables.md "copies the table's address and says, for the setting **currently chosen** in the box:" |
| feat.review-table-share-and-export.scope.export-who | in | Export, a tab in the Share box (Share › Export), for the whole table; the selection bar has no Export (dec.2026-12-02.export-is-for-the-whole-table); the owner, Edit and Legal Admins export the whole table, a Review person their own rows, View nothing; an archived table can still be exported by the owner and Legal Admins | an export carries no more than the person may read | pm:request-2026-11-30-review-tables.md "The owner, Edit and Legal Admins export the whole table; a Review person exports their own rows; View has no export." |
| feat.review-table-share-and-export.scope.formats | in | Excel, CSV and PDF report (kinds-legal-review-export-format) | the three files reviewers hand on | pm:request-2026-11-30-review-tables.md "**Excel**, **CSV**, **PDF report**." |
| feat.review-table-share-and-export.scope.what-goes-in | in | the rows legal-review-table.export.r.which-rows-go-in-the-file puts in (ticked rows no longer narrow it; the person's own filters still do), in the shown order; the shown columns in the shown order; for Excel and CSV a Document column, then each answer with its Status and Citation, each citation linking to its clause in Clavia in Excel; for the PDF report each document and each answer with its status and clause | the file is what the person sees | pm:request-2026-11-30-review-tables.md "the ticked rows" · pm:request-2026-11-30-review-tables.md "**Columns:** the shown columns, in the shown order." |
| feat.review-table-share-and-export.scope.export-messages | in | up to 10,000 cells the message names the rows and the format, and how many answers are not verified yet when some are not | the person knows what the file holds | pm:request-2026-11-30-review-tables.md "Up to 10,000 cells:" |
| feat.review-table-share-and-export.scope.email-export | in | over 10,000 cells the file is made in the background and emailed to the person, usually within 10 minutes, and they keep working (dec.2026-11-30.review-table-notices); the email holds a link that opens the file for them alone, signed in, for 7 days (legal-review-table.email-export.r.how-the-file-reaches-the-person) | a large file never holds up the table | pm:request-2026-11-30-review-tables.md "usually within 10 minutes. You can keep working." |
| feat.review-table-share-and-export.scope.legal-teams | out | sharing a table with Legal teams, and telling a team's people | later: the PM's answer, no teams in review tables for now (dec.2026-11-30.no-teams-in-review-tables) | pm:request-2026-11-30-review-tables.md "No teams concept for now" |
| feat.review-table-share-and-export.scope.comments-and-history-in-exports | out | comments and history in exports | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "Comments and history in exports" |
| feat.review-table-share-and-export.scope.document-source | out | where each document came from, shown and exported | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "where each document came from, shown and exported." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-share-and-export.step.open-share | open Share ▾ in the header | screen.review-table.share | n/a: it opens the Share and Export box |
| feat.review-table-share-and-export.step.share | add people with a role and press Done | screen.review-share-box.done | legal-review-table.share |
| feat.review-table-share-and-export.step.copy-link | copy the table's link | screen.review-share-box.copy-link | n/a: it copies the address and writes nothing |
| feat.review-table-share-and-export.step.export | export the table to Excel from the Export tab | screen.review-share-box.export | legal-review-table.export |

## 4. Work with no screen
None: telling the new people (legal-review-table.tell-new-people) is started by Share, and the emailed export (legal-review-table.email-export) by Export over 10,000 cells, each with no screen of its own.

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-email-export-threshold | an export over it is emailed instead of handed over at once |
| target.review-table-emailed-export-time | the person is promised the file in that time |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-share-and-export-load-and-cost
blocks: [feat.review-table-share-and-export]
ask: How many shares and exports a day, how large an export, and what may one cost? A share writes the people and sends a notice and an email to each new person; an export reads the rows and columns in view and makes a file, and over 10,000 cells is made in the background and emailed, usually within 10 minutes as the request promises (target.review-table-emailed-export-time). The request gives no other number.
options: [10 people at once, 100 shares and 200 exports a day, exports up to 1,000,000 cells, a share under 0.2 cent and an export under 2 cents; 50 people at once, 500 shares and 1000 exports a day, exports up to 1,000,000 cells, a share under 1 cent and an export under 10 cents]
recommended: 10 people at once, 100 shares and 200 exports a day, exports up to 1,000,000 cells, a share under 0.2 cent and an export under 2 cents
default_if_no_answer: 10 people at once, 100 shares and 200 exports a day, exports up to 1,000,000 cells, a share under 0.2 cent and an export under 2 cents
door: two-way
level: main
who: [engineering]
status: open
```
