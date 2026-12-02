# cf-fix-draft: round-1 check failures on the ten drafting, output and unlock pages

Branch `book/chat-flows-58`. The ten files owned here:

- `prd/part-1-chat/chat-thread/draft-from-a-template.md`
- `prd/part-1-chat/chat-thread/draft-from-a-file-of-values.md`
- `prd/part-1-chat/chat-thread/make-a-template.md`
- `prd/part-1-chat/chat-thread/translate-a-template.md`
- `prd/part-1-chat/chat-thread/make-something-else-from-this.md`
- `prd/part-1-chat/chat-turn/build-a-negotiation-map.md`
- `prd/part-1-chat/chat-turn/write-findings-as-json.md`
- `prd/part-1-chat/chat-turn/export-the-memo.md`
- `prd/part-1-chat/chat-thread/unlock-a-locked-file.md`
- `prd/decisions/dec.2026-12-02.a-locked-file-is-asked-for-its-password.md`

No fact was changed. No rule's status moved, no rule became `today`, no quote was added, moved or
edited. Every edit is shape: a wrapped statement rejoined, an `ears` kind corrected, a case cell cut
back to the one id it points at with its reasoning moved into prose under the same table, a question
taken out of a `questions:` key with a paragraph on the page that says why, a row that now names the
decision which left its rule standing, and a sentence that stopped being written twice.

## Fixed

### K21 — 25 instances (23 wrapped statements, 2 wrong `ears`)

**What K21 really asks.** `check.py`'s `rule_sentence()` reads **the last line with text above the
rule block**, not the whole paragraph, and `k21()` then looks for the heading within the four lines
above the block. So a statement hard-wrapped over three lines fails twice: the last line starts with
a word out of the middle of the sentence, and the `#### <id> · <title>` heading has fallen more than
four lines up. Both messages in round-1 are the same fault seen twice. The house style on the pages
that pass is one statement, one source line, however long — see
`chat-thread.draft-from-a-template.r.never-invent-a-value`, which already read that way.

Rejoined onto one line, word for word, nothing reworded and nothing moved out:

- `make-something-else-from-this`: 4 rules
- `build-a-negotiation-map`: 4 rules
- `write-findings-as-json`: 2 rules
- `export-the-memo`: 2 rules
- `unlock-a-locked-file`: 11 rules

Two `ears` kinds were wrong for the words the rule already used:

- `chat-thread.unlock-a-locked-file.r.a-locked-file-is-asked-for-its-password` had `ears: both`,
  which is not in `parse.py`'s map. Its statement is "**While** ..., **when** ...", so `complex`.
- `chat-thread.unlock-a-locked-file.r.which-surfaces-the-card-serves` and
  `chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded` had
  `ears: unwanted` (which asks for **If**) over statements that open **Where**. Both are now
  `optional`. The statements were not touched: **Where** is the right keyword for a rule about the
  case in which a thing is so, and these two are exactly that.

### K51 — 3 instances (all three on these pages)

Each was a `decided` rule carrying an open one-way door in its `questions:` key, where the door
settles where the thing goes and not what the rule says. In each the question came out of the key and
a paragraph went in under the rule saying so, naming the door and what it still decides. No rule
sentence changed and no question was closed, reworded or given an answer.

- `chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed` dropped
  `q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request`. The door picks whether
  the pill may file a chat's draft on a request as its next version. Her two sentences — the turn
  ends by saying nothing is sent and nothing is signed, and nothing is written, tagged, saved, filed
  or sent until a person presses something — hold under either reading, because filing on a request
  is itself a press. The question is unchanged and still names the rule in its own `blocks:` key, so
  K23 still has it blocking a row that exists, and a reader still finds the door from the rule.
- `chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent` dropped
  `q.chat-thread-translate-a-template-what-the-translation-becomes`. That door picks between a
  document kept beside the conversation and a draft template of ours in that language. The warning
  this rule puts on the face of the document travels with it either way.
- `chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place` dropped
  `q.chat-turn-where-an-output-is-kept`. That door picks who may open an output's record, how long it
  lives and whether erasing the conversation erases it. The question lives on
  `chat-turn.write-a-document` and lists eight rules under `blocks:`; this rule was never one of
  them, so nothing on that page needed changing either.

### K26 — 12 instances

Every one was a case cell holding `<id>: <a sentence or three of reasoning>`. `k26()` takes the cell
whole: it must be one rule, example or question id, or `n/a: <reason>`. The id stayed in the cell and
the reasoning moved into a prose paragraph under the same table, which says which rows it belongs to.
Two cells led with an id that could never have satisfied the check, and each became an `n/a` or was
pointed at the right id:

- `chat-thread.make-something-else-from-this.k.empty-input` led with `chat-turn.offer-follow-on-actions`,
  an action id. It is now `n/a: ...` holding the same two facts: the pill is put up after a redline,
  so there is nothing to pick it with when no analysis has been made, and reached by typed words
  instead, `dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs` holds.
