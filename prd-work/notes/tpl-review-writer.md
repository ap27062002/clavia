# tpl-review-writer (wave 2, Templates book run, 2026-11-27)

Wrote the eight action pages of plan-templates.md §4 / §4.1 group R and §12.1, and this file. Nothing
else. The two `00-about.md` pages were not touched (requests below). The screens page is wave 3.

| page | rules (decided / unknown) | examples | questions opened |
|---|---|---|---|
| prd/part-3-templates/legal-template-suggestion/create.md | 10 (8 / 2) | 8 | 2 |
| prd/part-3-templates/legal-template-suggestion/accept.md | 9 (4 / 5) | 9 | 5 (incl. q.legal-template-suggestion-accept-and-reject-follow-intake) |
| prd/part-3-templates/legal-template-suggestion/reject.md | 2 (1 / 1) | 3 | 0 |
| prd/part-3-templates/legal-template-comment/add.md | 10 (4 / 6) | 7 | 6 |
| prd/part-3-templates/legal-template-comment/reply.md | 4 (1 / 3) | 4 | 3 |
| prd/part-3-templates/legal-template-comment/resolve.md | 2 (1 / 1) | 2 | 1 |
| prd/part-3-templates/legal-template-comment/reopen.md | 1 (1 / 0) | 1 | 0 |
| prd/part-3-templates/legal-template-comment/delete.md | 4 (2 / 2) | 3 | 2 |

Every page is `ours: no-code-yet`; no `today` row. Every decided rule quotes the request under
dec.2026-10-27.pm-is-the-reference. No plan id renamed; `old_ids: []` everywhere.

## 1. §16 rows covered (every id the map homes on my pages is defined)
cov.84 (legal-template-comment.delete.r.who-may), cov.197 (legal-template-suggestion.create),
cov.231 (legal-template-comment.add), cov.232 (.reply, .resolve, .reopen, .delete and the three `.t.` rows),
cov.237 and cov.387 (legal-template-suggestion.create.r.every-editor-change-is-a-suggestion),
cov.241 and cov.394 (legal-template-suggestion.accept, .reject, q.legal-template-suggestion-accept-and-reject-follow-intake:
rules `unknown` until Intake settles, as the plan says), cov.243 and cov.397
(legal-template-suggestion.accept.r.the-editor-sees-it-in-activity), cov.340 (the four comment messages).
The screen ids those rows also name (screen.template-page.comment-on-selection, screen.template-comments.*)
are mine in wave 3.

## 2. Check state (`check.py prd --changed <my 8 pages>`)
Nothing left blocks that this wave can fix on my pages. What still names them:
- K44, K13 (7 pages): `started_from` screen ids are defined by the screens page, mine in wave 3.
- K03, K78 (8 pages): feat.template-review.scope.suggested-changes, .accept-and-reject, .comments are tpl-front-pages' (wave 3).
- F1 (4 pages): kind.legal-template-activity.change-suggested, .change-accepted, .change-rejected,
  .detail-changed, .commented are defined by kinds-legal-template-activity.md (tpl-library-writer, wave 3).
- J3, J4, J9: no journey runs these actions yet (journey writer, wave 4).
- K03 also lists ids other wave-2 writers define (legal-template.set-detail, .edit-with-chat, ...).

## 3. Requests to other owners

**tpl-thing-writer (or whoever owns the two 00-about pages now)**
- legal-template-suggestion/00-about.md: legal-template-suggestion.f.kind's detail list is "type, language
  or jurisdiction". The request makes an Editor's rename of the template a suggestion too
  ("For Editors it is a suggestion."), written as legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion.
  Please add the name to the detail kind (or a fourth choice, `name`), and say so in .f.change.
- legal-template-comment/00-about.md: .f.words states "an empty comment cannot be sent" as fact; the rule
  is now legal-template-comment.add.r.an-empty-comment-is-not-sent (unknown, q.legal-template-comment-empty-and-long).
  Please cite it there. legal-template-comment.r.threads-open-first-then-in-wording-order does not place a
  thread on the whole template; that is legal-template-comment.add.r.where-a-whole-template-thread-sits (open).
  If the PM answers, the order belongs on the 00-about rule.
- writes_history: the thing-writer notes asked for `legal-template.history.*` ids; the book's convention
  (F1, K59) is the kind id, so my pages list `kind.legal-template-activity.<kind>`.
