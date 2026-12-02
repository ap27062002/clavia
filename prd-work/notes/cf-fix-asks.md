# cf-fix-asks — round-1 check failures on the eleven asking pages

Branch `book/chat-flows-58`. Input: `prd-work/check/round-1.txt`. I own only these eleven pages:
the ten `part-1-chat/chat-turn/` asking pages and `part-1-chat/kinds-asking-mode.md`. No fact of
Apoorva Ankit's PRD of 2026-12-02 was changed by any fix below: every change is shape, a pointer,
or an id.

## What I fixed

### K21 — four rules whose sentence did not start with their EARS word (4 of the book's 94)
Each of these four says **Where** ... and was declared `ears: state`, whose word is **While**.
`ears: optional` is the EARS kind whose word is **Where** (`parse.py` `EARS`), so the key now
matches her sentence and not one word of the rule changed:

- `chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words`
- `chat-turn.cite-a-source.r.a-hedged-value-is-cited-as-a-proposal`
- `chat-turn.say-what-it-read-and-assumed.r.what-is-read-is-said-with-where-it-came-from`
- `chat-turn.show-the-work-log.r.a-step-may-fold-open-an-aside`

### K22 — four rules that named an example which does not prove them (4 of the book's 6)
In each case the rule's `examples:` named a wide example that never shows that rule, while the
example's own `rules:` rightly left the rule out. The example was the thing telling the truth, so
the rule's list is what I cut. Each rule keeps its own example.

- `chat-turn.ask-a-list.r.a-row-cannot-be-used-before-it-has-somewhere-to-go` and
  `...r.the-card-is-never-used-for-a-clause-reading` both dropped
  `x.the-card-pairs-a-sheet-to-a-template`. That example opens a card and reads its parts; it
  neither ticks an unpaired row nor settles a clause reading.
- `chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in`
  dropped `x.the-gate-stops-and-resumes`: that example presses the button and resumes, and says
  nothing of the provider's sign-in. Its own
  `x.connecting-goes-through-the-providers-sign-in` is the one that shows it.
- `chat-turn.gate-a-source.r.a-direct-message-is-read-only-where-it-was-pointed` dropped
  `x.the-place-then-the-document`: that example is a channel, not a direct message.

### K43 — the one count on my pages (1 of 2)
`ask-one-question.md` said "the card the 58 chat flows ask with: one question, keys 1 to 9, a pager
instead of dots". `prose.counts` reads `58 <noun>:` as the size of the list after the colon, and the
list is wrapped over two lines, so it saw 2 items. The 58 is her flow count, not a list count, so
the colon became an em dash. The number and the three things are unchanged.

### K42 — six copied sentences (6 of the book's 41, now 0 on my pages)
1. and 2. `ask-one-question.md` carried the long "records a prototype running on made-up data"
   disclaimer that `chat-thread/settle-a-clause-reading.md` and `chat-thread/write-a-note.md` also
   carry. Those two are not mine, so they keep it; my page now says it in the short form the other
   nine of my pages use ("**Nothing of this is built**, and the ... in her PRD are sample data"),
   with her same quote.
3. `leave-a-receipt.md` and `say-what-it-cannot-do.md` both said why nothing of flow 59 is settled.
   Both are mine, so I chose: `say-what-it-cannot-do` keeps it, because the rule it explains
   (`...r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card`) and the question
   `q.chat-asks-cannot-do-which-surfaces-the-unlock-card-reaches` both live there. The receipt page
   now points at that rule.
4. and 5. `ask-one-question.md` and `kinds-asking-mode.md` both carried the seventh shape (several
   choices on one card, used by nothing) and the same `pm:` quote, on two lines each. The kinds page
   keeps both, because the seventh shape is a fact about the list of modes; the rule page now points
   at `kinds-asking-mode.md`.
6. `show-a-draft-and-its-fields.md` and `kinds-chat-job.md` both said where a chat's draft is kept.
   `kinds-chat-job.md` is not mine, so my ripple note now points at
   `kind.chat-job.draft-from-a-template` and the decision behind it.

### K01 + K26 — the id `chat-turn.keep-the-receipt` is outside the id grammar (23 + 5 items)
This is the one fix with a tail, so it is written out in full under "What other owners must now
repoint" below. `keep` is a reserved part word in `ids.py` (`<thing>.keep.<slug>` is a keep row), so
`chat-turn.keep-the-receipt` and all 22 ids under it failed K01, and because its `.k.` rows were
dropped as bad ids, K26 read five of its case rows as missing. Nothing but a rename fixes it.

- `part-1-chat/chat-turn/keep-the-receipt.md` is now
  `part-1-chat/chat-turn/leave-a-receipt.md`, id `chat-turn.leave-a-receipt`, and every rule,
  example, case and screen-text id under it is renamed with it. No sentence, source, status or
  answer changed.
- The page carries `old_ids: [chat-turn.keep-the-receipt -> chat-turn.leave-a-receipt]`, which is
  what keeps every other page's reference passing K03 (CONTRACT.md K45); R15 lists them for
  repointing.
- My own two referring pages (`ask-one-question.md`, `gate-a-source.md`) are repointed.

