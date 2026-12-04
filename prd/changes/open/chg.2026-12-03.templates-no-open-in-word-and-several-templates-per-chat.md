---
id: chg.2026-12-03.templates-no-open-in-word-and-several-templates-per-chat
kind: change
title: Templates have no Open in Word, and any template chat can make several templates
status: open
---

# Templates have no Open in Word, and any template chat can make several templates

## 1. Why
Hitansh Chandra, for the PM team, on 2026-12-03, while reviewing the clavia-template-drafting skill against the
book (word for word in `prd-work/pm/request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md`):
"Multiple templates possible in any chat, even in describe and rework", "Yes need to change", and "please include
here that we need to remove the Open in Word capability completely". It is dec.2026-12-03.templates-have-no-open-in-word and dec.2026-12-03.several-templates-in-any-template-chat.

**Open in Word.** A template is edited only in Clavia: in Clavia's own .docx editor on the template page, or by
asking Clavia in its chat. There is no Open in Word for anyone, no company setting "Where templates are edited"
and no Settings › Templates tab, no Word file of a template in SharePoint, and nothing read back from Word.
Every company works as Clavia mode did. Download stays (row ⋯ and the template page), and Use Template's button
that only ever downloaded the filled .docx is named Download. Upload still reads .docx and PDF. Open in Word on a
request's documents in Intake is not changed. The book's convention keeps removed actions, rules, kinds, fields,
states and screen rows with `status: removed` or a removed mark, so their history stays readable; part-way and
ripple rows on the removed state `legal-template.s.open-in-word` are kept as `n/a`.

**Several templates per chat.** A Describe chat, a Rework, an Upload and an Extract can each make more than one
template, one after the other; Rework's A new template is made in the same chat; every change goes to the
template open beside the chat, and with none open Clavia asks "Which template should I change?".

**Left open.** Suggested changes now have no source (since dec.2026-12-02.no-track-changes-in-the-clavia-editor
they came only from Word). Whether to remove them is q.legal-template-suggestions-with-no-source, one-way, for
Hitansh Chandra (recommended: remove them; the other way: keep them unused). Nothing of suggestions is removed here.

