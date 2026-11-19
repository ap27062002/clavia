---
who: Saumya Pandey (engineering)
date: 2026-11-19
kind: research
part: part-1-chat
source: a Clavia Chat prototype shared as a claude.ai artifact (KRe1ekwzUAKMSsfFiedU18), read on 2026-11-19
---

# What the shared Chat prototype does with citations

This is not a PM source. Saumya Pandey is in engineering, so nothing here decides a rule. Each
behaviour below went into the book as the recommended option of a question for the PM, on
`canvas.r.every-claim-names-the-clause-it-rests-on` (prd/part-1-chat/canvas/00-about.md).

The prototype is not in this repo, and its version is not the 0.2.92 the Chat PRD names, so the
book cannot quote it as `proto:`. What is below was read from its code and written in words.

## Her words, as given

1. "we should split ask for each different kind of requirement people will have for example we can
   learn from thaat artifact, but we can be more effeicient with deciding to split the ask and
   types of it"
2. "did the product person mentioned about citations features in the chat and their capabilities
   in prd?" and "did we answer about the behaviour and different feature the cititation should
   work?"
3. "In the artefact that we had shared, can you see all the expected behaviours around citation? I
   believe there was something around when you click on citation: a pop-up opens up showing the
   exact playbook that was applied"
4. "yes so let's include this in prd and make sure we handle this in prd, all this small features
   and experience and how should they work exactly"

## What a chip shows

- The label is "§" and the clause number, or "Title", or the clause heading when the clause has no
  number, or "Preamble".
- Hovering shows the browser's own tooltip with what the change does. There is no other preview.

## What a click does

