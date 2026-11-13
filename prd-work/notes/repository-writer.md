# repository-writer

Wave 2 (10 action pages on legal-repository-document) and the two part-6 kinds pages, from
`prd-work/plan-repository.md` (§A first) and the request
`prd-work/pm/request-2026-11-12-repository.md`. Nothing under `.claude/` was touched. No `today` row
anywhere: every action page is `ours: no-code-yet`; every rule is `decided` (quoting the request or
its chat answers, under dec.2026-10-27.pm-is-the-reference, as the thing pages do) or `unknown` with
a question.

## 1. Pages

| page | rules decided | rules unknown | questions answered | questions open |
|---|---|---|---|---|
| legal-repository-document/add.md | 6 | 3 | 3 | 3 |
| legal-repository-document/set-counterparty.md | 1 | 1 | 0 | 1 |
| legal-repository-document/set-type.md | 2 | 0 | 0 | 0 |
| legal-repository-document/set-terminated.md | 2 | 0 | 1 (one-way) | 0 |
| legal-repository-document/set-end-date.md | 1 | 1 | 0 | 1 |
| legal-repository-document/set-renewal.md | 1 | 0 | 0 | 0 |
| legal-repository-document/download.md | 1 | 0 | 0 | 0 |
| legal-repository-document/download-group.md | 1 | 3 | 1 | 3 |
| legal-repository-document/delete.md | 4 | 4 | 1 (one-way) | 4 |
| legal-repository-document/erase-after-retention.md | 2 | 5 | 1 (one-way) | 4 (1 one-way) |
| kinds-legal-repository-source.md | 4 kinds, planned | | | |
| kinds-legal-repository-type.md | 8 kinds, planned | | | |
| **total** | **21** | **17** | **7** | **16** |

`check.py prd --changed <these 12 pages>`: the only blocking lines left are K03, K13, K44, K78
(ids wave 3 defines, listed in §3) and J4, J9 (journeys). K05, K06, K20, K22, K24, K26, K42, K47,
K76, K77, K82, K91 are 0.

## 2. Choices the plan did not fix, or that differ from it

- **delete.md** defines `legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file`,
  decided, with both ripple rows `cascade` (A.4 item 4).
- **The import's link is written by the check, not the add.** `legal-repository-import.check.r.a-pass-starts-the-add`
  (import writer) sets the import Added with the document's id and drops its file. So the add's
  `writes_fields` and `touches` hold only the document, its custom fields and the envelope; the plan
  §4.1 row said "and the import's link".
- **No "counterparty goes to the list" rule on add or set-counterparty.** The thing page now says it
  (`legal-repository-document.r.a-read-name-takes-the-matching-name-in-use`,
  `legal-repository-document.r.a-typed-name-joins-the-list`), so my pages cite them in prose.
  set-counterparty's part-done and call-fails cite `legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved`.
- **Erase rules (plan §4.4 said all unknown):** `.r.a-document-back-in-force-is-not-erased` is
  decided on the card line "Terminated: 7 years from termination; auto or no End date: kept while
  Active, ..." (it does not depend on where files are stored); `.r.what-trace-an-erase-leaves` is
  decided (A.2 item 4); `.r.how-often-it-runs` waits only on q.legal-repository-document-erase-how-often
  (homed on erase-after-retention.md, two-way, engineering, level main since erasing on time is
  privacy); `.r.erases-what-is-past-retention` and both ripple rows wait only on
  q.legal-repository-document-where-files-are-stored. The ripple row on the dropped `.l.type` is not
  written (A.1).
- **One "gone document" rule for every page that sends something.** `legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends`
  (unknown, edge) is the deleted-link case of every set-* page, both downloads, the second delete and
  the erase. It cites conv.deleted-link.r.a-deleted-link-reads-as-deleted.
- **Hand edits that make a document due for the erase.** A wrong year in the End date calendar, or
  Renewal None on an old agreement, or undoing an old termination, makes
  legal-repository-document.c.past-retention hold, and the next run erases the document for good. New
  one-way door `q.legal-repository-document-a-hand-edit-puts-it-past-retention` (main, product,
  default wait; recommended: the save asks first). Its rule is homed on erase-after-retention.md
  because one rule covers three set actions.
