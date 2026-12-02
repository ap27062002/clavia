---
id: legal-review-reading.update-changed-files
kind: action
thing: legal-review-reading
verb: create
title: Update a review table with the new versions of changed files in its watched folders
feature: feat.review-table-documents.scope.watched-folders
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.review-table.watched-bar-update]
started_by: []
touches: [legal-review-reading.l.table, legal-review-reading.l.columns, legal-review-reading.l.rows, legal-review-reading.l.started-by]
writes_fields: [legal-review-reading.f.table, legal-review-reading.f.kind, legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.state, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total, legal-review-reading.f.changed, legal-review-reading.f.to-choose, legal-review-reading.f.reread-verified, legal-review-row.f.file, legal-review-row.f.file-version, legal-review-watched-folder.f.changed-files]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-watched-folder, legal-review-row, legal-review-column, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: [legal-review-reading.update-changed-files.r.a-kept-answer-cites-the-version-it-was-read-from -> legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version]
---

# Update a review table with the new versions of changed files in its watched folders

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-reading-update-changed-files.md](../../answers/legal-review-reading-update-changed-files.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A table that took documents from a SharePoint or Google Drive folder watches it while it is Active
(legal-review-watched-folder.r.while-table-active-sharepoint-google-drive). When a file already in the table has a
new version there, the bar above the grid says so, for the owner, Edit people and Legal Admins
(legal-review-watched-folder.r.the-bar-words), and nothing changes until one of them presses Update
(legal-review-watched-folder.r.nothing-enters-by-itself). Update takes the new version of each changed file and
reads every column of those rows again, as a re-run (legal-review-reading.start, kind update-changed-files), each
answer ending with its re-run outcome (legal-review-answer.reread), and ends with the re-run box. New files are
added with Add and read them (legal-review-row.add-from-watched-folders). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun · Update reads the changed files again for every column, as a re-run
**When** a person who may change documents presses Update on the bar, **the system shall** take the folder's newer version of each changed file as that row's file, start one re-run reading of every column for those rows, and empty the folder's changed files, leaving each row's assignee as it was.

```rule
id: legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-watched-folder.f.changed-files, legal-review-row.f.file, legal-review-row.f.file-version, legal-review-row.f.assignee, legal-review-row.f.unreadable, legal-review-reading.f.kind, legal-review-reading.f.rows, legal-review-reading.f.started-by, legal-review-reading.f.read, legal-review-reading.f.total]
cases: [outside]
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.update-changed-files.x.grace-updates-one-changed-file]
sources:
  - pm:request-2026-11-30-review-tables.md "**Update** reads the changed files again for every column, as a re-run (15.6): an answer that reads the same is kept; one that was not verified takes the new reading; a verified or hand-edited one that reads differently waits for Accept or Reject."
  - pm:request-2026-11-30-review-tables.md "P1/Q1 No list of watched folders. The table remembers the folders it fetched from."
```

The row keeps its assignee, its comments and its answers' History; the reading of the new version sets the row
Unreadable only if that version gives no text (conv.review-reading.r.scanned-pdfs-read-text-recognition-file).
Where the table's copy of the new version is kept is q.legal-review-row-file-store. The decisions log's P1 had
Update keep verified answers; the description, the later word, has them read and wait for Accept or Reject.

#### legal-review-reading.update-changed-files.r.ends-with-the-updated-box · Update ends with the re-run box
**When** the reading of the changed files is Done, **the system shall** show the re-run box Updated N files · N changed · N to choose, with Show changed and Dismiss, in the toolbar and as the message.

```rule
id: legal-review-reading.update-changed-files.r.ends-with-the-updated-box
ears: event
uses: [legal-review-reading.f.rows, legal-review-reading.f.changed, legal-review-reading.f.to-choose]
cases: []
states: [legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.update-changed-files.x.grace-updates-one-changed-file]
sources:
  - pm:request-2026-11-30-review-tables.md "It ends with the re-run box: "
  - pm:request-2026-11-30-review-tables.md "30. Messages: Watched folders updated · "
```

Show changed and Dismiss work as for any re-run (legal-review-reading.rerun.r.show-changed-shows-only-the-changed-rows).

#### legal-review-reading.update-changed-files.r.only-who-may-change-documents · Only the owner, Edit people and Legal Admins update
**If** a Review or View person, or anyone while the table is archived, tries to update changed files, **then the system shall** show them no bar and no Update, and refuse the call on the server, reading nothing.

```rule
id: legal-review-reading.update-changed-files.r.only-who-may-change-documents
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-reading.f.started-by]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.update-changed-files.x.lena-has-no-bar, legal-review-reading.update-changed-files.x.grace-updates-one-changed-file]
sources:
  - pm:request-2026-11-30-review-tables.md "The marks show on the list beside the name (7.1), and in the table as a bar above the grid, for the owner, Edit and Legal Admins only:"
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action."
```

An archived table stops watching (legal-review-watched-folder.r.archived-tables-stop-watching), so it has no bar.

#### legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update · A changed file removed from the folder before Update
**If** a changed file is removed from its folder, or the folder cannot be reached, by the time Update reads it, **then the system shall** leave that row on the version it was last read from, with its answers, and read the other changed files.

```rule
id: legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update
ears: unwanted
uses: [legal-review-row.f.file-version, legal-review-row.f.no-longer-in-the-folder, legal-review-watched-folder.f.changed-files]
cases: [deleted-link, call-fails]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.update-changed-files.x.a-changed-file-is-removed-first]
sources:
  - pm:request-2026-11-30-review-tables.md "**Removed file** (no longer in the folder): its row stays, and its name shows **"
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

The request says what a removed file gives (No longer in the folder, answers kept), not what an Update that
reaches one does.

#### legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version · Update reads a kept answer's citations again against the newest version
**When** Update takes a newer version of a row's file, **the system shall** keep only that newest version with the row, and read every citation of each answer that keeps its old reasoning and citations (it read the same and was kept, or its new reading was rejected) again against it, so that each citation opens the newest version where its quote now is; a cited quote that is no longer in the newest version leaves the answer's value and state as they were, keeps the citation marked Not found in the latest version, and makes the answer count as Needs review again.

```rule
id: legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version
ears: event
uses: [legal-review-row.f.file, legal-review-row.f.file-version, legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading, legal-review-answer.reread.r.the-same-answer-keeps-its-state]
cases: [deleted-link, lands-where]
states: []
level: edge
status: decided
decision: dec.2026-11-30.update-re-checks-kept-citations
questions: []
examples: [legal-review-reading.update-changed-files.x.pylon-v2-rejected]
sources:
  - pm:request-2026-11-30-review-tables.md "Re-check citations"
  - pm:request-2026-11-30-review-tables.md "**Update** reads the changed files again for every column, as a re-run (15.6): an answer that reads the same is kept; one that was not verified takes the new reading; a verified or hand-edited one that reads differently waits for Accept or Reject."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

Re-checking citations is the PM's pick for q.legal-review-reading-citations-into-a-replaced-version,
over the recommended option, which kept each earlier version of the file. No earlier version is kept, so no citation
opens one. A citation whose quote is no longer in the newest version is kept, marked Not found in the latest version, and the
answer counts as Needs review again: group 2's answer (q.legal-review-reading-a-kept-citation-not-found-again). The words Not found in the latest version are ours, after group 1's
owner rule.

## 3. Examples

```example
id: legal-review-reading.update-changed-files.x.grace-updates-one-changed-file
rules: [legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun, legal-review-reading.update-changed-files.r.ends-with-the-updated-box, legal-review-reading.update-changed-files.r.only-who-may-change-documents]
case: outside
states: [legal-review-reading.s.running, legal-review-reading.s.done]
given:
  - Supplier renewals took 20 files from a Google Drive folder; a new version of the Kestrel MSA was saved there, and the bar reads 1 file has changed. with Update
  - Kestrel's row is assigned to Lena; its Liability cap is verified, and its Notice period is Not yet verified
  - in the new version the cap is higher and the notice period is the same
when: Grace, the owner, presses Update
then:
  - Kestrel's row now reads the new version; one reading of kind update-changed-files reads its 7 columns
  - its Notice period is kept as it was; its verified Liability cap stays and shows Re-run found a different answer with Accept and Reject
  - the box reads Updated 1 files · 1 changed · 1 to choose; the bar no longer says a file has changed; the row is still assigned to Lena
  - read back: Grace reloads the table next day; the bar shows no changed file, and Kestrel's document view opens the new version
proof: none
```

```example
id: legal-review-reading.update-changed-files.x.lena-has-no-bar
rules: [legal-review-reading.update-changed-files.r.only-who-may-change-documents]
case: who-may
states: []
given:
  - Supplier renewals has 1 changed file; Lena has Review and Sam has View
when: Lena and Sam open the table, and an Update call is sent to the server in Lena's name
then:
  - neither sees the bar or Update; the call is refused and nothing is read
  - read back: Grace opens the table; the bar still says 1 file has changed
proof: none
```

```example
id: legal-review-reading.update-changed-files.x.a-changed-file-is-removed-first
rules: [legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update]
case: deleted-link
states: [legal-review-reading.s.running]
given:
  - the bar says 2 files have changed: the Kestrel MSA and the Orbit MSA; the Orbit MSA is then deleted from the folder
when: Matt presses Update
then:
  - Kestrel's new version is read; Orbit's row stays on the version it was read from, with its answers, and shows No longer in the folder
  - read back: Matt reopens Orbit's card; its answers and History are as they were before Update
proof: none
```

```example
id: legal-review-reading.update-changed-files.x.pylon-v2-rejected
rules: [legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version]
case: deleted-link
states: []
given:
  - the row Pylon MSA came from a watched folder; its Renewal date, 1 Mar 2027, is Verified and cites clause 14.2 on page 6 of v1
  - Pylon MSA v2 replaces v1 in the folder, and Grace presses Update; v2 reads 1 Apr 2027, so the answer waits, and Grace rejects it
when: Grace clicks citation [1] of the kept answer
then:
  - the answer still reads 1 Mar 2027, Verified
  - Update read the answer's citations again against v2: v1 is not kept, and citation [1] opens v2 where the quote of clause 14.2 now is, page 7, with the quote marked
  - read back: Grace reloads the table; the answer still reads 1 Mar 2027, Verified, with its two citations
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-reading.update-changed-files~legal-review-reading.l.table | legal-review-reading.l.table | keep | the table itself is not changed; only the rows of the changed files and their answers are | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | decided | see legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-reading.update-changed-files~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | every column is read for those rows; no column changes | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | decided | see legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-reading.update-changed-files~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | each changed row keeps its name, place, assignee and comments, and now reads the new version of its file | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | decided | see legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-reading.update-changed-files~legal-review-reading.l.started-by | legal-review-reading.l.started-by | keep | the person's user is not touched; the reading keeps their id | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | decided | see legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |

## 5. People part way through
None: legal-review-reading has no reach row (its section 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-reading.update-changed-files.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-reading.update-changed-files.k.copy | copy | n/a: a reading is never copied; a duplicated table does not take over the folders' changes (legal-review-table.duplicate) |
| legal-review-reading.update-changed-files.k.outside | outside | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-reading.update-changed-files.k.who-may | who-may | legal-review-reading.update-changed-files.r.only-who-may-change-documents |
| legal-review-reading.update-changed-files.k.server-check | server-check | legal-review-reading.update-changed-files.r.only-who-may-change-documents |
| legal-review-reading.update-changed-files.k.time | time | n/a: Update reads the versions in the folder when it is pressed; a version saved after that counts as changed again |
| legal-review-reading.update-changed-files.k.part-done | part-done | legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update |
| legal-review-reading.update-changed-files.k.call-fails | call-fails | legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update |
| legal-review-reading.update-changed-files.k.empty-input | empty-input | n/a: the bar and Update show only while the folder holds a changed file (legal-review-watched-folder.r.the-bar-words) |
| legal-review-reading.update-changed-files.k.deleted-link | deleted-link | legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update |
| legal-review-reading.update-changed-files.k.read-cap | read-cap | n/a: it reads every changed file of the table's folders, each a row already in a table of at most 10,000 documents (feat.review-table-documents.scope.limits) |
| legal-review-reading.update-changed-files.k.outside-value | outside-value | n/a: it sends nothing out; it reads each new version from SharePoint or Google Drive through the company connection (dec.2026-11-12.one-company-connection), and the model gets what conv.review-reading.r.follows-column-prompt-answer-type-options says |
| legal-review-reading.update-changed-files.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.reads-only-that-file |
| legal-review-reading.update-changed-files.k.numeric-range | numeric-range | n/a: N files is at least 1, as the bar shows only with a changed file, and at most the table's 10,000 documents |
| legal-review-reading.update-changed-files.k.lands-where | lands-where | n/a: the reading is filed on the table whose bar was pressed; nobody picks another |
| legal-review-reading.update-changed-files.k.lost-answer | lost-answer | n/a: the reading row and then the box show live for everyone on the table (legal-review-reading.start.r.everyone-on-the-table-sees-a-reading); a second press finds no changed file left and does nothing |
| legal-review-reading.update-changed-files.k.input-while-busy | input-while-busy | legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-reading.update-changed-files.t.updated | screen.review-table.rerun-box-show-changed | Updated N files · N changed · N to choose | how many changed files were read again, how many of their answers read differently, and how many of those are verified or edited by hand and wait for Accept or Reject | legal-review-reading.update-changed-files.r.ends-with-the-updated-box | n/a: no code yet |
| legal-review-reading.update-changed-files.t.update | screen.review-table.watched-bar-update | Update | takes the new version of each changed file and reads every column of those rows again; verified and edited answers that read differently wait for Accept or Reject | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-reading-citations-into-a-replaced-version
blocks: [legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version]
ask: Update takes a folder file's newer version as the row's file. An answer that keeps its old reasoning and citations (it read the same, or its new reading was rejected) cites the earlier version. What does such a citation open?
options: [the row keeps each earlier version of its file, and a kept answer's citation opens the version it was read from (recommended) | only the newest version is kept, and a kept answer's citation opens it at the cited page, which may no longer hold the quote | only the newest version is kept, and Update reads every kept answer's citations again against it]
recommended: the row keeps each earlier version of its file, and a kept answer's citation opens the version it was read from
default_if_no_answer: wait
door: one-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check citations": Hitansh Chandra, 2026-11-30, the third option, not the recommended one; only the newest version is kept, and Update reads every kept answer's citations again against it. Carried by dec.2026-11-30.update-re-checks-kept-citations
```

```question
id: q.legal-review-reading-a-kept-citation-not-found-again
blocks: [legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version]
ask: Update reads a kept answer's citations again against the newest version of its file. A cited quote is no longer in the newest version. What does the kept answer show?
options: [the answer keeps its value and state, the citation is kept marked Not found in the latest version, and the answer counts as Needs review again | the citation is dropped and the answer keeps its value and state | the answer is read again as a re-run, waiting for Accept or Reject when it is verified or edited by hand]
recommended: the answer keeps its value and state, the citation is kept marked Not found in the latest version, and the answer counts as Needs review again
default_if_no_answer: the answer keeps its value and state, the citation is kept marked Not found in the latest version, and the answer counts as Needs review again
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: the answer keeps its value and state, the citation is kept marked Not found in the latest version, and the answer counts as Needs review again, carried into legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version
```

```question
id: q.legal-review-reading-a-changed-file-is-gone-at-update
blocks: [legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update]
ask: A file counted as changed is removed from its folder, or the folder can't be reached, before Update reads it. What does Update do with that row?
options: [it keeps the row on the version it was last read from, with its answers, and reads the other changed files (recommended) | it refuses the whole Update and says a file could not be fetched]
recommended: it keeps the row on the version it was last read from, with its answers, and reads the other changed files
default_if_no_answer: it keeps the row on the version it was last read from, with its answers, and reads the other changed files
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: it keeps the row on the version it was last read from, with its answers, and reads the other changed files, carried into legal-review-reading.update-changed-files.r.a-changed-file-gone-before-update
```