| where the chip is | what a click does |
|---|---|
| a redline reply, a memo, an issues table | opens that document in the editor, scrolls to the tracked change, marks it, and scrolls its change card into view |
| a summary | opens the source contract and flashes the section |
| a comparison reply | opens the other side's change on our version |
| a renewal calendar reply (label: the contract's short name) | picks that contract's date in the calendar; the date's detail has Open contract |
| an actionables reply (label: source and first name, "Slack · Grace") | picks that item in the inbox |
| a chip for a document that is not the one open | the editor switches to that document |
| a chip whose target is missing | nothing is drawn |

## The change card and "View playbook clause"

- It is not a pop-up. A click on a chip shows the change card in the column beside the document.
- The card has a "View playbook clause" button. Pressed, it opens inside the card. It shows
  "Playbook position" with the standard wording, and "Fallback" when the playbook has one, with a
  Use fallback / Use preferred switch. The button then reads "Hide playbook clause".
- Accept and Reject sit at the foot of the card. An accepted or rejected card folds to one line
  with Undo.
- A change asked for in the chat shows "Requested in chat" where the button would be.

## In the chat

- "Why change 3?" answers with the change, its reason and the playbook position, and says when a
  fallback exists.
- Asking for a fallback shows the fallback wording and a button to swap it in. With no fallback it
  says the position is firm.

## Not in the prototype

Chips on export (Word, PDF, slides, email), a shared chat whose viewer may not open the document, a
clause edited or deleted after it was cited, quotes matching word for word, and what a "Not found"
position cites.

## Where it differs from the request page

`prototype/README.md` describes "View playbook clause" on a request's review page differently: it
opens a sheet with the three positions, the redline that gets each one, and a one-click Apply. The
book has that page as screen.request-doc-playbook. Whether chat and the request page share one
editor is a question for the PM.

## Every small behaviour, job by job

Read on 2026-11-19 from the same prototype, for the nine chat jobs with action pages, the panels they
open and the reply. Each behaviour is marked against the book: **covered** (the book says the same, and
names the id), **differs** (the book says something else: a conflict row and its question, or a rule the PM
already ruled on), or **missing** (the book says nothing: one question for the PM, with the prototype's way
as the recommended option unless the PRD says otherwise). Tiny items that are one decision share one
question. Nothing here is a source, so no rule or screen row was written from it.

**Left out on purpose.** The two template jobs, the template pickers, the + menu stubs, the clause chips
(done above), sample data (counts, names, contracts), and what only a prototype does: fixed waits between
steps, scripts loaded from the web, the "Downloads aren't available in this view" messages of the page it
ran in, the word patterns that pick a job, and the "This prototype runs one flow" fallback.

**Rulings the PM already made are not asked again.** A pressed suggestion acts on its own output (her
first issue, chat-turn.r.a-suggestion-carries-the-thing-it-is-about); the change column of a memo or a summary
(her fourth issue, canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes); asking which
playbook even when one runs (her sixth issue, answered the other way); and Track changes starting on only
in redlines and comparisons, which is recorded in the request file but was never saved on a card, so its
question carries it as `seen:` and recommends it.

| job | behaviour | book status | book id or question id |
|---|---|---|---|
| redline | a file sent with no playbook is asked which one, with one press to pick it | covered | chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about |
| redline | the chosen playbook shows as a chip in the composer (name, version, positions, a cross) and on the sent file chip | missing | q.chat-thread-redline-against-a-playbook-the-playbook-chip |
| redline | a review asked for with no contract gets a reply asking for it | missing | q.chat-thread-redline-against-a-playbook-no-contract-sent |
| redline | the reply opens with what it is doing, then four steps with counts | covered | chat-turn.r.every-reply-has-the-same-five-parts; chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk |
| redline | the count line: need changes, already match | covered | chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk |
| redline | the count line also names what was not found; with nothing off it says so and the editor does not open by itself | missing | q.chat-thread-redline-against-a-playbook-what-the-count-says |
| redline | fixes grouped high, medium, low, each with a chip | covered | chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk |
| redline | the card, the name "(Clavia redline).docx" and the note under the title | covered | chat-thread.redline-against-a-playbook.r.a-redline-opens-named-after-its-source |
| redline | six follow-ups after the review | covered | chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs |
| redline | a missing clause the playbook has words for is added as a tracked change; the rest are Not found | missing | q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in |
| redline | Context lists every position with its state | covered | chat-thread.redline-against-a-playbook.r.the-editor-says-what-every-playbook-position-did |
| redline | the matching state is labelled On position, not Matches | differs | chat-thread.conflict.a-matching-position-is-called-on-position; q.chat-thread-a-position-that-matches-is-called-matches |
| redline | asking what is still open lists the open changes, or says nothing is open | missing | q.chat-thread-redline-against-a-playbook-asking-what-is-still-open |
| redline | "why change 3" and asking for the fallback in the chat | missing | q.chat-thread-redline-against-a-playbook-asking-what-is-still-open |
| redline | a clause asked for in the chat lands as the next numbered change | covered | chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change |
| redline | the chat edits it takes: strike a clause (Intentionally omitted.), change quoted words, and the refusals | missing | q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes |
| panel | the chat's editor and the request page's editor: View playbook clause, the toolbar, the colour of people's marks | missing | q.canvas-the-chat-editor-is-the-request-pages-editor |
| panel | the formatting toolbar (Undo, Redo, Bold … Align right) | missing | q.canvas-the-chat-editor-is-the-request-pages-editor |
| panel | each change is a tracked change with a card: playbook position, fallback, Reject, Accept | covered | canvas.r.every-redline-change-is-tracked-and-has-a-card |
| panel | a rejected card folds too; the line says Accepted, Accepted with fallback or Rejected; an open card shows words either side | missing | q.canvas-a-rejected-change-folds-too |
| panel | after a decision the next open change is picked; a press on a change in the page picks it; a message when all are decided | missing | q.canvas-after-a-decision-the-next-change-is-picked |
| panel | Undo on a folded card opens the change again | covered | canvas.r.every-redline-change-is-tracked-and-has-a-card; canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone |
| panel | Show changes starts off (but on for a document opened to edit); each document keeps its own setting | missing | q.canvas-show-changes-starts-off |
| panel | Track changes starts on in every document | missing | q.canvas-track-changes-starts-on-for-which-documents |
| panel | the person's own edits in a second colour, exported as their revisions | covered | canvas.r.the-persons-own-edits-are-a-second-author |
| panel | typing: Enter does nothing, a paste is one line, Clavia's changes cannot be typed into | missing | q.canvas-what-typing-can-do-in-the-page |
| panel | the More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review | covered | canvas.r.the-review-can-be-taken-whole-or-undone-whole |
| panel | Accept all and Reject all also take or drop the person's own edits, and count what they decided | missing | q.canvas-accept-all-also-takes-the-persons-own-edits |
| panel | what Copy clean draft and Copy issues summary hold; Show all markup; the copy-blocked message | missing | q.canvas-what-the-copy-items-hold |
| panel | Reset review also wipes the person's own typed edits | missing | q.canvas-reset-review-wipes-the-persons-edits |
| panel | Context for an edited document, a summary, a memo and a comparison | missing | q.canvas-what-context-shows-for-each-kind |
| panel | the empty change column says "No changes. The document matches the playbook." on any document | differs | canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes (the PM's fourth issue; she ruled, so no new question) |
| panel | words that already have a change take no other until it is decided | missing | q.canvas-words-that-already-have-a-change-take-no-other |
| panel | Export: Word tracked or clean, PDF, Tag to a request | covered | canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request |
| panel | Word export carries real revisions by Clavia and by the person | covered | canvas.r.what-the-panel-shows-is-what-leaves; canvas.r.the-persons-own-edits-are-a-second-author |
| panel | the Export dialog: title by kind, button labels, Preparing…, closing keys, saved and failed messages | missing | q.canvas-the-export-dialog-keys-and-states |
| panel | a clean export takes the open changes as proposed | differs | canvas.conflict.a-clean-copy-holds-wording-nobody-accepted; q.canvas-a-clean-export-takes-open-changes-as-proposed |
| panel | each kind of document's name, its note under the title, and its saved file's name; the PDF foot | missing | q.canvas-each-kind-of-document-is-named-for-what-it-is |
| panel | asking in the chat to export answers with a press per format | missing | q.canvas-asking-in-the-chat-to-export |
| panel | the tag stays on the page and the pane says it is not sent to Intake | differs | canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake; q.canvas-a-redline-tag-writes-to-intake |
| panel | a tag row shows only the key and title; likely matches first, marked Suggested | missing | q.canvas-a-tag-row-tells-two-requests-apart |
| panel | the Tag button shows the request once tagged; tagging from the chat and its replies; a new chat clears it | missing | q.canvas-a-tagged-redline-shows-its-request |
| panel | the chat narrows to 38%, 360 to 520 px; Expand hides the chat; Close gives it back | covered | canvas.r.the-chat-narrows-and-the-panel-takes-the-rest |
| panel | the rail folds while a panel is open; Expand's label swaps; another output keeps full width | missing | q.canvas-the-rail-and-full-width-as-outputs-open |
| panel | below 960 px the rail hides and the panel is a full-screen sheet with the cards under the page | covered | canvas.r.below-960-pixels-the-panel-takes-the-screen |
| panel | below 960 px the change column takes 44% of the height and Expand is hidden | missing | q.canvas-a-narrow-window-stacks-the-change-column |
| panel | Escape closes menus and the Export dialog, never the panel | covered | canvas.r.escape-answers-nothing (the panel); q.canvas-the-export-dialog-keys-and-states (the dialog) |
| panel | one conversation holds several documents; each card reopens its own | covered | chat-thread.r.one-conversation-holds-many-things-and-each-card-reopens-its-own |
| panel | a reload keeps nothing: decisions, columns and done ticks are lost | missing | q.canvas-what-a-reload-keeps |
| panel | a short message at the bottom, one at a time, about 2.6 seconds | missing | q.canvas-a-toast-says-what-a-press-did |
| panel | a memo reshape or a table's column change has no Undo, and a memo reshape drops the person's edits | differs | canvas.conflict.a-reshaped-output-cannot-be-undone; q.canvas-a-reshaped-output-can-be-undone |
| panel | the deck: thumbnails, back and next, "1 / n", arrow keys that wrap, Download .pptx | missing | q.canvas-the-deck-pages-and-keys |
| panel | the email panel: To, Cc empty, Subject, body, attach reminder, Send email also copies, Copy | missing | q.canvas-the-email-panel-fields-and-copy |
| panel | who really sends an email | covered | q.chat-thread-a-job-email-is-really-sent (already asked) |
| panel | what each job's email holds; an unknown person gets an empty To and "Hi there," | missing | q.canvas-what-an-email-a-job-drafts-holds |
| panel | the pack's email says nothing of when it was built | differs | canvas.conflict.the-email-says-nothing-of-when-it-was-built; q.canvas-a-job-email-says-when-it-was-built |
| panel | the calendar's .ics ignores the filter while Excel and CSV follow it | differs | canvas.conflict.the-calendar-feed-ignores-the-filter; q.canvas-the-calendar-feed-follows-the-filter |
| reply | the step list starts open, each row waits, spins, ticks with a count; total time; folds when done; a press opens it | missing | q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done |
| reply | a reply opens with one line on what it is doing | covered | chat-turn.r.every-reply-has-the-same-five-parts |
| reply | suggestions are buttons; a press sends the words as the person's message | covered | chat-turn.r.every-reply-has-the-same-five-parts |
| reply | a pressed suggestion carries no target and acts on whatever is open | differs | chat-turn.r.a-suggestion-carries-the-thing-it-is-about (the PM's first issue; she ruled, so no new question) |
| reply | a reply with no result shows no suggestions | differs | chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions; q.chat-turn-every-reply-offers-follow-ups |
| reply | an output card: icon, title, type and formats, Open | covered | chat-turn.r.every-reply-has-the-same-five-parts |
| reply | the card opens and closes its output, Enter does too, its label reads Close while open, hidden in a grid | missing | q.chat-turn-an-output-card-opens-and-closes-its-output |
| reply | the composer's hint changes after each job | missing | q.chat-turn-the-box-says-what-to-ask-next |
| reply | the conversation scrolls to the newest message | missing | q.chat-turn-the-conversation-scrolls-to-the-newest |
| reply | a typed instruction acts on the open output, or the newest one it names | missing | q.chat-turn-a-typed-instruction-acts-on-which-output |
| reply | Send works at any time, even while a job runs | differs | chat-thread.conflict.a-second-message-is-taken-while-a-job-runs; q.chat-thread-a-second-message-while-a-job-runs |
| reply | each job renames the conversation and adds a History entry | differs | chat-thread.conflict.a-job-renames-the-conversation; q.chat-thread-a-job-names-the-conversation-after-its-output |
| pack | the pill stages the contract and playbook; the review runs, then the pack | covered | chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline |
| pack | four things from the review as it stands; the memo opens in the editor; three wait on cards | covered | chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline |
| pack | with no review yet: "There's nothing to build a pack from yet. Run a review or comparison first." | missing | q.chat-thread-build-a-deal-review-pack-nothing-to-build-from |
| pack | a pack, deck or table can be built from a comparison, with its own counts | missing | q.chat-thread-build-a-deal-review-pack-from-a-comparison |
| pack | all four read one review state; the table says "status as of" | covered | chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state; canvas.r.a-derived-thing-says-when-it-was-built |
| pack | the pack is a snapshot and does not change when the redline moves | covered | chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves |
| pack | the deck's slides in order: title, where we stand with counts, high risk, medium and low, next | covered | chat-thread.build-a-deal-review-pack.r.the-packs-deck-is-five-slides-in-a-fixed-order |
| pack | the medium and low slide is left out when there is nothing for it, so a deck can be four slides | differs | chat-thread.conflict.the-deck-drops-a-slide; q.chat-thread-build-a-deal-review-pack-always-five-slides |
| pack | how many items each slide holds, the last slide's items, the slide foot | missing | q.chat-thread-build-a-deal-review-pack-what-each-slide-holds |
| pack | the email: high-risk points in plain words, the rest in the margin, attach the redline from Export | covered | chat-thread.build-a-deal-review-pack.r.the-packs-email-says-the-high-risk-points-plainly |
| pack | the memo's sections (Bottom line … Next steps) | missing | q.chat-thread-write-a-memo-on-a-document-the-default-layout |
| memo | the pill stages the contract and a format file | covered | chat-thread.write-a-memo-on-a-document.r.a-memo-follows-the-format-it-was-given |
| memo | the memo follows the format file's headings and banner, or a default layout | covered | chat-thread.write-a-memo-on-a-document.r.a-memo-follows-the-format-it-was-given |
| memo | the default layout's sections and its issues table | missing | q.chat-thread-write-a-memo-on-a-document-the-default-layout |
| memo | a format file is known by its name; another format gives its first five headings | missing | q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known |
| memo | a format file sent later reshapes the newest memo, or writes one, or says there is no review | missing | q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later |
| memo | the memo opens in the editor with a redline card beside it | covered | chat-turn.r.a-memo-or-an-issues-list-carries-its-redline |
| memo | the reply counts issues and high risk; four follow-ups | missing | q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups |
| memo | reshaping in the chat: shorter, longer, table, bullets, house format, plain, another reader | missing | q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat |
| memo | a reshape drops the person's tracked edits, with a note | differs | canvas.conflict.a-reshaped-output-cannot-be-undone; q.canvas-a-reshaped-output-can-be-undone |
| memo | the memo checks a playbook without asking which | missing | q.chat-thread-which-playbook-a-summary-memo-or-list-uses |
| memo | the change column says the memo matches the playbook | differs | canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes (the PM's fourth issue; she ruled) |
| issues list | the pill and prompt | covered | chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent |
| issues list | a table of #, Clause, Issue, Severity, Playbook position, Proposed wording, Status | covered | chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent |
| issues list | a redline card beside it | covered | chat-turn.r.a-memo-or-an-issues-list-carries-its-redline |
| issues list | the reply counts issues and high risk | missing | q.chat-thread-pull-an-issues-list-the-reply-counts |
| issues list | follow-ups: owner and due columns, high risk only, email, export | covered | chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent |
| issues list | a chat change shows a dash for severity and Requested in chat; a deletion shows (delete) | missing | q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change |
| issues list | the title says when it was built | covered | canvas.r.a-derived-thing-says-when-it-was-built |
| issues list | the title names the playbook and version it was checked against | missing | q.chat-thread-pull-an-issues-list-the-reply-counts |
| issues list | owners and due dates are filled in by risk | missing | q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from |
| issues list | the filter keeps rows and clearing it brings them back | covered | chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent |
| issues list | sort by severity, take columns off, the filter note in the title | missing | q.chat-thread-pull-an-issues-list-sort-and-drop-columns |
| issues list | exports follow the current view | covered | canvas.r.what-the-panel-shows-is-what-leaves |
| issues list | what each export format holds | missing | q.chat-thread-pull-an-issues-list-what-each-export-holds |
| issues list | the list is checked against a playbook without asking which | missing | q.chat-thread-which-playbook-a-summary-memo-or-list-uses |
| issues list | emailing the list: who sends | covered | q.chat-thread-a-job-email-is-really-sent (already asked) |
| edit | opens as uploaded, nothing changed | covered | chat-thread.edit-a-document.r.a-document-opened-to-edit-is-untouched |
| edit | the change column opens itself when proposals are made | covered | chat-thread.edit-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting |
| edit | the change column is on from the moment it opens, before any proposal | missing | q.canvas-show-changes-starts-off |
| edit | the rest of the first message is run, or four follow-ups are offered | missing | q.chat-thread-edit-a-document-what-the-first-reply-offers |
| edit | the name "(edited).docx" and the note under the title | missing | q.canvas-each-kind-of-document-is-named-for-what-it-is |
| edit | one message is split into proposals of three kinds | covered | chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds |
| edit | a part it cannot follow gets a reason; a comment with no words gets a default | missing | q.chat-thread-edit-a-document-a-part-it-cannot-follow |
| edit | a new section's words come from ready clauses or a general sentence; it goes last, numbered next | missing | q.chat-thread-edit-a-document-where-a-new-sections-words-come-from |
| edit | proposals change nothing until applied; the bar; Apply and Skip | covered | chat-thread.edit-a-document.r.a-proposal-changes-nothing-until-it-is-applied |
| edit | a card of proposals in the reply, with its counts and buttons; Apply all only with two or more | missing | q.chat-thread-edit-a-document-the-proposals-card-in-the-chat |
| edit | applied revisions become tracked changes; comments go in the margin | covered | chat-thread.edit-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note |
| edit | applying in words: apply all, next, apply or skip a number | missing | q.chat-thread-edit-a-document-applying-by-words |
| edit | comments: Delete, Resolve, Reopen, the mark in the page, the margin's order | missing | q.chat-thread-edit-a-document-the-comments-in-the-margin |
| edit | a proposal on words that already have a change is refused | missing | q.canvas-words-that-already-have-a-change-take-no-other |
| edit | "Align the whole NDA with our playbook" uses a playbook without asking which | missing | q.chat-thread-which-playbook-a-summary-memo-or-list-uses |
| summary | from an upload or a Repository contract | covered | chat-thread.summarise-a-contract.r.a-contract-summary-has-one-shape |
| summary | the header block, overview, key terms, dates, obligations, points that differ | covered | chat-thread.summarise-a-contract.r.a-contract-summary-has-one-shape |
| summary | what each section holds: the key-terms table, the date lines, up to five points, empty sections hidden | missing | q.chat-thread-summarise-a-contract-what-each-section-holds |
| summary | two cards, the summary and its source | covered | chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source |
| summary | follow-ups: three questions and an email | missing | q.chat-thread-summarise-a-contract-the-follow-ups |
| summary | a question is answered from the clauses, with a chip and Add to summary | covered | chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses |
| summary | a question the contract does not answer | missing | q.chat-thread-summarise-a-contract-a-question-the-contract-does-not-answer |
| summary | Add to summary: once, under Questions answered; nothing asked yet | missing | q.chat-thread-summarise-a-contract-adding-an-answer |
| summary | a shorter summary and the full one back | missing | q.chat-thread-summarise-a-contract-a-shorter-summary |
| summary | the name "- contract summary.docx" | missing | q.canvas-each-kind-of-document-is-named-for-what-it-is |
| summary | compares with a playbook without asking which | missing | q.chat-thread-which-playbook-a-summary-memo-or-list-uses |
| summary | the change column says the summary matches the playbook | differs | canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes (the PM's fourth issue; she ruled) |
| summary | emailing the summary: who sends | covered | q.chat-thread-a-job-email-is-really-sent (already asked) |
| compare | their edits as tracked changes on our version, in their name | covered | chat-thread.compare-two-versions.r.a-comparison-puts-their-edits-on-our-version |
| compare | Accept takes their wording, Reject keeps ours, and the reply says so | covered | chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording |
| compare | the reply names the clauses they touched, as chips | covered | chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed |
| compare | one clause can hold several of their edits, each its own change | differs | chat-thread.conflict.a-clause-holds-several-of-their-edits; q.chat-thread-compare-two-versions-one-change-per-clause-or-several |
| compare | how clauses are matched and their name is found | missing | q.chat-thread-compare-two-versions-how-the-two-are-matched |
| compare | with a playbook chosen, edits that break it are marked; follow-ups to reject them or accept the rest | missing | q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook |
| compare | two identical versions | missing | q.chat-thread-compare-two-versions-two-identical-versions |
| compare | "Review v2 against the NDA playbook" runs the review on their version and shows Not found | covered | chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it |
| compare | the name "(compared with v1).docx" and its note | missing | q.canvas-each-kind-of-document-is-named-for-what-it-is |
| compare | Context lists each changed clause and its edits | missing | q.canvas-what-context-shows-for-each-kind |
| calendar | from all Repository contracts the person may open, or a bundle | covered | chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see |
| calendar | three to twenty files dropped at once make a bundle; past twenty are dropped | missing | q.chat-thread-build-a-renewal-calendar-a-bundle-of-files |
| calendar | a renewal with no period stated is taken as 12 months | missing | q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated |
| calendar | which dates a contract gives: Start talks, and the next notice after a missed one | missing | q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives |
| calendar | a contract it could not read is listed at the foot to check by hand | missing | q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read |
| calendar | none of the contracts gives a date | covered | q.chat-thread-build-a-renewal-calendar-no-dates (already asked) |
| calendar | the reply: auto-renew count, 30 days, the first three, missed windows | covered | chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite |
| calendar | five follow-ups | missing | q.chat-thread-build-a-renewal-calendar-the-follow-ups |
| calendar | four tiles, month grid with legend, detail with the clause, upcoming list | covered | chat-thread.build-a-renewal-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date |
| calendar | what the tiles count, and that they ignore the filter | missing | q.chat-thread-build-a-renewal-calendar-what-the-tiles-count |
| calendar | what it opens on; back, next and Today; "as of" | missing | q.chat-thread-build-a-renewal-calendar-what-it-opens-on |
| calendar | the grid's busy days and the list's columns and words | missing | q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list |
| calendar | Draft non-renewal or extension notice, and its refusals | missing | q.chat-thread-build-a-renewal-calendar-drafting-a-notice |
| calendar | Add to calendar saves a file of one contract's dates | missing | q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file |
| calendar | Open contract opens it at the clause | covered | chat-thread.build-a-renewal-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date |
| calendar | a filter asked in the chat filters the grid, with Show all | covered | chat-thread.build-a-renewal-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar |
| calendar | what the filter words mean, the eight-date list, no match | missing | q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means |
| calendar | asking about one contract, missed windows, an overview | missing | q.chat-thread-build-a-renewal-calendar-asking-about-one-contract |
| calendar | exports .ics, Excel and CSV | covered | chat-thread.build-a-renewal-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners |
| calendar | the .ics reminder 14 days before, and the sheet's columns | missing | q.chat-thread-build-a-renewal-calendar-what-the-feed-carries |
| calendar | the .ics ignores the filter | differs | canvas.conflict.the-calendar-feed-ignores-the-filter; q.canvas-the-calendar-feed-follows-the-filter |
| calendar | emailing the deadlines to the owners | covered | q.chat-thread-build-a-renewal-calendar-email-to-owners (already asked) |
| actionables | gathers asks from Slack, Gmail, DocuSign, Intake and Clavia, only ones the person could read | covered | chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read |
| actionables | the reply counts, merges the same ask, names three to start with | covered | chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start |
| actionables | five follow-ups | missing | q.chat-thread-gather-my-actionables-the-follow-ups |
| actionables | tiles, source chips with counts, groups by due, each ask's source, sender, place, matter, words, quick action, Reply, done | covered | chat-thread.gather-my-actionables.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from |
| actionables | what each due group holds; due words; empty groups hidden; a Done group | missing | q.chat-thread-gather-my-actionables-what-each-due-group-holds |
| actionables | what the tiles count | missing | q.chat-thread-gather-my-actionables-what-the-tiles-count |
| actionables | "updated" time and gathering again on asking | missing | q.chat-thread-gather-my-actionables-refreshing-the-inbox |
| actionables | what a quick action starts | missing | q.chat-thread-gather-my-actionables-what-a-quick-action-starts |
| actionables | the done tick, Undo, and the all-done view | missing | q.chat-thread-gather-my-actionables-undoing-a-done-tick |
| actionables | narrowing in words, the filter note, an empty view | missing | q.chat-thread-gather-my-actionables-narrowing-it-in-words |
| actionables | a reply drafted from the contract, with Copy and Post reply | covered | chat-thread.gather-my-actionables.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask |
| actionables | Post reply copies and marks done instead of posting | covered | q.chat-thread-gather-my-actionables-post-reply-as-the-person (already asked; the rule is unknown) |
| actionables | a Gmail ask replies as an email; replying to all leaves Gmail out | missing | q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask |
| actionables | snooze | missing | q.chat-thread-gather-my-actionables-snooze |
| actionables | exports and the digest email carry other people's words | missing | q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app |
