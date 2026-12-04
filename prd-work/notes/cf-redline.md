# cf-redline — notes

Agent: cf-redline. Feature: `feat.chat-redline-journeys`. Source: Apoorva Ankit's PRD of
2026-12-02 (`prd-work/pm/request-2026-12-02-chat-flows.md`), her sections 4 (R1 to R6), 5.1 and the
principles of her section 1 that bear on a redline (2, 5, 7 to 15).

Eight pages written, all in `prd/part-1-chat/chat-thread/`: `redline-against-a-playbook.md` and
`compare-two-versions.md` changed, and `settle-a-clause-reading.md`, `settle-a-ripple.md`,
`redline-a-batch.md`, `redline-against-a-signed-agreement.md`, `run-another-playbook-pass.md`,
`redline-against-several-playbooks.md` added. One decision page added:
`prd/decisions/dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text.md`.

Nothing from her PRD is `today` on any of them (K48; her PRD is a prototype on made-up data). No
rule that was already on the two changed pages had `status: today`, so none was moved: the five
rules of the redline page and the three of the comparison page keep the `decided` status and the
`pm:request-2026-11-18-chat-prd.md` sources they had. All 101 `pm:` quotes on my nine files were
verified with `grep -F` against the file they cite.

## 1. For cf-front — feature scope rows I name (K78)

Each of my eight pages names one home feature on `feat.chat-redline-journeys`. These eight rows
must exist in that page's "2. In and out" table, marked `in`:

| scope row id | the page it is the home of |
|---|---|
| feat.chat-redline-journeys.scope.one-document-one-playbook | chat-thread.redline-against-a-playbook |
| feat.chat-redline-journeys.scope.the-clause-reading | chat-thread.settle-a-clause-reading |
| feat.chat-redline-journeys.scope.the-ripples | chat-thread.settle-a-ripple |
| feat.chat-redline-journeys.scope.a-batch | chat-thread.redline-a-batch |
| feat.chat-redline-journeys.scope.the-signed-agreement-yardstick | chat-thread.redline-against-a-signed-agreement |
| feat.chat-redline-journeys.scope.two-versions-compared | chat-thread.compare-two-versions |
| feat.chat-redline-journeys.scope.another-playbook-pass | chat-thread.run-another-playbook-pass |
| feat.chat-redline-journeys.scope.several-playbooks-at-once | chat-thread.redline-against-several-playbooks |

Both changed pages moved their home here, as the plan's owners table has it: the redline page from
`feat.chat-flows.scope.job-playbook-redline` and the comparison page from
`feat.chat-flows.scope.job-compare-two-versions`. The change note says `feat.chat-flows` is changed
so that its scope rows name the seven new features as where each job's cases now live, so those two
rows of `feat.chat-flows` need that pointer rather than an action of their own (K78 allows exactly
one home per action). If cf-front would rather leave those two homes where they were, the eight new
rules on the redline page and the three on the comparison page take a rule-block
`feature: feat.chat-redline-journeys.scope.<row>` key instead; I did not do that, because the plan
puts all eight pages in this feature.

## 2. For cf-front — screen controls

Controls my `started_from` rows cite, all of which already exist on `prd/screens/part-1-chat.md`:
`screen.composer.send`, `screen.composer.upload-file`, `screen.composer.drive-row`,
`screen.composer.source-window`, `screen.composer.box`.

**One control id is missing and I did not invent it.** Her flow 2 starts a redline from a file
picked in the Repository, and the composer's add menu in this book has no Repository row: the menu
has `screen.composer.upload-file`, `screen.composer.web-search`, `screen.composer.deep-research`,
the four drives under `screen.composer.drive-row`, the Use group and the Create group. The PM's own
list of seven ways in (`dec.2026-12-02.add-files-has-seven-ways`) holds Add from Repository, and
`dec.2026-11-29.the-add-menu-holds-the-pms-list` names it too. Please add the control row (I would
call it `screen.composer.repository-row`, action `chat-thread.attach-context`); I will then add it
to `started_from` on `redline-against-a-playbook`. Until then that start is written in prose in
section 1 of that page, with her quote, and is not a `started_from` value.

Controls these eight pages need rows for, which no screen page has yet, all of them on the question
card and the list card the chat-turn pages describe (cf-asks owns those pages; cf-front owns the
rows):

- the question card's option rows and number keys, for: whose paper, which side, which position,
  the history card, each reading doubt, each definition or deferral doubt, each ripple, each
  collision between two playbooks, each effect card of a later pass, the job question of a
  comparison, which document is the yardstick, a topic answered twice, which playbook an unclear
  document is read against, how to work through a batch, and run the ones I can read.
- the pairing list card for a batch ("Which playbook for which document"), its select-all, its row
  pickers, its Mapping required group and its counting primary.
- the tick that puts a document left out of a batch back in.
- the tap that corrects whose paper it is, on a document's row and in the work log.
- the pill Keep this as a playbook, offered once after a run whose playbook was a file or a signed
  agreement.
- the card that offers Start again, with nothing kept, after a playbook read from the wrong end.

Every page's "7. Screen text that must match" therefore says `None yet` with that reason, and the
rows are written once the control ids exist. Nothing in `prd/screens/` was edited by me.

## 3. Case kinds I added that `CASES.md` does not list