- **Duplicate numbering after the add:** the request's "the way a computer names repeated downloads"
  leaves open what happens when a copy is renamed or deleted. New edge question
  q.legal-repository-document-duplicate-number-is-kept (recommended: names never change; a new copy
  takes the lowest free number). set-counterparty and set-type cite its rule in prose.
- **"Nothing to download yet." cannot show as the request wrote it.** In process rows sit at the top
  of the uploader's list, in no group, and an empty group is not shown, so no group is ever all In
  process. Kept for a group whose documents went while the list was open (open edge question
  q.legal-repository-document-nothing-to-download-yet); its screen-text row says `match: no`.
- **Two duplicates of one name in one .zip** (different counterparties, grouped by Type) would
  overwrite each other: new edge question q.legal-repository-document-zip-file-names.
- **K47 traps met:** "Picking Terminated ends the document today" and "Terminated · <date>" are only
  in the §11.4 table, so set-terminated says them in prose and quotes "the document was ended early."
  and "from the Status field on the details page." Type being editable is only in the table and in
  the overridden "No document type found" bullet, so set-type quotes "its fields on the left (some
  editable)" and the card. The delete "Yes" and the confidence "No" cannot be quoted (double quotes);
  their question lines are quoted and the answer said in words (A.4 item 2).
- **Type dropdown** offers the eight kinds in the kinds page's order, Other last and pickable by
  hand, no blank choice (decided on the card: Type is one of the seven or Other, never blank).
- Kinds pages: status `planned` (no code); source kinds call their import action, and
  `.clavia` stores `legal-repository-document.l.envelope`; type kinds call nothing. Type values are
  stored as the thing page's `documentType` choice values (`mutual_nda` ...).

## 3. Ids I needed and did not find (all planned for wave 3 or front pages)

- Screen controls (plan §5.1): screen.repository-details.counterparty-option, .type-option,
  .status-option, .end-date-day, .renewal-option, .download; screen.repository-list.row-download,
  .group-download-zip; screen.repository-delete-dialog.delete.
- Actors: timer.repository-retention, actor.docusign-connect (actors.md).
- Feature scope rows: feat.repository-add.scope.extraction, feat.repository-details.scope.document-fields,
  .status, feat.repository-download-and-delete.scope.download, .download-zip, .delete, .retention-erase.
- conv.messages.r.every-message-uses-the-one-message-area (cited in delete.md prose).
- Decisions: dec.2026-11-12.a-deleted-document-is-gone-for-good, .terminated-can-be-undone,
  .an-erase-leaves-no-trace, .retention-starts-at-the-documents-end (named in prose).

## 4. Requests to other owners (integrator, please pass on)

**repository-thing-writer (00-about.md):**
- q.legal-repository-document-where-files-are-stored still lists
  `legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased` in
  `blocks`; that rule is now decided and does not depend on where files are stored. Drop it there.
- q.legal-repository-document-type-is-a-template is still `status: open` on 00-about.md although §A.3
  says it is answered (dec.2026-11-12.type-is-one-of-seven-or-other).

**repository-import-writer (screens page, wave 3):**
- The Counterparty field needs a typed-name control (the thing writer asked too). When it has an id,
  add it to `started_from` of legal-repository-document.set-counterparty (I own that file; tell me or
  the integrator).
- The End date calendar is "same as the date editor in 11.6", which has a Today link; §5.1 lists no
  `screen.repository-details.end-date-today`. If you add one, it starts
  legal-repository-document.set-end-date (and q.legal-repository-field-today-link-saves may need a
  twin, or one question for both).
- `screen.repository-list.row-delete` on an In process row: refused with "<name> is still being
  imported." (legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted, open).
- `screen.repository-toast.undo`: keeps the document by never sending the delete
  (legal-repository-document.delete.r.the-row-goes-and-undo-shows); leaving the page while it shows
  sends the delete (legal-repository-document.delete.r.leaving-the-page-sends-it, open).
- `screen.repository-list.group-download-zip`: a second pick while a .zip is built starts nothing
  (legal-repository-document.download-group.r.the-zip-reads-the-whole-group, open).

