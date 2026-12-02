# cf-front — the seven feature pages and the screens rows

Written 2026-12-02 on branch `book/chat-flows-58`, from `prd-work/pm/request-2026-12-02-chat-flows.md`,
`prd-work/plan-chat-flows.md`, `prd/changes/open/chg.2026-12-02.chat-flows.md`, the seven writers'
notes files and `prd-work/check/round-1.txt`. Eight files written and nothing else touched. No
build.py, no full check, no git.

## 1. The eight files

| file | what is on it |
|---|---|
| prd/part-1-chat/feature-chat-how-it-asks.md | 10 in rows, 4 out rows, 4 steps, 10 work rows |
| prd/part-1-chat/feature-chat-redline-journeys.md | 8 in rows, 4 out rows, 9 steps, 1 work row |
| prd/part-1-chat/feature-chat-drafting-and-templates.md | 6 in rows, 3 out rows, 8 steps, 1 work row |
| prd/part-1-chat/feature-chat-from-a-request.md | 6 in rows, 3 out rows, 7 steps, 1 work row |
| prd/part-1-chat/feature-chat-the-note.md | 4 in rows, 3 out rows, 4 steps, 1 work row |
| prd/part-1-chat/feature-chat-outputs-from-one-analysis.md | 5 in rows, 4 out rows, 3 steps, 7 work rows |
| prd/part-1-chat/feature-chat-unlock-a-locked-file.md | 2 in rows, 4 out rows, 5 steps, 1 work row |
| prd/screens/part-1-chat.md | 7 screen rows, 29 control rows, 60 screen-case rows, all below the build block |

All seven are `depth: full`, `status: draft`, `part: part-1-chat`. Every page holds a table or a
`None: <reason>` under each of the seven headings; sections 5 and 6 are `None:` on all seven, with
the reason written out. No rule, example, ripple or part-way row is on any of them (K32 is 0).

## 2. The 36 scope rows, all marked `in`

Every id is the one the writer's own front matter already names, letter for letter. I changed none
of them and invented none.

- **feat.chat-how-it-asks**: `.scope.one-question-per-card`, `.a-list-at-once`, `.the-work-log`,
  `.the-receipt`, `.the-connector-gate`, `.the-draft-and-its-fields`, `.citations`,
  `.follow-on-actions`, `.what-it-read-and-assumed`, `.what-it-cannot-do`
- **feat.chat-redline-journeys**: `.scope.one-document-one-playbook`, `.the-clause-reading`,
  `.the-ripples`, `.a-batch`, `.the-signed-agreement-yardstick`, `.two-versions-compared`,
  `.another-playbook-pass`, `.several-playbooks-at-once`
- **feat.chat-drafting-and-templates**: `.scope.draft-from-a-template`, `.draft-from-a-file-of-values`,
  `.make-a-template`, `.translate-a-template`
- **feat.chat-from-a-request**: `.scope.status`, `.update`, `.the-day`, `.negotiation-help`,
  `.open-requests-summary`
- **feat.chat-the-note**: `.scope.write-a-note`, `.my-habits`, `.a-correction-kept`,
  `.how-they-negotiate`
- **feat.chat-outputs-from-one-analysis**: `.scope.the-chooser`, `.output-negotiation-map`,
  `.output-findings-json`, `.output-memo-export`
- **feat.chat-unlock-a-locked-file**: `.scope.unlock-card`

**Five more `in` rows carry no action of their own**, because the work has one home elsewhere and
these rows exist so a journey or a promise is not homeless:
`feat.chat-drafting-and-templates.scope.a-covering-note-for-a-draft` (flow 31, written by
chat-turn.draft-an-email), `.scope.every-value-says-where-it-came-from` (the chip and the ink),
`feat.chat-from-a-request.scope.redline-from-a-ticket` (flow 37, written on
chat-thread.redline-against-a-playbook, as cf-request asked),
`feat.chat-outputs-from-one-analysis.scope.the-six-built-elsewhere` (the six of the eleven whose
builders keep their home on feat.chat-flows, as cf-outputs asked) and
`feat.chat-unlock-a-locked-file.scope.said-once-with-everything-else-blocked` (her principle 6,
written on chat-turn.say-what-it-cannot-do, as cf-unlock asked). No action names any of the five, so
K78's one-home rule is untouched.

