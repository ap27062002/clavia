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

# Templates book run, wave 4 (2026-11-27)

The journey writer changed only `prd/journeys.md`. `journeys.py check prd`: J1 to J9 all 0
(J1 was 4, J3 8, J4 26, J9 33). `check.py prd` (full run): no blocking count above 0.

## Journeys added (section "The Templates stories (part-3-templates)")
- journey.ana-archives-the-nda-while-it-is-in-use (31 steps): archive with Undo, archive while Use Template
  is open and while a Submit with AI card has the template picked, a thread on an archived template, restore,
  publish again, Use Template from a request (make-a-draft then legal-document.add) and from the list
  (make-a-draft then chat-thread.seed), a clone by a non-owner, its new chat, delete with Undo then for good,
  the card of a deleted template.
- journey.ana-describes-the-nda-and-nora-suggests (30): Describe of a mutual NDA (the question card, Go with
  your recommendations, the draft, the card, beside the chat), publish v1, share a Non-legal Editor and a
  Commenter, every Editor change kind as a suggestion, a comment thread added, replied to, resolved and
  reopened, Word in Reviewing, accept and reject, Publish v2 while Word is open with one suggestion waiting,
  the Word session coming back as a suggestion.
- journey.ana-changes-the-nda-through-its-chat (28): every start pair out of Edit with Chat, a person typing
  in the paragraph Clavia is changing, a Commenter's closed box, a Repository delete before a rework, an
  Editor's rework as suggestions, the template's chat deleted and made again, Restore this version, Download.
- journey.ben-extracts-an-msa-from-four-signed-contracts (14): four MSAs (one on the other side's paper, one
  amendment), the wording question, an Editor's new version as suggestions, the permission check refused.
- journey.a-template-downloads-when-no-word-is-connected (2): Open in Word falls back to Download.

## Journeys changed
- journey.lena-keeps-the-template-library: rewritten (15 steps; it ran legal-template.create and Unpublish).
  Now: upload of a scan, a signed copy and a match taken as "a new version" into the draft, Word into the
  draft, placeholder style, Publish v2, Publish with nothing changed. Moved into the Templates section.
- journey.nora-asks-and-legal-delivers: steps 1 to 6 (legal-template.create, update-as-approve, the old
  Create Draft) became 8 steps: describe, canvas.open-template, publish v1, make-a-draft then chat-thread.seed
  twice, and a draft change before the request form reads it; step 10 now drafts from the published v1.
  Later steps and the also-check line moved by 2.
- journey.kestrel-msa-from-ask-to-repository steps 1 and 5, journey.priya-asks-for-a-request-and-uses-the-slack-form
  steps 7, 8 and 12, journey.priya-asks-legal-in-teams steps 28 and 30: a template change goes into the draft,
  a Word session makes no version, and forms draft from the last published version. The removed rule
  legal-template.update.r.editing-does-not-touch-live is no longer cited.

## A `must be seen` that no rule says (for the owners named)
T1. **Extract and a Repository contract deleted after it was picked** (tpl-clavia-writer, legal-template.extract).
   Extract `reads` legal-repository-document, but no rule, ripple row or case row says what it does when a
   picked Repository contract is deleted before Continue in Chat. The story (ben-extracts…, step 4) says only
   that its wording must not be read or quoted. Suggest a rule: left out with a reason on the grouping card.
T2. **Which chat a kept template keeps after Upload or Extract puts a new version into its draft**
   (tpl-clavia-writer, legal-template.take-a-new-version-from-a-file). No rule says whether the Upload chat
   becomes the kept template's conversation. The story (lena-keeps…, step 7) expects Edit with Chat on a kept
   template whose chat was deleted to open a new chat, not the Upload chat.
T3. **The Publish box with one suggestion waiting** (legal-template-version.publish.r.publish-with-suggestions-waiting-warns):
   "N suggested changes are still waiting." has no words for N = 1. The story quotes it with N as 1.
T4. **The question count when no question is needed** (conv.template-drafting.r.says-how-many-questions-first):
   a mutual NDA with no basis asks Stance, Governing law and Confidentiality, none needed; the rule gives the
   skip sentence only for when some are needed. The story quotes only "Three questions before I draft it."
T5. **An Open in Word that falls back to a download** (legal-template.open-in-editor): section 1 says each open
   writes "opened in Word", and legal-template.download writes no Activity line. Which holds on the fallback is
   not said; the short walk claims neither.
T6. **Pre-existing, Intake, not changed here:** journey.nora-asks-and-legal-delivers steps 22 and 23 still
   download and email "v2", though step 20 (legal-document.reclaim-as-version) now makes no version. Owner:
   the Intake journey owner, with legal-document.reclaim-as-version.
T7. **Pre-existing:** journeys.md still cites two removed playbook rules,
   obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo and
   .r.undo-after-the-send-is-too-late (no check blocks on it). Owner: the playbooks journey writer.

## Reads that look missing
T8. legal-template.archive, .restore and .delete have `reads: []`, but each decides from the template's
   open Word session (legal-template.s.open-in-word) and, for delete, from what was drafted from it. J3 is
   0 as it is; owner: tpl-library-writer.

## Steps that rest on an open question (the story says "recommended")
legal-template.make-a-draft.r.no-longer-available, legal-template-comment.r.an-archived-templates-threads-are-read-only,
legal-template.r.what-undo-takes-back, legal-template.archive.r.an-open-word-session-goes-into-the-draft-first,
legal-template.delete.r.what-a-delete-takes, legal-template-comment.resolve.r.who-may-resolve-and-reopen,
legal-template-comment.delete.r.the-commented-line-stays, legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes,
legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft, legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word,
legal-template.download-filled.r.its-name-and-message, and the chat-thread.remove~legal-template.l.conversation ripple row.
