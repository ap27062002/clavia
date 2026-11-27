# tpl-front-pages (wave 3, last, Templates book run, 2026-11-27)

## Files written
- prd/part-3-templates/: feature-templates-list.md, feature-template-page.md, feature-templates-library.md (rewritten, id kept),
  feature-template-review.md, feature-template-word-and-download.md, feature-use-template.md, feature-template-describe.md,
  feature-template-upload.md, feature-template-extract.md, feature-template-edit-with-chat.md. All depth full (Q1), load/cost
  `q.feat-<feature>-load-and-cost` (ten; `q.feat-use-template-load-and-cost` is the plan's pattern, so the screens page's id is right).
- prd/part-0-front/features.md (ten rows for the one; counts 34; q.templates-full-run added, answered; q.templates-depth gets
  "Replaced by q.templates-full-run"), overview.md (paragraph, flow node, ten rows, Templates later items in What it is not, with a
  decision on the row for K66), glossary.md (12 new words + 2 rows touched: word.artifact-card "three", word.publish),
  actors.md (6 new actors; requester, lawyer, legal-admin, clavia, editor-connector, timer.editor-idle, ocr, signature-check,
  link-guesser rows changed), prd/README.md (the part-3 row).
- prd/decisions/: the 11 dec.2026-11-26.* pages below; the two dec.2026-10-31 pages marked "replaced in part" (pages kept,
  may_change_if rewritten; the broken link to reclaim-as-version.md fixed).

## Decisions and their changes counts
| decision | door | changes |
|---|---|---|
| dec.2026-11-26.templates-is-written-from-the-request | two-way | 10 |
| dec.2026-11-26.templates-is-in-the-menu-now | two-way | 4 |
| dec.2026-11-26.owner-or-legal-admin-publishes (replaces dec.2026-10-31.legal-template-is-the-library; answers q.legal-template-who-writes-one) | one-way | 25 |
| dec.2026-11-26.templates-use-the-contract-types | one-way | 10 |
| dec.2026-11-26.clavias-template-drafting-is-decided (reference: [pm]) | one-way | 88 |
| dec.2026-11-26.templates-depth (answers q.templates-full-run) | two-way | 10 |
| dec.2026-11-26.part-b-lives-in-two-parts | two-way | 17 |
| dec.2026-11-26.word-edits-go-into-the-draft (replaces dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder; answers q.legal-template-storage-versions, q.legal-template-storage-folder) | one-way | 19 |
| dec.2026-11-26.template-comments-live-in-part-3 | two-way | 8 |
| dec.2026-11-26.contract-types-stay-in-part-6 (answers q.legal-template-where-the-contract-types-live) | two-way | 3 |
| dec.2026-11-26.clavia-offers-the-template-that-fits (answers q.legal-template-request-type-picks-nothing) | one-way | 8 |

part-b-lives-in-two-parts does NOT list chat-thread.ask.r.one-typed-message-at-a-time or
canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card: listing them pulled 14 part-way rows of other chat actions
(`~chat-turn.s.running`), canvas.open-playbook.t.shortcut and canvas.conflict.five-card-kinds-two-canvas-kinds into K68.
Both rules stay decided under dec.2026-10-27.pm-is-the-reference.

## Requests to other owners
- **tpl-library-writer**: K85 blocks on prose that still names a replaced decision: legal-template/open-in-editor.md (line ~33) and
  legal-template/reclaim-into-the-draft.md (line ~34) cite dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder.
  Say "the 31 Oct decision" (or name dec.2026-11-26.word-edits-go-into-the-draft only). K24 also blocks on
  kinds-legal-template-placeholder-style.md: its quotes hold " · " / " | " pieces (rows 24-28).
- **No owner in this run**: canvas/open-playbook.md `canvas.open-playbook.t.shortcut` still says a template leaves the conversation
  (tpl-chat-crosspart noted it too).
- **Integrator (change note)**: ids added beyond the plan, all on my pages: scope rows feat.templates-list.scope.in-approval-view,
  feat.template-page.scope.hidden-details-rows, feat.templates-library.scope.change-owner,
  feat.template-word-and-download.scope.google-docs, feat.template-describe.scope.second-template-in-one-chat,
  feat.template-upload.scope.analyzing-path, feat.template-upload.scope.keep-all, feat.template-extract.scope.playbook-wording-option,
  feat.template-edit-with-chat.scope.make-a-document, feat.template-edit-with-chat.scope.manage-from-chat (all out); every
  `feat.*.step.*` and `feat.*.work.*` row; dec.2026-11-26.clavia-offers-the-template-that-fits; glossary word.template,
  word.template-field, word.placeholder, word.placeholder-style, word.contract-type, word.template-draft, word.published-version,
  word.template-publish, word.suggested-change, word.template-editor, word.template-commenter, word.template-conversation.
  Gone from feature-templates-library.md: feat.templates-library.step.maintain-a-template, .step.attach-one-to-a-request.
  The note's row for legal-template.update holds a cut id `feat.template-page.scope.w…` (line ~1282).
- **Journey writer**: J1 still names legal-template.create in journey.lena-keeps-the-template-library and journey.nora-asks-and-legal-delivers.

## Check state
`check.py prd --changed` on all my pages: 0 blocking except J3/J4/J9 (journeys, wave 4). The full run's other blocks are other
owners' (K85 x2, K24 placeholder-style kinds, K42 kinds-canvas vs kinds-chat-artifact, K12 chat-thread.template-thread, K26, K96,
K36 built pages, K65 change note).

## Choices made alone
- Load/cost options are guesses (the request gives none); each is a two-way main question, who [product, engineering].
- Every feature page has at least one out row; where the plan had none I added one from the request's own words or the Q5 answer.
- clavia-offers-the-template-that-fits is one-way (what Intake offers; a stored map goes), dated 2026-11-27 like the other plan-check answers.
