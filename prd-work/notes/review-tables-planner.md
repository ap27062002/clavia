# review-tables-planner

Job: plan the Review tables feature (Way 3: a new part, `prd/part-10-review-tables`, added to a book
that exists), from the PM request of 2026-11-30. Wrote two files only: `prd-work/plan-review-tables.md`
and this one. Nothing in `prd/` or `.claude/` was written. Nothing was committed.

## 1. Checked, not taken on trust

| claim | verdict | evidence |
|---|---|---|
| no code does Review tables | true | `prd-work/inventory-2026-11-30/inventory.json`: 44 things, 158 actions, 199 controls; none about review tables. `obj-lb-review-batch-answer` is an analysis test scorer (two actions, no screen); `screen.review.*` is the Word add-in's contract review |
| the prototype is readable from this worktree | **false** | `prototype/review-tables/` and `prototype/src/review-tables.js` are missing in `/Users/chandra/legal-brain-rt-book`; they exist in `/Users/chandra/legal-brain-rt/prototype` (branch `prototype/review-tables`). `proto` resolves to `../prototype` from `prd/` (README alias table), so every `proto:` quote fails K24 until the branch is merged |
| `area_by_part` has a part-10 row | false | `product-book.json` lists part-1 to part-9 only |
| the rail row names the Repository | **false** | `screens/part-1-chat.md` `screen.rail`: "New Chat, Playbooks, Templates and Intake"; `feat.repository-list.scope.menu-item` says the Repository is in the rail after Intake |
| the book has a question card | true | `chat-turn.r.question-card-*`, 13 rules on part-1-chat/chat-turn/00-about.md; `screen.question-card.*` |
| the canvas can hold a review table | false | `kinds-canvas.md`: playbook, request, template only |
| a Legal Admin can connect SharePoint in Settings | false | `dec.2026-11-12.one-company-connection` (Hitansh Chandra, one-way): "connected by the platform team, so the Upload menu lists only the sources already connected" → plan Q6 |
| the daily digest can list review-table rows | false | `dec.2026-11-27.the-daily-digest-ships-with-requests-only` (Nishtha Sharma, one-way); `legal-request.send-daily-digest.r.lists-the-requests-assigned-to-them` "and only those" → plan Q5 |
| Home's box takes only PDF, DOC, DOCX | false | `dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling` (Apoorva Ankit, one-way) → plan Q3 |
| a message sent while Clavia works is queued | false | `chat-thread.ask.r.one-typed-message-at-a-time`, `dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why` → plan Q4 |
| Home routes messages by kind | false | `chat-thread.ask.r.dispatch-is-by-prefix`, `.r.the-plan-is-the-first-written-one-that-matches`, `.r.the-fallback-says-it-found-nothing` → plan Q2 |
| the bell and email exist as notice channels | true | `legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email` |
| the @ menu and source picker already name Review tables | true | `feat.chat-composer.scope.source-picker`; `dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today`: the heading fills once a read exists, "with no new decision" |
| every plan quote of the request exists | true | `grep -cF` on 34 quotes, 2026-11-30; one fixed ("There are **no calculated columns**"); "you first have to create a new part…" is on two lines (the preamble and the answers): fine |
| the coverage map covers every request line | true | a script listed every non-blank line from 8 to 2035 but `---` (1,674, after the plan-check block was inserted at 1744–1753) and placed each: missing 0; 150 `n/a` with a reason; each plain-line copy (1762–2035) matched to the table row it copies by its joined cells |
| every action page of the map is in plan §4.1 | true | 96 action pages named by the map, all in §4.1; §4.1 adds 3 the map does not name (`legal-review-answer.read`, `legal-review-view.set-wrap`, `.show-column`) |

## 2. For the writers

- **Use the ids of plan §16.1 exactly.** Most rule ids under a section were made from the request line's
  own words (its first meaningful words), so they read rough in places
  (`legal-review-table.r.opens-menu-search-box-owners-tables`). Keep them: a writer who finds an id it
  cannot honestly hold (two rows the request says are one fact) writes it in its notes; it does not
  rename it alone. The integrator can rename with `rename_ids.py` after the run.
- **Write Part B's lists row by row** (the person's standing instruction): B2.1's 12 rows, B3.3's 18,
  B4's 10, B6's 13, B12's 8, B14's 33 and A30's 45 message rows each have their own id in §16. Never sum
  a list up; keep every message's words exactly.
