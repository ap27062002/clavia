# cf-asks notes — feat.chat-how-it-asks (chat-turn, ten pages, and kinds-asking-mode)

Written 2026-12-02 from `prd-work/pm/request-2026-12-02-chat-flows.md` (Apoorva Ankit's PRD, kept
word for word), sections 1, 2, 3 and 9, against `prd-work/plan-chat-flows.md` and
`prd/changes/open/chg.2026-12-02.chat-flows.md`.

## 1. The eleven files, and what is on them

| page | rules | decided | unknown | conflict | main rules |
|---|---|---|---|---|---|
| chat-turn/ask-one-question.md | 13 | 10 | 3 | 0 | 9 |
| chat-turn/ask-a-list.md | 10 | 10 | 0 | 0 | 9 |
| chat-turn/show-the-work-log.md | 9 | 8 | 1 | 0 | 9 |
| chat-turn/keep-the-receipt.md | 6 | 5 | 1 | 0 | 6 |
| chat-turn/gate-a-source.md | 13 | 11 | 1 | 1 | 9 |
| chat-turn/show-a-draft-and-its-fields.md | 11 | 10 | 1 | 0 | 8 |
| chat-turn/cite-a-source.md | 6 | 6 | 0 | 0 | 5 |
| chat-turn/offer-follow-on-actions.md | 8 | 8 | 0 | 0 | 7 |
| chat-turn/say-what-it-read-and-assumed.md | 5 | 5 | 0 | 0 | 5 |
| chat-turn/say-what-it-cannot-do.md | 7 | 6 | 1 | 0 | 7 |
| kinds-asking-mode.md | — | — | — | — | — |

**88 rules, none `today`.** Nothing in her PRD is built, so no rule carries a code quote and K48
would block one anyway. Every `decided` rule names `dec.2026-10-27.pm-is-the-reference` (the real
id — there is no `dec.2026-10-29.pm-is-the-reference` in `prd/decisions/`; see section 6) and
quotes one exact line of her PRD. Every quote on all eleven pages was checked with `grep -F`
against that file after the last edit; none holds an inner double quote or a backtick, and the
three I first drafted with her curly quotation marks inside were replaced with shorter substrings.

**No `proto:` quote is used anywhere.** `prototype/chat-input-v1/chat-input.html` is the composer
artifact, and it holds none of these ten surfaces: its only Connect words are the Apps menu, which
its README records as already decided out of the product
(`dec.2026-11-28.the-new-composer-replaces-the-old-one`), and its `prefers-reduced-motion` blocks
are the composer's. So every measurement on these pages is quoted from her PRD, which itself says
the artifact wins where the two disagree. No rule rests on the model picker, the Apps menu or the
five Create entries.

## 2. Scope rows cf-front has to add to feature-chat-how-it-asks.md

Each of my ten pages names one home feature row in its front matter. They do not exist yet, so
K78 fails until the feature page carries them, all marked `in`:

| scope row | the page it is the home of |
|---|---|
| feat.chat-how-it-asks.scope.one-question-per-card | chat-turn.ask-one-question |
| feat.chat-how-it-asks.scope.a-list-at-once | chat-turn.ask-a-list |
| feat.chat-how-it-asks.scope.the-work-log | chat-turn.show-the-work-log |
| feat.chat-how-it-asks.scope.the-receipt | chat-turn.keep-the-receipt |
| feat.chat-how-it-asks.scope.the-connector-gate | chat-turn.gate-a-source |
| feat.chat-how-it-asks.scope.the-draft-and-its-fields | chat-turn.show-a-draft-and-its-fields |
| feat.chat-how-it-asks.scope.citations | chat-turn.cite-a-source |
| feat.chat-how-it-asks.scope.follow-on-actions | chat-turn.offer-follow-on-actions |
| feat.chat-how-it-asks.scope.what-it-read-and-assumed | chat-turn.say-what-it-read-and-assumed |
| feat.chat-how-it-asks.scope.what-it-cannot-do | chat-turn.say-what-it-cannot-do |

The sixteen principles themselves are not one of these rows: each one lands on the page of the
surface or the flow that obeys it, and the ones that land here are 2 (never invent a value, as the
amber gap), 5 (read the file before asking), 6 (say what you cannot do once), 15 (say where every
value came from) and 16 (say what you do not know).

## 3. Screens: rows and controls cf-front has to add to prd/screens/part-1-chat.md

I edited no screen page. These are the screens and controls my rows and my screen-text tables
name. `screen.question-card` already exists in the book, with `.option`, `.key`, `.back`,
`.step-dot`, `.skip`, `.next` and `.something-else`; everything else below is new.