- `chat-turn.build-a-negotiation-map.k.empty-input` and
  `chat-turn.write-findings-as-json.k.empty-input` each led with
  `chat-thread.make-something-else-from-this.k.empty-input`, a case row id. Each now names the
  question that really holds the empty case for that output
  (`q.chat-turn-build-a-negotiation-map-a-map-with-nothing-in-it`,
  `q.chat-turn-write-findings-as-json-what-shape-the-file-keeps`), and the pill-only point is in the
  prose under the table.

The other nine kept the rule or question they already led with:
`make-something-else-from-this.k.changed-while-open`; `build-a-negotiation-map.k.outside`,
`.k.outside-value`, `.k.outside-must-not-hold`; `write-findings-as-json.k.outside`,
`.k.outside-value`, `.k.outside-must-not-hold`; `export-the-memo.k.copy`, `.k.empty-input`.

### K68 — 6 instances

Six `<action>~chat-turn.s.running` part-way rows name
`chat-thread.ask.r.one-typed-message-at-a-time`, which
`dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why` changes. That decision's `changes` list was
written before these six pages existed, and the decision file is not owned here, so each row now
names the decision instead, in its "what happens to the person" cell, and says what the decision left
in place: the rule stands, and what the box shows while it refuses is settled — it keeps the words and
says that Clavia is still answering. The rows are `draft-from-a-template`,
`draft-from-a-file-of-values`, `make-a-template`, `translate-a-template`,
`make-something-else-from-this` and `unlock-a-locked-file`.

### K22 — 1 instance

`chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked` listed
`chat-thread.draft-from-a-template.r.never-invent-a-value` in its `rules:`, and the rule did not list
the example back. The example was read to decide which way to close it: its `then` lines are a filled
template with two cards asked, and they show no marked blank and no Leave it blank option, so it does
not prove that rule. The rule came out of the example's `rules:` rather than the example going into
the rule's `examples:`. The rule keeps
`chat-thread.draft-from-a-template.x.the-purpose-is-left-blank`, which does prove it, blank and way
out both.

### K42 — 7 instances (5 from round-1, 2 of my own making)

From round-1, where the other page keeps the sentence:

- `make-a-template` held three paragraphs that restated
  `dec.2026-12-02.a-chat-flow-may-build-a-template-from-the-starting-positions` — her question, both
  her answers, the split she made and the price of it. They are now two short paragraphs that point
  at the decision page and at `conv.template-drafting.r.never-uses-playbooks`, and restate neither.
  **Both halves of her 2026-12-02 answer stay whole**, where they belong: in
  `chat-thread.make-a-template.r.a-playbook-can-be-the-source` itself, which is untouched — a chat
  flow may build from the playbook's starting positions with the fallback kept beside each clause,
  and the template holds no link to that playbook, no name of it and no record of the version the
  wording came from.
- `draft-from-a-template` restated what Hitansh Chandra answered on 2026-11-30 and the two sources he
  allowed a blank to be filled from. That paragraph now points at
  `dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation` and keeps only what is
  new on this page: that her PRD of 2026-12-02 adds the repository as a second filling source, that
  both agree nothing is guessed, and that they differ on whether the record may fill a field at all,
  which is why the rule is a `conflict`.
- `unlock-a-locked-file` shared a sentence about Send, `chat-thread.ask` and writing no field with
  `redline-against-a-playbook`. The owner of that page has since cut theirs down, but mine was cut
  too, to one short line, so the pair cannot come back on a rebuild. Note that
  `prd/answers/chat-thread-redline-against-a-playbook.md` and
  `prd/answers/chat-thread-unlock-a-locked-file.md` both still carry the old long sentence: they are
  generated and stale, and a `build.py` run clears them. Nobody should hand-edit them.
- The sentence "What the chooser does, and that the redline(d agreement) and the pills stay where
  they were, is `chat-thread.make-something-else-from-this`" sat on all three output pages
  (`build-a-negotiation-map`, `export-the-memo`, `write-findings-as-json`), which is three K42 pairs
  between pages all owned here. `build-a-negotiation-map` keeps it; the other two now carry a short
  pointer at `chat-thread.make-something-else-from-this` and at
  `chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place`, under K42's
  eight-word floor so it cannot pair again.

Two more were mine: the paragraphs I wrote for the three K51 fixes started life as the same
boilerplate, which paired `draft-from-a-template` with `translate-a-template` and with
`make-something-else-from-this`. Each of the three is now written in its own words about its own
door. **A lesson for the next fixer: a note written three times to answer three instances of one
check is itself a K42 instance.**

## Not fixed, and why

