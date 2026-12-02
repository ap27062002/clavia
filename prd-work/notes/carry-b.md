# carry-b, 2026-11-27

Carried the answers.md rows of 2026-11-27 (Hitansh Chandra) whose question lives on carry-b's files.
Two-way answers are decided under dec.2026-10-27.pm-is-the-reference and quote the row; the one-way
answer has its own decision page.

## Carried (58)
Recommended option: where-a-persons-choices-are-kept, dialogs-while-they-work (new rule
legal-template.r.a-dialog-while-its-call-runs), page-loads-how (new legal-template.r.the-template-page-loads-in-pieces),
screens-keys (new legal-template.r.the-keys-follow-the-intake-list), field-add-open-points, field-names-match-how,
field-rename-to-a-taken-name, placeholder-style-open-points, set-detail-open-points, list-counts-and-filters
("follow intake": counts as legal-request.r.the-intake-list-counts-what-the-server-counts),
a-draft-write-that-stops-part-way, two-people-type-at-once, publish-one-suggestion-waiting-words,
publish-same-name-at-once, update-a-blank-name, a-gone-template-on-an-open-page, archive-while-open-in-word,
delete-stops-part-way, clone-with-no-published-version, share-details, publish-a-restored-draft-words,
publish-two-at-once, version-numbers-are-never-reused, suggestion-accept-and-reject-follow-intake,
suggestion-how-much-is-one, suggestion-accept-half-done, suggestion-accept-writes-which-lines,
suggestion-settled-twice, suggestion-two-on-the-same-words, suggestion-the-author-takes-it-back,
suggestion-when-the-editor-loses-access, comment-empty-and-long, comment-lost-answer, comment-made-in-word,
comment-on-an-archived-template, comment-pane-shows-others-live, comment-where-a-whole-template-thread-sits,
comment-on-an-older-version, comment-reply-on-a-resolved-thread, legal-request-the-form-before-its-templates-are-read
(new legal-request.r.the-request-form-before-its-templates-are-read), open-in-word-open-points (+ always the latest draft),
the-conversation-is-deleted (new legal-template.r.a-deleted-conversation-clears-the-link), settings-words-before-settings,
when-a-new-name-is-checked (for a template that is not Published).

In the PM's own words, not the recommended option:
- does-a-status-change-move-last-updated: Publish, Archive and Restore move Last updated and are logged
  (archive, restore and publish now list legal-template.f.last-updated in writes_fields).
- field-parentheses-style-and-typed-parentheses: every bracket style makes a field. The rule
  legal-template-field.r.square-brackets-always-work-and-parentheses-never is renamed
  legal-template-field.r.every-bracket-style-makes-a-field (old_ids on legal-template-field/00-about.md).
- renaming-a-published-template: refused at once, "A template with that name already exists."
  (new text row legal-template.update.t.name-exists).
- versions-list-read-cap: every version, loaded on scroll.
- a-chat-contributor-shares-from-the-chat (one-way): no; dec.2026-11-27.a-chat-contributor-shares-only-from-the-list.
- publish-while-open-in-word and restore-a-version-while-others-work: stopped with the warning that Word editing
  is still going on, as Intake's send for signature (legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open).
- what-undo-takes-back: made at once; Undo is a second call to the same action. No Undo action pages were
  made (see "Not done"); screen.template-toast.undo now names the seven actions it calls again.
- suggestion-whose-text-or-field-is-gone: recommended, and the mark reads "This suggestion is no longer valid."
- comment-delete-asks-first: a "Delete this thread?" dialog, then Undo (new screen.template-thread-delete-dialog
  with .delete and .cancel; legal-template-comment.delete now starts from its Delete).
- comment-two-people-at-once: the person is told the thread changed.
- comment-which-actions-write-activity: each writes its own line. Rule renamed
  legal-template-comment.add.r.each-comment-action-writes-its-own-line (old_ids on add.md); new history rows
  and kinds comment-replied, comment-resolved, comment-reopened; reply, resolve and reopen list them.
- comment-who-resolves: the owner, Legal Admins and the thread's author.
- download-open-points: everyone who can see may download, a never-published one as its draft's accepted wording.

## Not carried (left open, goes back to the PM)
- q.legal-template-reclaim-what-comes-back-from-word (recommended: "Word comments are not brought back")
  contradicts q.legal-template-comment-made-in-word ("yes, both ways, as Intake carries comments between
  Word and the app"), answered the same day. The second is carried; the reclaim question stays open, and
  its placeholder half also meets the new every-bracket-style answer.

## New questions
- q.legal-template-what-an-undo-writes (two-way, product): now that an Undo-able change is made at once and
  archive writes a line and moves Last updated, what Undo's second call does with that line and that date.
- q.legal-template-drafts-made-and-its-line-from-intake (two-way, for the Intake owners): Drafts made,
  legal-template.history.draft-made and kind.legal-template-activity.draft-made have no live writer; recommended:
  Intake's draft-from-a-template action adds one and writes the line.

## Request-only answers
- "no longer available" on every form: the Slack form rule and the New Request rule already said it; both now
  quote the request's chat answer too.
- The ten load-and-cost questions: `who: [engineering]`. The 7 storage questions were already `who: [engineering]`.
  The two model/search questions are on conventions/template-drafting.md (carry-a's) and already `who: [engineering]`.

## Loose ends of the scope round
- legal-template-field.f.from is live again: Intake's drafting from a template reads it as it stands.
- Drafts made and the draft-made line: writer marked as Intake's drafting from a template, with the question above.

## Requests to carry-a (their files)
- legal-template.edit-with-chat.r.ask-rename-the-template still `status: conflict` naming the answered
  q.legal-template-when-a-new-name-is-checked. The answers: a template that is not Published keeps a rename
  asked in Edit with Chat, and Publish checks the name; a Published template's rename to another Published
  template's name is refused at once (legal-template.update.r.renaming-a-published-template, "A template with
  that name already exists."). Please decide it from those two rows.
- part-1-chat/chat-thread/00-about.md, the incoming row legal-template.l.conversation still says
  `unknown q.legal-template-the-conversation-is-deleted`: it is now `clear legal-template.r.a-deleted-conversation-clears-the-link`.
- legal-template.describe.t.filed-under-other names q.legal-template-settings-words-before-settings, now answered
  (keep the words; the control comes with Settings).
- describe.md: K58 names q.legal-template-card-words-differ as "waits on"; it is answered.

## Not done
- "each Undo becomes an action page" (the note beside the chosen option): no Undo action pages were written;
  every new action page needs a journey (J9) and a start control. The Undo control names the seven actions
  instead, each doing the second call. A later Way 3 round can split them into pages if engineering wants.
- Atlas tickets for these questions were not looked up (no ticket ids in the brief).

## Follow-up, 2026-11-27
- q.legal-template-reclaim-what-comes-back-from-word carried from the corrected row (the later row wins): brackets in any
  style make fields, an emptied field stays, Word comments come back as threads, an unreadable file keeps the session open.
- carry-a's six change-note ids added; their two requests to carry-b done (journeys.md step 16, feature-template-edit-with-chat scope row).
