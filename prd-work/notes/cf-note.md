# cf-note — the four note pages of feat.chat-the-note

Written 2026-12-02 against `prd-work/pm/request-2026-12-02-chat-flows.md` section N, section 5.4
(flows 43 to 47), section 2's sixth asking mode, section 3's follow-on pills and section 6's
refusals. Branch `book/chat-flows-58`. Nothing in these four pages is built, so every page carries
`ours: no-code-yet` and not one rule is `today` (K48: there is no code quote for any of this).

## 1. The four pages and their rules by status

| page | main rules | decided | unknown | questions opened |
|---|---|---|---|---|
| `chat-thread/write-a-note.md` | 4 | 4 | 0 | 1 |
| `chat-thread/read-my-habits.md` | 4 | 4 | 0 | 3 (one of them the one-way privacy door) |
| `chat-thread/keep-a-correction.md` | 2 | 1 | 1 | 0 of its own |
| `chat-thread/read-how-they-negotiate.md` | 3 | 3 | 0 | 2 |

Thirteen main rules over four pages, none of them over R39's ceiling of ten per action. Every
`decided` rule names `dec.2026-10-27.pm-is-the-reference` and quotes one exact line of her PRD.

## 2. For cf-front: what the feature page and the screens page owe

**Four `in` scope rows on `feature-chat-the-note.md`**, because each of my pages names one as its
home feature (K78). The ids I have already written into front matter, which must match:

| id | what |
|---|---|
| `feat.chat-the-note.scope.write-a-note` | the note drafted to the other side, with no recipient and none of our playbook in it; the five cases of her section N; the sequence shown before a word is drafted |
| `feat.chat-the-note.scope.my-habits` | the person's own habits, read from the last five notes they sent, each with how often it holds and where it was seen, each able to be turned off |
| `feat.chat-the-note.scope.a-correction-kept` | a correction made in passing, taken without a question, said back, and held for the notes after this one |
| `feat.chat-the-note.scope.how-they-negotiate` | what we hold of how the other firm negotiates: it shapes the letter, is never said in it, and one round is named as one round |

**One new screen control the book does not have.** Her section N says each habit *can be turned off*
(`pm:request-2026-12-02-chat-flows.md "and can be turned off"`), which is a control a person presses
and the inventory has none for it. Suggested row for `prd/screens/part-1-chat.md`:

- id `screen.chat-habits.turn-off` — label: the switch on a habit line in the reply; where: on the
  habit line itself, in the thread, beside how often it holds; action:
  `chat-thread.read-my-habits` (it redraws the draft without that habit). It is `ours:` — nothing in
  the inventory draws it, and her PRD names the behaviour and not the control, so its `where` cell
  should say so rather than borrow a measurement from the artifact.

Everything else these four pages need already exists: all four start from `screen.composer.send`
with `started_by: [chat-thread.ask]`, the same way every other chat job on this thing does.

## 3. For the kinds writer: one cell of `kinds-chat-flow.md`

`kind.chat-flow.flow-47-a-firm-we-have-one-round-with` names only `chat-thread.write-a-note`. Flow
47's distinguishing fact is that a firm with a single round is told it has one round and not a
pattern, which is `chat-thread.read-how-they-negotiate.r.one-round-is-named-as-one-round`. The row
should name `chat-thread.read-how-they-negotiate` too, as flow 43 and flow 46 already name their
second action. I have not edited that file; it is not mine.

## 4. The privacy door: where a remembered habit and a remembered correction are kept

**My conclusion: nobody has decided, her PRD cannot be read as deciding it, and no rule of mine
settles it.** The question is
`q.chat-thread-where-a-remembered-habit-or-correction-is-kept`, written on `read-my-habits.md`,
`door: one-way`, `default_if_no_answer: wait`, `level: main` (privacy wins, K79), `who: [product,
engineering]`. It blocks the one `unknown` rule
(`chat-thread.keep-a-correction.r.a-correction-holds-for-the-notes-after-this-one`) and the two
`where-a-remembered-value-is-kept` case rows.

What I checked before calling it a gap, not a fact:

- Her PRD states that a correction **is** remembered and that the memory is updated for next time
  (`"A correction said in passing is kept:"`, `"The redrafted note, and the memory updated for next
  time"`). It says nothing anywhere about a store, a period, a screen that shows it, or an erase.
- The nearest thing she has written is **open decision 7, What the thread keeps** — a file dropped
  in from a laptop, is it held after the conversation and for how long — which she answers only with
  `"A privacy door; needs the PM."` That is her own word for it, and it is about a file rather than
  about anything read about a person, so it does not answer this.
- The book does not answer it either. `chat-thread.keep.until-the-page-reloads` says a conversation
  lasts as long as the open tab; `q.chat-is-not-stored` was answered only with the requirement that
  a conversation survives a reload, leaving the store to the developers, and saying nothing about
  anything read about a person.
- So the honest book keeps nothing: the recommended option is that habits are read again from the
  person's sent notes on every run and a correction holds only for the conversation it was made in.
  It is the only one of the three options that needs no retention period, no screen and no erase
  path, and it still gives her everything her flows 43 to 47 describe inside one conversation.