- **The request wins over the prototype** (plan §9.3) and over its own decisions log where they differ
  ("the description is the later word and wins"); §16's notes name each older line it replaces (D4, E3,
  E10, F4, P5, P11, B6).
- **No `today` rule anywhere**: every page is `ours: no-code-yet`.
- **Quote the answers in chat for the decisions** (request lines 1739–1742), not the earlier rounds.
- **A message is a `.t.` row on the page that shows it**; a rule names it. On the two conventions pages
  exact words are examples (`.x.`).
- **Undo is a second call to the same action** (plan §0 choice 11): each page with Undo has its own undo
  rule; no Undo page.
- **Who may:** name one `legal-review-table.c.may-*` in every who-may rule (plan §2.2); "own rows" for a
  Review person is `legal-review-table.c.may-review-the-row`.
- **Where a precedent differs on purpose, do not cite it** (plan §4.3, last paragraph).
- **The plan check is answered (plan §A).** Its rows are `decided` under the six new decisions of plan
  §7.3; only `q.legal-review-table-files-left-out-words` and `q.legal-review-notices-and-the-switches`
  stay open from it.
- **No `proto:` source for now:** the prototype branch is not merged here; quote the request only.
- **R39:** `legal-review-answer.edit` (25 map ids) and `legal-review-row.add` (24) are near the cap; most
  of their typed-answer and picker ids are examples or `edge` rules. Split by trigger if still over.

## 3. Prototype quotes for the screens writer (checked with a substring search, 2026-11-30)

Words only; never a behaviour rule alone (K67). **They resolve only once `prototype/review-tables` is
in this worktree** (plan §10 row 24). Paths are under `/Users/chandra/legal-brain-rt/prototype/`.

| control | quote |
|---|---|
| rail item | proto:prototype/src/review-tables.js "Review Tables (rail item after Repository)" |
| New Review Table menu (Review a Vault is hidden: S1) | proto:prototype/review-tables/src/zzzzzz-list.js "New Review Table (Start in chat, Start from a template, Review a Vault)" |
| Create page heading | proto:prototype/review-tables/src/zzzzzz-list.js "Create New Review Table" |
| list search | proto:prototype/review-tables/src/zzzzzz-list.js "Search review tables" |
| list row menu (differs: S3) | proto:prototype/review-tables/src/zzzzzz-list.js "Open, Edit with Chat, Duplicate, Delete with U" |
| template picker | proto:prototype/review-tables/src/zzzzzz-list.js "Review table templates" |
| Show chat, Close table, Wrap text | proto:prototype/review-tables/src/4-table.js "Show chat" · "Close table" · "Wrap text" |
| Show hidden columns, Select all rows, Clear selection, Remove from table, Back to the table | proto:prototype/review-tables/src/4-table.js "Show hidden columns" · "Select all rows" · "Clear selection" · "Remove from table" · "Back to the table" |
| Upload a better copy | proto:prototype/review-tables/src/4-table.js "Upload a better copy" |
| Re-run row, Edit column | proto:prototype/review-tables/src/4-table.js "t: 'Re-run row'" · "t: 'Edit column'" |
| All verified | proto:prototype/review-tables/src/4-table.js "All verified" |
| Apply filters, Turn into a group | proto:prototype/review-tables/src/4b-filter.js "Apply filters" · "Turn into a group" |
| Preview on 5 | proto:prototype/review-tables/src/zzzz-pv.js "Preview on 5" |
| Save and re-run | proto:prototype/review-tables/src/5-dialogs.js "'Save and re-run' : 'Save'" |
| Re-read the N verified answers too | proto:prototype/review-tables/src/zzzzzzzzzzz-cqedit.js "Re-read the " |
| Copy link, PDF report | proto:prototype/review-tables/src/5-dialogs.js "Copy link" · "PDF report" |
| Save as template | proto:prototype/review-tables/src/8c-save-share.js "t: 'Save as template'" |
| Save to Vault (hidden: S1) | proto:prototype/review-tables/src/8c-save-share.js "'Save to Vault'" |
| Add from Vault (Add from Repository: S1) | proto:prototype/review-tables/src/3d-attach.js "'Add from Vault'" |
| re-run outcomes | proto:prototype/review-tables/src/zzzzzzzzzzzzzzz-rerun.js "Answer remains same" · "Re-run found a different answer" |
| Review your N | proto:prototype/review-tables/src/8e-review.js "'Review your ' + my" |
| Restricted | proto:prototype/review-tables/src/zy-v3.js "restricted: ['Restricted'" |

