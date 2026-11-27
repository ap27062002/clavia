# tpl-clavia-writer (wave 2, Templates book run, 2026-11-27)

Wrote the six Clavia flow pages of plan §4.1 group C and this file. Nothing else.

| page | rules (decided / unknown) | examples | text rows | questions opened |
|---|---|---|---|---|
| prd/part-3-templates/legal-template/describe.md | 55 (53 / 2) | 33 | 12 | 6 (q.legal-template-which-file-sources-are-connected, plan §7.2, one-way; 5 new) |
| prd/part-3-templates/legal-template/upload.md | 31 (31 / 0) | 14 | 18 | 0 (shares two of describe's) |
| prd/part-3-templates/legal-template/extract.md | 31 (31 / 0) | 12 | 6 | 1 |
| prd/part-3-templates/legal-template/take-a-new-version-from-a-file.md | 10 (7 / 3) | 7 | 3 | 2 |
| prd/part-3-templates/legal-template/edit-with-chat.md | 32 (30 / 2) | 20 | 30 | 3 |
| prd/part-3-templates/legal-template/rework-with-chat.md | 18 (16 / 2) | 13 | 5 | 1 (one-way) |

Every id plan §16.1 gives these six pages is defined (70 + 40 + 30 + 7 + 40 + 16 = 203, checked by
script against §16.1), plus q.legal-template-which-file-sources-are-connected. Every `pm:` quote was
checked with a script: one line of the request, no `"`, `**` balanced. No `today` rule; every page is
`ours: no-code-yet`. Q4(b) is written: legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest
holds for the chat job too. Q4(c): legal-template.describe.r.a-clear-kind says Clavia works out the type
from what it reads, with no fixed map.

## 1. Check state (`check.py prd --changed <my six pages>`)
Blocking lines left on my pages are forward references to wave-3 files or another owner's change:
- K03, K44, K13: screen control ids (screens page, wave 3) and feat.* scope rows (feature pages, wave 3).
- K78: the six home features (feature pages, wave 3).
- K08: 22 rules name `dec.2026-11-26.clavias-template-drafting-is-decided` (decision page, wave 3).
- K26 (5 rows): `chat-turn.r.a-failed-step-offers-try-again` (part-1, tpl-chat-crosspart, wave 3).
- F1: `kind.legal-template-activity.created` (kinds page, tpl-library-writer, wave 3).
- K12: needs the 00-about Actions table change in §2 below.
- J3, J4, J9: journeys (wave 4).

## 2. Requests to other owners

**tpl-library-writer** (legal-template/00-about.md and its sibling pages)
- 00-about §10 Actions: I set `verb: domain` on take-a-new-version-from-a-file and rework-with-chat (K12: an
  update row with 10 actions cannot tell two pages apart that have no `started_from`). Please move their two
  rows out of the `update` verb into their own rows, `take a new version from a file` and `rework with chat`,
  as `open in Word` is.
- `writes_history` takes a kind id, not a history row id (F1 reads `kind.*`): my three create pages write
  `kind.legal-template-activity.created`. tpl-thing-writer's note asked for `legal-template.history.*`; F1
  refuses that. The kinds page must define `kind.legal-template-activity.created`. The same holds for every
  writer's `writes_history` (review-writer's suggestion and comment pages too).
- set-detail.md and set-placeholder-style.md: add `started_by: [legal-template.edit-with-chat]`
  (legal-template.edit-with-chat.r.ask-change-a-detail starts them).
- legal-template-field/add.md, rename.md, delete.md: `started_by` must hold legal-template.edit-with-chat
  (plan §4.1 says so; my ask-add-a-field, ask-turn-text-into-a-field, ask-rename-a-field, ask-remove-a-field,
  ask-write-a-value-in and ask-remove-a-section start them).
- q.legal-template-clavia-changes-the-draft-while-open-in-word (on edit-with-chat) recommends the behaviour of
  legal-template.update.r.two-people-in-one-paragraph, with the Word user's words winning in a shared
  paragraph. If you change that rule, tell me or the integrator.
