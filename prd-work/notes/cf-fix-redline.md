# cf-fix-redline: round-1 check failures on the eight redline journey pages

Branch `book/chat-flows-58`. The eight pages owned here:
`redline-against-a-playbook`, `settle-a-clause-reading`, `settle-a-ripple`, `redline-a-batch`,
`redline-against-a-signed-agreement`, `compare-two-versions`, `run-another-playbook-pass`,
`redline-against-several-playbooks`, all in `prd/part-1-chat/chat-thread/`.

No fact was changed. Every edit is shape: a keyword, a cell that held prose beside its id, a
sentence moved off a second page, a row that now names the decision that left its rule standing.

## Fixed

### K21 — 3
`ears: both` is not an EARS kind; `parse.py`'s map has `complex` for a "While ..., when ..." rule.
Changed to `ears: complex` on:
- `chat-thread.redline-a-batch.r.the-persons-own-direction-beats-the-default`
- `chat-thread.settle-a-clause-reading.r.an-answered-pairing-is-reused-across-the-batch`
- `chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first`

Each of the three already opens with **While** or **When** and holds "the system shall", so no
sentence was reworded. None of the 94 K21 instances book-wide was a reworded-sentence case on these
eight pages.

### K05 — 6
Section 7 said `None yet: ...`. `parse.py` asks for `^None: \S`. Changed to `None: ...` on
`settle-a-clause-reading`, `settle-a-ripple`, `redline-a-batch`,
`redline-against-a-signed-agreement`, `run-another-playbook-pass`,
`redline-against-several-playbooks`. The reason each gave is kept word for word; the pointer at
`prd-work/notes/cf-redline.md` for cf-front moved to its own short line, which also settled a K42
pair (below).

### K26 — 8
A case cell takes one id or `n/a: <reason>` and nothing else (`check.py` k26, `parse.py` is_na). Each
of these held an id followed by a colon and prose. The id stays in the cell; its words moved to a
short paragraph under the same table, so nothing it said is lost:
- `chat-thread.redline-a-batch.k.empty-input`
- `chat-thread.redline-against-a-playbook.k.who-may` (held **two** question ids; the cell now names
  `q.chat-thread-redline-who-may-redline-what`, and the prose under the table names
  `q.chat-thread-who-may-run-a-job` as the wider one)
- `chat-thread.redline-against-a-signed-agreement.k.empty-input`
- `chat-thread.redline-against-a-signed-agreement.k.read-cap`
- `chat-thread.redline-against-several-playbooks.k.empty-input`
- `chat-thread.run-another-playbook-pass.k.empty-input`
- `chat-thread.settle-a-clause-reading.k.empty-input`
- `chat-thread.settle-a-ripple.k.deleted-link`

No case row was missing on these pages, and no row said `n/a` where the case is answered elsewhere.

### K68 — 6
`dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why` changed
`chat-thread.ask.r.one-typed-message-at-a-time` and left it standing (`row_answer: keep`), but its
`changes` list names only two of the eight part-way rows here
(`chat-thread.redline-against-a-playbook~chat-turn.s.running` and
`chat-thread.compare-two-versions~chat-turn.s.running`). The other six now name the decision in the
"what happens to the person" cell, and say what it left in place — the words stay in the box **and**
the line "Clavia is still answering" shows — which is what the rule says today:
`redline-a-batch`, `redline-against-a-signed-agreement`, `redline-against-several-playbooks`,
`run-another-playbook-pass`, `settle-a-clause-reading`, `settle-a-ripple`.

### K22 — 1
`chat-thread.redline-against-a-signed-agreement.x.a-ladder-with-rungs-does-grade` is the
across-the-line example of the refusal `r.a-departure-is-never-graded-acceptable`, and it also
proves `chat-thread.redline-against-a-playbook.r.the-setup-run-is-asked-in-one-order` (the position
question is asked because this ladder has three rungs). The rule did not list it back. Added it to
that rule's `examples:`, which is what the writer card asks for when a second example lives on a
sibling action's page.

### K43 — 1
`run-another-playbook-pass.md` had `Her rule 9 reverses that: ...`, which `prose.counts` read as
"9" followed by a list of 2. The colon is now an em dash. The sentence says the same thing; her
rule number is unchanged.