| screen | controls I named | where it is, in her words |
|---|---|---|
| screen.question-card (exists) | `.title` (new), `.body` (new), `.pager` (new), `.stop` (new), plus the existing `.option` and `.key` | docked above the composer, in front of the conversation |
| screen.list-card (new) | `.title`, `.body`, `.mapping-required`, `.row`, `.apply` | inline in the assistant message in the reference design, docked in the prototype — her two sources differ, so the `where` cell needs that noted |
| screen.work-log (new) | `.heading`, `.step`, `.step-aside` | above the reply's words, folded to one line once finished |
| screen.connector-gate (new) | `.message`, `.connect`, `.reconnect` | a message in the thread, not a card (and see the conflict in section 5) |
| screen.field-panel (new, or a part of screen.document-editor) | `.row`, `.source-line` | to the left of the draft inside the panel, 264px and draggable |
| screen.receipt-line (new) | — | in the conversation, where the card was |
| screen.bot-turn, screen.bot-turn.cite, screen.bot-turn.follow-up, screen.document-editor (all exist) | used as they stand | — |

**Her section 9 gives the keyboard answers for the question card, so `screen.question-card`'s
`keyboard` screen case can be answered outright and point at my example
`chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move`:** the number keys 1 to 9
answer on the row of that number; Previous and Next, and the left and right arrow keys, move
between the questions of a run that carries a pager, with Next off until the question on show is
answered; the stop closes the card where it is offered; focus lands on the first option row when
the card opens and returns to the composer when the question is answered; reduced motion is
respected.

**She gives no keys for the other three surfaces**, so each has an open question of mine rather
than an answer, and the screen row should point at it: the list card
(`q.chat-asks-a-list-by-keyboard`), the work log (`q.chat-asks-work-log-by-keyboard`) and the
citation chip, whose source and words are on the pointer only
(`q.chat-asks-cite-by-keyboard`).

I also put a `keyboard` case row on four action pages (ask-one-question, ask-a-list,
show-the-work-log, show-a-draft-and-its-fields). `CASES.md` asks `keyboard` of a screen, not of an
action, so these are rows under a kind the table does not ask of an action — the brief asked for
them and K26 accepts any well-formed kind name. The screen rows are still cf-front's, and they
should name the same rules and examples rather than new ones.

## 4. Ids I needed and did not find

- **`dec.2026-10-29.pm-is-the-reference` does not exist.** The floor decision is
  `dec.2026-10-27.pm-is-the-reference` (`reference: [pm]`, decided by Saumya Pandey on 2026-10-27),
  and every `decided` rule of mine names that one. Nothing else named pm-is-the-reference is in
  `prd/decisions/`.
- **`feat.chat-how-it-asks` and its scope rows** (section 2 above): not written yet, cf-front's.
- **The two new decision pages** of the change note
  (`dec.2026-12-02.a-locked-file-is-asked-for-its-password`,
  `dec.2026-12-02.the-previous-redline-is-the-next-playbooks-text`) are not written yet. No rule of
  mine names either: the password rule on `keep-the-receipt` and the locked-file rule on
  `say-what-it-cannot-do` are both `unknown` and wait on her answer about which surfaces the unlock
  card reaches, which is what the change note says must happen.
- Nothing else was missing. Every `chat-thread.*` page, rule and question I point at exists: the
  other agents' pages were already on disk when I checked (`settle-a-clause-reading`,
  `redline-a-batch`, `draft-from-a-template`, `draft-from-a-file-of-values`, `make-a-template`,
  `translate-a-template`, `make-something-else-from-this`, `unlock-a-locked-file` and the rest).

## 5. Quotes I could not verify
**None.** Every `pm:` quote on the eleven pages is an exact one-line substring of
`prd-work/pm/request-2026-12-02-chat-flows.md`, re-checked with `grep -F` after the final edit.

## 6. What I had to decide, and the two defects that landed here

**Her two prototype defects on this feature are written as the target they miss, in her words.**
- The gate connects instantly with no sign-in window →
  `chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in`,
  `unknown`, quoting her defect line, with `q.chat-asks-gate-connect-opens-a-sign-in`.
- The gate words itself differently for a document in an email and for values in an email →
  `chat-turn.gate-a-source.r.the-gate-is-worded-the-same-whatever-is-behind-it`, `decided` on her
  own target sentence ("It should say the same thing in both.").