- My pages cite these ids of yours: legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1,
  .r.the-chat-a-template-was-made-in-is-its-conversation, .r.every-change-goes-into-the-draft,
  .r.the-server-checks-every-action, .r.list-share-and-chat-share-are-one-list,
  .r.two-published-templates-never-share-a-name, .c.may-create, .c.may-change, .c.may-suggest, .c.may-comment,
  .c.is-read-only, .c.is-read-only-for-the-person, .c.is-offered, .c.name-is-free, .c.has-unpublished-changes,
  .s.open-in-word, .history.created, legal-template.make-a-draft, .restore, .archive, .delete, .share,
  .set-detail, .set-placeholder-style, legal-template-version.publish, legal-template-version.f.wording,
  .f.fields. Do not rename them.

**tpl-review-writer** (screens/part-3-templates.md, legal-template-suggestion/)
- Action cells: screen.create-template-page.send → legal-template.describe;
  screen.upload-templates-dialog.upload → legal-template.upload;
  screen.extract-contracts-dialog.continue-in-chat → legal-template.extract.
- My text rows use these control ids: screen.create-template-page.upload-files,
  screen.upload-templates-dialog.choose-files, screen.extract-contracts-dialog.continue-in-chat,
  screen.template-grouping-card, screen.template-grouping-card.choose-contract, screen.template-page.archive,
  .delete, .restore, .share, .publish, .comment-on-selection, .detail-status-option,
  screen.templates-list.row-use-template.
- legal-template-suggestion.create `started_by` must hold legal-template.edit-with-chat,
  .rework-with-chat and .take-a-new-version-from-a-file (plan §4.1).
- The Extract first message with no note has no request words; I took the prototype's
  (legal-template.extract.t.first-message, proto:src/template-new.js). The screens page may want the same.