**Why no rule of mine is `decided` on it.** A `decided` rule that kept a profile of a person's
writing would be exactly what F2 and K61 to K64 block: a personal value kept with no erase path, and
no person-delete cascade. K51 would also block a `decided` rule naming an open one-way door. So
`keep-a-correction.r.a-correction-holds-for-the-notes-after-this-one` is `unknown`, with a
`remembers:` key that says plainly that nothing in her PRD names a holder.

**What my pages do store today: nothing.** All four have `writes_fields: []`, `writes_history: []`,
`edits_kinds: []` and `touches: []`, so F2 has no history row to judge and K61 to K64 have no keep
row of mine. The read of somebody's last five sent notes is read-only, from the email rows of
part-4-requests, which these pages name and stop at.

**For the integrator.** `chat-thread`'s own keep row says nothing about a habit or a correction. If
the PM takes either of the keeping options, that keep row and the thing page's personal marks both
owe a change, and the change note will need a row for them. Whoever owns her open decision 7 should
link its question to mine; I did not name an id for it, because naming an id nobody has defined
would fail K03.

## 5. A case kind no `CASES.md` row asks

`where-a-remembered-value-is-kept`, on `read-my-habits.md` and `keep-a-correction.md`. It asks:
where is a value this action keeps about a person kept, for how long, and can the person see it and
clear it? The checks accept a new kind name, and I have kept it a row of its own rather than folding
it into `time`, so it stays visible to every later reader. It would help any app that remembers
anything about a person, so it is worth a row in `CASES.md` with the check that asks it — that is a
skill change and not mine to make.

## 6. Splits, and what I deliberately did not write twice

- **Her section N is four pages, not one**, as `plan-chat-flows.md` set it. The habits, the
  correction and the other firm's traits are each a different read with a different subject, and
  keeping them apart is what stops the person's habits and the counterparty's traits being mixed —
  which matters, because one is said in the thread and the other must never reach the letter.
- **Flow 47 is an example on `write-a-note.md`** (the counterparty is named, so no request is asked
  for) **and a rule on `read-how-they-negotiate.md`** (one round is named as one round). It is not a
  page of its own.
- **Her rule 9's internal exception is not mine.** The one output that may say our positions is the
  map emailed to our own deal team, flow 54, which is cf-outputs'
  (`make-something-else-from-this.md`). `write-a-note.md` names it in an example and writes no rule
  about it.
- **Principle 16's closing line** — a draft ends by saying what it does not know — is a principle of
  her section 1 and belongs to cf-asks' principles, not to these four pages. I have not written it
  here. If cf-asks does not carry it, a note flow will have no home for it: worth a check at
  integration.
- **The asking mode** these pages use is her sixth, said and not asked. I name it in words and point
  at `kinds-asking-mode.md`; I did not write `kind.asking-mode.<value>` as an id, because cf-asks
  owns that list and K03 blocks an id nobody has defined yet.

## 7. Ids I needed and did not find

- `feat.chat-the-note.scope.*` — the four rows above. Not written yet; cf-front owns the page. My
  four `feature:` keys will fail K78 until they land.
- A control for turning a habit off (section 2 above). Nothing in the inventory, nothing in
  `prd/screens/part-1-chat.md`.
- An id for her **open decision 7** (What the thread keeps). Nobody has written that question yet,
  so I named it in words inside my own question's `ask` instead of citing an id.
- A `kind.asking-mode` value for *said, not asked*. Named in words only, for the same reason.

Everything else I cite exists and was checked: `dec.2026-10-27.pm-is-the-reference`,
`dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs`, `q.chat-thread-a-job-input-is-gone`,
`q.chat-thread-who-may-run-a-job`, `q.chat-thread-a-job-checks-who-may-on-the-server`,
`chat-thread.ask.r.one-typed-message-at-a-time`, `chat-turn.s.running`, `actor.lawyer`,
`screen.composer.send`, and the things `legal-request`, `legal-email` and
`legal-repository-document` (the removed `obj-lb-request` and `legal-counterparty-name` were not
used for that reason).

## 8. Quotes

Thirty-one candidate quotes were checked with `grep -F` against her PRD before anything was written,
and **every quote on these four pages verified as an exact substring of one line**, with no inner
double quotes and no backticks. None had to be dropped.

Three of her sentences could not be quoted as they stand, because the part that says the rule holds
inner double quotes, so a shorter substring was used instead and the rule carries a second source:

- the request-is-named case (`Uses it. Says "you named RQ-1047".`) — covered by the other five
  quotes on `r.which-request-the-note-is-about` and by flow 47's line.
- the habit illustration (`"Name how many points there are · 4 of 5 notes"`) — sample data, so no
  quote of it is wanted: the rule is that a frequency and a place are given.
- the correction said back (`"I have left out offer a call when there is more than one point, as you
  said."`) — sample text, quoted only up to `A correction said in passing is kept:`.

## 9. Sample data I refused to turn into rules

Acme, Alpen Bank, Northwind, Dana Whitfield, RQ-1047, `4 of 5 notes`, the five named habits of flow
43, the three named traits of flow 46, and the five habits' own wording. Her own line says names,
counts and clauses are never rules. The counts that **are** rules are the two she wrote as rules:
the last **five** sent notes, and **up to four** requests offered when neither a request nor a
counterparty is named — and what happens past four is
`q.chat-thread-write-a-note-more-than-four-requests-to-choose-from`.
