# tpl-library-writer (wave 2, Templates book run, 2026-11-27)

## Files written
- prd/part-3-templates/legal-template/: update.md (rewritten), set-detail.md, set-placeholder-style.md,
  archive.md, restore.md, delete.md, restore-a-version.md, clone.md, share.md, open-in-editor.md (rewritten),
  reclaim-into-the-draft.md (renamed from reclaim-as-version.md with rename_ids.py, then rewritten),
  download.md, fill-with-clavia.md, make-a-draft.md, download-filled.md, create.md (status: removed).
- prd/part-3-templates/legal-template-version/publish.md.
- prd/part-3-templates/legal-template-field/: add.md, rename.md, delete.md, delete-placeholder.md.
- Small edits to pages I own from wave 2: legal-template/00-about.md (new conflict row
  legal-template.conflict.open-in-word-is-a-download; legal-template.l.editor-session-users "if holder copied"
  cell now `clear legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing`, K15b);
  legal-template-version/00-about.md (example legal-template-version.x.viewing-v3 also names
  legal-template.restore-a-version.r.who-may, its across-the-line example).

All 97 §16.1 ids of my pages are defined (checked by script). Every `writes_history` uses
`kind.legal-template-activity.<kind>` (F1 waits on my wave-3 kinds page).

## rename_ids.py (SKILL Way 3)
`--map legal-template.reclaim-as-version=legal-template.reclaim-into-the-draft --to legal-template.reclaim-into-the-draft`
on its 2 rules, 2 examples and 8 case rows. It also rewrote: 00-contents.md (built; build.py remakes it),
journeys.md, changes/open/chg.2026-11-26.templates-feature.md, decisions/dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder.md,
part-0-front/actors.md. Old example `.x.idle-session-becomes-a-version` was deleted; its old_ids arrow now
points at `legal-template.reclaim-into-the-draft.x.graces-session-closes`.

## For the integrator (change note)
- Deleted (not marked removed; examples and text rows cannot be): legal-template.update.x.editing-a-live-template,
  .x.publish-makes-it-live, .x.a-lawyer-does-not-see-publish, legal-template.update.t.edit, .t.publish;
  legal-template.open-in-editor.x.first-open-makes-the-folder, .x.second-open-joins-the-first,
  .x.no-editor-connected-falls-back-to-download, .x.a-lawyer-does-not-see-the-control;
  legal-template.reclaim-into-the-draft.x.idle-session-becomes-a-version; the part-way row
  legal-template.open-in-editor~kind.legal-template-editor.google. Take them out of `changed`.
- Kept with status: removed: legal-template.update.r.editing-does-not-touch-live, .r.approve-sets-live-and-nothing-else,
  legal-template.open-in-editor.r.who-may, legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version,
  .r.field-list-is-re-derived-from-the-edited-paragraphs; legal-template.create (page and 3 rules).