- legal-template/00-about.md history rows legal-template.history.field-added, .field-renamed, .field-deleted:
  if the PM picks "both" on q.legal-template-suggestion-accept-writes-which-lines, add
  legal-template-suggestion.accept to their action cells (and I add the kinds to accept's writes_history).

**tpl-library-writer**
- legal-template.update, .set-detail, .reclaim-into-the-draft, legal-template-field.add, .rename, .delete,
  .delete-placeholder: each starts legal-template-suggestion.create for an Editor (my `started_by`). Please
  say so on each page and cite legal-template-suggestion.create.r.every-editor-change-is-a-suggestion
  (rename and title: legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion).
- legal-template.share: removing an Editor is legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more
  (decided) and legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait (open); please cite them.
- legal-template-version.publish: its "N suggested changes are still waiting" text row and "Only accepted
  wording is published" can cite legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was.
- legal-template.update, .edit-with-chat, .reclaim-into-the-draft, .restore-a-version set
  legal-template-suggestion.f.text-changed-since on waiting suggestions under the text they change (the
  thing page lists them as its writers); please add it to their writes_fields.
- kinds-legal-template-activity.md (wave 3): define the five kinds above (F1).
- reclaim-into-the-draft: if the PM picks "also in Word" on q.legal-template-suggestion-accept-and-reject-follow-intake
  (the recommended answer), an owner's accept or reject in Word comes back through that action; and if the
  PM picks "yes" on q.legal-template-comment-made-in-word, a Word comment comes back as
  legal-template-comment.add. Both would add a `started_by` on my pages; the integrator may want the reader
  rerun then.

**tpl-clavia-writer**
- legal-template.edit-with-chat, .rework-with-chat, .take-a-new-version-from-a-file: an Editor's ask starts
  legal-template-suggestion.create; cite legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors.

**tpl-front-pages**: the three feat.template-review scope rows above must be `in` (K78).

**Journey writer (wave 4)**: J9 wants each of my 8 actions in a journey; plan §12.2's review journey
(owner shares a Non-legal Editor who suggests in Clavia and in Word, the owner accepts, publishes v2 with
one waiting) covers create, accept; please add reject, a comment thread added, replied to, resolved,
reopened and deleted. J4 wants legal-template.update → legal-template-suggestion.create and
legal-template.reclaim-into-the-draft → legal-template-suggestion.create back to back. J3 wants
legal-template-comment.delete interrupted (for example the template archived or deleted while a thread is open).

**Integrator (change note)**: ids added beyond the plan, every one on my pages: all rule, example, ripple,
case and text ids listed by `grep` on the eight pages, apart from the plan's own (legal-template-suggestion.create,
.create.r.every-editor-change-is-a-suggestion, .accept, .accept.r.the-editor-sees-it-in-activity, .reject,
legal-template-comment.add, .add.t.comment-added, .reply, .resolve, .resolve.t.thread-resolved, .reopen,
.reopen.t.thread-reopened, .delete, .delete.r.who-may, .delete.t.thread-deleted,
q.legal-template-suggestion-accept-and-reject-follow-intake). New questions: see section 4.

## 4. Questions I opened
Suggestions (all two-way): q.legal-template-suggestion-how-much-is-one (main: what Accept/Reject take at a
time and how many Activity lines), q.legal-template-suggestion-when-the-editor-loses-access,
q.legal-template-suggestion-accept-writes-which-lines, q.legal-template-suggestion-two-on-the-same-words,
q.legal-template-suggestion-settled-twice, q.legal-template-suggestion-accept-half-done (engineering).
Plus the plan's q.legal-template-suggestion-accept-and-reject-follow-intake (two-way, main), on accept.md, with
the plan's recommended answer.

Comments: q.legal-template-comment-who-resolves (the request names who deletes a thread, not who resolves or
reopens; recommended = the plan's reading, everyone who may comment), q.legal-template-comment-where-a-whole-template-thread-sits,
q.legal-template-comment-which-actions-write-activity, q.legal-template-comment-empty-and-long,
q.legal-template-comment-made-in-word, q.legal-template-comment-on-an-older-version,
q.legal-template-comment-lost-answer (engineering), q.legal-template-comment-reply-on-a-resolved-thread,
q.legal-template-comment-two-people-at-once, q.legal-template-comment-pane-shows-others-live,
q.legal-template-comment-delete-asks-first (all two-way, edge), and
q.legal-template-comment-delete-and-its-activity-line (**one-way**, history; main; default wait).

## 5. Readings and choices a reviewer should know
- "Comment added" has no Undo: §9.8 gives Undo to "Thread resolved", "Thread reopened", "Thread deleted";
  §14's "(+ Undo)" is read as applying to those three.
- The Activity events list names only "commented" among comment events, so a reply, resolve, reopen and delete
  write none (open, recommended that way).
- legal-template-suggestion.create's who_may is [actor.lawyer, actor.requester] (an Editor is a Legal Senior
  or Junior, or a Non-legal person; never the owner or a Legal Admin), not the plan's "n/a"; its start is
  `started_by` only (R13 lists it, as expected).