- `stop` — on `chat-thread.settle-a-clause-reading`. Her open decision 11: the question card has a
  stop (the cross and Escape) and none of the 58 flows offers it, so a person cannot walk away from
  a card. It is a "what happens when the person leaves part way" case; closest listed kind is
  `part-done`, which K26 asks only of an action whose `writes_fields` reach more than one thing, and
  these actions write no field. If it is worth every app, it belongs in `CASES.md` as its own kind.
- `how-many-passes` — on `chat-thread.run-another-playbook-pass`. A limit case, like `read-cap` but
  about how many times the same work may be stacked rather than how many rows are read.

## 4. Pages I split, and why

The plan had already split the reading and the ripples out of R1 for R39. I needed no further
split, but the counts are close, so they are worth recording. Main rules per page (a rule with no
`level` key is main):

| page | rules | main | edge |
|---|---|---|---|
| redline-against-a-playbook | 14 | 8 | 6 |
| settle-a-clause-reading | 9 | 6 | 3 |
| settle-a-ripple | 6 | 5 | 1 |
| redline-a-batch | 12 | 8 | 4 |
| redline-against-a-signed-agreement | 7 | 6 | 1 |
| compare-two-versions | 6 | 6 | 0 |
| run-another-playbook-pass | 7 | 7 | 0 |
| redline-against-several-playbooks | 4 | 4 | 0 |

`redline-against-a-playbook` and `redline-a-batch` are at the ceiling. If either gains a rule, the
next split is: the setup run (history, whose paper, which side, which position) out of the redline
page, and what cannot be read (not ours to mark up, the archive, the scan) out of the batch page.

## 5. Flags for the integrator

- **A comparison and a playbook.** `q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook`
  (open, from the shared Chat prototype) has a comparison marking each of their edits that breaks a
  playbook. Her PRD of 2026-12-02 says a comparison reads no playbook and judges nothing. I wrote
  her rule (`chat-thread.compare-two-versions.r.a-comparison-judges-nothing-and-asks-none-of-the-redlines-questions`)
  and left that question open, because what it really asks about is the follow-up pills, which are
  not mine. Whoever answers it must not put a playbook back inside the comparison itself: the
  judging is `chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it`.
- **D5 has no decision page, so `replaces:` names nothing.** The plan's rule 5 asks each new
  decision to name `replaces:`. Her D1 to D5 of 28 November are in no answer log and have no
  decision page in this book, so there is no decision id for the key to hold, and K85 would block an
  invented one. `dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text` therefore keeps D5
  readable in its prose — what D5 said, and what replaced it — and carries no `replaces:` key. If
  the integrator would rather have the key, D5 needs a decision page of its own first.
- **The locked file.** `chat-thread.redline-a-batch` names `chat-thread.unlock-a-locked-file`
  (cf-unlock's) for the password card and says the prototype hands the file back. I wrote no rule
  about the password, the field or the three tries, and nothing on my pages depends on
  F-2026-12-02-854786 being settled.
- **The eleven outputs.** Her open decision 14 is written as the target it misses, in prose on
  `redline-against-a-playbook` beside the follow-ups rule, pointing at
  `chat-thread.make-something-else-from-this` (cf-outputs'). I wrote no rule for the chooser.
- **Flow 37.** It is a start row and a prose paragraph on `redline-against-a-playbook`, not a page,
  as the plan says. The request's own fields and filing a redline back as the next version stay
  part-4-requests' (`obj-lb-request`), reached only by the pill a person presses.

## 6. Questions I opened (thirteen), all two-way

On my pages: `q.chat-thread-redline-who-may-redline-what` (her open decision 6),
`q.chat-thread-settle-a-clause-reading-how-many-doubts`,
`q.chat-thread-redline-which-questions-may-be-walked-away-from` (her 11),
`q.chat-thread-settle-a-ripple-how-many-ripples`,
`q.chat-thread-redline-a-batch-how-many-is-too-many` (her 5),
`q.chat-thread-redline-a-batch-a-direction-per-clause` (her 8),
`q.chat-thread-redline-a-batch-a-remembered-answer-for-how-to-work-through-them` (her 13),
`q.chat-thread-redline-a-batch-what-a-scan-ends-in` (her 1),
`q.chat-thread-redline-keep-a-file-as-a-playbook` (her 4),
`q.chat-thread-run-another-playbook-pass-the-other-two-effects` (the prototype's gap against her
rule 9), `q.chat-thread-run-another-playbook-pass-re-asks-the-setup-run` (her 9),
`q.chat-thread-run-another-playbook-pass-how-many-passes`,
`q.chat-thread-redline-against-several-playbooks-how-many-playbooks-at-once`.

None of them is a one-way door, so none has `default_if_no_answer: wait`: her four one-way doors
(2, 7, 16, 17) are the password, what the thread keeps, the shared draft template and what is
recorded, and all four sit on other agents' pages. Each of mine carries her own recommendation as
the recommended option where she gave one, and the prototype's way where the tag is `Prototype`.

## 7. Ids I needed and did not find

- A control id for Add from Repository in the composer's add menu (section 2 above).
- A decision id for D5 (section 5 above).
- `feat.chat-redline-journeys` and its eight scope rows do not exist yet; cf-front writes them
  (section 1). Until then K78 fails on all eight pages, by design of the plan's split of work.
