---
id: chg.2026-11-19.chat-prototype-details
kind: change
title: Every small behaviour of the shared Chat prototype is asked, job by job
status: done
---

# Every small behaviour of the shared Chat prototype is asked, job by job

## 1. Why
Saumya Pandey (engineering) asked that every small behaviour of the shared Chat prototype be handled in
the book, so a developer knows how each part should work. The prototype is not in this repo, so nothing
in it is a source. Each behaviour was marked against the book, job by job, in
prd-work/research/2026-11-19-chat-artifact-citations.md ("Every small behaviour, job by job"). Where the
book says nothing, one question goes to the PM, with the prototype's way as the recommended option unless
the PRD says otherwise. Where the book says something else, a conflict row names both sides. No rule and
no screen row was written from the prototype. One rule moves to conflict, because the PRD itself says two
things about tagging a redline to an Intake request.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.canvas-the-chat-editor-is-the-request-pages-editor | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-redline-tag-writes-to-intake | added | part-1-chat/canvas/00-about.md | one-way, main |
| q.canvas-what-a-reload-keeps | added | part-1-chat/kinds-panel-surface.md | one-way, main |
| q.canvas-show-changes-starts-off | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-track-changes-starts-on-for-which-documents | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-rejected-change-folds-too | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-after-a-decision-the-next-change-is-picked | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-what-typing-can-do-in-the-page | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-accept-all-also-takes-the-persons-own-edits | added | part-1-chat/canvas/00-about.md | one-way, edge |
| q.canvas-what-the-copy-items-hold | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-reset-review-wipes-the-persons-edits | added | part-1-chat/canvas/00-about.md | one-way, edge |
| q.canvas-what-context-shows-for-each-kind | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-each-kind-of-document-is-named-for-what-it-is | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-the-export-dialog-keys-and-states | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-clean-export-takes-open-changes-as-proposed | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-asking-in-the-chat-to-export | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-tag-row-tells-two-requests-apart | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-tagged-redline-shows-its-request | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-the-deck-pages-and-keys | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-the-email-panel-fields-and-copy | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-what-an-email-a-job-drafts-holds | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-toast-says-what-a-press-did | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-the-rail-and-full-width-as-outputs-open | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-narrow-window-stacks-the-change-column | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-words-that-already-have-a-change-take-no-other | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-reshaped-output-can-be-undone | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-the-calendar-feed-follows-the-filter | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.canvas-a-job-email-says-when-it-was-built | added | part-1-chat/canvas/00-about.md | two-way, edge |
| q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done | added | part-1-chat/chat-turn/00-about.md | two-way, edge |
| q.chat-turn-an-output-card-opens-and-closes-its-output | added | part-1-chat/chat-turn/00-about.md | two-way, edge |
| q.chat-turn-the-box-says-what-to-ask-next | added | part-1-chat/chat-turn/00-about.md | two-way, edge |
| q.chat-turn-the-conversation-scrolls-to-the-newest | added | part-1-chat/chat-turn/00-about.md | two-way, edge |
| q.chat-turn-a-typed-instruction-acts-on-which-output | added | part-1-chat/chat-turn/00-about.md | two-way, edge |
| q.chat-turn-every-reply-offers-follow-ups | added | part-1-chat/chat-turn/00-about.md | two-way, edge |
| q.chat-thread-a-second-message-while-a-job-runs | added | part-1-chat/chat-thread/00-about.md | two-way, edge |
| q.chat-thread-a-job-names-the-conversation-after-its-output | added | part-1-chat/chat-thread/00-about.md | two-way, edge |
| q.chat-thread-which-playbook-a-summary-memo-or-list-uses | added | part-1-chat/chat-thread/00-about.md | two-way, main |
| q.chat-thread-redline-against-a-playbook-the-playbook-chip | added | part-1-chat/chat-thread/redline-against-a-playbook.md | two-way, edge |
| q.chat-thread-redline-against-a-playbook-no-contract-sent | added | part-1-chat/chat-thread/redline-against-a-playbook.md | two-way, edge |
| q.chat-thread-redline-against-a-playbook-what-the-count-says | added | part-1-chat/chat-thread/redline-against-a-playbook.md | two-way, edge |
| q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in | added | part-1-chat/chat-thread/redline-against-a-playbook.md | two-way, edge |
| q.chat-thread-redline-against-a-playbook-asking-what-is-still-open | added | part-1-chat/chat-thread/redline-against-a-playbook.md | two-way, edge |
| q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes | added | part-1-chat/chat-thread/redline-against-a-playbook.md | two-way, edge |
| q.chat-thread-a-position-that-matches-is-called-matches | added | part-1-chat/chat-thread/00-about.md | two-way, edge |
| q.chat-thread-build-a-deal-review-pack-nothing-to-build-from | added | part-1-chat/chat-thread/build-a-deal-review-pack.md | two-way, edge |
| q.chat-thread-build-a-deal-review-pack-from-a-comparison | added | part-1-chat/chat-thread/build-a-deal-review-pack.md | two-way, edge |
| q.chat-thread-build-a-deal-review-pack-what-each-slide-holds | added | part-1-chat/chat-thread/build-a-deal-review-pack.md | two-way, edge |
| q.chat-thread-build-a-deal-review-pack-always-five-slides | added | part-1-chat/chat-thread/build-a-deal-review-pack.md | two-way, edge |
| q.chat-thread-write-a-memo-on-a-document-the-default-layout | added | part-1-chat/chat-thread/write-a-memo-on-a-document.md | two-way, edge |
| q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known | added | part-1-chat/chat-thread/write-a-memo-on-a-document.md | two-way, edge |
| q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later | added | part-1-chat/chat-thread/write-a-memo-on-a-document.md | two-way, edge |
| q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat | added | part-1-chat/chat-thread/write-a-memo-on-a-document.md | two-way, edge |
| q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups | added | part-1-chat/chat-thread/write-a-memo-on-a-document.md | two-way, edge |
| q.chat-thread-pull-an-issues-list-the-reply-counts | added | part-1-chat/chat-thread/pull-an-issues-list.md | two-way, edge |
| q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change | added | part-1-chat/chat-thread/pull-an-issues-list.md | two-way, edge |
| q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from | added | part-1-chat/chat-thread/pull-an-issues-list.md | two-way, edge |
| q.chat-thread-pull-an-issues-list-sort-and-drop-columns | added | part-1-chat/chat-thread/pull-an-issues-list.md | two-way, edge |
| q.chat-thread-pull-an-issues-list-what-each-export-holds | added | part-1-chat/chat-thread/pull-an-issues-list.md | two-way, edge |
| q.chat-thread-edit-a-document-what-the-first-reply-offers | added | part-1-chat/chat-thread/edit-a-document.md | two-way, edge |
| q.chat-thread-edit-a-document-a-part-it-cannot-follow | added | part-1-chat/chat-thread/edit-a-document.md | two-way, edge |
| q.chat-thread-edit-a-document-where-a-new-sections-words-come-from | added | part-1-chat/chat-thread/edit-a-document.md | two-way, edge |
| q.chat-thread-edit-a-document-the-proposals-card-in-the-chat | added | part-1-chat/chat-thread/edit-a-document.md | two-way, edge |
| q.chat-thread-edit-a-document-applying-by-words | added | part-1-chat/chat-thread/edit-a-document.md | two-way, edge |
| q.chat-thread-edit-a-document-the-comments-in-the-margin | added | part-1-chat/chat-thread/edit-a-document.md | two-way, edge |
| q.chat-thread-summarise-a-contract-what-each-section-holds | added | part-1-chat/chat-thread/summarise-a-contract.md | two-way, edge |
| q.chat-thread-summarise-a-contract-the-follow-ups | added | part-1-chat/chat-thread/summarise-a-contract.md | two-way, edge |
| q.chat-thread-summarise-a-contract-a-question-the-contract-does-not-answer | added | part-1-chat/chat-thread/summarise-a-contract.md | two-way, edge |
| q.chat-thread-summarise-a-contract-adding-an-answer | added | part-1-chat/chat-thread/summarise-a-contract.md | two-way, edge |
| q.chat-thread-summarise-a-contract-a-shorter-summary | added | part-1-chat/chat-thread/summarise-a-contract.md | two-way, edge |
| q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook | added | part-1-chat/chat-thread/compare-two-versions.md | two-way, edge |
| q.chat-thread-compare-two-versions-how-the-two-are-matched | added | part-1-chat/chat-thread/compare-two-versions.md | two-way, edge |
| q.chat-thread-compare-two-versions-two-identical-versions | added | part-1-chat/chat-thread/compare-two-versions.md | two-way, edge |
| q.chat-thread-compare-two-versions-one-change-per-clause-or-several | added | part-1-chat/chat-thread/compare-two-versions.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-a-bundle-of-files | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | one-way, main |
| q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-the-follow-ups | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-what-it-opens-on | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-what-the-tiles-count | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-drafting-a-notice | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | one-way, edge |
| q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-what-the-feed-carries | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-build-a-renewal-calendar-asking-about-one-contract | added | part-1-chat/chat-thread/build-a-renewal-calendar.md | two-way, edge |
| q.chat-thread-gather-my-actionables-the-follow-ups | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-what-each-due-group-holds | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-what-the-tiles-count | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-refreshing-the-inbox | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-what-a-quick-action-starts | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-undoing-a-done-tick | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-narrowing-it-in-words | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-snooze | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge |
| q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app | added | part-1-chat/chat-thread/gather-my-actionables.md | one-way, main |
| chat-thread.conflict.a-clause-holds-several-of-their-edits | added | part-1-chat/chat-thread/00-about.md | conflict row; asks q.chat-thread-compare-two-versions-one-change-per-clause-or-several |
| canvas.conflict.a-clean-copy-holds-wording-nobody-accepted | added | part-1-chat/canvas/00-about.md | conflict row; asks q.canvas-a-clean-export-takes-open-changes-as-proposed |
| canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake | added | part-1-chat/canvas/00-about.md | conflict row; asks q.canvas-a-redline-tag-writes-to-intake |
| canvas.conflict.a-reshaped-output-cannot-be-undone | added | part-1-chat/canvas/00-about.md | conflict row; asks q.canvas-a-reshaped-output-can-be-undone |
| canvas.conflict.the-calendar-feed-ignores-the-filter | added | part-1-chat/canvas/00-about.md | conflict row; asks q.canvas-the-calendar-feed-follows-the-filter |
| canvas.conflict.the-email-says-nothing-of-when-it-was-built | added | part-1-chat/canvas/00-about.md | conflict row; asks q.canvas-a-job-email-says-when-it-was-built |
| chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions | added | part-1-chat/chat-turn/00-about.md | conflict row; asks q.chat-turn-every-reply-offers-follow-ups |
| chat-thread.conflict.a-second-message-is-taken-while-a-job-runs | added | part-1-chat/chat-thread/00-about.md | conflict row; asks q.chat-thread-a-second-message-while-a-job-runs |
| chat-thread.conflict.a-job-renames-the-conversation | added | part-1-chat/chat-thread/00-about.md | conflict row; asks q.chat-thread-a-job-names-the-conversation-after-its-output |
| chat-thread.conflict.a-matching-position-is-called-on-position | added | part-1-chat/chat-thread/00-about.md | conflict row; asks q.chat-thread-a-position-that-matches-is-called-matches |
| chat-thread.conflict.the-deck-drops-a-slide | added | part-1-chat/chat-thread/00-about.md | conflict row; asks q.chat-thread-build-a-deal-review-pack-always-five-slides |
| canvas.export-a-document.r.a-document-leaves-as-word-or-pdf | changed | part-1-chat/canvas/00-about.md | status decided to conflict: the PRD says both that a redline can be tagged to an Intake request and that v1 keeps tags on the page; asks q.canvas-a-redline-tag-writes-to-intake |