### K42 — 18 instances (the 18 round-1 lines that name one of these eight pages)
- The provenance boilerplate ("Apoorva Ankit's PRD of 2026-12-02 records a prototype on made-up
  data, so no rule on this page is `today` ...") stood on six of these pages and matched two pages
  owned by others (`write-a-note`, `chat-turn/ask-one-question`). The full statement stays on the
  hub, `redline-against-a-playbook` ("**Nothing of her PRD is built.**"). The other six now say it
  short and point there. 14 instances settled, including one that only appeared after the first
  rewrite (`redline-against-several-playbooks` against `run-another-playbook-pass`), which is why
  the shortened sentences are kept under the eight plain words `prose.py` judges from.
- `redline-against-a-playbook.md` vs `unlock-a-locked-file.md` (not ours): "Send starts it, through
  chat-thread.ask, which writes the person's message and the reply into the conversation ...". What
  `chat-thread.ask` writes is written once, on its own page, so the copy here is now
  "chat-thread.ask starts it, so this page writes no field."
- `run-another-playbook-pass.md` vs its own decision page: "What acceptance no longer does is decide
  what the next playbook reads." The decision page keeps it; the page now points at
  `dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text`.
- `redline-against-a-signed-agreement` vs `settle-a-clause-reading` in section 7, and
  `settle-a-clause-reading` vs `settle-a-ripple` in section 4: both were wrapped sentences whose
  second line matched. Reflowed, and each section 4 now names what it is about (a reading's id, a
  ripple's id).

## Re-run

`check.py prd --changed <the eight pages> --only K42,K43,K05,K21,K22,K26,K68` now reports
K05 0, K21 0, K22 0, K43 0, K68 0, and no K26 or K42 item that names one of these eight pages.
The whole-book run still has to be made before merge (K36 cannot be judged from a narrow run).

## Not fixed, and why

- **K01 (41) and K03 (62).** None of these ids is one that should be defined on these eight pages.
  Every K03 instance naming a file here is a `feat.chat-redline-journeys.scope.*` row that belongs
  in `part-0-front/features.md` and on the feature page: the front-pages writer owns it. K01's items
  are all on other writers' pages.
- **K78 (8).** Same cause as K03: `feat.chat-redline-journeys.scope.*` is not yet a row marked `in`
  in section 2 of a live feature page. The `feature:` value in each front matter is correct for the
  row that is being written; nothing to change here.
- **K12 (6).** Each page has a file but no row in `chat-thread`'s actions table (`00-about.md`).
  That is the thing-page writer's table, not one of our eight files.
- **J4 (6) and J9 (6).** Six of these journeys run in no journey row, and no journey runs
  `chat-thread.ask` then the journey back to back. `prd/part-1-chat/kinds-chat-flow.md` and the
  journeys page are not ours. **Do not drop a row to settle these** — constraint 5 holds, and every
  one of her 59 journeys must stay traceable. Hand to whoever owns `kinds-chat-flow.md`.
- **K51 (3).** None of the three is a rule on these eight pages
  (`draft-from-a-template`, `make-something-else-from-this`, `translate-a-template`).
- **R39.** `redline-against-a-playbook` and `redline-a-batch` sit at the ten-main-rule ceiling. No
  main rule was added to either: the K26 and K42 work moved words into prose, and the K22 work
  changed only an `examples:` list.

## Possible real faults, not shape

1. **`dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why` has an incomplete `changes` list.**
   It names 11 part-way rows on `chat-thread` action pages, but the same row exists on at least six
   more (ours) plus `write-a-note`, `say-where-a-request-stands`, `read-how-they-negotiate`,
   `summarise-every-open-request` and `keep-a-correction` (not ours). Every chat job that starts
   from the composer has one. The decision was written against the set of pages that existed on
   2026-11-29 and has not been extended as pages were added. Naming the decision in each row (what
   we did) satisfies K68, but the decision page is the better home: whoever owns
   `prd/decisions/` should add the missing `~chat-turn.s.running` rows to `changes` and let the rows
   go back to the short form.
2. **The `k.who-may` row on `redline-against-a-playbook` really had two answers.** Two live
   questions cover it — `q.chat-thread-who-may-run-a-job` (may this person run any job) and
   `q.chat-thread-redline-who-may-redline-what` (may this person redline this document). The cell
   format allows one. The row now names the narrower one and the prose names the wider one, but if
   the two are meant to be answered together they should be one question, or the wider one should be
   answered first and the narrower one written to build on it. A product call, not a shape call.
3. **`k.read-cap` on `redline-against-a-signed-agreement` is answered by a rule, not a cap.** The
   rule says how many clauses are held as positions is *proposed and said*, and the person turns the
   rest off. That is a good answer to "does it stop silently at N", but CASES.md asks for N and what
   the person sees past it. Worth a reviewer's eye on whether a proposal with no number still needs
   a question for the read behind it (how many clauses are read before the proposal is made).