## Instances on my pages I did NOT fix

- **K26, one row, on a page I do not own.**
  `chat-thread.make-something-else-from-this.k.empty-input` has a cell that opens
  `chat-turn.offer-follow-on-actions: the pill is offered after a redline...`, and K26 wants a
  rule, an example, a question or `n/a: <reason>`. The cell names an id of mine but the row is on
  `chat-thread/make-something-else-from-this.md`, which belongs to another writer. The fix is that
  page's: point the cell at
  `dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs` as an `n/a: <reason>`, or at the rule
  it already quotes.
- **K03, fourteen screen ids used on my pages and defined nowhere yet.**
  `screen.chat-question-card`, `screen.connector-gate.{message,connect,reconnect}`,
  `screen.list-card.{title,body,mapping-required,apply,row}`, `screen.field-panel.{row,source-line}`,
  `screen.receipt-line`, `screen.work-log.{heading,step,step-aside}`. These are control and screen
  ids; their home is the chat screens page, which the screens writer is writing now. I may not
  invent them, and my screen-text rows already name them word for word.
- **K03/K78, ten feature scope rows.** `feat.chat-how-it-asks.scope.*` is the front-pages writer's
  "2. In and out" table. Each of my pages names exactly one, as K78 wants; the rows have to be
  marked `in` on the feature page.
- **K12, ten "has a file but no row".** `chat-turn`'s actions table on
  `chat-turn/00-about.md` has no row yet for any of my ten actions. That page is not mine.
- **J4 and J9, twenty items.** None of my ten actions runs in a journey, and no journey runs
  `chat-thread.ask` then one of them back to back. `journeys.md` is the journey writer's page and
  her 59 journeys are traced from `kinds-chat-flow.md`; adding steps there is not mine to do.
- **Nothing became `today` (K48)** and nothing was built, so no status moved.
- `chat-turn.gate-a-source.r.the-gate-is-a-message-and-not-a-question-card` is left
  `status: conflict` with `q.chat-asks-gate-is-a-message-or-a-card` open, by instruction: her §2 and
  §9.5 say a message by design, her §7 lists it as a prototype defect, and the book must not pick.
- Her §9 keyboard answer was already written out on `ask-one-question.md` (keys 1 to 9, Previous and
  Next with the arrows, Next off until answered, the stop, focus on the first option and back to the
  composer, reduced motion), and the list card, the work log and the chip keep their open keyboard
  questions. Nothing needed changing there.

## What other owners must now repoint (two one-cell edits)

The rename leaves two live rows naming the old id. Both pass K03 through `old_ids`, but each
raises one blocking item of its own, so whoever owns the file should change one cell:

1. `prd/part-1-chat/chat-turn/00-about.md:208` and `:1034` name `chat-turn.keep-the-receipt`
   (the `receipt` verb row of the actions table, and the words row). K12 now says
   "chat-turn verb receipt names chat-turn.keep-the-receipt, which has no file". Changing those
   cells to `chat-turn.leave-a-receipt` clears it and also clears the "leave-a-receipt has a file
   but no row" item, once that table has its row. Lines 104 and the answers links are build.py's.
2. `prd/changes/open/chg.2026-12-02.chat-flows.md:107` and the `added:` list at `:163` name
   `chat-turn.keep-the-receipt`. K65 now counts it half-applied. Renaming it in both places clears
   it.
3. `build.py` has not been run, so the built block of `leave-a-receipt.md`, `answers/`,
   `generated/` and `00-contents.md` still carry `chat-turn-keep-the-receipt`. A build fixes all of
   them; I did not hand-edit built text.

## Real faults, not shape problems

1. **`chat-thread.keep-a-correction` has the same illegal id**, for the same reason, and it is
   another writer's page. It is 18 of the remaining K01 items, 5 of K26, 1 of K18
   (`chat-thread.keep-a-correction~chat-turn.s.running`) and 1 of K29
   (`kind.chat-flow.flow-45-correcting-the-agent-s-memory-of-you` calls it). Flow 45 is one of her
   59 journeys, so that page cannot simply lose the id: it needs the same rename, with `old_ids`,
   and the kind row repointed. Worth one decision across the book: no action slug may start with
   `f`, `s`, `l`, `c`, `r`, `x`, `k`, `t`, `reach`, `history`, `keep` or `conflict` as a word.
2. **K43 is sensitive to where a line wraps.** `prose.counts` reads one line at a time, so
   "the 58 chat flows ask with: one question, keys 1 to 9, / a pager instead of dots" counted 2
   items, and the same sentence on one line would have counted 3 and still failed against 58. Any
   "<number> <noun>: a, b, c" sentence whose number is not the list's size fails, however it
   wraps. That is a tooling sharp edge, not a book fault; I worked around it with an em dash.
3. **`q.chat-asks-a-list-by-keyboard` and the work log's keyboard question stay open on purpose.**
   Her §9 gives keys for the question card only. Two of the three surfaces a person works through
   with a keyboard therefore have no answer, and both are `level: main`. This is a real gap in her
   PRD rather than in the book, and it is the one thing on my pages that blocks a person who cannot
   use a mouse.