Each two-way question is also named in the `questions:` list of the rule it blocks.

## 3. New and changed rows in full

```change
id: chg.2026-11-19.chat-prototype-details
why: every small behaviour of the shared Chat prototype is asked or marked, so the nine chat jobs and their panels say how each part works
decisions: []
added: [q.canvas-the-chat-editor-is-the-request-pages-editor, q.canvas-a-redline-tag-writes-to-intake, q.canvas-what-a-reload-keeps, q.canvas-show-changes-starts-off, q.canvas-track-changes-starts-on-for-which-documents, q.canvas-a-rejected-change-folds-too, q.canvas-after-a-decision-the-next-change-is-picked, q.canvas-what-typing-can-do-in-the-page, q.canvas-accept-all-also-takes-the-persons-own-edits, q.canvas-what-the-copy-items-hold, q.canvas-reset-review-wipes-the-persons-edits, q.canvas-what-context-shows-for-each-kind, q.canvas-each-kind-of-document-is-named-for-what-it-is, q.canvas-the-export-dialog-keys-and-states, q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-asking-in-the-chat-to-export, q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request, q.canvas-the-deck-pages-and-keys, q.canvas-the-email-panel-fields-and-copy, q.canvas-what-an-email-a-job-drafts-holds, q.canvas-a-toast-says-what-a-press-did, q.canvas-the-rail-and-full-width-as-outputs-open, q.canvas-a-narrow-window-stacks-the-change-column, q.canvas-words-that-already-have-a-change-take-no-other, q.canvas-a-reshaped-output-can-be-undone, q.canvas-the-calendar-feed-follows-the-filter, q.canvas-a-job-email-says-when-it-was-built, q.chat-turn-the-step-list-opens-while-it-works-and-folds-when-done, q.chat-turn-an-output-card-opens-and-closes-its-output, q.chat-turn-the-box-says-what-to-ask-next, q.chat-turn-the-conversation-scrolls-to-the-newest, q.chat-turn-a-typed-instruction-acts-on-which-output, q.chat-turn-every-reply-offers-follow-ups, q.chat-thread-a-second-message-while-a-job-runs, q.chat-thread-a-job-names-the-conversation-after-its-output, q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent, q.chat-thread-redline-against-a-playbook-what-the-count-says, q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in, q.chat-thread-redline-against-a-playbook-asking-what-is-still-open, q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes, q.chat-thread-a-position-that-matches-is-called-matches, q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, q.chat-thread-build-a-deal-review-pack-from-a-comparison, q.chat-thread-build-a-deal-review-pack-what-each-slide-holds, q.chat-thread-build-a-deal-review-pack-always-five-slides, q.chat-thread-write-a-memo-on-a-document-the-default-layout, q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later, q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat, q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups, q.chat-thread-pull-an-issues-list-the-reply-counts, q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change, q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from, q.chat-thread-pull-an-issues-list-sort-and-drop-columns, q.chat-thread-pull-an-issues-list-what-each-export-holds, q.chat-thread-edit-a-document-what-the-first-reply-offers, q.chat-thread-edit-a-document-a-part-it-cannot-follow, q.chat-thread-edit-a-document-where-a-new-sections-words-come-from, q.chat-thread-edit-a-document-the-proposals-card-in-the-chat, q.chat-thread-edit-a-document-applying-by-words, q.chat-thread-edit-a-document-the-comments-in-the-margin, q.chat-thread-summarise-a-contract-what-each-section-holds, q.chat-thread-summarise-a-contract-the-follow-ups, q.chat-thread-summarise-a-contract-a-question-the-contract-does-not-answer, q.chat-thread-summarise-a-contract-adding-an-answer, q.chat-thread-summarise-a-contract-a-shorter-summary, q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook, q.chat-thread-compare-two-versions-how-the-two-are-matched, q.chat-thread-compare-two-versions-two-identical-versions, q.chat-thread-compare-two-versions-one-change-per-clause-or-several, q.chat-thread-build-a-renewal-calendar-a-bundle-of-files, q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated, q.chat-thread-build-a-renewal-calendar-which-dates-each-contract-gives, q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read, q.chat-thread-build-a-renewal-calendar-the-follow-ups, q.chat-thread-build-a-renewal-calendar-what-it-opens-on, q.chat-thread-build-a-renewal-calendar-what-the-tiles-count, q.chat-thread-build-a-renewal-calendar-the-grid-and-the-list, q.chat-thread-build-a-renewal-calendar-drafting-a-notice, q.chat-thread-build-a-renewal-calendar-add-to-calendar-saves-a-file, q.chat-thread-build-a-renewal-calendar-what-the-feed-carries, q.chat-thread-build-a-renewal-calendar-what-a-filter-in-words-means, q.chat-thread-build-a-renewal-calendar-asking-about-one-contract, q.chat-thread-gather-my-actionables-the-follow-ups, q.chat-thread-gather-my-actionables-what-each-due-group-holds, q.chat-thread-gather-my-actionables-what-the-tiles-count, q.chat-thread-gather-my-actionables-refreshing-the-inbox, q.chat-thread-gather-my-actionables-what-a-quick-action-starts, q.chat-thread-gather-my-actionables-undoing-a-done-tick, q.chat-thread-gather-my-actionables-narrowing-it-in-words, q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask, q.chat-thread-gather-my-actionables-snooze, q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app, chat-thread.conflict.a-clause-holds-several-of-their-edits, canvas.conflict.a-clean-copy-holds-wording-nobody-accepted, canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake, canvas.conflict.a-reshaped-output-cannot-be-undone, canvas.conflict.the-calendar-feed-ignores-the-filter, canvas.conflict.the-email-says-nothing-of-when-it-was-built, chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions, chat-thread.conflict.a-second-message-is-taken-while-a-job-runs, chat-thread.conflict.a-job-renames-the-conversation, chat-thread.conflict.a-matching-position-is-called-on-position, chat-thread.conflict.the-deck-drops-a-slide]
changed: [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf]
removed: []
```