**repository-front-pages (decision pages, wave 3), for `changes:` so K68 passes:**
- dec.2026-11-12.a-deleted-document-is-gone-for-good: legal-repository-document.delete.r.gone-for-good-once-the-message-goes,
  legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file,
  legal-repository-document.delete~legal-repository-field.l.document,
  legal-repository-document.delete~legal-repository-import.l.document,
  legal-repository-document.delete~legal-repository-document.s.past-retention, plus the two link rows
  (legal-repository-field.l.document, legal-repository-import.l.document).
- dec.2026-11-12.terminated-can-be-undone: legal-repository-document.set-terminated.r.undo-clears-the-date.
- dec.2026-11-12.an-erase-leaves-no-trace: legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves.
- dec.2026-11-12.retention-starts-at-the-documents-end: if it lists
  legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased, also list
  the three part-way rows that name it: legal-repository-document.set-terminated~legal-repository-document.s.past-retention,
  legal-repository-document.set-end-date~legal-repository-document.s.past-retention,
  legal-repository-document.set-renewal~legal-repository-document.s.past-retention.
- dec.2026-11-12.type-is-one-of-seven-or-other: legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types
  and the eight kind.legal-repository-type.* rows.
- My answered questions (homes): q.legal-repository-document-name-from-file-or-title,
  -duplicates-in-one-batch, -keeps-the-confidence (add.md); -terminated-can-be-undone
  (set-terminated.md, one-way); -group-zip-follows-filters (download-group.md); -delete-is-for-good
  (delete.md, one-way); -erase-leaves-a-trace (erase-after-retention.md, one-way). Each answer quotes
  its pm: line and names its decision.

**journey writer:** start pairs to run back to back (J4): legal-repository-import.check then
legal-repository-document.add; legal-repository-document.add then legal-counterparty-name.add;
legal-repository-document.set-counterparty (typed name) then legal-counterparty-name.add. Useful
interruptions: a second Legal user deletes while the first has the details page open
(delete.r.a-gone-document-refuses-what-an-open-page-sends); a document past retention brought back
in force by set-end-date before the timer runs.

## 5. Actions the inventory and plan may be missing

None that I would add without the PM. Two may come from open questions: clearing an End date
(q.legal-repository-document-end-date-can-be-cleared, recommended no) and a restore of a deleted
document (decided: none).

## 6. Skill notes (for the lead; not filed)

- A link row's end-of-life cell names one rule, so a thing with two end-of-life actions (a delete
  and a timed erase) always gets R24 on the second action's ripple rows. Smallest fix: let the cell
  hold `<answer> <rule>; <answer> <rule>` per action, or let R24 accept a ripple row whose own rule
  gives the same answer.
- K47 refuses quotes from a request's table rows, and the request template asks PMs for tables;
  several decided facts (Terminated sets today, Type is editable) could only be said in prose.

## 7. Coordinator round (2026-11-13)

- set-counterparty.md: `started_from` gains screen.repository-details.counterparty-input.
- set-end-date.md: `started_from` gains screen.repository-details.end-date-today; new rule
  legal-repository-document.set-end-date.r.today-picks-and-saves-today (unknown, edge, under
  q.legal-repository-field-today-link-saves), example .x.today-ends-the-notice-period, text row .t.today.
- legal-repository-field/edit.md (the question lives there, not on 00-about.md): only the `blocks`
  of q.legal-repository-field-today-link-saves changed, adding the rule above.
- legal-repository-document/00-about.md, round-2 answers carried in (decided, quoting the round-2
  card lines, by Hitansh Chandra): .r.a-blank-counterparty-is-not-a-name (now: Save stays off until a
  name is entered; example changed), .r.expired-from-the-day-after-the-end-date,
  .r.a-passing-day-changes-no-stored-field, .r.today-is-the-persons-own-date; their questions
  -counterparty-typed-blank, -expired-on-the-end-date, -expiry-moves-last-updated, -today-whose-clock
  answered; .c.is-expired text no longer calls the End-date question open. -how-small-a-spelling-difference
  left open.
- New two-way edge question q.legal-repository-document-keys-the-request-does-not-give and rule
  legal-repository-document.r.the-keys-the-request-does-not-give (unknown) with example
  .x.renewal-from-the-keyboard; .r.the-keyboard-way's prose points at it.
- q.legal-repository-document-where-files-are-stored no longer blocks
  .erase-after-retention.r.a-document-back-in-force-is-not-erased.