**tpl-chat-crosspart** (part-1)
- screens/part-1-chat.md: `screen.composer.send` also starts legal-template.describe (a template ask in New
  Chat) and legal-template.edit-with-chat (a message in a template's conversation); `screen.bot-turn.follow-up`
  ("Turn it into a template") starts legal-template.describe. Their action cells should say so (K95, K14).
- Please define, with these exact ids: chat-turn.r.a-failed-step-offers-try-again,
  chat-turn.r.question-card-at-most-four-at-a-time, .r.question-card-one-question-at-a-time,
  .r.question-card-typed-skip-skips-only-skippable, chat-thread.template-thread,
  chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat, chat-thread.ask.r.one-typed-message-at-a-time,
  and the screen id `screen.question-card` (my text rows for card questions name it).
- §10 row 9 (Q4 b): the canvas rule that a template from precedents follows the newest is replaced by
  legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest; `kind.chat-job.template-from-precedents`
  calls legal-template.extract and legal-template.describe.

**tpl-front-pages**
- dec.2026-11-26.clavias-template-drafting-is-decided `changes:` should add the 22 rules that name it:
  legal-template.describe.r.runs-all-six-steps, .r.case-known-type-we-dont-have, .r.case-unfamiliar-type,
  .r.case-new-business-line, .r.case-precedent-plus-changes, .r.case-other-sides-form;
  legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content, .r.case-existing-template-file,
  .r.things-to-look-at (already in the plan); legal-template.extract.r.runs-all-six-steps-with-contract-counts,
  .r.case-one-signed-contract, .r.case-many-signed-contracts; legal-template.edit-with-chat.r.a-small-change-runs-three-steps;
  legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six and its ten .r.case-* rules (change-clauses,
  health-check, change-in-the-law, side-flipped, short-or-long-form, split-into-variants, companion-document,
  another-jurisdiction, plain-english, translation). Upload's text row legal-template.upload.t.things-to-look-at
  names the decision (K68).
- feature pages: the six home rows are feat.template-describe.scope.entry, feat.template-upload.scope.dialog,
  feat.template-upload.scope.new-version, feat.template-extract.scope.dialog,
  feat.template-edit-with-chat.scope.asks, feat.template-edit-with-chat.scope.change-of-scope (all plan §1.2).

**journey writer (wave 4)**: J4 wants these start pairs run back to back: upload → take-a-new-version-from-a-file,
extract → take-a-new-version-from-a-file, edit-with-chat → rework-with-chat, edit-with-chat →
legal-template-suggestion.create, rework-with-chat → suggestion.create, take-a-new-version-from-a-file →
suggestion.create. J9: all six pages.

**integrator (change note)**: ids added beyond the plan, all live on my pages:
- describe: .r.the-owner-is-the-person-and-clavia-shares-it-with-no-one, .r.a-template-made-in-a-shared-chat,
  .r.a-basis-gone-before-drafting, .r.an-unreadable-file-goes-on-from-the-words, .r.the-reply-says-what-it-was-based-on,
  .r.makes-one-draft-template, .t.counts-before-questions, .t.i-need-this-one, every .x. except the ten in §16.1,
  .k.* rows (one new kind `file-sources`); q.legal-template-describe-in-a-shared-chat,
  q.legal-template-describe-basis-gone,
  q.legal-template-how-many-signed-contracts-clavia-reads, q.legal-template-flow-answer-lost.
- upload: .r.the-person-owns-each-template-and-no-one-else-is-added, .r.upload-opens-a-chat (in §16.1),
  .r.the-order-after-build-these, .r.makes-one-draft-per-template, .r.the-reply-of-upload,
  .r.nothing-usable-makes-nothing, .t.blanks-already-marked, .t.nothing-marked-yet, .t.same-document-twice,
  .t.things-to-look-at, every .x., .k.*.
- extract: .r.continue-in-chat-opens-a-chat, .r.the-person-owns-what-extract-builds,
  .r.nothing-usable-builds-nothing, .r.makes-one-draft-per-group, .r.the-reply-of-extract,
  .t.first-message, .t.amendment-which-contract, every .x., .k.*; q.legal-template-extract-nothing-usable-words.
- take-a-new-version-from-a-file: .r.an-editors-new-version-lands-as-suggestions, .r.the-owner-and-share-list-stay,
  .r.a-draft-with-unpublished-changes, .r.a-kept-template-gone-before-it-is-saved,
  .r.while-the-kept-template-is-open-in-word, .t.existing-question, every .x., .k.*, the part-way row;
  q.legal-template-new-version-over-unpublished-changes, q.legal-template-new-version-target-gone.
- edit-with-chat: .r.an-archived-template-takes-no-change, .r.a-deleted-templates-chat-takes-no-change,
  .r.the-owner-and-share-list-are-left-alone, .r.each-change-is-saved-in-the-draft,
  .r.ask-unclear-which-clause-or-field, .r.ask-something-clavia-never-does, .r.while-someone-has-it-open-in-word,
  .t.changed-a-section, .t.removed-a-section, .t.moved-a-section, .t.added-a-field, .t.renamed-a-field,
  .t.what-should-stand, .t.turned-into-a-field, .t.wrote-a-value-in, .t.changed-a-value, .t.renamed-template,
  .t.detail-set, .t.translate-or-label, .t.which-section, .t.put-back, .t.whose-words, every .x., .k.*,
  the part-way row; q.legal-template-clavia-changes-the-draft-while-open-in-word,
  q.legal-template-edit-with-chat-after-delete.
- rework-with-chat: .r.the-owner-and-share-list-do-not-move, .r.a-new-template-from-the-conversation,
  .r.while-someone-has-it-open-in-word, .t.added-a-clause, .t.new-or-change-for-a-country,
  .t.new-or-change-for-a-language, .t.which-language-wins, .t.translated, every .x. except an-msa-for-germany,
  .k.*, the part-way row; q.legal-template-rework-makes-a-new-template.
- verb changes: take-a-new-version-from-a-file and rework-with-chat are `verb: domain` (plan §4.1 said update).

## 3. Questions opened, and why
- **q.legal-template-rework-makes-a-new-template** (one-way, permissions and stored data, main): "A new
  template" for another country or language is the Recommended option of two request cards, but the request
  never says where that template is made, who owns it, or whether an Editor who is Non-legal (who may not make
  templates) may pick it.
- **q.legal-template-describe-in-a-shared-chat** (one-way, permissions, edge): a New Chat already shared with
  others becomes a template's conversation, and list share is chat share.
- q.legal-template-clavia-changes-the-draft-while-open-in-word (two-way, edge): Clavia changes a draft that a
  Word session has open; blocks three rules on three pages.
- Three wording clashes inside the request, each a two-way edge question with the more specific section
  recommended: Kind's question (B7.4/B3.4 "is it?" vs B11.1 "should it be?"), Extract's nothing-usable line
  (B9.2 "None of these" vs B11.2 "None of the files"), the undo-clash option (B10.4 "The version before my
  change" vs B3.4 "As it was before my change"). Each text row is `match: no` until answered.
- q.legal-template-describe-basis-gone, q.legal-template-new-version-target-gone,
  q.legal-template-new-version-over-unpublished-changes, q.legal-template-edit-with-chat-after-delete,
  q.legal-template-flow-answer-lost (K106 lost-answer for the three creates),
  q.legal-template-how-many-signed-contracts-clavia-reads (K82 read-cap): two-way, edge.

## 4. Could not do, or did differently
- Clavia's flows have no inventory start (the inventory has no template action), so no INV row applies; every
  page is `ours: no-code-yet`.
- The B11.5 replies (publish, archive or delete, share, change owner, status) are text rows on edit-with-chat
  whose rule is conv.template-drafting.r.never-publishes-or-manages-a-template; my page adds one refusal rule,
  legal-template.edit-with-chat.r.ask-something-clavia-never-does, that names them.
- `legal-template.describe.t.filed-under-other` is `match: no`: the reply tells the person a Legal Admin can
  add the type in Settings, and Settings cannot do that yet (feat.templates-library.scope.contract-types-in-settings
  is a `later:` row). The words are the request's; the text row says so.
- Skill note: K42 compares rule sentences across the sibling flow pages, so three create pages that share a
  shape (who-may, owner, dialog button) need three different wordings of the same rule. A `see` to one shared
  rule would be cleaner, but K109 asks each page for a rule of its own that names the owner and share fields.

## 5. Wave 3 (2026-11-27): what I changed on my six pages
- Text rows now name the conv.template-drafting rules in their `rule` cell, as tpl-drafting-writer §4 asked:
  upload's four warnings → conv.template-drafting.r.problems-with-no-decision-are-warnings (the file rule moved
  into the `what really happens` cell); describe .t.filed-under-other → conv.template-drafting.r.how-the-type-is-set;
  describe .t.kind-unclear → kind.template-card.kind; edit-with-chat .t.whose-words → kind.template-card.whose-words.
  The six B11.5 rows and .t.left-as-the-person-wrote-it already named the conv rules.
- New text rows for "<name> (2)", each with rule conv.template-drafting.r.a-taken-name-gets-a-number:
  legal-template.describe.t.taken-name, legal-template.upload.t.taken-name, legal-template.extract.t.taken-name
  (integrator: added ids).
- Removed my two questions q.legal-template-describe-kind-question-words and
  q.legal-template-edit-with-chat-undo-clash-words: they duplicated q.legal-template-card-words-differ on
  kinds-template-card.md, which now holds the Kind and Undo-clash wording (integrator: take them out of `added`
  if listed). q.legal-template-extract-nothing-usable-words stays (no other page asks it).
- edit-with-chat, rework-with-chat and take-a-new-version-from-a-file cite
  legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors where an Editor's change lands as a
  suggestion (tpl-review-writer's request).
- edit-with-chat writes legal-template-suggestion.f.text-changed-since (tpl-review-writer's request; the field row
  names edit-with-chat as a writer) and its direct-change rule now says it marks a waiting suggestion whose text
  changed. rework-with-chat changes the draft the same way but the field row does not list it: tpl-review-writer
  may add it there, and I will add the field to rework's writes_fields then.