- Ids added beyond the plan: every `.x.` and `.k.` row; rules legal-template-version.publish.r.the-button-follows-the-state,
  .r.the-box-says-what-publishing-does, .r.two-publishes-at-once-make-one-version, .r.the-draft-as-it-stands-at-the-press,
  .r.word-changes-not-yet-back-stay-in-the-draft, .r.a-lost-answer-looks-again, .r.the-version-and-the-status-land-together;
  legal-template.archive.r.archive-with-no-dialog-and-undo, .r.archive-keeps-versions-comments-and-activity,
  .r.a-change-that-arrives-after-the-archive-is-refused, .r.an-open-word-session-goes-into-the-draft-first;
  legal-template.restore.r.only-an-archived-template-is-restored; legal-template.delete.r.asks-first,
  .r.the-template-goes-and-undo-shows, .r.what-a-delete-takes, .r.a-deleted-template-is-offered-nowhere,
  .r.drafted-documents-are-not-changed, .r.a-gone-template-refuses-what-an-open-page-sends, .r.a-delete-that-stops-part-way;
  legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing, .r.no-published-version-no-clone-for-others,
  .r.two-clones-at-once-make-two-copies; legal-template.share.r.the-dialog-and-copy-link, .r.a-share-changes-only-the-list,
  .r.a-removed-editors-work-in-progress, .r.two-changes-at-once-and-no-message; legal-template.update.r.read-only-takes-no-typing,
  .r.a-blank-name-puts-the-old-one-back, .r.two-people-in-one-paragraph; legal-template.set-detail.r.who-may, .r.the-language-list,
  .r.read-only-details-take-no-change, .r.two-changes-at-once-and-a-cleared-detail; legal-template.set-placeholder-style.r.who-may,
  .r.an-editors-pick, .r.a-read-only-template-keeps-its-style, .r.an-open-word-file-and-two-picks;
  legal-template.restore-a-version.r.writes-the-version-into-the-draft, .r.not-on-an-archived-template, .r.others-at-work-on-the-draft;
  legal-template.open-in-editor.r.not-for-a-read-only-template, .r.whose-marks-the-word-file-holds (and the two old ids
  .r.the-library-folder-is-made-once, .r.a-templates-file-is-made-once kept, now under dec.2026-11-26.word-edits-go-into-the-draft);
  legal-template.reclaim-into-the-draft.r.an-editors-session-comes-back-as-suggestions, .r.placeholders-typed-in-word,
  .r.word-comments-and-a-failed-read; legal-template.download.r.who-may, .r.what-a-download-holds, .r.when-there-is-no-version-for-them;
  legal-template.fill-with-clavia.r.who-may, .r.the-describe-box, .r.a-precedents-effective-date-is-asked,
  .r.says-what-it-filled-and-what-is-empty, .r.the-repository-is-offered-to-legal-roles, .r.one-fill-at-a-time-and-unreadable-files,
  .r.what-goes-to-clavia; legal-template.make-a-draft.r.who-may, .r.no-longer-available, .r.a-new-version-a-failure-and-no-counterparty;
  legal-template.download-filled.r.who-may, .r.its-name-and-message; legal-template-field.add.r.who-may,
  .r.an-editors-field-is-a-suggestion, .r.empty-brackets-and-two-at-once; legal-template-field.rename.r.who-may,
  .r.a-taken-or-empty-name, .r.read-only-names-stay; legal-template-field.delete.r.who-may, .r.read-only-fields-stay;
  legal-template-field.delete-placeholder.r.who-may, .r.removes-that-one-place, .r.the-last-place-takes-the-field,
  .r.an-editors-is-a-suggestion, .r.read-only-placeholders-stay; legal-template.conflict.open-in-word-is-a-download;
  extra `.t.` rows (publish none beyond plan; archive none; clone .t.dialog; share .t.roles; set-detail .t.activity-line;
  set-placeholder-style .t.styles; restore-a-version .t.band; make-a-draft .t.create-draft, .t.draft-made-line;
  fill-with-clavia .t.describe-box; download-filled .t.open-in-word; open-in-editor .t.menu-item kept; field add .t.create-row,
  .t.hint; field rename .t.editor-suggests).
- Questions added beyond plan §7.2: q.legal-template-publish-two-at-once, q.legal-template-a-gone-template-on-an-open-page,
  q.legal-template-delete-stops-part-way, q.legal-template-share-details, q.legal-template-update-a-blank-name,
  q.legal-template-set-detail-open-points, q.legal-template-placeholder-style-open-points,
  q.legal-template-restore-a-version-while-others-work, q.legal-template-open-in-word-open-points,
  q.legal-template-reclaim-what-comes-back-from-word, q.legal-template-download-open-points,
  q.legal-template-fill-with-clavia-open-points, q.legal-template-make-a-draft-open-points,
  q.legal-template-download-filled-name-and-message, q.legal-template-field-add-open-points,
  q.legal-template-field-rename-to-a-taken-name. All two-way, edge, with a recommended option and that option as default.
  Plan questions homed here, written: q.legal-template-delete-is-for-good (one-way, main, default wait),
  q.legal-template-two-people-type-at-once, q.legal-template-publish-while-open-in-word,
  q.legal-template-archive-while-open-in-word, q.legal-template-clone-with-no-published-version,
  q.legal-template-make-a-draft-after-it-is-archived, q.legal-template-use-template-repository-for-non-legal.
  Old answered questions kept with an answer that says what replaced them: q.legal-template-update-editing-a-live-template,
  q.legal-template-update-same-time, q.legal-template-create-who-else-may (its duplicate `answer:` line removed),
  q.legal-template-open-in-editor-folder-made-then-file-fails, q.legal-template-reclaim-field-list-rederivation-ambiguity.
  Watch D5 with --done for the two whose only rule is now removed.

