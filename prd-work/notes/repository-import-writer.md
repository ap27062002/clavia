# repository-import-writer

Wave 2 of the Repository part (plan-repository.md §A, §4.1). Six action pages, all `ours: no-code-yet`,
no `today` row. Every decided rule names dec.2026-10-27.pm-is-the-reference and quotes a bullet or
chat-answer line of the request (no table row, no double quote inside a quote). Nothing under
`.claude/` was touched. The screens page and conventions page are wave 3, not written yet.

## 1. Pages

| page | rules decided | rules unknown | questions open | questions answered |
|---|---|---|---|---|
| prd/part-6-vault/legal-repository-import/add-from-device.md | 2 | 2 | 2 | 0 |
| prd/part-6-vault/legal-repository-import/add-from-connection.md | 3 | 2 | 2 | 1 |
| prd/part-6-vault/legal-repository-import/add-signed-in-clavia.md | 2 | 3 | 3 | 1 |
| prd/part-6-vault/legal-repository-import/check.md | 5 | 3 | 3 | 2 |
| prd/part-6-vault/legal-repository-field/edit.md | 4 | 5 | 5 | 0 |
| prd/part-6-vault/legal-counterparty-name/add.md | 1 | 4 | 4 | 0 |
| **total** | **17** | **19** | **19** | **4** |

Narrowed check (`--changed`) on each page: the only blocking lines left are K03, K44, K13, K78, J4,
J9 and K08b, all for ids that wave 3 (screens page, actors, feature pages, decisions, kinds) or the
journey writer define. K42 on these pages is 0.

## 2. Started-by rows other owners must add (legal-counterparty-name.add)

legal-counterparty-name.add has `started_by` the five actions below and no `started_from`: the list
has no screen ("This list wont appear anywhere, it would just be in the dropdown of fields"). Its
screen text section says so. K13 reads `started_by` on my page, so no other page has to change for
K13. For the reader and for J4, each starter should say it starts the add. Rows to add, one per
owner (do not change their writes_fields; the add writes only legal-counterparty-name.f.name):

| owner | page | what to add |
|---|---|---|
| repository-writer | legal-repository-document/add.md | already cites legal-counterparty-name.add |
| repository-writer | legal-repository-document/set-counterparty.md | already has .r.every-saved-name-goes-to-the-list |
| part-4 owner (Intake) | legal-request/legal-intake-update-draft.md | one sentence, or a rule, in its counterparty paragraph: when a turn sets the counterparty's name, the system shall start legal-counterparty-name.add with that name (it adds it only when no stored name approximately matches). Whether a never-submitted draft's name joins is open: q.legal-counterparty-name-add-from-a-draft |
| part-4 owner (Intake) | legal-activity/legal-intake-update-field.md | the same sentence, for a change of legal-request.f.counterparty-name |
| part-9 owner (Settings) | legal-intake-settings/legal-intake-create-request.md | the same sentence, for the submitted request's legal-request.f.counterparty-name |

Journey writer (J4): each of the five pairs must run back to back once: the starter, then
legal-counterparty-name.add. Also J4 for legal-repository-import.check after each of the three adds.

## 3. Ids I needed and did not find (all owed by wave 3 or another writer)

- Screens page (mine, wave 3): screen.repository-upload-menu.upload-files, .sharepoint, .google-drive;
  screen.repository-sharepoint-picker.confirm; screen.repository-google-drive-picker.confirm;
  screen.repository-details.custom-text-save, .custom-text-input, .custom-date-day, .custom-date-today.
  Each action cell must name the action (K13).
- actors.md (repository-front-pages): actor.docusign-connect with "starts actions:
  legal-repository-import.add-signed-in-clavia" (K13, K44); actor.ocr, actor.signature-check,
  actor.type-matcher, actor.field-extractor.
- Feature pages (repository-front-pages): feat.repository-add.scope.upload-files, .add-from-drive,
  .signed-in-clavia, .checks, .ongoing-sync (out); feat.repository-details.scope.custom-fields,
  .document-fields (K78).
