# repository-thing-writer

Wave 1 of the Repository part (plan-repository.md). Wrote three thing pages and this file. Nothing
under `.claude/` was touched. No `today` row anywhere: every rule is `decided` (quoting the request
or its chat answers, under dec.2026-10-27.pm-is-the-reference, by Hitansh Chandra) or `unknown`
with a question.

Applied mid-run, from the coordinator: the approximate-match answer, the typed-name answer, and the
16 "Question cards in chat" answers.

## 1. Pages

| page | rules decided | rules unknown | questions answered | questions open |
|---|---|---|---|---|
| prd/part-6-vault/legal-repository-document/00-about.md | 36 | 7 | 13 | 10 |
| prd/part-6-vault/legal-repository-field/00-about.md | 5 | 1 | 0 | 2 |
| prd/part-6-vault/legal-repository-import/00-about.md | 7 | 2 | 3 | 3 |

Narrowed check (`--changed`) on each page: the only blocking lines left are K03 (ids that waves 2
and 3 define), K08b (the delete rule below, not yet written) and F3 (part-3 ripple rows, §5).

## 2. For the action writers (repository-writer, repository-import-writer)

**Define this rule exactly, on legal-repository-document/delete.md** (decided, cascade). Both link
rows name it, and K08b blocks until it exists:
`legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file`.
Link rows: legal-repository-field.l.document and legal-repository-import.l.document, both
`cascade`. The erase's ripple rows on the same two links must say `cascade` too (K53).

**Rule ids to cite with `see`:**

| action | cite |
|---|---|
| legal-repository-document.add | .r.only-fully-signed-documents-are-kept, .r.a-value-not-found-stays-blank, .r.type-is-matched-once-at-50-percent, .r.a-read-name-takes-the-matching-name-in-use (with .c.names-match), .c.is-duplicate, legal-repository-field.r.the-ai-decides-which-fields |
| legal-repository-document.set-counterparty | .r.the-counterparty-list-is-the-names-in-use, .r.a-typed-name-joins-the-list, .r.a-typed-name-near-one-in-use (unknown), .r.a-blank-counterparty-is-not-a-name (unknown, its empty-input case), .r.which-records-feed-the-counterparty-list, .r.a-name-outlives-its-records (unknown) |
| every set-* | .r.a-field-dropdown-saves-at-once, .r.last-updated-moves-on-every-change, .r.two-people-change-one-document (now decided: second save refused) |
| set-terminated, set-end-date, set-renewal | .r.status-is-worked-out-when-read, .r.no-end-date-shows-blank |
| download, download-group | .r.files-are-pdf-doc-or-docx-and-keep-their-format; legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top (refused download, ZIP leaves them out) |
| erase-after-retention | .r.kept-seven-years-after-expiry, .c.past-retention |
| legal-repository-field.edit | legal-repository-field.r.only-one-editor-is-open, .r.values-are-edited-never-added-or-removed, legal-repository-document.r.last-updated-moves-on-every-change |
| legal-repository-import.* | .r.every-incoming-file-is-checked, .r.only-single-pdf-doc-or-docx-files, .r.no-limit-on-files-or-size, .r.drive-files-are-copied-in-once, .r.a-file-not-added-keeps-nothing, .r.progress-is-one-card-per-batch, .c.signed-by-all, .c.readable, .c.accepted-type |

**Part-way states you may need** (K19 accepts only these): legal-repository-document.s.past-retention
(the erase, delete, and the set actions that bring a document back in force) and
legal-repository-import.s.mid-check (a delete or a typed name while a duplicate or counterparty
match runs). No reach row was written, so K18 forces none.

