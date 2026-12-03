---
id: chg.2026-12-03.chat-flows-pm-answers
kind: change
title: Apoorva Ankit's fourteen answers of 3 December settle every one-way door behind the nineteen Awaiting Customer tickets of LB-955
status: open
---

# Apoorva Ankit's fourteen answers of 3 December settle every one-way door behind the nineteen Awaiting Customer tickets of LB-955

## 1. Why
LB-955 (Chat flows) had nineteen sub-issues sitting in Awaiting Customer. Behind them stood fourteen
distinct questions, and every one was `door: one-way`, so not one could take a default and no dev
could start. Apoorva Ankit answered all fourteen on 2026-12-03, one card at a time, each card
carrying the question's own options, its recommendation and the cost of the choice. The answers are
rows of `prd/data/answers.json` dated 2026-12-03, and each question now reads `status: answered`
with a `pm:answers.md` citation of her own answer.

**Five of the nineteen tickets needed nothing from her.** LB-962, LB-966, LB-967, LB-968 and LB-972
carry twenty-two open questions between them, but all twenty-two are `door: two-way` with a default,
so no dev was ever blocked. Their own bodies say "Who starts: Dev". They are misfiled, not waiting.

**Nine of her fourteen took the recommended option. Five did not, and each is written as chosen with
its cost on the rule**, so a reader does not mistake it for an oversight:

- **A chip is taken out when the work leaves the app** — not kept as a footnote. This also reverses
  her own PRD line "what the panel shows is what exports", and the exported memo's audit trail
  therefore stops at the app boundary.
- **A job's email goes out through a mailbox connected for the person**, so mail genuinely leaves
  the building from inside Clavia in v1. Her PRD keeps "Sending email" out of v1; she took real send
  over a clear label, citing her own "v1 needs real send, post and tag, or clear labels".
- **Post reply really posts**, as the person, through their own account. The same reversal, for
  "posting to Slack".
- **Accept all and Reject all take the person's own tracked edits too**, so Reject all deletes what
  the lawyer typed. Her word was "both", chosen on a card that said so.
- **A memo asked for cold asks which playbook, then reviews, then writes** — a third option she gave
  herself after answering "follows the user query"; it was added to the question's options rather
  than bent into the nearest one the book offered.

**One contradiction is closed and one is opened.** Her answer that a clause chip shows "no access"
closes `F-2026-12-02-982180`: it narrows her 2026-12-02 "for citations let it be free around
permissions" to a tooltip that quotes words, and keeps it off a chip that opens a document. Her
Accept all and Reset review answers now disagree inside one menu — Reject all takes the person's
edits, Reset review does not — and that is filed as a finding rather than reconciled, because
reconciling it would mean overriding one of her two answers.