## Requests to other owners
- **tpl-intake-crosspart** (part-4 legal-request/00-about.md): `legal-request.l.templates` end-of-life cells. My
  archive and delete ripple rows answer `keep` (the request keeps what it named; the form says the template is no
  longer available) and name legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere and
  legal-template.delete.r.a-deleted-template-is-offered-nowhere. Please start the "if target deleted" and "if target
  archived" cells with `keep` and those rule ids (K53); today the n/a cells fail K55 and K15b. Publish's row on it is
  `old-for-started`. legal-document.add: started_by legal-template.make-a-draft (rule
  legal-template.make-a-draft.r.from-a-request-it-is-the-next-document-version cites it).
- **tpl-chat-crosspart**: new link `canvas.l.template`: my archive and delete ripple rows answer `keep`
  (archive: open beside the chat, read only, legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere;
  delete: reads "This template has been deleted.", legal-template.r.a-deleted-templates-link-says-so). Please start
  those cells with `keep` and the same rule ids. chat-thread.seed: started_by legal-template.make-a-draft. I cite
  chat-turn.r.question-card-one-question-at-a-time (fill-with-clavia) and
  chat-thread.template-thread.r.a-template-with-no-conversation-gets-one /
  .r.an-archived-template-offers-no-edit-with-chat.
- **tpl-review-writer** (screens/part-3-templates.md): my started_from ids are
  screen.template-page.{wording, title, rename, detail-type-option, detail-jurisdiction-option, detail-language-option,
  placeholder-style-option, archive, restore, detail-status-option, version-band-restore, open-in-word, field-list-create,
  field-rename, field-menu-rename, placeholder-rename, field-menu-delete, placeholder-delete},
  screen.templates-list.{row-archive, row-restore, status-cell-option, row-download}, screen.template-delete-dialog.delete,
  screen.template-clone-dialog.clone, screen.template-share-dialog.{add-person, role-option, remove},
  screen.template-publish-box.publish, screen.use-template.{send, create-draft, open-in-word}. Text rows also name
  screen.template-share-dialog.copy-link, screen.template-toast.undo, screen.template-page.{publish, version-band,
  version-band-back, hint}, screen.use-template.describe-box. The status-cell-option and detail-status-option cells:
  `legal-template.archive or legal-template.restore`.
