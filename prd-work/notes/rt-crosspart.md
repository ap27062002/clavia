# rt-crosspart (wave 3, Review tables book run, 2026-11-30)

Wrote the existing cross-part rows of plan §10 rows 1 to 8 and 10 to 16, and the requests addressed to
rt-crosspart in the rt-* notes files. Quoted the request only (no `proto:`). No part-10 page, decision,
feature page of part-10 or part-0 page was edited. Every existing id kept.

## 1. Files and rows

| file | rows |
|---|---|
| prd/part-1-chat/canvas/00-about.md | §1 prose: a review table is the fourth kind; `canvas.f.kind` (+`ReviewTable`), `canvas.f.id` (+canvas.l.review-table), `canvas.s.closed` / `.s.beside` (enters/leaves by legal-review-chat.open-a-table); **new link `canvas.l.review-table`** (deleted: keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves; archived: keep legal-review-table.archive.r.leaves-everyone-else-list-link-place; merged, copied: n/a); `canvas.c.kind-opens-beside` adds the review-table half; `canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card` now says six card kinds, four in the canvas (id kept, said on the page) + new example `canvas.x.a-review-table-card-opens-beside`; a paragraph under canvas.r.one-at-a-time (the switcher: one table shown at a time); Actions row "open a review table" (n/a: part-10's) |
| prd/part-1-chat/kinds-canvas.md | **new `kind.canvas.review-table`** (`ReviewTable`, planned, calls legal-review-chat.open-a-table, link canvas.l.review-table, outside effect yes); prose counts (four values, six card kinds) |
| prd/part-1-chat/kinds-chat-artifact.md | **new `kind.chat-artifact.review-table`** (`review-table`, planned, calls legal-review-chat.open-a-table); prose: six kinds, four open beside |
| prd/part-1-chat/canvas/set-width.md | started_from adds screen.review-table.divider; **new rule `canvas.set-width.r.a-review-tables-width-is-kept-for-the-person`** (decided, remembers:), example `canvas.set-width.x.grace-keeps-her-width`, **new question `q.canvas-set-width-where-a-review-tables-width-is-kept`** (two-way, edge, engineering) |
| prd/part-1-chat/chat-thread/00-about.md | the see paragraph (§10 row 7); `chat-thread.r.only-the-starter-may-read-it`'s sentence also points at legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people (one clause and one request quote, so the two rules do not contradict) |
| prd/part-1-chat/chat-thread/remove.md | **ripple row `chat-thread.remove~legal-review-chat.l.chat-thread`** = unknown q.legal-review-table-the-chat-is-deleted; touches adds the link |
| prd/part-1-chat/chat-thread/ask.md | **new rule `chat-thread.ask.r.review-table-paths-join-home-for-legal-people`** (decided, dec.2026-11-30.home-adds-the-review-table-paths) + example `chat-thread.ask.x.grace-on-home-gets-both`; **new rule `chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit`** (unknown, edge) + example `chat-thread.ask.x.a-summary-both-could-answer` + **question `q.chat-thread-ask-a-home-job-and-a-review-table-path-both-fit`** (two-way, edge). The fallback and one-typed-message rules unchanged |
| prd/part-1-chat/kinds-chat-job.md | `kind.chat-job.renewal-calendar`, `kind.chat-job.issues-list`: never made into a review table (conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs, dec.2026-11-30.home-adds-the-review-table-paths) |
| prd/part-1-chat/chat-turn/00-about.md | `chat-turn.c.card-opens-beside-the-chat` adds the review table card. The question card rules already say the recommended option is tagged Recommended and selected from the start (chat-turn.r.question-card-option-rows): **no change for §10 row 11's second half** |
| prd/screens/part-1-chat.md | `screen.rail` (and The nav rail prose): New Chat, Playbooks, Templates, Intake, Repository, Review Tables; Repository and Review Tables Legal only; `screen.bot-turn.artifact-card` adds legal-review-chat.open-a-table and the card's words; `screen.composer.send` adds the 28 part-10 actions that start from it; `screen.question-card.option` now names the 11 part-10 actions that start from it (was `no action:`; the template-flow meaning moved to its where cell); `screen.question-card.next` adds legal-review-column.offer-from-a-question; `screen.question-card` row: review-table flows use the card too |
| prd/part-4-requests/legal-request/send-daily-digest.md | reads adds legal-review-row; §1 prose repointed; `.r.lists-the-requests-assigned-to-them` rewritten (requests first, then the section) on dec.2026-11-30.the-daily-digest-has-a-review-table-section; **new `.r.a-section-for-review-table-rows`** (decided); **new `.r.what-the-review-table-section-shows`** (unknown, edge) + **question `q.legal-request-digest-what-the-review-table-section-shows`** (one-way: a message to people, default wait); `.r.obligations-coming-up` repointed to the new decision (title "No obligations, until the book defines them"; id kept) and its example; examples `.x.grace-has-review-table-rows`, `.x.only-review-table-rows` |
| prd/part-4-requests/feature-intake-channels.md | prose and `feat.intake-channels.scope.daily-digest` repointed from the 27 Nov decision (K85) |
| prd/part-6-vault/legal-repository-document/delete.md | **ripple row `legal-repository-document.delete~legal-review-row.l.repository-document`** = unknown q.legal-review-row-repository-document-gone; touches |
| prd/part-6-vault/legal-repository-document/erase-after-retention.md | **ripple row `legal-repository-document.erase-after-retention~legal-review-row.l.repository-document`** = the same; touches |
| prd/part-6-vault/feature-repository-list.md | **new out row `feat.repository-list.scope.review-in-a-table`**, `later: section 31 of the Review tables request` |
| prd/part-9-settings/ai-agent-user-setting/set-digest-time.md | a paragraph under `.r.which-notifications-a-person-sets` naming the digest section and the review-table notices, pointing at legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off and q.legal-review-notices-and-the-switches |

## 2. Choices made alone
- **set-digest-time rule kept `decided`, not made `unknown`.** Plan §10 row 16 says `unknown` with
  q.legal-review-notices-and-the-switches. The rule's own two switches are a PM decision
  (dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off); making it
  unknown would drop that, and naming the open one-way question in its `questions` would trip K51. The
  open part already has its one rule (legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off),
  so the page names it in prose (write once). The coordinator may overrule.
- `canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card` keeps its id while its words now say six and
  four: other parts name it, and renaming would touch their files. A rename to `…-four-of-the-six-…` is
  the clean fix if the lead wants it (rename_ids.py).
- The table width "kept for the person": decided from the request; where it is kept is a two-way
  engineering question (q.canvas-set-width-where-a-review-tables-width-is-kept).
- Home overlap (a Home job and a review-table path both fit) is my reading, `unknown` with a question,
  recommended: the Home job runs ("Add, don't replace").
- Digest section lines: `unknown`, one-way, default wait; recommended one line a table with how many of
  the person's rows still need review and the link to them.
- `screen.question-card.option` names actions because ten part-10 pages start from it (K14 forbids
  mixing `no action:` with ids). An option only selects; the answer posts on Next. The part-10 writers may
  prefer `screen.question-card.next` as the start; then the option cell can go back to `no action:`.

## 3. Requests to other owners
| to | request |
|---|---|
| rt-table-writer | **K54 blocks on your pages:** add ripple rows `legal-review-table.delete~canvas.l.review-table` = keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves and `legal-review-table.archive~canvas.l.review-table` = keep legal-review-table.archive.r.leaves-everyone-else-list-link-place, and `canvas.l.review-table` in each page's `touches` (same answers as your rows for legal-review-chat.l.open-table; `n/a` would fail K55, since the table has delete and archive actions) |
| rt-front-pages | **K68:** add `canvas.l.review-table` to `changes` of dec.2026-11-30.a-review-table-delete-is-for-good. dec.2026-11-30.home-adds-the-review-table-paths `changes`: chat-thread.ask.r.review-table-paths-join-home-for-legal-people, kind.chat-job.renewal-calendar, kind.chat-job.issues-list. dec.2026-11-30.the-daily-digest-has-a-review-table-section `changes`: legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them, .r.a-section-for-review-table-rows, .r.obligations-coming-up, feat.intake-channels.scope.daily-digest; `replaces: [dec.2026-11-27.the-daily-digest-ships-with-requests-only]`. dec.2026-11-30.review-tables-is-in-the-rail `changes`: screen.rail. New questions to list where the run lists them: q.canvas-set-width-where-a-review-tables-width-is-kept, q.chat-thread-ask-a-home-job-and-a-review-table-path-both-fit, q.legal-request-digest-what-the-review-table-section-shows (one-way) |
| rt-thing-writer-a (row page) / rt-table-writer (table page) | optional: add my ripple rows to `blocks` of q.legal-review-row-repository-document-gone (the two part-6 rows) and q.legal-review-table-the-chat-is-deleted (chat-thread.remove~legal-review-chat.l.chat-thread) |
| rt-screens-writer | define `screen.review-table.divider` (canvas.set-width starts from it; K44 until then) |
| integrator | change note: added canvas.set-width.r.a-review-tables-width-is-kept-for-the-person, canvas.set-width.x.grace-keeps-her-width, q.canvas-set-width-where-a-review-tables-width-is-kept, canvas.x.a-review-table-card-opens-beside, chat-thread.ask.r.a-message-both-a-home-job-and-a-review-table-path-fit, chat-thread.ask.x.grace-on-home-gets-both, chat-thread.ask.x.a-summary-both-could-answer, q.chat-thread-ask-a-home-job-and-a-review-table-path-both-fit, legal-request.send-daily-digest.r.what-the-review-table-section-shows, legal-request.send-daily-digest.x.grace-has-review-table-rows, legal-request.send-daily-digest.x.only-review-table-rows, q.legal-request-digest-what-the-review-table-section-shows, chat-thread.remove~legal-review-chat.l.chat-thread. Changed beyond the note's list: canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card, canvas.f.kind, canvas.f.id, canvas.s.closed, canvas.s.beside, chat-thread.r.only-the-starter-may-read-it, screen.composer.send, screen.question-card.option, screen.question-card.next, screen.question-card, kind.canvas, kind.chat-artifact, chat-thread.remove, legal-repository-document.delete, legal-repository-document.erase-after-retention, ai-agent-user-setting.set-digest-time (prose only). §10 row 11's second half changes nothing. No part-9 or actors row cited the 27 Nov decision |

## 4. Check state
`check.py prd --full --changed <my 16 pages>`: on my rows only K54 (two ripple rows owed by
rt-table-writer) and K68 (canvas.l.review-table, owed by rt-front-pages' decision `changes`) block.
Everything else that blocks in the narrowed run is on other owners' pages (forward ids, K24 on
part-9/part-4 code quotes not mine, part-10 K42/K03, journeys). K14, K42, K43, K08b, K109 were hit
on my pages and fixed.