- Decisions (repository-front-pages): dec.2026-11-12.one-company-connection,
  dec.2026-11-12.one-repository-document-per-signed-document,
  dec.2026-11-12.only-signed-files-enter-with-no-override,
  dec.2026-11-12.the-counterparty-list-is-stored-names. Suggested `changes`:
  - only-signed-files-enter-with-no-override: legal-repository-import.check.r.not-signed-by-all-is-not-added,
    legal-repository-import.check.r.no-one-overrides-a-refusal, legal-repository-import.c.signed-by-all.
  - one-company-connection: legal-repository-import.r.files-come-through-the-one-company-connection,
    legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection.
  - one-repository-document-per-signed-document: legal-repository-import.r.one-import-per-signed-document.
  - the-counterparty-list-is-stored-names: also legal-counterparty-name.add.r.a-new-name-is-stored-as-saved.
- Kinds page (repository-writer): kind.legal-repository-source.clavia (named in prose only).

## 4. Overlap with the thing writer (wave 1b), settled on my side

While I wrote, legal-repository-import/00-about.md gained
legal-repository-import.r.files-come-through-the-one-company-connection and
legal-repository-import.r.one-import-per-signed-document. Those now hold the behaviour. My two
action rules were narrowed to what happens at the action's moment and cite them:
legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection (the picker
opens already signed in) and legal-repository-import.add-signed-in-clavia.r.the-event-starts-the-checks
(values are read from the event; it starts the check). The answered questions
q.legal-repository-import-whose-connection and q.legal-repository-import-clavia-which-file stay homed
on my pages (plan §A.3) and block the thing rules.

**For repository-thing-writer:** the example legal-repository-import.x.an-envelope-with-two-documents
also says "the second event adds nothing", and its rule quotes the retry line. The exactly-once rule
lives on my page (legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once). Suggest the
thing rule drops that quote and the example drops that line, so the fact has one home.

**For repository-thing-writer and repository-writer:** with "Both" as the match answer, a legal-form
ending is ignored, so a typed "Birch Labs GmbH" matches a stored "Birch Labs" and adds no name
(legal-counterparty-name.add.x.a-typed-name-on-a-document). The document keeps the typed spelling on
its own row (if q.legal-repository-document-counterparty-typed-near-match is answered "their edit
wins"), so the Counterparty chip would then show "Birch Labs GmbH" while the dropdown offers only
"Birch Labs". legal-repository-document.x.a-new-subsidiary-is-typed should say the list held no
Birch Labs name at all, or it reads as a contradiction.

## 5. Questions I added (beyond the plan)

| id | page | door | level | who |
|---|---|---|---|---|
| q.legal-repository-import-second-batch-while-one-runs | add-from-device | two-way | edge | product |
| q.legal-repository-import-connection-copy-fails | add-from-connection | two-way | edge | product, engineering |
| q.legal-repository-import-clavia-request-gone | add-signed-in-clavia | two-way | edge | product |
| q.legal-repository-import-clavia-event-is-proven | add-signed-in-clavia | **one-way** (permissions) | main | engineering |
| q.legal-repository-import-what-the-ai-keeps | check | **one-way** (privacy) | main | engineering, product |
| q.legal-repository-field-edit-spaces | edit | two-way | edge | product |
| q.legal-repository-field-edit-same-day | edit | two-way | edge | product |
| q.legal-repository-field-edit-half-saved | edit | two-way | edge | engineering |
| q.legal-repository-field-edit-document-gone | edit | two-way | edge | product |
| q.legal-counterparty-name-add-spaces | counterparty add | two-way | edge | product |
| q.legal-counterparty-name-add-from-a-draft | counterparty add | two-way | edge | product |
| q.legal-counterparty-name-add-two-at-once | counterparty add | two-way | edge | engineering |
| q.legal-counterparty-name-add-fails | counterparty add | two-way | edge | engineering |

The two one-way doors are new: a forged DocuSign completion event could put any file in the
Repository, and the checks send signed contracts to outside AI programs (the request names LLM / VLM).
Both default `wait`.

## 6. For the integrator

- The change note `chg.2026-11-12.repository-part` lists q.legal-repository-import-whose-connection and
  q.legal-repository-import-clavia-which-file as "open: one-way"; both are answered now. Its rows for
  legal-counterparty-name and legal-counterparty-name.add are not there yet (plan §A.1 says the
  integrator adds them).
- The K42 lines left in part-6 are on repository-writer's set-* pages (their section-1 sentences
  repeat each other), not on mine.

