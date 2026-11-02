# Journey writer notes (2026-11-02)

Notes from writing the main-flow story and the per-person stories in `prd/journeys.md`.
Each one is for the owner of the action page named. The journey writer did not change any action page.

## A `must be seen` that no rule says

1. **No action writes an approval, so no email can attach a version today.**
   `legal-email.create.r.only-an-approved-version-may-be-attached` lets a document be ticked only
   when it has an approved version. The approval page (`Legal Document | Approval`) is owed and not
   written, and the overview says this release asks for no approval at all. So in this release no
   document can ever be ticked, and Email with Outlook can never run. The stories say "v2 carries an
   approval (see notes)" before each email step. Owner: legal-email.create and the owed approval page.
   Ask the PM: with approvals switched off, does every version count as approved?

2. **Where the "emailed" line goes when the request is gone.**
   `legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed` writes one line per attachment on
   the request's thread. `legal-email.r.an-email-survives-its-request` keeps the email row when the
   request is deleted, and `legal-request.delete.r.takes-the-thread` takes the thread. No rule says
   what mark-sent does when the draft is sent after the request was deleted: write the line nowhere,
   refuse, or keep it on the email row. Story: journey.nora-asks-clavia-and-the-request-is-deleted,
   step 13. Owner: legal-email.mark-sent.

3. **Which version a pulled Word comment sits on.**
   At the 10 idle minutes, `legal-document.reclaim-as-version` saves a new version and
   `legal-comment.sync-comment` pulls the Word comments in. No rule says whether a pulled thread sits
   on the new version or the old one. `legal-document.download.r.only-the-threads-of-that-version`
   then decides whether the download of the new version holds it. Story:
   journey.nora-asks-and-legal-delivers, steps 18 to 20. Owner: legal-comment.sync-comment.

4. **A Word comment on a document deleted in Clavia.**
   No rule says what `legal-comment.sync-comment` does when the document it syncs into has been
   deleted (the removed flag today). The story only runs the sync after an Undo (Ben's document story,
   steps 10 to 12). Owner: legal-comment.sync-comment.

5. **Mark-sent after the request is deleted, today.** `legal-request.delete` describes the decided hard
   delete, but today's screens set the `removed` flag instead, and the page says no screen sets it
   either. The story runs the decided delete. A tester today cannot tell which delete runs. Owner:
   legal-request.delete.

6. **Which templates the request form offers.** Only the field description of `legal-template.f.live`
   says the lister reads live templates. No rule on `legal-intake-settings.legal-intake-create-request`
   or on the request form says a template that is not live is not offered. The stories do not claim it.
   Owner: legal-template and the request form's page.

7. **A template draft and History.** `chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time`
   says two drafts leave "two conversations in History". `chat-thread.r.history-lists-only-the-agents-conversations`
   says History lists none of the store's conversations. The two rules disagree. The story says "two
   conversations, not one" and does not name History. Owner: chat-thread.seed.

## Reads that look missing

8. `legal-email.mark-sent` reads `[legal-request]`, but it decides from the `legal-email` row it finds
   by `ClaviaEmailId` (draft or sent). It should likely read `legal-email` too.
9. `legal-comment.sync-comment` reads `[legal-document]` only. It decides from the comment thread it
   finds by the native comment id, so `legal-comment` looks missing.
10. `legal-email.log-reply` offers "Add as new version", which writes a document version, but no
   action page names that offer in its `started_from` (`legal-document.add` lists upload controls only).
   The stories use Upload Their Markup instead.
11. R35 (report): 18 action pages in part 1 and part 4 have no `reads` key. J3 runs with what is there.

## Steps that test a target nothing reaches today

- `canvas.open-request` (journey.ben-asks-a-vault-and-tidies-his-chats, step 16): no screen makes an
  `rq-ses-` handle since LB-99, so the step tests the decided target.
- The contract review steps (part 7) are all `ours: no-code-yet`, and Finish review with a change still
  open is not decided, so each story finishes only with no change open.
