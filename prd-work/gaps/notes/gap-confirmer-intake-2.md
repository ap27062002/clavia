# gap-confirmer-intake-2 notes

List: prd-work/gaps/todo/part-4-requests-2.json (54 rows). Done: prd-work/gaps/done/part-4-requests-2.json.
Confirmed 8, dropped 46, added 0.

## Confirmed rows

| id | severity | feature |
|---|---|---|
| rule-differs:legal-activity.legal-intake-add-note.t.sent-to-the-assignee | one-way-door | feat.intake-work.scope.say |
| rule-differs:legal-activity.legal-intake-add-note.t.or-reply-to-the-channel | normal | feat.intake-work.scope.say |
| rule-differs:legal-activity.legal-intake-update-field.t.row-mark-completed | normal | feat.intake-work.scope.status |
| rule-differs:screen.request-page.not-ok-answer | normal | feat.intake-documents.scope.open-in-word |
| rule-differs:screen.playbook-comments-pane.comment.not-ok-answer | normal | feat.playbooks-build.scope.edit (nearest, see book work) |
| stale-code:legal-activity.legal-intake-docusign-send | normal | feat.intake-submit.scope.self-serve (nearest, see book work) |
| stale-code:legal-activity.legal-intake-mask-at-completion | normal | feat.intake-work.scope.activity |
| stale-code:obj-lb-request-activity.lb-intake-post-activity | normal | feat.intake-work.scope.say |

The one-way-door row follows the card's rule for a screen that says "sent" when nothing is sent.
A person should check it. The toast says "Sent to <name>"; the answer does land on the request,
but no message goes to that person.

## Why so many drops

- All 15 `missing-screen-control` rows are in the code, or gone on purpose (Follow, Reopen).
  Every quote in each control's own screens row is found again in its file. The inventory has
  only 45 screen controls and misses most intake controls. That is a find.py or inventory
  problem, not a code gap: find.py says it makes this row only when the control's own quote is
  not found, but every quote here is found.
- The 3 `stale-code` rows for Add Note, Change Deal Team and Update Field: the frontend starts
  them through callables (`fe:data/intakeActions.ts`), by the callable record id. The inventory
  did not join that call to the automation id.
- The 4 QA test records rows: a test helper that the saved test rows call (tests/automations/*.json).
- The 6 `sibling-differs` rows: book questions. "injection" matched on the word "token" in the
  sibling pages, which means a sign-in token there, not escaping.

## Book work (for write-prd)

- legal-activity.legal-intake-add-note.t.never-shown-a-note: the real-effect cell is out of date.
  Since LB-85 the requester view asks the server only for rows with internal false
  (fe:data/intakeRecords.ts). The cell should say match: yes.
- legal-activity.legal-intake-update-field.t.status-option: the cell still says the menu offers
  four words. It now offers the seven stored statuses. Update the row.
- legal-activity.legal-intake-add-note.t.send-the-reply and .t.send-answer: I judged these as
  wording only and dropped them. The book marks them match: no. If the PM thinks "Send" must not
  be used for a line that stays in the app, the rows come back.
- screen.request-page.status-option-cancelled: the screens row says the menu should not offer
  Cancelled on a Done request, but the rule legal-activity.legal-intake-update-field.r.cancelled-from-open-only
  is met by the run's refusal, and .t.status-option-cancelled says match: yes. The two rows disagree.
  If hiding the option is wanted, write it as its own rule.
- screen.request-page.more-reroute: the book still owes a legal-* action page for the live routing
  run; the cell names the retired obj-lb-request page.
- Playbook comments have no book pages at all (chg.2026-11-02.playbook-comments says part-2-playbooks
  has none yet). No feature row covers them. I used feat.playbooks-build.scope.edit as the nearest
  `in` row. A feature row for playbook comments is owed.
- Legal Intake | DocuSign has no book page, and no feature row covers sending for signature from
  a request. I used feat.intake-submit.scope.self-serve as the nearest. Either the run needs a
  page and a start, or it should be deleted.
- Legal Intake | QA test records (test only) needs a not-written line, so find.py stops listing it.
- The 6 sibling-differs pages (add-note, change-deal-team, update-field) each owe one line on
  injection (text is drawn as plain text) and on showing at once (the screen reads again after the answer).
- obj-lb-request-activity.lb-intake-post-activity.t.* rows sit on a removed page. Their screen texts
  now belong to Add Note. They should be removed or marked stale on that page.

## Pairs with the seeded lists

- stale-code:legal-activity.legal-intake-docusign-send pairs with
  seed:legal-document-the-deployed-send-picks (intake-seeded-3): the signing send never goes
  through DocuSign. Not the same row, but one fix may close both.
- stale-code:legal-activity.legal-intake-mask-at-completion is close to the masking rows in
  intake-seeded-1/2 (dec.2026-10-29.nothing-is-masked-access-is-the-protection). I kept mine.
- No other row of mine is plainly the same gap as a seeded row.

## Gaps of other parts

- part-2-playbooks: the playbook comments pane rows (screen.playbook-comments-pane.*) came to this
  list but belong to playbooks. I confirmed one row for the whole pane.

## Ids I could not place

- The 6 `screen.playbook-comments-pane.*.not-ok-answer` ids have no book page (no screen rows for
  the pane). check.py accepts them through the inventory. Placed in the slice find.py gave.