## 7. Wave 3 reminders for myself

- Screens page: the picker confirms start legal-repository-import.add-from-connection; Upload Files
  starts .add-from-device; the four custom-field controls start legal-repository-field.edit; no
  control starts legal-counterparty-name.add (the list has no screen).
- The Counterparty control needs a way to type a name (thing writer note §3).
- conv.messages: the start message of an upload cites it.

## 8. Wave 3: the screens page and conv.messages

Wrote `prd/screens/part-6-vault.md` (id book.screens-part-6-vault) and `prd/conventions/messages.md`
(id conv.messages). `check.py --changed` on both: no K13, K14, K24, K32, K42, K43, K44, K47, K72, K83,
K87, K89, K90 or K92 line. What is still blocking is K03, K78, J4 and J9, all for ids that
front-pages and the journey writer own.

- **9 screens, 76 controls, 18 naming an action.** By screen: list 27, Upload menu 3, each picker 2,
  End date calendar 5, progress card 1, delete dialog 2, deleted message 1, details page 33. The
  connect dialog and its 2 controls are not written (§A.1).
- **Two controls added beyond §5.1:**
  - `screen.repository-details.counterparty-input`: a box at the top of the Counterparty dropdown
    for a typed name, saved with Enter. Its action is legal-repository-document.set-counterparty.
    **repository-writer: add it to set-counterparty's `started_from`.**
  - `screen.repository-details.end-date-today`: the End date calendar's Today link ("same as the
    date editor in 11.6", which has one). Its action is legal-repository-document.set-end-date.
    **repository-writer: add it to set-end-date's `started_from`, plus a rule or a question for it.**
    q.legal-repository-field-today-link-saves asks the same thing of custom dates only; one
    question for both would do.
- repository-writer's four other requests are met in the prose under "Controls", each citing its
  rule: Delete on an In process row, leaving the page while the deleted message shows, a second
  Download ZIP, and an In process row refusing open and download. Undo's cell cites
  legal-repository-document.delete.r.the-row-goes-and-undo-shows.
- No "No document type found" anywhere. The Type dropdown and chip list the eight values with Other.
- conv.messages: one rule is `today` (one Toaster mounted in fe:main.tsx, a close button on every
  message, Intake uses it). The second rule, where a message shows and for how long, is `unknown`:
  the app sets no position and no duration, so the library defaults apply. It is
  q.conv-messages-position-and-timing (two-way, main, product). Recommended: keep the defaults, but
  keep a message with Undo on screen for at least 10 seconds, since the delete is final once it goes.

**Gaps and guesses on the screens page:**
- **Keyboard gaps.** The request gives keys for the list, chips, group headers, the divider, search
  and Escape on details. It gives none for the Upload menu, the Document Field dropdowns, the
  calendars, the switcher or the delete dialog. Those screens' keyboard rows cite
  legal-repository-document.r.the-keyboard-way, which does not cover them. Suggest the owner of
  legal-repository-document/00-about.md add a question: arrows move, Enter picks, Escape closes,
  focus goes back to the control that opened it.
- **Written as n/a without a rule; please confirm:**
  - The Upload menu reads its connected sources with the list page.
  - The details page draws from the open request's own read. Its before-first-answer row cites
    the-details-page-opens-in-place, which does not say what shows before the read answers.
  - A read failure on the details page cites conv.deleted-link.r.a-deleted-link-reads-as-deleted.
- **Speed rows are n/a.** No Repository targets exist yet; the list row points at
  target.intake-list-page in words.

**For the integrator (change note):**
- Drop screen.repository-connect-dialog, .connect and .cancel.
- Add screen.repository-details.counterparty-input and .end-date-today.
- Add conv.messages.r.where-and-how-long-a-message-shows and q.conv-messages-position-and-timing.

## 9. Fix round after review round 1 (prd-work/review/fix-round-repository-1.md)