- New case kinds no CASES.md row asks: `read-only` (template Archived or an older version on show; 7 pages),
  `template-gone` (accept, reject: the template deleted under an open page), `activity` (reply: whether it
  writes an Activity line).
- No Playbook rule is cited anywhere on these pages (plan §4.3: Editors see only their own marks, one share list).
  Intake is cited only where §4.3 says: legal-document.accept-reject-change.r.changes-are-settled-in-word in the
  accept page's prose and question, and dec.2026-10-31.comment-word-sync-in-full in the Word-comment question.

---

# Wave 3 (2026-11-27)

## Files written
- prd/screens/part-3-templates.md, rewritten: 15 screens, 195 controls (42 name an action; the rest
  `no action:` with what they open or the rule that says what they show), 134 screen case rows, 3 questions.
  Every control id of plan §5.1 and §16.1 and every screen id in the change note's `added` list for this page
  is defined (checked by script), so the 27 controls integrator note 5 lists are in. Every `pm:` and `proto:`
  quote was checked by script; `proto:` (src/modules.js, src/template-chat.js) is used only for words the
  request leaves out (calendar arrows, the comment Send and Discard).
- prd/part-3-templates/legal-template-suggestion/00-about.md: the name is now one of the detail
  suggestions (.f.kind and .f.change name it, citing legal-template-suggestion.create.r.an-editors-rename-is-a-suggestion);
  .f.text-changed-since lists legal-template.rework-with-chat as a writer (edit-with-chat was already there).
- prd/part-3-templates/legal-template-comment/00-about.md: .f.words cites legal-template-comment.add.r.an-empty-comment-is-not-sent;
  a note under the ordering rule names legal-template-comment.add.r.where-a-whole-template-thread-sits.

## Requests carried in
- tpl-clavia-writer: action cells create-template-page.send → legal-template.describe,
  upload-templates-dialog.upload → legal-template.upload, extract-contracts-dialog.continue-in-chat →
  legal-template.extract; legal-template-suggestion.create's `started_by` already held edit-with-chat,
  rework-with-chat and take-a-new-version-from-a-file. Their text-row control ids all exist.
- tpl-drafting-writer: screen.template-grouping-card (.build-these, .use-it, .use-it-anyway, .choose-contract)
  and screen.template-blanks-card (.select-all, .row-tick, .rename, .show-more, .add-text, .add-name, .add,
  .apply, .reopen), each `no action:` (the person's answer, chat-thread.ask, feeds the flow), as plan §5.1.
- tpl-library-writer: every started_from id it listed names its action; status-cell-option and
  detail-status-option read `legal-template.archive or legal-template.restore`; the text-row ids exist.
- Coordinator: rework-with-chat is listed as a writer of legal-template-suggestion.f.text-changed-since, so
  tpl-clavia-writer may add the field to its writes_fields.

## Renames
- screen.templates-list.publish → screen.template-page.publish and screen.templates-list.open-in-word →
  screen.template-page.open-in-word are done on this page by hand, with `old_ids` in its front matter. I did
  not run rename_ids.py: the only other mentions are generated blocks (build.py remakes them) and the change
  note, which is the integrator's. **Integrator:** take both old ids out of `changed`.
- screen.template-page.create-draft: its row is still on screens/part-1-chat.md (tpl-chat-crosspart, plan §10
  row 10) and seed.md, proofs.md and gap rows name it, so it is not in my `old_ids` (K45 would block while it
  is defined). Once part-1 drops the row, add `screen.template-page.create-draft -> screen.use-template.create-draft`
  to this page's old_ids (or run rename_ids.py then, which also moves the gap rows, K74).

## Check state (`check.py prd --changed` on the screens page and the two 00-about pages)
K13, K14, K44 and F1 are 0 for my pages. What still names them waits on others:
- K03: chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat (tpl-chat-crosspart);
  the q.feat-<feature>-load-and-cost ids my speed rows name (tpl-front-pages); K83 warns on the same 13 rows
  until they exist. q.feat-use-template-load-and-cost is the integrator's inferred id; the feature pages
  may name it otherwise.
- K78: the scope rows (front pages). J*: journeys.

## Questions opened (on the screens page, all two-way, edge)
q.legal-template-page-loads-how (what the template page, the Comments pane and Use Template show before their
reads answer and when one fails), q.legal-template-screens-keys (keys where the request gives none),
q.legal-template-dialogs-while-they-work (what a dialog shows while its call runs, and after).

## New case kinds on the screens page
empty-states (the plan's id), deleted-link, no-access, changed-while-open, gone-while-open.