Not found in the prototype (the request names them; quote the request): "Add from Repository", "Move
left", "Move right", "All status", "Clear filters", "No longer in the folder", "Add and read them",
"Not found", "Everyone in Legal", "Something else".

## 4. Requests to other owners

| to | request |
|---|---|
| the coordinator | before wave 1: add `"part-10-review-tables": "Review Tables"` to `product-book.json` `atlas.options.area_by_part` (and the Atlas Area option, and an `assignee_by_part` row if the file has one); add `part-10-review-tables` to the repo CLAUDE.md's fixed list of parts; merge branch `prototype/review-tables` into `prd/review-tables` so `proto:` quotes resolve; ask the person the six questions of plan §15 and save the answers at the foot of the request |
| the integrator | the change note `chg.2026-11-30.review-tables-feature`: `added` every id of plan §1.2, §2.2, §4.1, §5, §7 and §16.1; the cross-part rows of plan §10 under `changed`, those waiting on Q2–Q6 under `later:`; `removed: []` |
| rt-front-pages | `prd-work/findings/part-10-review-tables.md` with the four rows of plan §14 |
| the reviewer | check that Part B's lists are written row by row (B2.1, B3.3, B4, B6, B12, B14, A30), that the 13 "Fixes the prototype" lines are each a rule, and that no rule rests on `proto` alone |

## 5. The plan-check questions (answered 2026-11-30, plan §A)

- Q1 the lists, depth and where Clavia's chat-only replies live: answered "Keep all in part-10" (legal-review-chat/).
- Q2 B2.1's Home routing against part-1's Home jobs and fallback, and the greeting for Non-legal people.
- Q3 Home's box takes any type (28 Nov decision) against B2.6's PDF, DOC and DOCX only.
- Q4 review-table rows in the daily digest against "requests only" of 27 Nov (numbered as the saved block).
- Q5 "waits its turn" against the busy box of 29 Nov.
- Q6 an unconnected SharePoint or Google Drive shown off with "Connect … in Settings" against "connected
  by the platform team" and not listed (12 Nov).

## 6. How the coverage map was made

A script read the request line by line, gave each line one home page by its section (a table of line
ranges to a page and an id prefix), and an id per line: a fixed id for headings (the feature's scope
row), table rows (states, kinds, conditions, screen controls, text rows) and every line a writer would
otherwise split wrongly (about 600 lines given by hand), and for the other bullets an id made from the
line's own first meaningful words under its prefix. Each id's page is worked out from the id itself, so
§16.1 lists every id under the page that must define it. Each plain-line copy at the foot was matched to
the table row it repeats by its joined cells and given the same ids. The script lived in the session's
scratchpad and is not kept; the map in the plan is the result.

## 7. Revision after the plan check (2026-11-30)

- **Q1 "Keep all in part-10":** the 19 part-1 pages became `legal-review-chat.*` in
  `prd/part-10-review-tables/legal-review-chat/` (ids: `chat-thread.review-<x>` → `legal-review-chat.<x>`,
  `chat-turn.review-offer-suggestions` → `legal-review-chat.offer-suggestions`, `canvas.open-review-table` →
  `legal-review-chat.open-a-table`; the two `chat-thread.r.*` review rules and the B5.1–B5.2 rows moved to
  `legal-review-chat.r.*`). Why it is a thing: split-rule legs 1 (a person asks in it; the table open beside
  it changes) and 2 (`legal-review-table.l.chat` stores its id); no table of its own, as part-1's `canvas`
  (`dec.2026-10-29.a-thing-with-no-table`), `stored_as` n/a, linked to `chat-thread` by
  `legal-review-chat.l.chat-thread`. Its 00-about is written by rt-thing-writer-b in wave 1, then owned by
  rt-chat-writer. Part-1 keeps: two kinds rows, `canvas.l.review-table`, `canvas.set-width`'s new start,
  the artifact card's action cell, one see sentence on chat-thread/00-about, one new rule on ask.md.
- Six new decision pages (plan §7.3): 15 in all, 9 one-way; `dec.2026-11-30.the-daily-digest-has-a-review-table-section`
  replaces `dec.2026-11-27.the-daily-digest-ships-with-requests-only` (K85: repoint every live row citing it).
- The coverage map was rebuilt with the same script, ids renamed as above, the plan-check block's 8 rows added,
  and every line after 1743 renumbered by 11.
- No folder or file has two owners: legal-review-chat/ is rt-chat-writer's only; part-1's changed files are
  rt-crosspart's only.