**Answering these fourteen does not make the tickets buildable, and the slices must say so.** Eleven
of the seventeen rules the answers reach still carry open questions. Every one of those eleven is
`door: two-way` with a default, so nothing blocks a dev any longer — but a dev who reads only the
ticket title will not know that the panel's stored shape, which editor opens, and what the platform's
viewer is enough for are all still unsettled. The six panel surfaces in particular are unblocked into
real backend work, not into easy work, because a panel that keeps every decision needs stored state
it does not have today.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload | added | decisions/dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload.md | a panel keeps accept and reject state, applied proposals, a table's columns and filter, and done ticks through a reload, answering q.canvas-what-a-reload-keeps |
| dec.2026-12-03.an-output-lives-and-dies-with-its-conversation | added | decisions/dec.2026-12-03.an-output-lives-and-dies-with-its-conversation.md | an output is open to whoever may open its conversation, lives as long as it, and is erased with it, answering q.chat-turn-where-an-output-is-kept |
| dec.2026-12-03.a-chip-the-reader-may-not-open-shows-no-access | added | decisions/dec.2026-12-03.a-chip-the-reader-may-not-open-shows-no-access.md | a chip shows a reader who may not open the source no access, no words, and opens nothing, answering q.canvas-citation-a-reader-who-may-not-open-the-source |
| dec.2026-12-03.a-chip-is-taken-out-when-the-work-leaves | added | decisions/dec.2026-12-03.a-chip-is-taken-out-when-the-work-leaves.md | a chip is taken out on export, against the recommendation and against the PRD's own export line, answering q.canvas-citation-chips-on-export |
| dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings | added | decisions/dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings.md | a legal admin uploads the deck template in Settings; an upload replaces the one before; a bad file is refused with the reason, answering q.chat-turn-upload-the-deck-template-who-and-where |
| dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook | added | decisions/dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook.md | the playbook's latest published version, named in the output, answering q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list |
| dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews | added | decisions/dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews.md | a memo asked cold asks which playbook, then reviews, then writes: a third option she gave herself, answering q.chat-turn-hand-the-review-state-a-memo-with-no-review |
| dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection | added | decisions/dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection.md | Slack and Gmail through the person's own connection; DocuSign through the organization's, named envelopes only, answering q.chat-thread-gather-my-actionables-whose-connection-reads |
| dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself | added | decisions/dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself.md | an output the person asked for opens; one a job made unasked waits on its card, answering q.chat-turn-draft-an-email-when-a-job-email-opens |
| dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person | added | decisions/dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person.md | a job's email really sends, on the person's press, through a mailbox connected for them, answering q.chat-thread-a-job-email-is-really-sent |
| dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner | added | decisions/dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner.md | one deadline draft per owner, each pressed on its own, answering q.chat-thread-build-a-renewal-calendar-email-to-owners |
| dec.2026-12-03.post-reply-really-posts-once-as-the-person | added | decisions/dec.2026-12-03.post-reply-really-posts-once-as-the-person.md | Post reply really posts, once, as the person, in the thread the ask came from, answering q.chat-thread-gather-my-actionables-post-reply-as-the-person |
| dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too | added | decisions/dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too.md | Accept all and Reject all reach the person's own tracked edits too, against the recommendation, answering q.canvas-accept-all-also-takes-the-persons-own-edits |
| dec.2026-12-03.reset-review-keeps-the-persons-own-edits | added | decisions/dec.2026-12-03.reset-review-keeps-the-persons-own-edits.md | Reset review reopens Clavia's changes and keeps the person's own edits, answering q.canvas-reset-review-wipes-the-persons-edits |
| chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template | changed | part-1-chat/chat-turn/upload-the-deck-template.md | decided: a legal admin uploads it in Settings |
| chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook | changed | part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md | decided: the latest published version, named in the output |
| chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review | changed | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | decided: a memo asked cold asks which playbook first |
| chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection | changed | part-1-chat/chat-thread/gather-my-actionables.md | decided: whose connection reads each place |
| chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | decided: it really posts, once, as the person |
| chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer | changed | part-1-chat/chat-turn/build-a-table.md | decided: what a reload keeps, and where the output lives |
| chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer | changed | part-1-chat/chat-turn/build-a-deck.md | decided: what a reload keeps, and where the output lives |
| chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor | changed | part-1-chat/chat-turn/write-a-document.md | decided: what a reload keeps, and where the output lives |
| chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends | changed | part-1-chat/chat-turn/draft-an-email.md | decided: who sends, when it opens, what a reload keeps, where it lives |
| chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | decided: the review state survives a reload |
| chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | decided: what a reload keeps, and where the sent contract lives |
| chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat | changed | part-1-chat/chat-turn/build-a-calendar.md | decided: what a reload keeps, and where the output lives |
| chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | decided: what a reload keeps, and where the output lives |
| chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action | changed | part-1-chat/chat-turn/build-a-calendar.md | decided: one draft per owner, each pressed by the person |
| canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access | changed | part-1-chat/canvas/open-the-clause-a-chip-cites.md | decided: no access, no words, and a press opens nothing |
| canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves | changed | part-1-chat/canvas/export-a-document.md | decided the other way: the chip is taken out; the id is kept so its citations survive |
| canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole | changed | part-1-chat/canvas/settle-every-change.md | decided: Accept all and Reject all reach the person's edits; Reset review does not |
| chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat | changed | part-1-chat/chat-turn/show-an-output-beside-the-chat.md | decided: what a reload keeps and where the output lives; only the developers' two-way question on which chat shows them is left |
| chg.2026-12-03.chat-flows-pm-answers | added | changes/open/chg.2026-12-03.chat-flows-pm-answers.md | this note |