**The retention start is answered** ("Terminated: 7 years from termination; auto or no End date:
kept while Active, 7 years start once it expires or is terminated"). It is now the test of
legal-repository-document.c.past-retention. The erase rules may drop
q.legal-repository-document-retention-when-it-never-expires from `questions:` and wait on
q.legal-repository-document-where-files-are-stored alone. Its block still lists the four erase
rule ids in `blocks` (plan §4.4).

**Answered on cards, homed on your pages, not mine:** name from the file name (add), duplicates in
one batch (add), confidence not stored (add), ZIP follows what is shown (download-group). The
document page already says the confidence is not stored and the Name is the file name.

**Ids my pages name that you or wave 3 define:** every action id; the ripple row
legal-repository-document.erase-after-retention~legal-repository-field.l.document; questions
q.legal-repository-import-clavia-after-delete, q.legal-repository-import-clavia-which-file,
q.legal-repository-import-connection-folder-failures, q.legal-repository-document-erase-leaves-a-trace,
q.feat-repository-add-load-and-cost.

## 3. For the screens writer (repository-import-writer, wave 3)

- **The Counterparty control needs a way to type a name**, not only a pick. The request's §11.4
  row 1 says "Dropdown of the company-wide list"; the answer "Also if user edits and writes a new
  name then add that in the list" widens it (legal-repository-document.r.a-typed-name-joins-the-list).
  A near match offers the existing name first (open, q.legal-repository-document-counterparty-typed-near-match);
  an emptied field clears it (open, q.legal-repository-document-counterparty-typed-blank).
- **In process rows are the uploader's only**, always at the top, even under a filter, search or
  grouping (legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top). A Clavia
  import has no uploader: open edge q.legal-repository-import-clavia-in-process-row.
- **Keyboard case**: cite legal-repository-document.r.the-keyboard-way. List cases: the list rules
  on the document page (loads-as-intake, chips, counts, All N, End date windows, custom range,
  grouping, search, sort, nothing-matches). Details: opens-in-place, divider, nine fields,
  dropdown, viewer, switcher, what-the-switcher-lists (decided: added only, 25 at a time).

## 4. For repository-front-pages (decisions, glossary)

**Glossary, counterparty list:** the list is every counterparty name ever used on a Repository
document or an Intake request. A name stays after every record that used it is deleted or erased
("No, it stays"). So "the names in use" means names ever used; the rule keeps its id
`legal-repository-document.r.the-counterparty-list-is-the-names-in-use`.

**That answer clashes with dec.2026-11-12.the-counterparty-list-is-the-names-in-use's "not a
stored record".** A name that outlives its records must be kept somewhere. New one-way question
q.legal-repository-document-counterparty-names-kept-after-delete (who: engineering, product;
recommended: a stored list of names only, never removed). Write the decision page so it does not
promise "worked out when read, never stored".

**`changes:` lists, so K68 passes** (my rows that name these rules name no decision, so each
listed row must be in the list):

| decision | changes |
|---|---|
| dec.2026-11-12.a-deleted-document-is-gone-for-good | the delete page's rules and ripple rows, plus legal-repository-field.l.document and legal-repository-import.l.document (they name the delete rule) |
| dec.2026-11-12.only-signed-files-enter-with-no-override | legal-repository-import.c.signed-by-all, the check page's signature rules |
| dec.2026-11-12.a-file-not-added-keeps-nothing | legal-repository-import.r.a-file-not-added-keeps-nothing, legal-repository-import.s.not-added, legal-repository-import.keep.until-checked-then-with-its-document, legal-repository-import.history.none |
| dec.2026-11-12.terminated-can-be-undone | legal-repository-document.r.last-updated-moves-on-every-change, legal-repository-document.f.last-updated, legal-repository-document.f.terminated-on, legal-repository-document.s.terminated, the set-terminated rules |
| dec.2026-11-12.documents-are-kept-seven-years-after-expiry | legal-repository-document.r.kept-seven-years-after-expiry, legal-repository-document.keep.seven-years-after-expiry, legal-repository-document.c.past-retention |
| dec.2026-11-12.the-counterparty-list-is-the-names-in-use | legal-repository-document.r.the-counterparty-list-is-the-names-in-use, legal-repository-document.f.counterparty |
| dec.2026-11-12.no-end-date-shows-blank | legal-repository-document.r.no-end-date-shows-blank, legal-repository-document.c.has-no-end-date |

Each `answers:` list may name its question; the rules quote the pm: line and keep
`decision: dec.2026-10-27.pm-is-the-reference` with `questions: []`, so K57 does not fire on them.

**A new one-way door was answered on a card:** q.legal-repository-document-retention-when-it-never-expires.
D1 passes on its pm: quote, but SKILL.md Way 2 step 4 gives every answered one-way door a decision
page. Suggested id `dec.2026-11-12.retention-starts-at-the-documents-end`, changes
legal-repository-document.c.past-retention and legal-repository-document.s.past-retention.

## 5. For the integrator to relay

- **part-3 (templates owner):** F3 blocks: legal-template.create and legal-template.update each owe
  a ripple row for legal-repository-document.l.type (it depends on legal-template.f.title). Answer
  `keep`: a retitled or not-live template keeps the type on documents (plan §10 request 4 named
  only update; the check also asks create).
- K03 will list about 35 ids until waves 2 and 3 land (the 15 actions, 7 decisions, 4 features
  and their scope rows, the delete rule above, 5 questions homed on action pages).

## 6. Choices I made that the plan did not fix

- `legal-repository-document.f.type` is stored as `typeKey`, not `type`: `type` is a choice on
  legal-request and obj-lb-request, and K62 would block an id of the same name.
- The document id on a field and an import is stored as `repositoryDocumentId`: `documentId`
  already points at legal-document on two pages (K62).
- Added fields: legal-repository-field.f.document; legal-repository-import.f.state (the mode field
  that picks file, document or reason, K73), .f.document, .f.started-by (personal; needed by the
  uploader-only answer), .f.created-on. Added links: legal-repository-import.l.envelope (to:
  unknown, the part-4 question), legal-repository-import.l.started-by (a platform user, n/a cells).
- Added condition legal-repository-document.c.names-match, and part-way states
  legal-repository-document.s.past-retention and legal-repository-import.s.mid-check.
- Both file fields (document, import) and the custom field value are marked **personal**: a signed
  file carries signers' names and signatures, and the extractor may pull out a person's name.
  Nothing copies them into history; both erases take them (K63).
- Last renewal follows the card ("the latest anniversary of the End date before today"), not the
  plan's recommendation; the End date itself counts as the first anniversary.
- New questions: q.legal-repository-document-counterparty-how-small-a-spelling-difference (also
  asks the tie-break when two names match, which the card did not answer),
  q.legal-repository-document-counterparty-names-kept-after-delete,
  q.legal-repository-document-counterparty-typed-near-match, q.legal-repository-document-counterparty-typed-blank,
  q.legal-repository-field-highlight-after-an-edit, q.legal-repository-import-where-a-not-added-line-is-held,
  q.legal-repository-import-clavia-in-process-row.
- q.legal-repository-document-reads-are-gated and q.legal-repository-document-counterparty-typed-blank
  were in neither the coordinator's answered list nor its open list; both stay open.

## 7. Traps for every writer of this part (check before quoting)

- **A pm: quote found only in a table row of the request fails K47** ("is a table row, but not
  '| question | who | date | answer |'"). The §2.1 field table, the §6.6 End date table, the §11.4
  Document Fields table and the §12.4 messages table are all table rows. So the plan's quotes
  "Dropdown: Auto, Manual, None. Blank if not found." and "The file name, or the title read from
  the document" fail. Quote a bullet line instead, or describe the table in prose with no quote.
- **A quote cannot hold a double quote** (SRC stops at `"`). The answer "Yes" to the delete
  question cannot be quoted; quote its question, "Is a deleted document gone for good once the
  Undo message disappears?", and say the answer in words.
- **K28 counts options split on `;` only**, even though decision options may use ` | `. Write
  question options with `;` and no `;` inside an option.
- **K43** reads "90 days (" as a count followed by a list: avoid a bracket right after a number
  and a noun.
- **K07**: a json field with no ids needs exactly `n/a: keys are <every key>, none an id`.

## 8. Skill notes (for the lead; not filed)

- write-prd K28 splits question options on `;` only, while check.py's own `split_options` and
  pm_questions.py accept ` | `. A plan that writes ` | ` (as plan-repository.md does) gets K28
  failures on every question. Smallest fix: K28 calls `split_options`.
- K47 refuses any quote whose only lines are table rows of a request file, yet the request
  template asks PMs to write fields and messages as tables. Smallest fix: let a request file's
  table rows count as lines of the request when the file has `who:` and `date:`.

## 9. Wave 1b (plan §A), 2026-11-12

Fixed the three pages from §A.1 and wrote prd/part-6-vault/legal-counterparty-name/00-about.md.
Applied too: "This list wont appear anywhere, it would just be in the dropdown of fields" and the
"No" to Intake's field offering the list.

**Ids changed**

| id | change |
|---|---|
| legal-repository-document.l.type | dropped (row, its prose, and its `blocks` entry on q.legal-repository-document-type-is-a-template) |
| legal-repository-document.f.type | now `documentType`, `choice: mutual_nda, one_way_nda, msa, dpa, sow, order_form, notice_of_non_renewal, other`, required, never blank |
| legal-repository-document.r.type-is-matched-once-at-50-percent | rewritten: below 50% it is Other; example changed |
| legal-repository-document.r.the-counterparty-list-is-the-names-in-use | rewritten: offers the stored names of legal-counterparty-name |
| legal-repository-document.r.a-name-outlives-its-records | unknown → decided ("No, it stays", "Store names only") |
| legal-repository-document.r.a-chip-offers-only-values-in-use, .r.one-level-of-grouping, .x.grouped-by-type | "No document type found" removed; Other is an ordinary value and group |
| legal-repository-document.r.a-read-name-takes-the-matching-name-in-use, .r.a-typed-name-joins-the-list | now say a new name is added by legal-counterparty-name.add |
| legal-repository-document.f.envelope-id | no longer unique alone (one document per document in an envelope) |
| legal-repository-document.f.envelope-document | **added** (`envelopeDocumentId`, text): with envelope-id, the once-key |
| legal-repository-document.history.none | now also names legal-repository-document.erase-after-retention: an erase leaves nothing |
| legal-repository-import.f.envelope-document | **added** (`envelopeDocumentId`, text) |
| legal-repository-import.r.files-come-through-the-one-company-connection | **added**, decided |
| legal-repository-import.r.one-import-per-signed-document | **added**, decided |
| q.legal-repository-document-type-is-a-template, -counterparty-names-kept-after-delete | answered |
| q.legal-repository-document-where-files-are-stored | `blocks` now only f.file, the keep row and the two erase rules that still wait on it |
| q.legal-repository-document-retention-when-it-never-expires | `blocks` now c.past-retention and s.past-retention; answer names dec.2026-11-12.retention-starts-at-the-documents-end |
| legal-counterparty-name (thing) and its ids | **added**: .f.name, .r.names-only-never-removed, .r.starts-with-every-name-in-use, .r.only-the-counterparty-dropdown-shows-it, .r.intake-keeps-its-own-counterparty-field (decided, "No"), .r.a-persons-name-is-kept-like-any-other (unknown), .history.none, .keep.for-good, q.legal-counterparty-name-intake-offers-the-list (answered), q.legal-counterparty-name-a-persons-name (open, one-way, privacy) |

**Every decided rule names `dec.2026-10-27.pm-is-the-reference`.** K08 blocks a decided rule
whose decision does not exist yet, and the dec.2026-11-12 pages are front-pages' (wave 3). The
specific decision is named in each rule's prose and rows, so front-pages lists the rule ids in its
`changes`:
- dec.2026-11-12.type-is-one-of-seven-or-other: legal-repository-document.f.type, .r.type-is-matched-once-at-50-percent
- dec.2026-11-12.the-counterparty-list-is-stored-names: legal-repository-document.r.the-counterparty-list-is-the-names-in-use, .f.counterparty, .r.a-name-outlives-its-records, legal-counterparty-name.r.names-only-never-removed, legal-counterparty-name.r.starts-with-every-name-in-use
- dec.2026-11-12.one-company-connection: legal-repository-import.r.files-come-through-the-one-company-connection
- dec.2026-11-12.one-repository-document-per-signed-document: legal-repository-import.r.one-import-per-signed-document, legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document
- dec.2026-11-12.an-erase-leaves-no-trace: legal-repository-document.history.none
- dec.2026-11-12.retention-starts-at-the-documents-end: legal-repository-document.c.past-retention, .s.past-retention

**New one-way door:** q.legal-counterparty-name-a-persons-name. A counterparty may be a person (a
sole trader), and the list keeps every name for good with no way to remove one. Recommended: keep it,
as Intake already keeps the same name unmasked. Default wait.

**For the reviewer:** legal-repository-import.r.one-import-per-signed-document says "DocuSign's
signed copy without the certificate"; the card line quoted is only "One per document, unlinked",
which chose that option as written (plan §A.2 item 5).

**For repository-import-writer:** legal-counterparty-name.add is started by the five actions in plan
§A.1; it adds only when legal-repository-document.c.names-match finds nothing, refuses a blank name,
and never removes one. Cite legal-counterparty-name.r.names-only-never-removed.

**Still blocking in the narrowed checks:** K03 (44 ids waves 2 and 3 define, listed in my report)
and K08b (legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, on
delete.md). F3 is gone with the link.

## 10. Fix round 1 (routing-repository-1.md), 2026-11-13

- Two new answers carried in as decided rules on legal-repository-document/00-about.md:
  legal-repository-document.r.an-old-upload-is-erased-a-day-after-it-is-added ("Warn and if user still
  does it, delete it the next day") and legal-repository-document.r.the-seven-years-start-at-the-documents-end
  ("No, keep the original clock"), each with examples. c.past-retention and s.past-retention follow them.
- For repository-writer: the erase's timing rule is legal-repository-document.erase-after-retention.r.an-old-upload-waits-a-day;
  cite legal-repository-document.r.an-old-upload-is-erased-a-day-after-it-is-added. For repository-import-writer:
  the warning text is legal-repository-import.check.t.past-retention; cite the same rule.
- Wrote dec.2026-11-13.an-old-upload-is-erased-after-a-day and dec.2026-11-13.termination-after-expiry-keeps-the-clock
  (one-way, Hitansh Chandra). The second's `changes` also holds repository-writer's
  legal-repository-document.set-terminated.r.termination-after-expiry-keeps-the-clock and the part-way row
  legal-repository-document.set-terminated~legal-repository-document.s.past-retention (K68).
- R17: twelve rules now name the decision whose `changes` lists them.
- R22: the ninety days live only in the request's §6.6 table, which K47 cannot quote; the rule writes
  the number in words and says so. Remaining R22 is import-writer's legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning.
- Journeys item 5: new unknown rule legal-repository-import.r.an-added-row-keeps-its-place-until-the-list-reads-again
  and two-way question q.legal-repository-import-a-row-turns-added-under-a-filter.

## 11. Fix round after review round 1 (fix-round-repository-1.md), 2026-11-13

**My pages now carry:** answers 1 (90 days quoted), 2 (the condition: c.past-seven-years and
f.erase-not-before), 5, 6, 8, 10, 11, 12, 13, 16 and 19; findings r1.03, r1.04 (condition side),
r1.07, r1.08, r1.09, r1.10, r1.11 (rules side), r1.19, r1.21 and r1.22. r1.20 is the integrator's
(change-note line: the list reads nothing from playbooks or Intake documents until they have a
counterparty field).

**For repository-front-pages (decision `changes`):**
- dec.2026-11-13.renewal-none-starts-the-clock-that-day (one-way, no question; it also carries "Yes, same as None", the Manual line): legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.c.past-seven-years. Quote the question line "An auto-renewing agreement (End date 2016) is switched to Renewal None today. When do its 7 years start?" (its answer "From today" cannot be quoted: it holds double quotes).
- dec.2026-11-13.every-newly-due-document-waits-a-day: legal-repository-document.r.a-newly-due-document-waits-a-day, legal-repository-document.f.erase-not-before, legal-repository-document.c.past-retention. I took that rule out of dec.2026-11-13.an-old-upload-is-erased-after-a-day's `changes` (it names the new decision now); the old decision keeps c.past-retention, s.past-retention and the two rows of the other writers.
- dec.2026-11-13.signed-documents-are-fetched-like-intake: legal-repository-import.r.signed-documents-are-fetched-like-intake.
- dec.2026-11-13.termination-after-expiry-keeps-the-clock: add legal-repository-document.c.past-seven-years; quote "Terminating does not restart the clock: when does that apply (an MSA ends 1 Jan 2026, not renewed, marked Terminated on 1 Mar 2026)?".
- Until those three new pages exist, my two rules that name them (K08) and the c rows (K03) block.
- Answer 13's edit history: I cite the existing out row feat.repository-details.scope.change-history; add a new out row only if you want it separate.

**For repository-writer:**
- The 24 hours now live in legal-repository-document.f.erase-not-before. legal-repository-document.add, set-end-date (Clear too), set-renewal and set-terminated write it when they make legal-repository-document.c.past-seven-years hold, and clear it when they end it. set-renewal also writes legal-repository-document.f.auto-renewal-ended-on (Auto to Manual or None after the End date passed; blank again on going back to Auto).
- The erase tests legal-repository-document.c.past-retention; the edit warning tests legal-repository-document.c.past-seven-years. erase-after-retention.r.an-old-upload-waits-a-day should cite legal-repository-document.r.a-newly-due-document-waits-a-day (renamed from .r.an-old-upload-is-erased-a-day-after-it-is-added; old_ids carries it).
- r1.19: the 7 years run from the End date itself (End date 31 Mar 2020: past from 31 Mar 2027), not the day after. The set-terminated example says 1 Apr 2027; please align. r1.24: set-terminated's rule can `see legal-repository-document.r.the-seven-years-start-at-the-documents-end`.
- An auto-renewing document past its End date that is terminated was in force, so its 7 years count from the termination date; "Any expired document" covers only documents already Expired.

**For repository-import-writer:**
- r1.05: legal-repository-import.check.t.past-retention (and its rule) should test legal-repository-document.c.past-seven-years, which leaves the 24 hours aside, so the warning fires at the add.
- Renamed (old_ids carry them; R15 lists the pages still citing the old ids): legal-repository-field.r.an-edited-value-still-points-at-its-passage → legal-repository-field.r.an-edited-value-highlights-only-while-close; legal-repository-import.r.an-added-row-keeps-its-place-until-the-list-reads-again → legal-repository-import.r.an-added-row-follows-the-filter-at-once.
- The Counterparty control: matching stored names show while typing; a click picks one; Enter or a click outside saves the typed name (legal-repository-document.r.a-typed-name-near-one-in-use).
- New rules for screen cases: legal-repository-document.r.cut-text-shows-in-full-on-hover, .r.a-group-header-says-its-name-and-count, .r.status-and-source-show-their-icon, .r.the-counterparty-dropdown-is-a-to-z (unknown); the calendar's line and reopening are now in .r.a-custom-range-includes-both-ends.
- Intake learns a signature mainly from DocuSign Connect events; `Legal Intake | DocuSign Sync` (be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json) is an hourly backstop fetch (its deploymentNotes; its description's "every 15 minutes" is stale). The Repository follows both ways; its inventory action `legal-activity.legal-intake-docusign-sync` has no book page. The three engineering questions are yours, on add-signed-in-clavia.md.
- Blocks seen on your pages in my narrowed runs: K42 on legal-repository-import/check.md:143, K45 on legal-repository-field/edit.md's old_ids (it maps an id to itself), K03/K44 screen.repository-details.end-date-clear.

**R26 on legal-repository-document.r.the-keys-the-request-does-not-give** (report): its id reads like old-bug words now that the rule is decided. I left the id, because the screens page's keyboard rows name it (K72 blocks if it moves).

## 12. Fix round after review round 2, 2026-11-13

- r2.01: the 7 years count from the day a document expired, the day after its End date ("Yes: Expired from the day after"); a termination date or the day Renewal left Auto count as written. c.past-seven-years, r.the-seven-years-start-at-the-documents-end and x.terminated-after-it-expired now say so (End date 1 Jan 2026: from 2 Jan 2026, past from 2 Jan 2033). repository-writer's set-terminated and erase examples must match (End date 31 Mar 2020: expired 1 Apr 2020, past from 1 Apr 2027). This replaces my §11 note that said "from the End date itself".
- r2.02/r2.03: r.a-typed-name-near-one-in-use now takes the stored spelling on a case-and-spaces match ("The stored 'Acme Corp'") and points at legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored for the test. Ana's step 14: the document shows "Orbit Ltd".
- r2.05: every rule on my pages that quoted a card's question now also quotes its answer words.
- r2.07: legal-counterparty-name.r.starts-with-every-name-in-use quotes "Yes, for now". The decision page (front-pages) and the change note (integrator) may quote it too.

## 13. Last fix round (review round 3), 2026-11-13

- r3.01: the seed, names-only-never-removed and which-records-feed read submitted Intake requests only ("Only once the request is submitted"), and point at legal-counterparty-name.add.r.a-drafts-name-joins-on-submit.
- r3.03: new rule legal-repository-document.r.an-end-date-change-reworks-the-clock ("From the new expiry"), under dec.2026-11-13.an-end-date-change-reworks-the-clock. New field legal-repository-document.f.terminated-while-in-force (`terminatedWhileInForce`, bool) so a termination made while in force keeps its date whatever End date edit follows. **repository-writer:** set-end-date clears f.auto-renewal-ended-on (add it to writes_fields); set-terminated writes and clears f.terminated-while-in-force. **front-pages:** the decision's `changes`: legal-repository-document.r.an-end-date-change-reworks-the-clock, legal-repository-document.c.past-seven-years, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.f.terminated-while-in-force.
- r3.04: new unknown rule legal-repository-document.r.a-clavia-documents-signed-date with q.legal-repository-document-a-clavia-documents-signed-date (engineering, recommended DocuSign's completion date); the field row and r.a-value-not-found-stays-blank `see` it.
- r3.05: new unknown rule legal-repository-document.r.a-document-has-its-own-address with q.legal-repository-document-its-own-address (two-way, engineering, recommended yes). **repository-writer, repository-import-writer, journey-writer:** delete examples, screen.repository-details.k.direct-link and Kestrel step 21 should name this rule or the question.
- r3.07: r.dates-read-d-mon-yyyy quotes "D Mon YYYY" and "—"; r.a-custom-range-includes-both-ends quotes the three line texts and the chip text.
- r3.08: q.legal-repository-document-when-the-24-hours-start is one-way, default wait, level main.
- r3.12: r.a-typed-name-near-one-in-use no longer writes out the test.

## 14. Custom fields are a list inside the document (design prototype, 2026-11-13)

q.legal-repository-field-is-its-own-row is answered: a list inside the document row ("As per the design prototype", "Its pushed, checked once"; proto:src/repository-data.js "return { key, kind, value, read: value, quote:" and "created: at, updated: at, fields: kept, uploader: null };").

**Book shape chosen.** STRUCTURE.md gives a thing its own folder when a person acts on it by itself. A person edits one custom field's value and clicks one to highlight it, so legal-repository-field keeps its page, as chat-turn does inside chat-thread: `parent: legal-repository-document`, `stored_as: nothing: a custom field is an item in its document's list`. The document holds the list as legal-repository-document.f.custom-fields (`customFields`, list, personal; the prototype's `fields`; `fields` is taken by legal-request as json, so K62 would block that name).

**Ids changed on my pages:** added legal-repository-document.f.custom-fields and legal-repository-field.r.custom-fields-are-a-list-in-the-document (with x.an-nda-holds-three-fields); dropped legal-repository-field.f.document, .f.order and .l.document (kept in old_ids); .f.read-value now stored `read`; .f.source-passage is now `sourceSentence`, text, personal, the sentence the value was read from (the prototype's `quote`); .r.only-pairs-with-a-value-show uses the list's order; history row and actions table reworded.

**Rows other owners must change:**
- repository-writer, legal-repository-document/delete.md: drop `legal-repository-field.l.document` from `touches`, drop ripple row `legal-repository-document.delete~legal-repository-field.l.document`, and change `uses: [... legal-repository-field.f.document ...]` on the takes-its-fields rule to legal-repository-document.f.custom-fields. The custom fields go with the document row itself; say so in the rule text, not as a cascade.
- repository-writer, erase-after-retention.md: the same: `touches`, ripple row `legal-repository-document.erase-after-retention~legal-repository-field.l.document`, and `uses` naming legal-repository-field.f.document.
- repository-writer, add.md: drop `legal-repository-field.l.document` from `touches` and ripple row `legal-repository-document.add~legal-repository-field.l.document`; in `writes_fields` replace the legal-repository-field fields that no longer exist (f.document, f.order) with legal-repository-document.f.custom-fields (F3 blocks: "writes ..., which is not a field"); fix the two `uses` lists naming f.document and f.order; the numeric-range case `legal-repository-document.add.k.numeric-range` no longer has f.order to name (the add writes no number: n/a).
- repository-import-writer, legal-repository-field/edit.md: `uses: [legal-repository-field.f.document]` and the prose naming legal-repository-field.l.document. By STRUCTURE.md, an action lives on the thing whose record it writes, and the edit now writes the document's row (its list and Last updated). Recommended: keep `legal-repository-field.edit` where it is (its controls act on one item, as chat-turn's would) and say in its prose that it writes the document's list; or move it to `legal-repository-document.edit-custom-field` with `old_ids`. The lead decides.
- repository-front-pages: the answered one-way door needs a decision page if the book wants one (suggested `dec.2026-11-13.custom-fields-are-a-list-in-the-document`, changes: legal-repository-document.f.custom-fields, legal-repository-field.r.custom-fields-are-a-list-in-the-document); dec.2026-11-12.a-deleted-document-is-gone-for-good's `changes` names `legal-repository-document.delete~legal-repository-field.l.document`, which goes.
- repository-integrator, chg.2026-11-12.repository-part.md: the three ripple rows `legal-repository-document.erase-after-retention~legal-repository-field.l.document`, `legal-repository-document.delete~legal-repository-field.l.document`, `legal-repository-document.add~legal-repository-field.l.document` go; add legal-repository-document.f.custom-fields and legal-repository-field.r.custom-fields-are-a-list-in-the-document; remove legal-repository-field.f.document, .f.order and .l.document from `added`.

## 15. Failed-files summary and Retry (branch repository-failed-files-summary, 2026-11-13)

On legal-repository-import/00-about.md only.

- Changed: legal-repository-import.r.progress-is-one-card-per-batch (files added as they pass; the end summary on the card, not a dialog; Retry only on a file Not added as unreadable; closing or dismissing drops them; decision key now dec.2026-11-13.failed-files-summary-and-retry; new example x.two-files-fail-one-can-retry), legal-repository-import.r.a-file-not-added-keeps-nothing ("on the server"; a Retry is a new import; decision key unchanged, so front-pages should not list it in the new decision's `changes`), legal-repository-import.r.where-a-not-added-line-is-held (the browser holds a retryable file or its SharePoint or Google Drive place until the card closes) and its question q.legal-repository-import-where-a-not-added-line-is-held (reworded, still open, engineering), states s.in-process and s.not-added and part-way s.mid-check (enters by legal-repository-import.retry, as a new import; Not added stays final), the actions table (retry row), legal-repository-import.history.none, legal-repository-import.keep.until-checked-then-with-its-document.
- Added: legal-repository-import.r.the-failed-files-summary-words (unknown) with x.the-summary-for-two-files and q.legal-repository-import-failed-files-summary-words (two-way, product; recommended "N files couldn't be uploaded", then "<file name> · <reason>").
- No new state: a Not added import is erased at once, so a Retry makes a new import that enters In process; nothing goes back to In process.
- For repository-front-pages: dec.2026-11-13.failed-files-summary-and-retry `changes` from my page: legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.where-a-not-added-line-is-held, legal-repository-import.s.in-process. Until it exists, K08 and K03 block on my page.
- For repository-import-writer: legal-repository-import.retry (my states and actions table name it); q.legal-repository-import-retry-how-many-times and the Retry all question are yours, on retry.md.

## 16. Failed-files fix round 1 (round-failed-files-1), 2026-11-13

- r1.01: legal-repository-import.r.where-a-not-added-line-is-held now says the page's memory only, never browser storage, and nothing on the server; q.legal-repository-import-where-a-not-added-line-is-held's options are both browser-only (the server-row option is struck); the keep row ends "until the card is closed or the page is left".
- r1.06, r1.07, r1.08, r1.15 on legal-repository-import.r.progress-is-one-card-per-batch: the summary shows only once every file, retries included, is checked ("The card should appear only after all the files are processed and evaluated"); Close while checking hides and the card comes back; Close on a finished card drops the failed files ("Drops the failed files"); a retried file that passes updates the card in place ("Updates in place"); "dismissing" is gone; the two restated facts now `see` legal-repository-import.retry.r.passed-files-do-not-wait and .r.no-retry-for-a-file-not-signed. New example legal-repository-import.x.a-retried-file-passes; x.closed-while-running says the card comes back.
- For repository-import-writer: screen.repository-upload-progress.close and the figures row should say the same (A, B, C), and the figures row should also name legal-repository-import.r.the-failed-files-summary-words.
- For repository-front-pages: dec.2026-11-13.failed-files-summary-and-retry's `changes` already holds legal-repository-import.r.progress-is-one-card-per-batch, .r.where-a-not-added-line-is-held and .s.in-process; add legal-repository-import.keep.until-checked-then-with-its-document (reworded this round) if the decision should carry it.