- **For the screens writer:** the keyboard rows of screen.repository-upload-menu,
  screen.repository-end-date-calendar, screen.repository-delete-dialog and screen.repository-details
  still cite only legal-repository-document.r.the-keyboard-way; for the keys the request does not
  give they should cite legal-repository-document.r.the-keys-the-request-does-not-give.

## 8. Fix round 1 (2026-11-13)

- New: legal-repository-document.erase-after-retention.r.an-old-upload-waits-a-day (decided,
  dec.2026-11-13.an-old-upload-is-erased-after-a-day; the erase's own timing only, the warning is the
  thing page's .r.an-old-upload-is-erased-a-day-after-it-is-added), example .x.a-2015-nda-is-uploaded.
- New: legal-repository-document.set-terminated.r.termination-after-expiry-keeps-the-clock (decided,
  dec.2026-11-13.termination-after-expiry-keeps-the-clock); .x.an-expired-msa-is-terminated rewritten
  for it; terminated-ends-it-that-day prose, the s.past-retention part-way row text, the time case and
  the erase page's back-in-force prose no longer say a termination restarts the clock.
- erase-after-retention `reads` adds legal-repository-document.
- New: .add.r.every-stored-name-goes-to-the-name-list (+ .x.kestrel-reaches-the-name-list) and
  .set-counterparty.r.every-saved-name-goes-to-the-name-list (+ .x.a-typed-subsidiary-reaches-the-name-list):
  every name goes to legal-counterparty-name.add, which alone decides the match.
- R17: 7 rules now name their own decision. R29: 15 `.t.` rows say `match: n/a: no code yet`.
- Hand-edit warning rule left as it is (on hold).
- Open for others: dec.2026-11-13.termination-after-expiry-keeps-the-clock's `changes` should list
  .set-terminated.r.termination-after-expiry-keeps-the-clock; K68 blocks on 00-about's
  legal-repository-document.s.past-retention row (thing writer / decision owner).

## 9. Fix round after review round 1 (2026-11-13)

- erase-after-retention.md: rule renamed `.r.an-old-upload-waits-a-day -> .r.a-newly-due-document-waits-a-day`
  (old_ids). It is now the erase's side only: a run leaves a document whose
  legal-repository-document.f.erase-not-before has not come (decision
  dec.2026-11-13.every-newly-due-document-waits-a-day). When that time is set is the thing page's
  legal-repository-document.r.a-newly-due-document-waits-a-day. `.r.a-hand-edit-into-retention-asks-first`
  warning now reads "erased in 24 hours" (names the same decision; R17 on
  dec.2026-11-13.warn-before-an-edit-makes-it-due until front-pages lets the newer one take it).
  `.x.raj-confirms-an-old-end-date` and `.x.a-typo-of-2016` follow the 24 hours. r1.18:
  `.r.erases-what-is-past-retention` and its ripple and part-way rows are now decided (file storage
  decides how, not whether), as the delete's are.
- set-terminated.md: own rule `.r.termination-after-expiry-keeps-the-clock` removed (old_ids ->
  legal-repository-document.r.the-seven-years-start-at-the-documents-end, the one home, r1.24);
  examples and time case point there.
- set-renewal.md: no rule of its own for "From today"; prose and time case cite
  legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day (thing page). That rule
  counts Manual the same as None, which the person did not answer (his card named None only); flagged
  to the coordinator rather than written as a second rule.
- set-end-date.md: `.r.today-picks-and-saves-today -> .r.today-only-moves-to-this-month` (decided),
  `.r.an-end-date-cannot-be-emptied -> .r.clear-empties-the-end-date` (decided),
  examples renamed likewise; picking the current day does nothing; question
  q.legal-repository-document-end-date-can-be-cleared answered; started_from drops end-date-today
  (it saves nothing) and adds screen.repository-details.end-date-clear (not yet on the screens page).
- download-group.md (r1.06): the decided rule no longer says "not only the rows loaded".
- kinds-legal-repository-type.md (r1.17): no action ids inside the n/a cells.
- legal-repository-field/edit.md: q.legal-repository-field-today-link-saves no longer blocks my old rule.

## 10. Follow-up to the thing writer's §11 (2026-11-13)

- `writes_fields` gain legal-repository-document.f.erase-not-before on add, set-end-date, set-renewal,
  set-terminated (set-renewal also .f.auto-renewal-ended-on); each page's prose cites
  legal-repository-document.r.a-newly-due-document-waits-a-day, and the main write rule's `uses` names
  the field.
- erase-after-retention: `.r.a-hand-edit-into-retention-asks-first` tests .c.past-seven-years; the
  erase keeps .c.past-retention; the old id .r.an-old-upload-is-erased-a-day-after-it-is-added is gone
  from my pages. set-end-date's Clear rule uses .c.past-seven-years.
- set-terminated: prose `see`s legal-repository-document.r.the-seven-years-start-at-the-documents-end;
  only an already Expired document keeps its End date clock; .x.an-expired-msa-is-terminated counts
  from the End date itself (past from 31 Mar 2027, r1.19); new .x.an-auto-renewing-dpa-is-terminated.
- R15 left for others: journeys.md (several renamed ids), dec.2026-11-13.termination-after-expiry-keeps-the-clock
  (my removed rule id), screens/part-6-vault.md (conv.messages id).

## 11. "Match Intake exactly" (2026-11-13)

- set-end-date: `.r.today-only-moves-to-this-month -> .r.today-saves-today-as-intake-does` (decided),
  `.x.today-moves-the-calendar-only -> .x.today-saves-today`; earlier old_ids repointed to the new ids;
  started_from has end-date-day, end-date-today and end-date-clear again; `.t.today` rewritten.
- K68: the three `.t.erase-warning` rows (set-end-date, set-renewal, set-terminated) now name
  dec.2026-11-13.warn-before-an-edit-makes-it-due and dec.2026-11-13.every-newly-due-document-waits-a-day
  (set-renewal's also dec.2026-11-13.renewal-none-starts-the-clock-that-day).
- For the import writer: screen.repository-details.end-date-today's action is
  legal-repository-document.set-end-date again.

## 12. Fix round after review round 2 (2026-11-13)

- r2.01: set-terminated prose and `.x.an-expired-msa-is-terminated` count the 7 years from the day it
  expired (the day after the End date): past from 1 Apr 2027, read back 2 Apr 2027. The erase
  examples already counted from the day after.
- r2.04: delete.md prose cites conv.messages.r.repository-messages-copy-intakes, no seconds.
- r2.05: answers quoted: "Yes" on `.delete.r.gone-for-good-once-the-message-goes`,
  `.delete.r.takes-its-fields-its-import-and-its-file` and q.legal-repository-document-delete-is-for-good;
  "Match Intake exactly" and fe:clavia/shared/DatePicker.tsx on `.set-end-date.r.today-saves-today-as-intake-does`;
  "No" on `.add.r.the-confidence-is-not-kept` and q.legal-repository-document-keeps-the-confidence.
  The false "cannot be quoted" notes are gone.

## 13. Last fix round, after review round 3 (2026-11-13)

- r3.03 set-end-date: writes legal-repository-document.f.auto-renewal-ended-on; new rule
  `.set-end-date.r.a-new-end-date-reworks-the-clock` (decided, dec.2026-11-13.an-end-date-change-reworks-the-clock,
  "From the new expiry") and example `.x.alpen-bank-gets-an-extension`.
- r3.06 delete: `.r.the-row-goes-and-undo-shows` and `.r.gone-for-good-once-the-message-goes` state
  outcomes only; `.r.takes-its-fields-its-import-and-its-file` starts "When a document is deleted";
  new `.r.when-the-delete-is-made` (unknown) and `.x.raj-sees-it-while-anas-message-shows`;
  q.legal-repository-document-delete-when-the-browser-is-cut-off is one-way, main, engineering,
  default wait, broadened to when and how the delete is made, quoting "Dev Team".
  Examples `.x.ana-deletes-and-undoes`, `.x.meera-goes-to-intake`, `.x.two-people-delete-one-document`
  no longer say what is sent.
- r3.05 delete: `.x.ana-deletes-for-good` and `.x.the-file-store-times-out` no longer use a document
  address (search and the switcher instead).
- r3.10 set-renewal: `.x.auto-saves-an-old-nda` gives the add time (09:00 today, so the 24 hours run).
- For front-pages: dec.2026-11-13.an-end-date-change-reworks-the-clock's `changes` should list
  `.set-end-date.r.a-new-end-date-reworks-the-clock`. q.legal-repository-document-its-own-address is
  still undefined (K03/K72 on the screens page).