**Twenty-five `out` rows**, every one with a reason, eight of them `later: <when>` (K111): the
Something else row, a per-clause direction, a batch past the limit, long field runs as one card, a
translation becoming one of ours, the wider reading of "wherever the user is an admin", a kept
profile of how somebody writes, addressing the internal email, and a lock that only stops editing.
cf-unlock's requested out row for the Templates upload is
`feat.chat-unlock-a-locked-file.scope.the-templates-upload`, naming
`q.chat-thread-unlock-a-locked-file-which-surfaces` and the collision F-2026-12-02-854786.

## 3. The screens page: 7 screens, 29 controls, 60 cases

Every row is below the `<!-- made by build.py -->` block. The seven screen rows went onto the end of
the existing Screens table; the 29 controls are a group of their own, `### The chat flows' own
surfaces`, at the foot of the Controls section; the 60 case rows went onto the end of the Screen
cases table.

**Screens** (all `ours: not built yet`, all sourced from her PRD): `screen.chat-question-card`,
`screen.list-card`, `screen.work-log`, `screen.connector-gate`, `screen.field-panel`,
`screen.receipt-line`, `screen.unlock-card`.

**`screen.chat-question-card` is deliberately not `screen.question-card`.** The action page
`chat-turn/ask-one-question.md` names `screen.chat-question-card` in its screen-text table, which is
what K03 was failing on, and cf-asks' own section 6 says why the two are different cards: the built
one holds up to four questions with keys 1 to 4 and step dots, for the template and review-table
flows, and hers holds exactly one question with keys 1 to 9 and a pager. Both rows now stand, and
the row for the new one names `q.chat-asks-one-card-or-two-across-the-template-flows` as the
question that would merge them. The same reasoning gives `screen.work-log` its own id beside
today's `screen.trace`, and `screen.receipt-line` its own beside nothing.

