# fixer-a: fix round 1 of the Templates book run (2026-11-27)

Inputs: `prd-work/review/coverage-templates-1.md` (gaps 1–17 and the close-behind items) and
`prd-work/review/round-templates-1.md` (r1.01, r1.02, r1.03, r1.13, r1.14, r1.15, r1.20).
`check.py prd --changed <every page below>`: 0 blocking.

Pages changed: part-3-templates/legal-template/{describe,rework-with-chat,edit-with-chat,upload,extract}.md,
conventions/template-drafting.md, part-3-templates/kinds-template-{case,card}.md,
part-1-chat/chat-thread/{00-about,ask,template-thread}.md, part-1-chat/chat-turn/{00-about,draw-a-reply,press-a-suggestion}.md,
part-1-chat/canvas/open-template.md, part-1-chat/kinds-chat-job.md, screens/part-1-chat.md.

## For fixer-b

1. **r1.03, one id one meaning.** `chat-thread.ask.r.one-typed-message-at-a-time` has its old meaning back
   (a chat of the store refuses a second typed message and says so; status unknown). The template chats'
   behaviour (words stay in the box, send off) now has its own id,
   `chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box`, example
   `chat-thread.ask.x.a-template-chat-keeps-a-typed-message-in-the-box`. On your pages:
   - `prd/proofs.md` proof.refuses-a-second-typed-message-while-a-reply-runs is right again as it stands
     (Ana, a chat-store conversation). A proof of the template chat's send-off behaviour, if you write one,
     cites the new id.
   - `part-3-templates/legal-template/fill-with-clavia.md`, rule
     legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files: `uses:` names the old id for
     the send-off-while-working meaning; it should name `chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box`.
   - `decisions/dec.2026-11-26.part-b-lives-in-two-parts.md` line 30 ("One typed message at a time
     (chat-thread.ask.r.one-typed-message-at-a-time)") means the template behaviour: name the new id.
   - The change note: see "For the change note" below.
2. **Gap 8, Extract rename (rule kept).** legal-template.extract.r.renaming-a-file-changes-nothing stays: the
   request says "Renaming a file here changes nothing (names come from the contracts)", so the dialog has a
   Rename that changes only the list. `screens/part-3-templates.md`: add
   `screen.extract-contracts-dialog.file-rename` (calls nothing stored; rule
   legal-template.extract.r.renaming-a-file-changes-nothing) and take "a file is not renamed here" out of
   `screen.extract-contracts-dialog.file-remove`.
3. **Gap 6, an Editor's reply ending is now a question.** New rule
   `legal-template.edit-with-chat.r.the-ending-of-an-editors-reply` (conflict) and two-way
   `q.legal-template-the-ending-of-an-editors-reply` (B10.2 "Suggested for <owner> to review." against B4.2
   "…and the owner or a Legal Admin can publish it."). conv.template-drafting.r.the-reply-ends-with-the-next-step
   no longer holds the Editor clause; legal-template.edit-with-chat.t.suggested-for-the-owner is `match: no`.
   On your pages: `feature-template-edit-with-chat.md` feat.template-edit-with-chat.scope.into-the-draft says
   "An Editor's asks land as suggested changes, ending Suggested for <owner> to review" — name the question;
   `journeys.md` line ~480 (Nora via Clavia, "the reply ends Suggest…") — name the question, or say it follows its
   recommended answer (a B10.3-shaped reply ends "Suggested for <owner> to review.").
4. **Gap 4, case 16.** The request's worked example is now Describe making a new German MSA:
   `legal-template.describe.x.an-msa-for-germany`. `legal-template.rework-with-chat.x.an-msa-for-germany` is
   the Change this one path in the UK MSA's chat, with no Base it on card. Any proof or journey that follows
   the old rework example (Base it on asked after Change this one) should follow one of these two.
   New two-way `q.legal-template-basis-card-for-another-jurisdiction` (case 16's Base it on, three MSAs,
   against B7.3's Basis, at most two).
5. **Gap 1, Describe's reply has one shape:** B7.8's first line, then B2.9's What I used / Decided / Left out /
   Please check, then the ending. legal-template.describe.t.drafted now shows the lists. A proof of Describe's
   reply checks the four lists too. legal-template.describe.x.a-mutual-nda-from-the-create-page now asks
   Stance (gap 7) and ends with the four lists.
6. **Gap 16, the grouping card's M** is now `q.legal-template-grouping-card-file-count` (two-way; recommended
   7, every file added). conv.template-drafting.x.the-grouping-card no longer asserts 7. A proof that expects
   "from these 7 files" waits on it.
7. **Gap 17, the wrong-file full stop.** Describe's message keeps B7.7's full stop ("Only PDF, DOC or DOCX
   files can be added."); Upload's keeps B8.1/B11.2's (none). The difference is added to
   q.legal-template-card-words-differ (its recommended option: B11's exact words, so no full stop).
   legal-template.describe.t.wrong-file-type is `match: no`.
8. **Gap 14.** q.legal-template-card-words-differ now also blocks legal-template.edit-with-chat.r.ask-remove-a-field,
   .t.what-should-stand, .r.ask-undo, .t.whose-words (now "Their words (Recommended) · The version before my
   change"), legal-template.describe.r.only-pdf-doc-docx and .t.wrong-file-type.
9. **r1.01.** New `chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people` (unknown)
   and one-way `q.chat-thread-one-chat-several-templates-share-lists` (main). On your page `share.md`,
   legal-template.share.r.a-share-changes-only-the-list ("kept as its conversation's chat share") should name
   that rule or question for a chat that is the conversation of several templates.
10. **r1.02.** New conflict row `chat-thread.conflict.who-reads-a-templates-conversation` (chat-thread/00-about.md
    §13) and one-way `q.chat-thread-who-may-read-a-templates-conversation` (main; recommended: on a template's
    conversation the owner, Legal Admins and the share list read it, as B1.1 says; every other chat keeps the
    starter-only rule). It also covers who shares a template's chat, so r1.17 (share.md, chat Admin sharing)
    can name it.
11. **r1.15.** New `chat-thread.r.a-template-draft-ask-sent-in-a-chat` (unknown) and two-way
    `q.chat-thread-a-template-draft-ask-in-a-chat` (main; recommended: Use Template opens beside the chat for a
    Published template, the precedent attached to Fill with Clavia, nothing drafted before Create Draft).
    `make-a-draft.md` (yours) may name it under its starts.
12. **Gap 3.** chat-turn.f.artifact, the turn page's lead and screen.bot-turn.artifact-card now say a template
    flow's reply carries one card for each template made. If `screens/part-3-templates.md` repeats "at most one
    card per reply" anywhere, make it match.
13. **Gap 15.** chat-turn.press-a-suggestion `who_may` now includes actor.requester, with the rule
    chat-turn.press-a-suggestion.r.in-a-templates-conversation-whoever-may-send-may-press.
14. Build: generated blocks (for example the reach tables in chat-turn/00-about.md and the screens index rows)
    carry the new ids only after `build.py prd`. I did not run it, to avoid racing your writes.

## For the change note

Added:
- legal-template.describe.r.the-basis-card-for-another-jurisdiction (rule, conflict) · legal-template.describe.x.an-msa-for-germany (example) · q.legal-template-basis-card-for-another-jurisdiction (two-way, edge)
- legal-template.rework-with-chat.r.case-precedent-plus-changes (rule) · legal-template.rework-with-chat.x.a-consultancy-version-in-the-services-agreements-conversation (example)
- legal-template.edit-with-chat.r.the-ending-of-an-editors-reply (rule, conflict) · q.legal-template-the-ending-of-an-editors-reply (two-way, edge)
- conv.template-drafting.r.what-the-grouping-cards-file-count-counts (rule, unknown) · q.legal-template-grouping-card-file-count (two-way, edge)
- chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box (rule; takes the template meaning that was given to chat-thread.ask.r.one-typed-message-at-a-time) · chat-thread.ask.x.a-template-chat-keeps-a-typed-message-in-the-box (example, was the Grace example under the old id)
- chat-thread.r.a-template-draft-ask-sent-in-a-chat (rule, unknown) · chat-thread.x.template-plus-precedent-is-sent (example) · q.chat-thread-a-template-draft-ask-in-a-chat (two-way, main)
- chat-thread.conflict.who-reads-a-templates-conversation (conflict row) · q.chat-thread-who-may-read-a-templates-conversation (one-way, main)
- chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people (rule, unknown) · chat-thread.template-thread.x.matt-is-on-the-msa-only (example) · q.chat-thread-one-chat-several-templates-share-lists (one-way, main)
- chat-turn.press-a-suggestion.r.in-a-templates-conversation-whoever-may-send-may-press (rule) · chat-turn.press-a-suggestion.x.matt-presses-a-suggestion-in-the-templates-conversation (example)

Renamed or restored:
- chat-thread.ask.r.one-typed-message-at-a-time: its original meaning restored (the chat store refuses a second typed message). The row in the change note that says it was "changed ... decided for template chats" should now say it is unchanged from main, and the template behaviour is the added rule above.
- chat-thread.ask.r.the-chat-store-refuses-a-second-message -> chat-thread.ask.r.one-typed-message-at-a-time (old_ids on ask.md); its "added" row in the change note goes.
- chat-thread.ask.x.the-chat-store-refuses-a-second-message -> chat-thread.ask.x.one-typed-message-at-a-time (old_ids on ask.md); its "added" row goes.

Changed (text, status or questions): legal-template.describe.r.case-known-type-we-dont-have, .r.case-precedent-plus-changes,
.r.a-type-we-keep-for-a-new-jurisdiction, .r.no-basis-means-market-standard-and-stance (examples),
.r.the-reply-says-what-it-was-based-on, .r.only-pdf-doc-docx, .x.a-mutual-nda-from-the-create-page, .t.drafted,
.t.wrong-file-type, .k.input-while-busy; legal-template.rework-with-chat.r.case-another-jurisdiction,
.r.ask-add-a-clause, .x.an-msa-for-germany; legal-template.edit-with-chat.r.an-editors-ask-lands-as-suggestions,
.r.ask-remove-a-field, .r.ask-undo, .x.matt-asks-to-shorten-the-indemnity, .t.what-should-stand, .t.whose-words,
.t.suggested-for-the-owner, .k.input-while-busy; legal-template.upload.k.input-while-busy,
legal-template.extract.k.input-while-busy; conv.template-drafting.r.never-reads-what-the-person-cannot-open,
.r.never-names-a-template-it-did-not-make, .r.the-plan-labels, .r.the-reply-after-drafting,
.r.the-reply-ends-with-the-next-step, .x.the-reply-ending-for-an-editor, .x.the-grouping-card;
kind.template-case.precedent-plus-changes, kind.template-card.positions, q.legal-template-card-words-differ;
chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts, chat-turn.f.artifact,
chat-turn.r.question-card-typed-skip-skips-only-skippable, q.chat-turn-every-reply-offers-follow-ups,
chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions; screen.bot-turn.artifact-card,
screen.composer.send; chat-thread.template-thread~chat-turn.s.running.

## Doubts for the coordinator (not fixed)

- B7.6 names "An MSA for Germany" as "MSA" (cut at "for"), while B2.9's reply reads "Drafted MSA (Germany)".
  legal-template.describe.x.an-msa-for-germany does not name the new template, so it asserts neither.
  Worth a question on the naming rule.
- chat-turn.f.artifact is a stored json field that today holds one card. One card per template made means it
  holds a list in a template flow. How a turn stores several cards may be a stored-shape door for engineering.

## For the change note, round 2

Added:
- legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked (rule, unknown, edge) · legal-template.extract.x.a-picked-contract-is-deleted (example) · q.legal-template-extract-picked-contract-deleted (two-way, edge) — T1
- conv.template-drafting.r.when-no-question-is-needed (rule, unknown, edge) · conv.template-drafting.x.two-questions-none-needed (example) · q.legal-template-count-line-when-none-is-needed (two-way, edge) — T4

Changed:
- legal-template.edit-with-chat.r.ask-rename-the-template: decided -> conflict, questions [q.legal-template-when-a-new-name-is-checked] (r1.08); legal-template.edit-with-chat.t.name-taken: match no, waits on the same question
- legal-template.extract.k.deleted-link: now names legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked
- legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay: text names the B1.5 reason and the no-conversation and deleted-conversation cases (T2; settled by B1.5, no question)
- conv.template-drafting.r.says-how-many-questions-first: text names the new rule for when none is needed
- legal-template.describe.t.filed-under-other: names q.legal-template-settings-words-before-settings (fixer-b's r1.19 request; add it to that question's `blocks:` if you want the row blocked)

Doubt for the coordinator: B3.4 marks Stance "Needed", while B7.4 rule 3 says only direction or role questions must be answered. The journey that has Stance, Governing law and Confidentiality all skippable follows B7.4. Not opened as a question here.