**One real conflict inside her PRD, which I wrote as `status: conflict`.** Her section 2 and her
catalogue 9.5 both say the connector gate is a message and not a card, by design; her section 7
defects list says the gate being a thread message rather than a question card is a defect. Both
cannot stand, so `chat-turn.gate-a-source.r.the-gate-is-a-message-and-not-a-question-card` is a
conflict with `q.chat-asks-gate-is-a-message-or-a-card`, recommending the message, because her
section 9 says the catalogue is the intended behaviour where it and a flow row differ.

**The stop is a question, never a rule, as the brief requires.** It is built in the prototype and
offered by none of the 58 flows, so
`chat-turn.ask-one-question.r.a-question-may-be-walked-away-from` is `unknown` and carries both her
open decision 11 (`q.chat-asks-where-the-stop-is-offered`) and the wording her section 9 says is
not designed yet (`q.chat-asks-what-a-stopped-card-says`).

**Today's built question card.** `chat-turn.r.question-card-*` on `chat-turn/00-about.md` is a
different card: at most four questions on one, keys 1 to 4, dots not a pager, for the template
flows only (the PM team's ruling of 2026-11-27). Nothing of it is withdrawn by my pages, and
`q.chat-asks-one-card-or-two-across-the-template-flows` asks whether the two become one card. **An
integrator or the PM has to settle this**: if they become one card, four of those built rules are
reversed and the change note needs them in `changed`.

## 7. Overlaps with the other agents, and what I did about them

Three rules I had drafted turned out to belong to pages written in this same run, so I deleted mine
and pointed at theirs rather than retype them (the write-once rule, and K42):
- a scan read as far as it can be, ending in an issues memo →
  `chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo`, with her open decision 1 asked
  there (`q.chat-thread-redline-a-batch-what-a-scan-ends-in`). My `say-what-it-cannot-do` now only
  names the scan in the one message.
- a row with no clear pair asked on its own card rather than guessed →
  `chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed`.
- a confident, unhedged list said in one line with no card →
  `chat-thread.draft-from-a-file-of-values.r.no-card-when-nothing-is-in-doubt`.
- her open decision 10 (long field runs becoming a list card) is asked by cf-draft as
  `q.chat-thread-draft-from-a-template-long-field-runs`; my kinds page points at it and asks
  nothing of its own.

**One duplicate question left for the integrator.** Her open decision 11 is asked twice: by me, of
the card component (`q.chat-asks-where-the-stop-is-offered`, on the page that owns the stop), and
by cf-redline, of the reading cards (`q.chat-thread-redline-which-questions-may-be-walked-away-from`,
blocking `chat-thread.settle-a-clause-reading.k.stop`). They are the same decision at two
altitudes. I did not touch cf-redline's file; the cleanest fix is for that case row to point at
mine, and for the reading-card half to stay as prose there.

**Rules that will want a second home.** Several of my rules are the surface's half of something the
flow pages also need: the quiet path, whose paper read and said rather than asked, the per-document
reading. Each of my pages names the flow rule instead of restating it, and no sentence of mine
appears on another page (checked across all of `prd/`, ignoring the built `answers/` folder).

## 8. Things worth a second pair of eyes

- **`k.who-receives` on `offer-follow-on-actions`** is answered by a refusal, not by a decision: a
  pill drafts a note with no recipient, so nothing a pill makes reaches anybody. K84 wants a person
  to settle a one-way door, and there is no door here because nothing is sent. If the reviewer
  thinks a pill that files a result on a shared request counts as reaching people, that needs a
  one-way question on `chat-thread.update-a-request-from-chat`, not here.
- **Five one-way doors, all with `default_if_no_answer: wait`:** what a step of the work log may
  name (`q.chat-asks-work-log-what-a-step-may-name`), a receipt never carrying a secret
  (`q.chat-asks-receipt-never-carries-a-secret`), who may connect a provider
  (`q.chat-asks-gate-who-may-connect-a-provider`), whether a chip may name and quote a record the
  reader cannot open (`q.chat-asks-cite-a-source-the-reader-may-not-open`) and which surfaces the
  unlock card reaches (`q.chat-asks-cannot-do-which-surfaces-the-unlock-card-reaches`). The last is
  the collision F-2026-12-02-854786 of the change note, read onto this feature.
- **Her open decision 15 (contrast) is on no page of mine.** The faint text and the hover grey fail
  the repo's own floor and she says they stay prototype-only, and she calls it a designer's
  decision. No rule of mine quotes a colour that fails it, and I wrote no question for it: if the
  book wants that recorded, it belongs on a conventions page or the design-system page, not on an
  action.
- **Her open decisions 5, 6, 7, 8, 9, 13 and 14** belong to the flow pages and are asked there; I
  only refer to 5 and 6 inside the text of my own questions.