Added: fourteen decision pages, `dec.2026-12-03.*`, one per one-way door, each naming the question it
answers and the rows it changes.

Changed: fourteen question blocks to `status: answered`; seventeen rules to `status: decided` with
their new decision and her answer as a source; the case rows, screen-text sections and kinds columns
those answers settle; the two rules whose written sentence her answer reverses, whose ids are kept so
their citations survive.

Removed: nothing. Every sentence, id and source is kept.

## 3. New and changed rows in full
```change
id: chg.2026-12-03.chat-flows-pm-answers
why: Apoorva Ankit answered on 2026-12-03 all fourteen one-way doors behind the nineteen Awaiting Customer sub-issues of LB-955
decisions: [dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload, dec.2026-12-03.an-output-lives-and-dies-with-its-conversation, dec.2026-12-03.a-chip-the-reader-may-not-open-shows-no-access, dec.2026-12-03.a-chip-is-taken-out-when-the-work-leaves, dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings, dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook, dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews, dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection, dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself, dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person, dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner, dec.2026-12-03.post-reply-really-posts-once-as-the-person, dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too, dec.2026-12-03.reset-review-keeps-the-persons-own-edits]
added: [dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload, dec.2026-12-03.an-output-lives-and-dies-with-its-conversation, dec.2026-12-03.a-chip-the-reader-may-not-open-shows-no-access, dec.2026-12-03.a-chip-is-taken-out-when-the-work-leaves, dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings, dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook, dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews, dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection, dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself, dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person, dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner, dec.2026-12-03.post-reply-really-posts-once-as-the-person, dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too, dec.2026-12-03.reset-review-keeps-the-persons-own-edits]
changed: [chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template, chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook, chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review, chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection, chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from, chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat, chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action, canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access, canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves, canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole]
removed: []
```

The rows are listed by id on each decision page under `changes:`, and the question blocks name their
own. The fourteen decisions, in the order she answered them:

| decision | question answered | against the recommendation |
|---|---|---|
| dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload | q.canvas-what-a-reload-keeps | no |
| dec.2026-12-03.an-output-lives-and-dies-with-its-conversation | q.chat-turn-where-an-output-is-kept | no |
| dec.2026-12-03.a-chip-the-reader-may-not-open-shows-no-access | q.canvas-citation-a-reader-who-may-not-open-the-source | no |
| dec.2026-12-03.a-chip-is-taken-out-when-the-work-leaves | q.canvas-citation-chips-on-export | yes |
| dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings | q.chat-turn-upload-the-deck-template-who-and-where | no |
| dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook | q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list | no |
| dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews | q.chat-turn-hand-the-review-state-a-memo-with-no-review | yes, a third option |
| dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection | q.chat-thread-gather-my-actionables-whose-connection-reads | no |
| dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself | q.chat-turn-draft-an-email-when-a-job-email-opens | no |
| dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person | q.chat-thread-a-job-email-is-really-sent | yes |
| dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner | q.chat-thread-build-a-renewal-calendar-email-to-owners | no |
| dec.2026-12-03.post-reply-really-posts-once-as-the-person | q.chat-thread-gather-my-actionables-post-reply-as-the-person | no |
| dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too | q.canvas-accept-all-also-takes-the-persons-own-edits | yes |
| dec.2026-12-03.reset-review-keeps-the-persons-own-edits | q.canvas-reset-review-wipes-the-persons-edits | no |