- **tpl-front-pages**: the decisions my rules name: dec.2026-11-26.owner-or-legal-admin-publishes (publish, archive,
  restore, delete, restore-a-version, update who-may rules), dec.2026-11-26.word-edits-go-into-the-draft (open-in-editor
  folder and file rules, reclaim-into-the-draft, update's typing rule), dec.2026-11-26.templates-use-the-contract-types
  (set-detail type list). Please list those rules in `changes:`. part-0-front/actors.md: actor.editor-connector and
  timer.editor-idle still cite dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder (K85 once it is
  replaced) and say "saved"/10 minutes; they start legal-template.reclaim-into-the-draft, which puts changes into the
  draft. Feature scope rows my pages name: feat.templates-library.scope.{publish, archive, restore, delete, clone},
  feat.template-page.scope.{wording, details, placeholder-style, versions, placeholders, fields},
  feat.template-review.scope.share, feat.template-word-and-download.scope.{open-in-word, back-into-the-draft, download},
  feat.use-template.scope.{fill-with-clavia, create-draft, open-in-word}.
- **tpl-drafting-writer**: I cite conv.template-drafting.r.{never-publishes-or-manages-a-template, never-reads-what-the-person-cannot-open,
  never-states-without-a-source-read-this-run, placeholder-names, a-ticked-row-is-an-ordinary-field, a-blanks-card-row,
  clavia-acts-with-the-askers-rights, a-persons-words-win-in-the-same-paragraph, how-the-type-is-set, how-the-language-is-set,
  how-the-jurisdiction-is-set, how-the-placeholder-style-is-set, never-writes-a-detail-it-is-unsure-of} and
  q.legal-template-the-model-sees-what (legal-template.fill-with-clavia.r.what-goes-to-clavia waits on it).
- **Journey writer**: J1: journey.lena-keeps-the-template-library and journey.nora-asks-and-legal-delivers still run
  legal-template.create (removed).
- **Myself, wave 3**: kinds-legal-template-activity.md must define kind.legal-template-activity.{published, archived,
  restored, version-restored, detail-changed, field-added, field-renamed, field-deleted, placeholder-style-changed,
  opened-in-word, draft-made, cloned} plus the clavia and review writers' kinds; kinds-legal-template-editor.md marks
  .google removed (I dropped its part-way row).

## Could not do, or did differently
- open-in-editor's conflict (today it downloads) went to the thing page as legal-template.conflict.open-in-word-is-a-download:
  the action template has no Conflicts heading.
- Some of the request's points stay unsettled and got questions rather than rules (two at once, a lost answer, a blank
  name, an open Word file during publish, archive, restore-a-version and a style change, whose marks the one Word file
  holds). The last one is a real tension: one shared Word file per template, while each Editor sees only their own
  suggestions (q.legal-template-open-in-word-open-points).
- Narrow check (`--changed` per page): what still blocks is forward references (screen ids, feat rows, wave-3
  decisions and activity kinds, other wave-2/3 ids), J3/J4/J9 (journeys), K13 for delete and delete-placeholder (their
  start is a screen control not yet defined), and K55/K15b on legal-request.l.templates (part-4's cell, above).

## Wave 3 (2026-11-27)
- Wrote prd/part-3-templates/kinds-legal-template-activity.md (new, `kind.legal-template-activity`, 17 kinds:
  every `kind.legal-template-activity.*` id the book's writes_history names; each row names its writers and
  its history row on legal-template/00-about.md) and kinds-legal-template-placeholder-style.md (new,
  `kind.legal-template-placeholder-style`, 5 kinds: square, parentheses, curly, double, merge).
- Rewrote kinds-legal-template-editor.md: sharepoint calls legal-template.open-in-editor and
  legal-template.reclaim-into-the-draft; `kind.legal-template-editor.google` status removed; the replaced
  dec.2026-10-31 decision is no longer cited (now dec.2026-11-26.word-edits-go-into-the-draft).
- kinds-legal-template-kind.md: page and its four kinds status removed, replaced by kind.legal-repository-type
  under dec.2026-11-26.templates-use-the-contract-types and dec.2026-11-26.contract-types-stay-in-part-6; the
  text that called q.legal-template-who-writes-one deferred is gone (K58).
- legal-template/00-about.md §10: take-a-new-version-from-a-file and rework-with-chat moved out of `update`
  into their own rows (tpl-clavia-writer's request; K12 is 0).
- Not done, not my pages: tpl-review-writer's requests on legal-template-suggestion.f.kind (add the name) and
  legal-template-comment.f.words (cite legal-template-comment.add.r.an-empty-comment-is-not-sent) sit on
  legal-template-suggestion/00-about.md and legal-template-comment/00-about.md, which plan §12.1 gives to
  tpl-review-writer.
- For tpl-clavia-writer: legal-template.update.r.two-people-in-one-paragraph recommends "the later save of a
  paragraph wins", not "the Word user's words win"; q.legal-template-clavia-changes-the-draft-while-open-in-word
  should say the same, or one of the two changes.
- Narrow check on the four kinds pages and legal-template/00-about.md: F1 and K12 are 0; K42, K43, K93 are 0
  on the kinds pages. Left: forward references and the part-4 cells of legal-request.l.templates (K08/K15b/K55,
  tpl-intake-crosspart).