**Controls.** `screen.chat-question-card`: `.title`, `.body`, `.option`, `.key`, `.pager`, `.stop`.
`screen.list-card`: `.title`, `.body`, `.select-all`, `.row`, `.picker`, `.mapping-required`,
`.apply`. `screen.work-log`: `.heading`, `.step`, `.step-aside`, `.correct-whose-paper`.
`screen.connector-gate`: `.message`, `.connect`, `.reconnect`. `screen.field-panel`: `.row`,
`.source-line`. `screen.unlock-card`: `.password`, `.unlock-it`, `.leave-it-out`, `.add-it-again`,
`.pager`. Plus `screen.chat-habits.turn-off` (cf-note's id, kept letter for letter) and
`screen.composer.repository-row` (cf-redline's own suggestion, action `chat-thread.attach-context`).

**Ten of the 29 reach an action; the other nineteen say `no action:` with the reason.** The ten are
`.option` (`chat-thread.ask or chat-thread.update-a-request-from-chat`), `.key` and `.apply` and
`.correct-whose-paper` (`chat-thread.ask`), the four unlock answer rows and the masked field
(`chat-thread.unlock-a-locked-file`), `screen.chat-habits.turn-off`
(`chat-thread.read-my-habits`) and `screen.composer.repository-row`
(`chat-thread.attach-context`). Pressing an option answering a question reaches `chat-thread.ask`
the way `screen.question-card.next` and `.skip` already do, which is the book's own precedent.

**I invented no control no notes asked for.** Three things the notes asked for were deliberately
*not* added, and each is a judgement the integrator may want to reverse:
- **No id per follow-on pill.** cf-draft and cf-request would like Keep this as a template, Publish
  for everyone, An email to send it with, As a document and As a dashboard to be separate ids.
  `screen.bot-turn.follow-up` is still one row for all of them, as it is for every other reply's
  pills on this surface, so splitting it is a change to rows I do not own as well as to mine.
- **No `screen.chat-habits` screen row** to go above `screen.chat-habits.turn-off`. The switch sits
  on a habit line inside `screen.bot-turn`; adding a screen row for it would owe eight screen cases
  for something that is not a screen. The control's `where` cell says where it sits instead. If the
  integrator would rather it were `screen.bot-turn.habit-switch`, cf-note offered to change the key.
- **No row for the Start again card** (cf-redline). Start again is an option on a question card, so
  `screen.chat-question-card.option` already covers the press.

**Screen cases.** Eight kinds for each of the seven screens, plus the four `loads-in-pieces` extras
for `screen.work-log` and `screen.unlock-card`, whose `loads-in-pieces` rows are answered rather
than `n/a`. Every `speed` row is `n/a: <reason>` — no target is written for part-1 and none of these
surfaces makes a read of its own — so no new target is owed anywhere (K83 is 0). Two cases cf-unlock
asked me to point at its page do: `screen.unlock-card.k.dialogs` and `.k.where-items-show` both name
`chat-thread.unlock-a-locked-file.r.one-card-per-file-and-never-a-list`. The keyboard cases name
cf-asks' three questions (`q.chat-asks-a-list-by-keyboard`, `q.chat-asks-work-log-by-keyboard`) and
his example (`chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move`), and
`screen.unlock-card.k.keyboard` names **one new question of mine**, `q.chat-unlock-card-by-keyboard`,
written on `feature-chat-unlock-a-locked-file.md` because a masked field nobody can reach from the
keyboard is a password nobody can type. It is two-way, level main, `who: [product]`.

## 4. Load and cost (K86)

Her PRD gives no number for any of it, so each feature carries **one load question and one cost
question of its own**, fourteen in all, each `level: main`, `door: one-way`,
`default_if_no_answer: wait`, `who: engineering`, in the same shape as
`q.chat-composer-load-in-numbers` and `q.chat-composer-cost-in-numbers`, which is the model this book
already uses:

`q.chat-how-it-asks-load-in-numbers` / `-cost-in-numbers`,
`q.chat-redline-journeys-load-in-numbers` / `-cost-in-numbers`,
`q.chat-drafting-and-templates-load-in-numbers` / `-cost-in-numbers`,
`q.chat-from-a-request-load-in-numbers` / `-cost-in-numbers`,
`q.chat-the-note-load-in-numbers` / `-cost-in-numbers`,
`q.chat-outputs-from-one-analysis-load-in-numbers` / `-cost-in-numbers`,
`q.chat-unlock-a-locked-file-load-in-numbers` / `-cost-in-numbers`.

They are one pair per feature rather than one pair for all seven because the shapes differ: a batch
redline's load is documents per run, the note's is a mailbox read per draft, the chooser's is how
many of the eleven one analysis becomes, and the unlock card's is how often a locked file turns up at
all. K86 counted 32 before and counts 8 now, and the eight left are feat.chat-ask, feat.chat-canvas,
feat.chat-flows and feat.chat-threads, which are nobody's in this change.

## 5. Every one of the 59 journeys is reached

`kind.chat-flow.flow-1` to `flow-59`: **all 59 ids are named on my pages**, so none of them is
written-but-unreachable. They sit in the scope row of the feature that owns the work, and the ones
that exist only as a start are named on the step row that is there for them:
`flow-11` on the list-card step of feat.chat-how-it-asks, `flow-01` to `flow-05` and `flow-16` to
`flow-18` on the six start steps of feat.chat-redline-journeys, `flow-24` on the precedent step of
feat.chat-drafting-and-templates, `flow-39` on the agree-the-change step of feat.chat-from-a-request,
`flow-44` and `flow-45` on the two asking steps of feat.chat-the-note, and `flow-59` on the attach
step of feat.chat-unlock-a-locked-file. Seven of them are reached through a row with no action of its
own (`flow-31`, `flow-37`, `flow-48` to `flow-51`, `flow-53`, `flow-55`), which is what those five
rows of section 2 above exist for.

**No journey is unreachable, so there is nothing to report under the plan's rule.**

## 6. The rows I want changed on feat.chat-flows

I did not touch `prd/part-1-chat/feature-chat-flows.md`. These are the exact rows and the exact
pointers, for the integrator. No id is renamed and nothing is marked `out`: each row keeps its `in`
mark, and its `what` cell gains the sentence that says where the job's cases now live, so one fact
keeps one home.

| row | what to add to its `what` cell |
|---|---|
| feat.chat-flows.scope.job-playbook-redline | Since chg.2026-12-02.chat-flows every case of this job lives under feat.chat-redline-journeys: one document against one playbook on feat.chat-redline-journeys.scope.one-document-one-playbook, which is now chat-thread.redline-against-a-playbook's home, the reading on .the-clause-reading, the ripples on .the-ripples, a batch on .a-batch, a signed agreement as the yardstick on .the-signed-agreement-yardstick, a later pass on .another-playbook-pass and several playbooks at once on .several-playbooks-at-once |
| feat.chat-flows.scope.job-compare-two-versions | Since chg.2026-12-02.chat-flows the comparison's cases live on feat.chat-redline-journeys.scope.two-versions-compared, which is now chat-thread.compare-two-versions' home; the job question coming first, and that a comparison judges nothing, are written there |
| feat.chat-flows.scope.job-draft-from-a-template | Since chg.2026-12-02.chat-flows the drafting cases live under feat.chat-drafting-and-templates: from a template on .scope.draft-from-a-template, which is now chat-thread.draft-from-a-template's home, from a file of values on .draft-from-a-file-of-values, making one on .make-a-template and translating one on .translate-a-template. What this row still owns is the draft's own place beside the conversation under dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation, which her new PRD collides with: q.chat-thread-draft-from-a-template-what-fills-a-field and q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request |
| feat.chat-flows.scope.job-issues-list | Since chg.2026-12-02.chat-flows an issues list made from a redline is one of the eleven, reached through feat.chat-outputs-from-one-analysis.scope.the-chooser; this row keeps the job started in its own words |
| feat.chat-flows.scope.job-memo-from-a-document | Since chg.2026-12-02.chat-flows a memo made from a redline, and the same memo as a PDF or as Markdown, are three of the eleven, reached through feat.chat-outputs-from-one-analysis.scope.the-chooser, whose file formats are on feat.chat-outputs-from-one-analysis.scope.output-memo-export |
| feat.chat-flows.scope.job-my-actionables | Since chg.2026-12-02.chat-flows the chat's own day, ordered by what goes wrong if nobody touches it today, is feat.chat-from-a-request.scope.the-day; what this row owns is the actionables inbox chat-thread.gather-my-actionables builds, and the two must not widen what a person may read: q.chat-thread-plan-my-day-wherever-the-user-is-an-admin |
| feat.chat-flows.scope.output-table | These four builders keep their home here, and chg.2026-12-02.chat-flows adds the chooser that reaches them after a redline, feat.chat-outputs-from-one-analysis.scope.the-chooser |
| feat.chat-flows.scope.output-deck | As output-table: the builder stays here and the chooser that reaches it is feat.chat-outputs-from-one-analysis.scope.the-chooser |
| feat.chat-flows.scope.output-document | As output-table, and it is the home of the memo's own file formats, which feat.chat-outputs-from-one-analysis.scope.output-memo-export points at rather than restates |
| feat.chat-flows.scope.output-email | As output-table, and both outward emails of the eleven are drafted here: the covering note and the one written from the last three rounds |

Two more things on that page the integrator should look at once the pointers are in:
- **its own counts in prose.** The page says how many jobs and how many outputs the surface has. K43
  reads a count that names its list, so adding sentences is safe, but the reader is owed the seven
  new features in its opening paragraph.
- **K95 warns once on it already** (one of its steps pairs a control with an action whose start has
  moved). It warns at its listed count and does not block; it is not one of my rows.

## 7. What I believe I cleared, measured with `check.py prd --changed`

| block | before | now |
|---|---|---|
| K03 every id used is defined | 62 | **0** |
| K78 every live action has one home feature row marked in | 36 | **0** |
| K65 the change note is half-applied | 7 | **0** |
| K86 every feature in says its load and its cost | 32 (warn) | **8 (warn)**, none of them this change's |
| K72 every screen's cases | 0 | **0** with 7 new screens |
| K32, K44, K48, K14, K111, K43, K42 | 0 | **0** |

J4 and J9 still count 35 and 11 and are `prd/journeys.md`'s, which another pass handles; I edited
nothing there. The screen rows and step rows those passes need are now on disk.

## 8. Four things for the integrator

1. **`chat-turn.keep-the-receipt` was renamed to `chat-turn.leave-a-receipt`** while this run was
   going on (the page carries `old_ids: [chat-turn.keep-the-receipt -> chat-turn.leave-a-receipt]`).
   My pages name the live id. The change note's `added:` list and its row table still say
   `chat-turn.keep-the-receipt`, and cf-asks' notes do too; the note owes that rename.
2. **`screen.question-card` and `screen.chat-question-card` are two cards** on one surface until
   somebody answers `q.chat-asks-one-card-or-two-across-the-template-flows`. If the answer is one
   card, seven control rows of mine and four built rules of the template flows merge, and the change
   note needs them in `changed`.
3. **The thing pages still owe their verb rows** (K12 counts `chat-thread`). Every writer put its
   rows in its own notes file for one pass, as the plan says; mine adds none, because a feature page
   and a screens page define no verb.
4. **Two of K03's 62 were never mine and are already gone.** Round 1 listed
   `x.the-card-is-shown-and-nothing-is-written-yet` and `x.three-changes-are-one-card` on
   `chat-thread/update-a-request-from-chat.md`, two example ids written with no action prefix. They
   have since been corrected on that page, so nothing of the 62 is left open: the other 60 were the
   feature rows and the screen rows of these eight files.