Not done here: the proof rows of data/proofs.json that test Open in Word, the edit mode or Word sessions are
agreed rows, which write-proofs rewrites; they are left for its next run (ids renamed by rename_ids.py were
repointed). The design (clavia-ten.vercel.app/#templates) still shows Open in Word in the header; this change
departs from it on purpose. Journeys: the Templates stories lost their Word and edit-mode steps
(journey.ana-describes-the-nda-and-nora-suggests, journey.lena-keeps-the-template-library and
journey.a-template-stays-read-only-when-sharepoint-drops retitled), and three Intake stories that used a Word
session's close as a template change now use a rework.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.start-describing.r.several-templates-in-one-chat | added | part-3-templates/legal-template/start-describing.md | new, from the request's new rule text |
| legal-template.start-describing.t.next-template | added | part-3-templates/legal-template/start-describing.md | "Next, the <second>." |
| legal-template.start-reworking-with-chat.r.a-new-template-is-made-here | added | part-3-templates/legal-template/start-reworking-with-chat.md | new, from the request's new rule text; replaces the new-chat rule |
| legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat | added | part-3-templates/legal-template/start-reworking-with-chat.md | example of the new rule |
| legal-template.edit-with-chat-land-the-change.x.nothing-is-beside-the-nda-and-dpa-chat | added | part-3-templates/legal-template/edit-with-chat-land-the-change.md | example of the "Which template should I change?" card |
| legal-template.edit-with-chat-land-the-change.t.which-template | added | part-3-templates/legal-template/edit-with-chat-land-the-change.md | "Which template should I change?" |
| legal-template.set-placeholder-style.x.roger-and-grace-pick-at-once | added | part-3-templates/legal-template/set-placeholder-style.md | example of two picks at once, now the rule's only half |
| q.legal-template-suggestions-with-no-source | added | part-3-templates/legal-template-suggestion/00-about.md | open, one-way, for Hitansh Chandra: remove suggestions (recommended) or keep them unused |
| dec.2026-12-03.templates-have-no-open-in-word | added | decisions/dec.2026-12-03.templates-have-no-open-in-word.md | new |
| dec.2026-12-03.several-templates-in-any-template-chat | added | decisions/dec.2026-12-03.several-templates-in-any-template-chat.md | new |
| legal-template.r.wording-changes-in-clavia-only | changed | part-3-templates/legal-template/00-about.md | renamed from legal-template.r.wording-changes-in-clavia-and-in-word (old_ids); rewritten with no Word |
| legal-template.x.typed-and-clavia-changes-go-into-the-draft | changed | part-3-templates/legal-template/00-about.md | renamed from legal-template.x.word-edits-wait-in-the-draft (old_ids); rewritten with no Word |
| feat.use-template.scope.download | changed | part-3-templates/feature-use-template.md | renamed from feat.use-template.scope.open-in-word (old_ids); rewritten with no Word |
| legal-template.update.x.roger-and-grace-type-in-two-clauses | changed | part-3-templates/legal-template/update.md | renamed from legal-template.update.x.roger-types-while-grace-is-in-word (old_ids); rewritten with no Word |
| legal-template.delete.x.delete-while-matt-has-it-open | changed | part-3-templates/legal-template/delete.md | renamed from legal-template.delete.x.delete-while-matt-is-in-word (old_ids); rewritten with no Word |
| legal-template.share.x.matt-is-removed-while-he-has-it-open | changed | part-3-templates/legal-template/share.md | renamed from legal-template.share.x.matt-is-removed-while-in-word (old_ids); rewritten with no Word |
| legal-template.restore-a-version.x.grace-types-when-v3-comes-back | changed | part-3-templates/legal-template/restore-a-version.md | renamed from legal-template.restore-a-version.x.grace-is-in-word-when-v3-comes-back (old_ids); rewritten with no Word |
| legal-template.open-in-editor | changed | part-3-templates/legal-template/open-in-editor.md | action status removed, every rule removed |
| legal-template.reclaim-into-the-draft | changed | part-3-templates/legal-template/reclaim-into-the-draft.md | action status removed, every rule removed; timer.editor-idle and actor.editor-connector no longer act on templates |
| legal-intake-settings.set-template-edit-mode | changed | part-9-settings/legal-intake-settings/set-template-edit-mode.md | action status removed, every rule removed |
| kind.template-edit-mode | changed | part-9-settings/kinds-template-edit-mode.md | kinds page and both rows removed |
| kind.legal-template-editor | changed | part-3-templates/kinds-legal-template-editor.md | kinds page removed (it was the Word file's provider) |
| kind.legal-template-activity.opened-in-word | changed | part-3-templates/kinds-legal-template-activity.md | row removed |
| legal-intake-settings.f.template-edit-mode | changed | part-9-settings/legal-intake-settings/00-about.md | field removed |
| legal-intake-settings.f.template-library-folder | changed | part-9-settings/legal-intake-settings/00-about.md | field removed: no Word file of a template is kept in SharePoint |
| screen.settings.templates-edit-mode | changed | screens/part-9-settings.md | control gone, and the Settings › Templates tab with it (screen.settings.tab) |
| screen.settings.tab | changed | screens/part-9-settings.md | no Templates tab |
| screen.template-page.open-in-word | changed | screens/part-3-templates.md | control gone |
| screen.template-page.download | changed | screens/part-3-templates.md | shown for everyone who may download, always |
| screen.use-template.open-in-word | changed | screens/part-3-templates.md | the button reads Download; the action is unchanged |
| legal-template.f.editor-file | changed | part-3-templates/legal-template/00-about.md | field removed |
| legal-template.s.open-in-word | changed | part-3-templates/legal-template/00-about.md | part-way state removed |
| legal-template.c.wording-is-edited-in-word | changed | part-3-templates/legal-template/00-about.md | condition removed: never true |
| legal-template.l.editor-session-users | changed | part-3-templates/legal-template/00-about.md | link removed with the Word file |
| legal-template.history.opened-in-word | changed | part-3-templates/legal-template/00-about.md | history row removed |
| legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features | changed | part-3-templates/legal-template/00-about.md | no longer a While rule: always true |
| legal-template.r.in-word-mode-the-content-is-read-only-in-clavia | changed | part-3-templates/legal-template/00-about.md | rule removed |
| legal-template.r.every-change-goes-into-the-draft | changed | part-3-templates/legal-template/00-about.md | no Word edits |
| legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only | changed | part-3-templates/legal-template/00-about.md | no Open in Word to hide |
| legal-template.c.may-change | changed | part-3-templates/legal-template/00-about.md | in Clavia only |
| legal-template.c.may-manage | changed | part-3-templates/legal-template/00-about.md | no Word say |
| legal-template.c.is-read-only-for-the-person | changed | part-3-templates/legal-template/00-about.md | no Open in Word |
| legal-template.conflict.open-in-word-is-a-download | changed | part-3-templates/legal-template/00-about.md | settled: no Open in Word |
| legal-template.conflict.a-word-file-with-no-sharepoint | changed | part-3-templates/legal-template/00-about.md | settled: no Open in Word |
| legal-template.conflict.editor-shape-reused-on-purpose | changed | part-3-templates/legal-template/00-about.md | settled: no Open in Word |
| legal-template.update.r.the-wording-follows-the-edit-mode | changed | part-3-templates/legal-template/update.md | rule removed |
| legal-template.update.r.renaming-in-word-mode | changed | part-3-templates/legal-template/update.md | rule removed |
| legal-template.update.r.the-owner-and-legal-admins-type-straight-in | changed | part-3-templates/legal-template/update.md | no longer a While rule |
| legal-template.update.r.an-editors-typing-goes-into-the-draft | changed | part-3-templates/legal-template/update.md | no longer a While rule |
| legal-template.update.r.no-track-changes-in-the-clavia-editor | changed | part-3-templates/legal-template/update.md | always true; no word of suggestions from Word |
| legal-template.update.r.two-people-in-one-paragraph | changed | part-3-templates/legal-template/update.md | typing in Clavia only |
| legal-template.update~legal-template.s.open-in-word | changed | part-3-templates/legal-template/update.md | n/a: no Word session |
| legal-template.download.r.the-header-download-in-clavia-mode | changed | part-3-templates/legal-template/download.md | always true |
| legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat | changed | part-3-templates/legal-template-field/add.md | rule removed |
| legal-template-field.rename.r.in-word-mode-no-rename-in-clavia | changed | part-3-templates/legal-template-field/rename.md | rule removed |
| legal-template-field.delete.r.in-word-mode-no-delete-in-clavia | changed | part-3-templates/legal-template-field/delete.md | rule removed |
| legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia | changed | part-3-templates/legal-template-field/delete-placeholder.md | rule removed |
| legal-template-comment.add.r.a-comment-made-in-word | changed | part-3-templates/legal-template-comment/add.md | rule removed |
| legal-template-version.r.a-clavia-version-while-someone-is-in-word | changed | part-3-templates/legal-template-version/00-about.md | rule removed |
| legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | changed | part-3-templates/legal-template-version/publish.md | rule removed |
| legal-template-version.publish~legal-template.s.open-in-word | changed | part-3-templates/legal-template-version/publish.md | n/a: no Word session |
| legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | changed | part-3-templates/legal-template/archive.md | rule removed |
| legal-template.archive~legal-template.s.open-in-word | changed | part-3-templates/legal-template/archive.md | n/a: no Word session |
| legal-template.delete~legal-template.s.open-in-word | changed | part-3-templates/legal-template/delete.md | n/a: no Word session |
| legal-template.delete.r.what-a-delete-takes | changed | part-3-templates/legal-template/delete.md | its .docx, not a SharePoint file |
| legal-template.share.r.a-removed-editors-work-in-progress | changed | part-3-templates/legal-template/share.md | no Word session |
| legal-template.share~legal-template.s.open-in-word | changed | part-3-templates/legal-template/share.md | n/a: no Word session |
| legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | changed | part-3-templates/legal-template/clone.md | no Word file |
| legal-template.clone~legal-template.l.editor-session-users | changed | part-3-templates/legal-template/clone.md | n/a: the link is removed |
| legal-template.set-detail.r.details-work-in-word-mode | changed | part-3-templates/legal-template/set-detail.md | rule removed |
| legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat | changed | part-3-templates/legal-template/set-placeholder-style.md | rule removed |
| legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | changed | part-3-templates/legal-template/set-placeholder-style.md | two picks at once only |
| legal-template.set-placeholder-style~legal-template.s.open-in-word | changed | part-3-templates/legal-template/set-placeholder-style.md | n/a: no Word session |
| legal-template.restore-a-version.r.others-at-work-on-the-draft | changed | part-3-templates/legal-template/restore-a-version.md | typing in Clavia only |
| legal-template.restore-a-version~legal-template.s.open-in-word | changed | part-3-templates/legal-template/restore-a-version.md | n/a: no Word session |
| legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | rule removed |
| legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word | changed | part-3-templates/legal-template/take-a-new-version-from-a-file.md | n/a: no Word session |
| legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes | changed | part-3-templates/legal-template/edit-with-chat-land-the-change.md | rule removed |
| legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | changed | part-3-templates/legal-template/edit-with-chat-land-the-change.md | rule removed |
| legal-template.edit-with-chat-land-the-change~legal-template.s.open-in-word | changed | part-3-templates/legal-template/edit-with-chat-land-the-change.md | n/a: no Word session |
| legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat | changed | part-3-templates/legal-template/edit-with-chat-land-the-change.md | widened to any chat that made several templates, with the "Which template should I change?" card |
| legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word | changed | part-3-templates/legal-template/start-reworking-with-chat.md | rule removed |
| legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation | changed | part-3-templates/legal-template/start-reworking-with-chat.md | rule removed: replaced by legal-template.start-reworking-with-chat.r.a-new-template-is-made-here |
| legal-template.start-reworking-with-chat~legal-template.s.open-in-word | changed | part-3-templates/legal-template/start-reworking-with-chat.md | n/a: no Word session |
| legal-template.start-reworking-with-chat.t.new-or-change-for-a-country | changed | part-3-templates/legal-template/start-reworking-with-chat.md | A new template is made in this chat |
| legal-template.start-reworking-with-chat.t.new-or-change-for-a-language | changed | part-3-templates/legal-template/start-reworking-with-chat.md | A new template is made in this chat |
| legal-template.start-describing.r.one-template-per-chat | changed | part-3-templates/legal-template/start-describing.md | rule removed: replaced by legal-template.start-describing.r.several-templates-in-one-chat |
| legal-template.start-describing.t.another-template | changed | part-3-templates/legal-template/start-describing.md | text row marked removed |
| legal-template.start-describing.x.an-nda-and-a-dpa | changed | part-3-templates/legal-template/start-describing.md | now the example of the new rule: both are made, in order |
| legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | changed | part-3-templates/legal-template-suggestion/create.md | unknown: blocked by q.legal-template-suggestions-with-no-source |
| feat.template-word-and-download | changed | part-3-templates/feature-template-word-and-download.md | renamed Download; section 4 rows removed |
| feat.template-word-and-download.scope.open-in-word | changed | part-3-templates/feature-template-word-and-download.md | moved to out |
| feat.template-word-and-download.scope.editing-and-reviewing | changed | part-3-templates/feature-template-word-and-download.md | moved to out |
| feat.template-word-and-download.scope.back-into-the-draft | changed | part-3-templates/feature-template-word-and-download.md | moved to out |
| feat.template-word-and-download.step.open-in-word | changed | part-3-templates/feature-template-word-and-download.md | marked removed |
| feat.template-word-and-download.work.idle-close | changed | part-3-templates/feature-template-word-and-download.md | marked removed |
| feat.template-word-and-download.work.file-changed | changed | part-3-templates/feature-template-word-and-download.md | marked removed |
| feat.template-describe.scope.second-template-in-one-chat | changed | part-3-templates/feature-template-describe.md | moved to in |
| feat.templates-library.scope.edit-in-word-or-in-clavia | changed | part-3-templates/feature-templates-library.md | moved to out |
| feat.templates-library.step.choose-where-templates-are-edited | changed | part-3-templates/feature-templates-library.md | marked removed |
| feat.template-page.scope.header | changed | part-3-templates/feature-template-page.md | Download, no Open in Word |
| feat.template-page.scope.wording | changed | part-3-templates/feature-template-page.md | no Word mode |
| feat.template-review.scope.suggested-changes | changed | part-3-templates/feature-template-review.md | nothing makes a suggestion; the open question |
| feat.template-review.step.suggest | changed | part-3-templates/feature-template-review.md | marked removed |
| feat.template-review.work.word-review | changed | part-3-templates/feature-template-review.md | marked removed |
| target.template-word-and-download-load | changed | part-0-front/goals-duties-cost.md | Download only |
| cost.template-word-open-or-download | changed | part-0-front/goals-duties-cost.md | Download only |
| actor.editor-connector | changed | part-0-front/actors.md | no longer acts on templates |
| timer.editor-idle | changed | part-0-front/actors.md | no longer acts on templates |
| dec.2026-11-26.word-edits-go-into-the-draft | changed | decisions/dec.2026-11-26.word-edits-go-into-the-draft.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.templates-are-edited-in-word-or-in-clavia | changed | decisions/dec.2026-11-27.templates-are-edited-in-word-or-in-clavia.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.templates-are-edited-in-clavia-until-a-legal-admin-picks-word | changed | decisions/dec.2026-11-27.templates-are-edited-in-clavia-until-a-legal-admin-picks-word.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.word-mode-needs-sharepoint | changed | decisions/dec.2026-11-27.word-mode-needs-sharepoint.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia | changed | decisions/dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live | changed | decisions/dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.a-mode-switch-lets-open-word-sessions-finish | changed | decisions/dec.2026-11-27.a-mode-switch-lets-open-word-sessions-finish.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.a-clavia-version-holds-the-word-edits-synced-so-far | changed | decisions/dec.2026-11-27.a-clavia-version-holds-the-word-edits-synced-so-far.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.the-word-file-holds-every-waiting-suggestion | changed | decisions/dec.2026-11-27.the-word-file-holds-every-waiting-suggestion.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only | changed | decisions/dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-29.the-word-file-is-the-draft-wording | changed | decisions/dec.2026-11-29.the-word-file-is-the-draft-wording.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-29.template-word-and-download-load-and-cost | changed | decisions/dec.2026-11-29.template-word-and-download-load-and-cost.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle | changed | decisions/dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder | changed | decisions/dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder.md | marked superseded by dec.2026-12-03.templates-have-no-open-in-word |
| dec.2026-11-27.a-new-template-from-a-conversation-is-described-in-a-new-chat | changed | decisions/dec.2026-11-27.a-new-template-from-a-conversation-is-described-in-a-new-chat.md | marked superseded in part by dec.2026-12-03.several-templates-in-any-template-chat |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.templates-no-open-in-word-and-several-templates-per-chat
why: Hitansh Chandra removed Open in Word from Templates and let any template chat make several templates
decisions: [dec.2026-12-03.templates-have-no-open-in-word, dec.2026-12-03.several-templates-in-any-template-chat]
added: [legal-template.start-describing.r.several-templates-in-one-chat, legal-template.start-describing.t.next-template, legal-template.start-reworking-with-chat.r.a-new-template-is-made-here, legal-template.start-reworking-with-chat.x.a-german-msa-in-the-same-chat, legal-template.edit-with-chat-land-the-change.x.nothing-is-beside-the-nda-and-dpa-chat, legal-template.edit-with-chat-land-the-change.t.which-template, legal-template.set-placeholder-style.x.roger-and-grace-pick-at-once, q.legal-template-suggestions-with-no-source, dec.2026-12-03.templates-have-no-open-in-word, dec.2026-12-03.several-templates-in-any-template-chat]
changed: [legal-template.r.wording-changes-in-clavia-only, legal-template.x.typed-and-clavia-changes-go-into-the-draft, feat.use-template.scope.download, legal-template.update.x.roger-and-grace-type-in-two-clauses, legal-template.delete.x.delete-while-matt-has-it-open, legal-template.share.x.matt-is-removed-while-he-has-it-open, legal-template.restore-a-version.x.grace-types-when-v3-comes-back, legal-template.open-in-editor, legal-template.reclaim-into-the-draft, legal-intake-settings.set-template-edit-mode, kind.template-edit-mode, kind.legal-template-editor, kind.legal-template-activity.opened-in-word, legal-intake-settings.f.template-edit-mode, legal-intake-settings.f.template-library-folder, screen.settings.templates-edit-mode, screen.settings.tab, screen.template-page.open-in-word, screen.template-page.download, screen.use-template.open-in-word, legal-template.f.editor-file, legal-template.s.open-in-word, legal-template.c.wording-is-edited-in-word, legal-template.l.editor-session-users, legal-template.history.opened-in-word, legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.r.every-change-goes-into-the-draft, legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only, legal-template.c.may-change, legal-template.c.may-manage, legal-template.c.is-read-only-for-the-person, legal-template.conflict.open-in-word-is-a-download, legal-template.conflict.a-word-file-with-no-sharepoint, legal-template.conflict.editor-shape-reused-on-purpose, legal-template.update.r.the-wording-follows-the-edit-mode, legal-template.update.r.renaming-in-word-mode, legal-template.update.r.the-owner-and-legal-admins-type-straight-in, legal-template.update.r.an-editors-typing-goes-into-the-draft, legal-template.update.r.no-track-changes-in-the-clavia-editor, legal-template.update.r.two-people-in-one-paragraph, legal-template.update~legal-template.s.open-in-word, legal-template.download.r.the-header-download-in-clavia-mode, legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat, legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.delete.r.in-word-mode-no-delete-in-clavia, legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia, legal-template-comment.add.r.a-comment-made-in-word, legal-template-version.r.a-clavia-version-while-someone-is-in-word, legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft, legal-template-version.publish~legal-template.s.open-in-word, legal-template.archive.r.an-open-word-session-goes-into-the-draft-first, legal-template.archive~legal-template.s.open-in-word, legal-template.delete~legal-template.s.open-in-word, legal-template.delete.r.what-a-delete-takes, legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share~legal-template.s.open-in-word, legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing, legal-template.clone~legal-template.l.editor-session-users, legal-template.set-detail.r.details-work-in-word-mode, legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat, legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks, legal-template.set-placeholder-style~legal-template.s.open-in-word, legal-template.restore-a-version.r.others-at-work-on-the-draft, legal-template.restore-a-version~legal-template.s.open-in-word, legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word, legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word, legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word, legal-template.edit-with-chat-land-the-change~legal-template.s.open-in-word, legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat, legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word, legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation, legal-template.start-reworking-with-chat~legal-template.s.open-in-word, legal-template.start-reworking-with-chat.t.new-or-change-for-a-country, legal-template.start-reworking-with-chat.t.new-or-change-for-a-language, legal-template.start-describing.r.one-template-per-chat, legal-template.start-describing.t.another-template, legal-template.start-describing.x.an-nda-and-a-dpa, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, feat.template-word-and-download, feat.template-word-and-download.scope.open-in-word, feat.template-word-and-download.scope.editing-and-reviewing, feat.template-word-and-download.scope.back-into-the-draft, feat.template-word-and-download.step.open-in-word, feat.template-word-and-download.work.idle-close, feat.template-word-and-download.work.file-changed, feat.template-describe.scope.second-template-in-one-chat, feat.templates-library.scope.edit-in-word-or-in-clavia, feat.templates-library.step.choose-where-templates-are-edited, feat.template-page.scope.header, feat.template-page.scope.wording, feat.template-review.scope.suggested-changes, feat.template-review.step.suggest, feat.template-review.work.word-review, target.template-word-and-download-load, cost.template-word-open-or-download, actor.editor-connector, timer.editor-idle, dec.2026-11-26.word-edits-go-into-the-draft, dec.2026-11-27.templates-are-edited-in-word-or-in-clavia, dec.2026-11-27.templates-are-edited-in-clavia-until-a-legal-admin-picks-word, dec.2026-11-27.word-mode-needs-sharepoint, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live, dec.2026-11-27.a-mode-switch-lets-open-word-sessions-finish, dec.2026-11-27.a-clavia-version-holds-the-word-edits-synced-so-far, dec.2026-11-27.the-word-file-holds-every-waiting-suggestion, dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only, dec.2026-11-29.the-word-file-is-the-draft-wording, dec.2026-11-29.template-word-and-download-load-and-cost, dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle, dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder, dec.2026-11-27.a-new-template-from-a-conversation-is-described-in-a-new-chat]
removed: []
```

The rows are written in the book as section 2 gives them. Nothing here is built; the note stays open until
the template page, Settings and the chat flows are built to it.