Done on my pages:
- **Answers 3 and 4, and r1.05.** The upload warning now shows after adding and asks for nothing. Its
  test is "past its 7 years without the 24-hour wait", named by condition. The one-file wording is
  decided.
- **Answers 15, 17, 18 and 20.** All decided, each quoting its card line.
- **Answer 19 (DocuSign fetch).** add-signed-in-clavia is now driven by Clavia's own status fetch,
  like Intake's. Intake's fetch is the read-back of `Legal Intake | DocuSign`, op sync; it is the
  inventory action legal-activity.legal-intake-docusign-sync, which has no book page. The action
  quotes it as be:, not by id. There are three engineering questions; the event-is-proven question
  is marked answered by the fetch.
- **Answer 14 (Today links).** Both Today links now only move the calendar to this month: the custom
  date one by rule, the End date one in its screen row. Every calendar on the screens page points at
  screen.intake-list.due-button.
  - **Conflict to flag.** Intake's shared picker saves today when Today is clicked
    (fe:clavia/shared/DatePicker.tsx "onClick={() => choose(new Date())}"). The person asked for
    Intake's picker and for a Today that only scrolls, in one line. The rule follows the explicit
    "only scrolls" half and says so.
- **Answer 7.** Added the details page's screen.repository-details.end-date-clear, whose action is
  legal-repository-document.set-end-date. screen.repository-details.end-date-today is now
  `no action: moves the calendar to this month`. screen.repository-end-date-calendar.clear was never
  added.
- **Answer 9, and r1.01.** On conv.messages, the today rule no longer claims the same timing
  everywhere. The decided rule is renamed to conv.messages.r.repository-messages-copy-intakes,
  covers the Repository only, copies Intake's timing (Undo as Intake's Undo message, 10 s in
  CommentsPane), and does not go away while the pointer rests on it.
- **Answer 6, on legal-counterparty-name.add.** New rule
  legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored: a typed name is stored
  unless the very same name is. New edge question q.legal-counterparty-name-add-what-exact-means.
- **r1.11 (screens side).** Added the hover cut text, the screen-reader group name, the calendar
  hint line, reopening a range, and the chip and row icons to the screen rows, quoting bullet lines.

Requests to other owners:
- **repository-writer.** On legal-repository-document/set-end-date.md:
  - add screen.repository-details.end-date-clear to started_from;
  - remove screen.repository-details.end-date-today from started_from, since its cell now calls
    nothing;
  - change .r.today-picks-and-saves-today to the scroll-only behaviour.
- **repository-thing-writer.**
  - **Duplicate fact.** legal-repository-import.r.signed-documents-are-fetched-like-intake also says
    a Clavia import skips the signature check. That fact's home is
    legal-repository-import.check.r.a-clavia-file-skips-the-signature-check. Please `see` it, not
    restate it.
  - **Rule ids for r1.11.** The thing writer may name ids for the r1.11 rules (hover, screen reader,
    calendar hint, icons). The screen rows will cite them once they exist.
- **repository-front-pages.** The decisions my rules name, with their `changes` rows:
  - dec.2026-11-13.signed-documents-are-fetched-like-intake:
    - add-signed-in-clavia.r.a-signed-fetch-starts-the-checks
    - add-signed-in-clavia.r.each-envelope-lands-once
    - add-signed-in-clavia.r.only-docusign-may-start-it
    - and its answers list, q.legal-repository-import-clavia-event-is-proven
  - dec.2026-11-13.repository-messages-copy-intake (two-way):
    - conv.messages.r.repository-messages-copy-intakes
    - screen.repository-toast
  - **dec.2026-11-13.an-old-upload-is-erased-after-a-day** is still named on
    check.r.a-file-already-past-retention-is-added-with-a-warning. Move it to
    dec.2026-11-13.every-newly-due-document-waits-a-day if that one replaces it.

## 10. Failed-files summary and Retry (branch repository-failed-files-summary, 2026-11-13)

- **New page.** prd/part-6-vault/legal-repository-import/retry.md, `legal-repository-import.retry`.
  - Front matter: verb domain, `ours: no-code-yet`, `started_from: [screen.repository-upload-progress.retry, screen.repository-upload-progress.retry-all]`.
  - Verb is domain, not create. The thing writer's actions table has a "retry" row, and K12 refuses a
    create action under it.
  - Each retry is a new import that enters In process. The thing writer's notes §15 agree: no new state.