- **K03 / K78, 11 ids on these pages at round-1, 3 still open at the end of this run.** The feature
  rows belong in section 2 of the feature pages and the screen rows on the chat screens page, both
  being written now by other agents. Eight landed while this run was going on
  (`feat.chat-drafting-and-templates.scope.*`, `feat.chat-outputs-from-one-analysis.scope.*`,
  `feat.chat-unlock-a-locked-file`) and cleared on their own. Three are still open:
  `feat.chat-unlock-a-locked-file.scope.unlock-card` (which is also the last K78 instance),
  `screen.unlock-card` and `screen.unlock-card.unlock-it`, all on `unlock-a-locked-file`. Each page
  already names the right id, so each clears the moment the row it points at lands. No page here was
  repointed to dodge the check: that would hide a missing row rather than fix it.
- **K12, 9 rows.** `<thing>`'s actions table on `chat-thread/00-about.md` and
  `chat-turn/00-about.md` has no row for these nine actions. Those two files are not owned here.
- **J4 and J9, 19 rows.** `kinds-chat-flow.md` is not owned here. Flows 22 to 36, 48 to 58 and 59 are
  these pages' journeys, and all nineteen rows want a journey step that runs `chat-thread.ask` (or
  `chat-thread.make-something-else-from-this`, or `chat-turn.press-a-suggestion`) and then the action
  back to back. Nothing on these pages can add that step. **Every one of her 59 journeys is still
  named**: no fix here removed, renamed or repointed a journey row, and none of the fixes touched a
  `started_by`, a `started_from` or a feature name, which are what `journeys.py` joins on.
- **K65, 1 row.** `changes/open/chg.2026-12-02.chat-flows.md` says `feat.chat-unlock-a-locked-file`
  is half-applied. The change note is not owned here.
- **K05.** Round-1's six are all on the redline pages. All nine action pages here have section 7 with
  a table.
- **R39 on `unlock-a-locked-file`: eleven main rules against ten. Left as it is, on purpose.** R39
  reports and does not block. The two rules over the line are the page's two open one-way doors, and
  each folds into a `decided` rule the moment she answers, which takes the page to nine. The page
  says so in prose under its last rule, and `prd-work/notes/cf-unlock.md` has the reasoning. The page
  was not split and no rule was deleted to get under the count: splitting a password surface would
  put the field, the three tries and the receipt on one page and what is recorded about them on
  another.
- **The two open one-way doors on `unlock-a-locked-file` stay open.** Which surfaces the card serves
  (`q.chat-thread-unlock-a-locked-file-which-surfaces`, the collision with
  `part-3-templates/legal-template/upload-sort-out-other-files.md`, finding F-2026-12-02-854786) and
  which locks it opens and what is recorded
  (`q.chat-thread-unlock-a-locked-file-which-locks-and-what-is-recorded`). Only the `ears` kind of
  each one's rule changed. Neither question's `status`, `options`, `recommended`,
  `default_if_no_answer` or `door` was touched, and
  `part-3-templates/legal-template/upload-sort-out-other-files.md` was not opened.
- **`make-a-template` was not reopened.** `chat-thread.make-a-template.r.a-playbook-can-be-the-source`
  is still `decided` under
  `dec.2026-12-02.a-chat-flow-may-build-a-template-from-the-starting-positions`, with both halves of
  her answer in one sentence. The only edit on that page is the prose around it, under K42 and K68.

## Faults that are not shape

These are not check failures to fix here. They are facts about the book that someone should decide on.

1. **K21 does not do what its name says, and pages pass it by luck of line width.** It reads only the
   last line above the rule block. A statement wrapped at 100 columns fails; the same words on one
   700-column line pass; and a statement whose last sentence opens with something other than an EARS
   keyword passes as long as the whole thing is on one line. Twenty-three of the twenty-five
   instances here were wrapping and nothing else. If the intent is that every sentence of a statement
   opens with its keyword, `rule_sentence()` has to read the paragraph and split it, and then the
   94 book-wide instances are a different and much larger job. Worth settling before the next round,
   because the two readings ask for opposite edits.
2. **K42 cannot see table cells, so the K26 fix moves text into its range.** `prose.prose_lines()`
   skips any line starting with `|`. Cutting a case cell back to its id and moving the reasoning into
   prose — which is what K26 wants — moves that text from a place K42 never reads into a place it
   always reads. Eleven paragraphs went that way on these four pages. They read as distinct now, but
   the next fixer who does the same on a page that shares a sibling's wording will trip K42 by
   obeying K26.
3. **`dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why` has a `changes` list that cannot keep
   up.** It names twelve `~chat-turn.s.running` rows, one per page that existed on 2026-11-29. Six
   more pages have been written since, and each now has to name the decision in its own prose to
   clear K68. Every chat-thread action page written from here on will hit the same thing, because
   every one of them has that part-way row. The decision is two-way and the answer is the same for
   all of them; a convention rule for the busy box, named once and pointed at, would end it.
4. **`prd/answers/` is stale and K42-visible.** Two generated answer pages still carry a sentence
   their source pages no longer have (see K42 above). If K42 reads `answers/` on the full run, a
   fixer can clear a pair on the real pages and still see it reported until someone runs `build.py`.
