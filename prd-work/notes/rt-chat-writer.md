# rt-chat-writer (Review tables run, 2026-11-30)

Wrote from the request only (no `proto:` quote); every action page is `ours: no-code-yet`; no rule is `today`.
Every quote passes K24 and K47 (quotes from table rows are taken from the plain-line copy or a bullet line).

## Pages
- `prd/part-10-review-tables/legal-review-chat/00-about.md`: taken over from rt-thing-writer-b, ids kept. Changed: the
  actions-table lead line; ask-for-documents' source (B2.1 row 10, not B2.6); `chat-thread.f.messages` and
  `legal-review-chat.f.*` dropped from the `uses` of the who-may rules (K109 read them as fields that decide access, and
  asked part-1's chat-thread.rename for a rule).
- 19 action pages in `legal-review-chat/`: send-from-the-create-page, home-small-talk, ask-for-documents, answer-on-home,
  answer-a-non-legal-person, small-talk, answer-review-questions, point-to-the-control, draft, summarise-and-compare,
  answer-from-the-table, answer-which-ones, answer-dates-and-order, sum-up-after-reading, answer-one-document,
  say-who-is-not-in-the-table, list-instructions, offer-suggestions (18 domain), open-a-table (update).
- `prd/conventions/review-table-chat.md` (conv.review-table-chat, 43 rules, 15 examples, 2 questions).
- Six kinds pages in `part-10-review-tables/`: kinds-review-home-message (12), kinds-review-table-message (13),
  kinds-review-table-card (10), kinds-review-thoughts-step (13), kinds-review-column-topic (18), kinds-review-chat-change (8).
  Page ids are `kind.review-*` (the plan's `kinds-review-*` ids are file names, as the integrator noted). Written now,
  not in wave 3, because K13 starts my reply pages from their `calls actions` cells.

## Rules by status
- legal-review-chat (00-about + 19 pages): 120 rules: 115 decided, 5 unknown (00-about 2; home-small-talk
  `.r.the-counterparty-suggestion-is-one-they-may-open`; list-instructions `.r.everyone-with-a-chat-may-list`;
  open-a-table `.r.clavia-acts-on-the-table-open-beside-the-chat`). conv.review-table-chat: 43 decided. No conflict.
- Decided rules name `dec.2026-10-27.pm-is-the-reference`, except (wave-3 decision pages, not yet written, so K08 blocks
  until rt-front-pages writes them; each decision's `changes` must list these rows):
  - dec.2026-11-30.clavia-never-verifies: conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes,
    .r.verify-unverify-flag-remove-flag-own, .r.replace-verified-hand-edited-answer-re;
    legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify, .r.accept-or-reject-is-the-persons.
  - dec.2026-11-30.home-adds-the-review-table-paths: legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does,
    .r.an-open-ask-is-the-greeting-without-hi, .r.thanks-and-ok-on-home, .r.cant-help-only-when-nothing-else-fits,
    .r.a-non-legal-greeting-leaves-out-review-tables; ask-for-documents' 3 rules; answer-on-home's 6 rules;
    draft.r.draft-non-renewal-notice-kestrel-freight; conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs;
    the kind.review-home-message rows.
  - dec.2026-11-30.a-review-table-chat-waits-as-every-chat: conv.review-table-chat.r.one-message-is-answered-at-a-time.
  - dec.2026-11-29.the-model-sees-only-what-the-person-may-open (exists): conv.review-table-chat.r.clavia-reads-only-table-documents-repository,
    .r.the-model-is-given-only-what-the-asker-may-open.
  - dec.2026-11-30.review-table-chat-lives-in-part-10 should list the thing and its 19 pages in `changes`.

## Ids renamed (integrator: change note)
- `legal-review-chat.answer-which-ones.r.5-fewer-listed-chat-these-chips` -> `.r.five-fewer-listed-chat-these-chips`, and
  `.r.5-or-fewer-are-listed` -> `.r.five-or-fewer-are-listed`: K01 refuses a slug that starts with a digit. Both are in the
  page's `old_ids`; plan §16 rows for request lines 1402 and 1696 name the old ids.

## Ids added beyond the plan (for the change note)
- conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open (the outside / outside-value / outside-must-not-hold home for every chat page).
- Rules: home-small-talk .r.a-greeting-says-what-clavia-does, .r.the-counterparty-suggestion-is-one-they-may-open,
  .r.an-open-ask-is-the-greeting-without-hi, .r.thanks-and-ok-on-home; ask-for-documents .r.a-company-with-no-documents-is-said,
  .r.asks-which-documents-and-highlights-the-plus, .r.the-next-documents-carry-on-the-request; answer-a-non-legal-person
  .r.asked-about-review-tables-says-for-the-legal-team; small-talk .r.never-answers-from-a-table-the-asker-is-not-on;
  answer-from-the-table .r.two-questions-in-one-are-answered-in-turn; list-instructions .r.everyone-with-a-chat-may-list.
- Text rows: small-talk .t.open-ask; answer-on-home .t.has-n-documents, .t.summary, .t.and-n-more, .t.how-they-compare,
  .t.couldnt-find-name; answer-review-questions .t.n-of-m-verified, .t.you-have-n-rows, .t.verified-it-on, .t.couldnt-be-read;
  point-to-the-control .t.use-flag, .t.use-the-list-row, .t.only-owner-or-admin; draft .t.notice-letter,
  .t.not-verified-check-the-clause, .t.n-drafts; summarise-and-compare .t.add-a-one-line-summary-column;
  answer-from-the-table .t.cell-answer, .t.reading-them-now, .t.read-n-of-m-so-far; answer-which-ones .t.these-n,
  .t.column-is-value-for-n-of-m, .t.these-n-numbered, .t.filtered-to-n, .t.none-of-the, .t.left-out-in-words,
  .t.counted-by-option, .t.presence, .t.column-across; answer-dates-and-order .t.renew-before, .t.deadlines-passed-and-due,
  .t.none-renews-before, .t.first-5-deadlines, .t.end-or-renew-in, .t.all-in-that-window; answer-one-document
  .t.one-document-answer, .t.no-column-and-cant-add; say-who-is-not-in-the-table .t.none-in-the-repository-either;
  send-from-the-create-page .t.from-the-template, .t.from-the-templates, .t.for-these-documents; sum-up-after-reading
  .t.from-my-readings; offer-suggestions .t.start-review; open-a-table .t.switched-to.
- Examples (`.x.`) and case rows (`.k.`) on every page.

## Questions opened (all two-way; level edge)
q.legal-review-chat-home-no-counterparty-to-suggest, q.legal-review-chat-which-3-documents-first,
q.legal-review-chat-non-legal-plain-table-size, q.legal-review-chat-no-rows-assigned-words,
q.legal-review-chat-how-a-documents-kind-is-counted, q.legal-review-chat-draft-many-card-kind,
q.legal-review-chat-draft-from-a-document-not-a-cell, q.legal-review-chat-how-long-a-list,
q.legal-review-chat-amounts-in-another-currency, q.legal-review-chat-which-today, q.legal-review-chat-what-is-a-large-reading,
q.legal-review-chat-who-may-list-instructions, q.legal-review-chat-whose-suggestions, q.legal-review-chat-no-table-open,
q.legal-review-chat-switch-mid-answer, q.conv-review-table-chat-review-asks-for-mixed-rows,
q.conv-review-table-chat-deleted-table-reply. Plan question written: q.legal-review-chat-create-page-draft-where-kept
(also asks whether chips are kept). Kept from wave 1: q.legal-review-table-chat-share-and-table-people (main),
q.legal-review-chat-open-table-per-person.

## Requests to other owners
| to | request |
|---|---|
| rt-screens-writer | control rows whose action cell names my pages (K13, K44): screen.review-create-page.send → legal-review-chat.send-from-the-create-page; screen.review-tables-list.row-open, .row-open-item, .row-edit-with-chat, .row-mark-new, .row-mark-changed and screen.review-table.switcher-item → legal-review-chat.open-a-table. My text rows also name screen.review-table.switcher, .close, .show-chat, .archived-note, .archived-restore, .review-mode, .better-copy-link, .add-column, .share, .save-as-template; screen.review-share-box.tab-export; screen.review-selection-bar.export; screen.review-document-view.verify-all; screen.review-cell-card.verify, .flag, .accept, .reject; screen.review-tables-list.row-more, .row-archive, .row-delete, .row-restore; screen.review-chat-reading-row.read-the-rest; screen.review-toast.undo. Chat buttons with no control id in §5.1 (please add, or say they are part-1's screen.bot-turn parts): Start review, Review your N, Show all N, Go to the column, a cell chip in an answer, a clause link (Clause 12.2), a document name and a value in the dates small table, Open on <table> is ready |
| rt-crosspart | part-1: define canvas.l.review-table (open-a-table touches it); chat-thread.remove~legal-review-chat.l.chat-thread ripple row (K54, also asked by rt-thing-writer-b); chat-thread.ask.r.review-table-paths-join-home-for-legal-people (home-small-talk names it, and says part-1's fallback is what a Non-legal person gets when nothing fits); screen.composer.send's action cell may also name the review-table pages, though K13 is met by the kinds pages |
| owner of legal-review-view | define legal-review-view.change-from-chat (K29: kind.review-table-message.view-change and kind.review-chat-change.view-only call it) and legal-review-view.change-from-chat.r.answer-sorts-filters-table-says-carries (answer-dates-and-order names it) |
| rt-table-writer | legal-review-table.start-from-a-search had a rule sentence near my answer-a-non-legal-person one (K42); I reworded mine, and B2.4 (request line 1133) is homed on legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never, so the start page may say `see` it |
| rt-front-pages | the 13 scope rows my pages name: feat.review-table-start.scope.send, .home-messages, .home-answers, .non-legal; feat.review-table-chat.scope.small-talk, .points-to-the-control, .suggestions; feat.review-table-chat-answers.scope.review-questions, .drafts, .summaries-and-comparisons, .answers-from-the-table, .which-ones, .dates-and-windows, .after-reading, .one-document, .not-in-the-table; feat.review-table-chat-changes.scope.instructions; feat.review-table-screen.scope.opening (K78); and the decision pages above with their `changes` |
| journey writer | J9: none of my 19 actions runs in a journey yet |
| integrator | the two renamed ids; the added ids above; conv.review-table-chat.r.thoughts-only-state-what-happened is defined as its own rule (each step uses its kind's wording), distinct from .r.thoughts-only-ever-state-actually-happened |

## Notes on readings I made (no question, said on the page)
- B6.1's "ok" words are taken from Home's list (ok, sure, got it).
- The Flag line's full sentence (…use Flag on the answer.) is read as Verifying's sentence with Flag.
- Archive/restore/delete words name only Archive or Delete; restore of an archived table points to the same row ⋯.
- B4's compare card has three topics and Something else; B2.5's fourth topic, governing law, is typed under Something else.
- A month with no year (Which end in March?) is the next such month, as the request's example shows.
- Renaming and moving a column by chat are at once with Undo; B12 does not list them (said on kinds-review-chat-change).