- **Rules on the retry page:**
  - decided, under dec.2026-11-13.failed-files-summary-and-retry: .r.retry-is-a-new-attempt-from-the-start,
    .r.no-retry-for-a-file-not-signed, .r.passed-files-do-not-wait;
  - unknown: .r.a-retry-that-fails-again, .r.retry-all, .r.a-second-press-starts-nothing.
- **Questions on the retry page** (all two-way, edge):
  - q.legal-repository-import-retry-how-many-times (product)
  - q.legal-repository-import-retry-all (product)
  - q.legal-repository-import-retry-pressed-twice (engineering)
- **Changed elsewhere:**
  - check.md: `legal-repository-import.check.r.no-one-overrides-a-refusal` now allows a retry of an
    unreadable file. A retry runs every check again; there is still no override and no skipped check.
    It adds the source "Only 'Could not be read'" and keeps dec.2026-11-12.only-signed-files-enter-with-no-override.
  - add-from-device.md and add-from-connection.md: one prose line each pointing at the retry.
  - Screens page:
    - New controls: screen.repository-upload-progress.retry and .retry-all. 81 controls, 21 name an action.
    - Changed: the progress card's screen row (the summary), its .close row (closing drops the failed
      files once the batch is done), and the keyboard and how-records-open rows.
- **For repository-front-pages.** dec.2026-11-13.failed-files-summary-and-retry `changes`:
  - legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start
  - legal-repository-import.retry.r.no-retry-for-a-file-not-signed
  - legal-repository-import.retry.r.passed-files-do-not-wait
  - legal-repository-import.check.r.no-one-overrides-a-refusal, if you want it named there. R17 will
    list it, because its own decision key stays the 2026-11-12 one.
  - screen.repository-upload-progress.retry, .retry-all and .close
  - The feature row feat.repository-add.scope.failed-files-summary is needed (K78).

## 11. Fix round after review round-failed-files-1

### Ids added
- legal-repository-import.check.r.a-retry-is-checked-in-full: decided under
  dec.2026-11-13.failed-files-summary-and-retry. It quotes "Every check again" and the 2026-11-12
  "Every file from an upload, …" line. Example: x.a-retried-scan-is-checked-again.
- legal-repository-import.retry.r.only-the-uploader-retries: decided. Example: x.a-colleague-sees-no-retry.
- legal-repository-import.retry.r.focus-after-a-retry: unknown. Example: x.retry-from-the-keyboard.
- New question: q.legal-repository-import-retry-keyboard (two-way, edge, product).
- legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry, the answer to the time case.

### Ids changed
- check.r.no-one-overrides-a-refusal: back to "no override and no skipped check" only. It keeps its
  2026-11-12 decision and points at the new full-check rule. The "Only 'Could not be read'" source is
  dropped.
- retry.r.retry-is-a-new-attempt-from-the-start: says "from where the first try took it". It now
  quotes "Every check again", "Updates in place" and the 2026-11-12 line. Where the file comes from
  moved to prose, which names the open rule where-a-not-added-line-is-held.
- retry.r.no-retry-for-a-file-not-signed: "no call may retry it" is gone. A re-sent file is a new
  import, checked again and refused again.
- Cases: k.who-may now names .r.only-the-uploader-retries; k.time names the replaced-file example.
- Prose: a Clavia import has no card and no Retry.
- Screens:
  - .close (answers A and B)
  - .k.keyboard, now naming retry.r.focus-after-a-retry
  - .k.how-records-open (answer C)

### For repository-front-pages
dec.2026-11-13.failed-files-summary-and-retry `changes` should add:
- legal-repository-import.check.r.a-retry-is-checked-in-full
- legal-repository-import.retry.r.only-the-uploader-retries
- screen.repository-upload-progress.close

Leave check.r.no-one-overrides-a-refusal out: it no longer carries the retry.

### For repository-thing-writer
K80 warns on legal-repository-import.r.progress-is-one-card-per-batch, which needs a `remembers:` key.
