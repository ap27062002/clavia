# cf-outputs — notes

Feature `feat.chat-outputs-from-one-analysis`, her section O and section 5.5 (flows 48 to 58).
Four pages written, nothing else touched. No git, no build.py, no check.py run (as instructed).

## 1. The pages I wrote

| page | id | flows | rules |
|---|---|---|---|
| part-1-chat/chat-thread/make-something-else-from-this.md | chat-thread.make-something-else-from-this | the chooser behind the pill, all eleven | 3 decided, 1 unknown |
| part-1-chat/chat-turn/build-a-negotiation-map.md | chat-turn.build-a-negotiation-map | 52, 54 | 3 decided, 1 unknown |
| part-1-chat/chat-turn/write-findings-as-json.md | chat-turn.write-findings-as-json | 56 | 1 decided, 1 unknown |
| part-1-chat/chat-turn/export-the-memo.md | chat-turn.export-the-memo | 57, 58 | 1 decided, 1 unknown |

No rule is `today` anywhere (nothing is built; every page is marked `ours: no-code-yet`). No page is
near the ten-main-rule cap, so nothing had to be split.

## 2. Which of the eleven I mapped onto which existing action

The chooser page names these and writes nothing of what they hold. Each keeps its own home feature
(`feat.chat-flows.scope.output-*`); I added no rule and no row to any of these pages.

| flow | output | action that builds it |
|---|---|---|
| 48 | an issues list from the analysis | chat-turn.build-a-table |
| 49 | a memo from the analysis | chat-turn.write-a-document |
| 50 | a deck from the analysis | chat-turn.build-a-deck |
| 51 | an email to send the redline with (outward) | chat-turn.draft-an-email |
| 53 | an email written from the last three rounds (outward) | chat-turn.draft-an-email |
| 55 | what has to happen next | chat-turn.write-a-document |

Three outputs are new work, on my three pages: 52 and 54 (the negotiation map and that map as an
internal email), 56 (the findings as JSON), 57 and 58 (the memo as a PDF and as Markdown).

**A ninth and tenth that fit an existing builder, and why they still have a page.** The brief counted
flows 57 and 58 among the eight that already have a home *and* gave them to `export-the-memo`. Both
readings are half right, so I wrote the page thin instead of either dropping it or repeating the memo:

- the memo's own content is `chat-turn.write-a-document`, and the file formats are already that page's
  rule `chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor`, which names "Word, PDF
  or Markdown". I point at it and never restate it.
- what is genuinely new, and has no home anywhere, is that 57 and 58 are two of the eleven *choices*
  carrying the same words as a memo already made, that nothing is written or judged a second time, and
  what happens when the PDF is picked before any memo exists. Those are the page's two rules.

If the integrator would rather have no page here, both rules move onto `chat-turn.write-a-document` and
the chooser points there; the change note row `chat-turn.export-the-memo` would then be withdrawn. I did
not take that decision because the change note lists the page as `added`.

`chat-turn.instruct-the-document-tool` is the fifth existing builder I was told to read: it is the
agent's tool setup, not an output. Flows 49, 55, 57 and 58 all reach it through
`chat-turn.write-a-document`, so none of my pages names it. The negotiation map (52) and the JSON (56)
are documents and a file too, so **when the document tool's instructions are next revisited they will
owe a line for the map and for the JSON** — that is `chat-turn.instruct-the-document-tool`'s page, which
I do not own, and it is not in this change note's rows.

## 3. Rules by status

**decided** (all under `dec.2026-10-27.pm-is-the-reference`, the floor decision; there is no
date-specific `pm-is-the-reference` decision — that is the only one in `prd/decisions/`):

- chat-thread.make-something-else-from-this.r.the-pill-offers-eleven-buttons-and-runs-none-of-them
- chat-thread.make-something-else-from-this.r.the-chosen-output-is-built-from-the-analysis-already-made
- chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place
- chat-turn.build-a-negotiation-map.r.a-map-is-what-to-hold-what-to-trade-and-what-moves-with-what
- chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook
- chat-turn.build-a-negotiation-map.r.the-map-as-an-email-to-the-deal-team-is-internal
- chat-turn.write-findings-as-json.r.the-findings-go-out-as-a-file-for-a-system
- chat-turn.export-the-memo.r.the-same-words-in-another-file

**unknown** (each names a question; none is `today`, none is `conflict`):

- chat-thread.make-something-else-from-this.r.an-output-runs-no-redline-of-its-own
- chat-turn.build-a-negotiation-map.r.nobody-is-on-the-internal-email-until-the-person-says-so
- chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours
- chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first

**K51, and why no decided rule of mine names a one-way door.** `q.chat-thread-a-job-email-is-really-sent`
is an open one-way door, so the decided internal-email rule does not list it; the addressing rule, which
is `unknown`, carries it instead. Worth repeating to the other agents: a `decided` rule that lists a
one-way door in `questions:` is blocked by K51.

## 4. Every question I opened, with its door

| question | blocks | door | default | level |
|---|---|---|---|---|
| q.chat-thread-make-something-else-from-this-the-eleven-are-only-pills | the eleven run no redline of their own | two-way | her recommendation | main |
| q.chat-thread-make-something-else-from-this-how-the-eleven-are-shown | what the chooser is shown in (menu or question card) | two-way | the pill's own menu | edge |
| q.chat-turn-build-a-negotiation-map-who-the-internal-email-goes-to | who receives the map as an email to the deal team | **one-way** | **wait** | main |
| q.chat-turn-build-a-negotiation-map-a-map-with-nothing-in-it | an analysis with nothing to hold or trade | two-way | each empty part says so | edge |
| q.chat-turn-write-findings-as-json-which-system-reads-it | whose system reads the JSON, which decides whether it may carry our positions | **one-way** | **wait** | main |
| q.chat-turn-write-findings-as-json-what-shape-the-file-keeps | the keys, the empty list, the version of the shape | two-way | one object per finding with its source | main |
| q.chat-turn-export-the-memo-a-file-before-the-memo | the PDF picked before any memo exists | two-way | write the memo first, then the file | main |

Two one-way doors, both `default_if_no_answer: wait`, both with a recommended option. Every question has
three or two options and a recommended one.

Her seventeen open decisions: only **number 14** lands on my ground, and it is
`q.chat-thread-make-something-else-from-this-the-eleven-are-only-pills`, carrying her own recommendation
word for word. The other four questions are gaps her PRD does not address at all (section 5.5 gives the
JSON row and the two memo-file rows no Rule cell), and the two one-way doors are new doors I am opening
rather than hers.

## 5. Her section 7 defect, written as the target it misses

On `make-something-else-from-this`, under the rule it blocks, in her words: in the prototype's menu
"every one of them first re-runs flow 2's complete redline", so "The questions are therefore the same
for all eleven, and only the output differs", and her open decision reads "The eleven outputs re-run the
full redline in the demo menu." against "In the product they are only pills after a redline." **No
question from her 5.5 table is written as a rule anywhere on my four pages**: the seven cards those rows
list are the demo menu's, not the product's.

## 6. What other agents owe my pages

### cf-front — the feature page `feat.chat-outputs-from-one-analysis`
It needs four scope rows marked `in`, because K78 holds each of my pages to exactly one, and these are
the values already written into my front matter:

| row id | what |
|---|---|
| feat.chat-outputs-from-one-analysis.scope.the-chooser | the pill that opens the eleven outputs, each a button, and what is left standing afterwards (chat-thread.make-something-else-from-this) |
| feat.chat-outputs-from-one-analysis.scope.output-negotiation-map | the negotiation map and the same map as an internal email, with the inward and outward split (chat-turn.build-a-negotiation-map) |
| feat.chat-outputs-from-one-analysis.scope.output-findings-json | the findings as a file for a system to read (chat-turn.write-findings-as-json) |
| feat.chat-outputs-from-one-analysis.scope.output-memo-export | the memo as a PDF and as Markdown: the same words, another file (chat-turn.export-the-memo) |

The other six of the eleven keep their homes on `feat.chat-flows`, so the feature page should name them
as work it reaches rather than as `in` rows of its own, or K78's one-home rule is broken for them.
Her eight depth-and-scope sources, if the page wants quotes:
`pm:request-2026-12-02-chat-flows.md "each a different reader of the same analysis"` and
`pm:request-2026-12-02-chat-flows.md "All eleven leave the redlined agreement and the follow-on pills in place."`

### cf-front — the screens page `screens/part-1-chat.md`
No new screen control is needed, and I have invented none. My chooser's `started_from` names two
controls that already exist in the book:

| control | what it needs |
|---|---|
| screen.bot-turn.follow-up | its action cell should also name `chat-thread.make-something-else-from-this` (the pill Make something else from this is one of the follow-ups), beside `chat-turn.press-a-suggestion` |
| screen.composer.send | its action cell should also name `chat-thread.make-something-else-from-this` for the words typed instead of the pill, the way the other job pages reach it through `chat-thread.ask` |

Whether the chooser is the pill's own menu or a question card is
`q.chat-thread-make-something-else-from-this-how-the-eleven-are-shown`; until it is answered no screen
of its own is named, and none of my pages names a screen row that does not exist. I edited nothing in
`prd/screens/`.

### The thing pages (nobody in the plan owns them, and I did not edit them)
- `part-1-chat/chat-thread/00-about.md`, section 10, needs one row:
  `| outputs | chat-thread.make-something-else-from-this | pm:request-2026-12-02-chat-flows.md "Opens the eleven outputs in the last group of section 5." |`
- `part-1-chat/chat-turn/00-about.md`, section 10, needs three rows, in the shape the other output rows
  use (`| table | chat-turn.build-a-table | ... |`):
  `| negotiation map | chat-turn.build-a-negotiation-map | pm:request-2026-12-02-chat-flows.md "What to hold, what to trade, what moves with what" |`,
  `| findings as json | chat-turn.write-findings-as-json | pm:request-2026-12-02-chat-flows.md "The findings as JSON" |`,
  `| memo as a file | chat-turn.export-the-memo | pm:request-2026-12-02-chat-flows.md "Same words, another file" |`
  K12 asks for them; without them the three builders have no verb row on their thing.
- `part-1-chat/kinds-chat-job.md` has no kind for this job. If the integrator wants one (the other jobs
  each have one), it is a kind row calling `chat-thread.make-something-else-from-this`.

### cf-asks
`chat-turn.offer-follow-on-actions` is named by page id only from my chooser page (never by one of its
rule ids, which I cannot know). Her §3 rule that a suggestion is offered only when the brain can carry
it out here belongs there, and my chooser's `empty-input` row points at the page for it.

## 7. Ids I needed and did not find

- `feat.chat-outputs-from-one-analysis` and its four scope rows: not written yet. cf-front's, listed
  above; my front matter already names them, so K78 fails until that page exists.
- No date-specific `dec.2026-12-02.pm-is-the-reference`: there is only
  `dec.2026-10-27.pm-is-the-reference`, the floor decision with `reference: [pm]`, and every decided
  rule of mine names it. The plan's wording `dec.<date>.pm-is-the-reference` reads as if a new one were
  expected; if the integrator wants one for the 2 December request, each of my eight decided rules needs
  its `decision:` key repointed.
- `chat-turn.export-the-memo` would want a line in `chat-turn.instruct-the-document-tool`, and so would
  the map and the JSON (section 2 above). That page is not in this change note's rows.
- Nothing else. Every other id my pages name is defined today: the four existing builder pages, the
  existing shared questions (`q.chat-thread-who-may-run-a-job`,
  `q.chat-thread-a-job-checks-who-may-on-the-server`, `q.chat-thread-what-a-job-sends-out-must-not-hold`,
  `q.chat-thread-a-job-email-is-really-sent`, `q.chat-turn-where-an-output-is-kept`,
  `q.chat-thread-a-job-input-is-gone`), `dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs`,
  `chat-thread.ask.r.one-typed-message-at-a-time`, `chat-thread.reach.running-turn`,
  `canvas.r.a-derived-thing-says-when-it-was-built`,
  `chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state`,
  `canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on`,
  `screen.bot-turn.follow-up` and `screen.composer.send`.

## 8. Quotes

Every quote on all four pages was verified with `grep -F` against
`prd-work/pm/request-2026-12-02-chat-flows.md`, as one line, an exact substring, with no inner double
quote and no backtick. **Nothing failed to verify**, so there is no quote I had to drop or soften.
The fifteen used, in full:

- Opens the eleven outputs in the last group of section 5.
- Every one is a button the person presses; none runs on its own (D4).
- each a different reader of the same analysis
- each is a different reader of one analysis, and each is a button the person presses
- All eleven leave the redlined agreement and the follow-on pills in place.
- In the product they are only pills after a redline.
- The eleven outputs re-run the full redline in the demo menu.
- every one of them first re-runs flow 2's complete redline
- The questions are therefore the same for all eleven, and only the output differs.
- What to hold, what to trade, what moves with what
- Internal, so this one may say our positions
- Outward-facing notes contain none of our playbook; internal ones may say our positions.
- Never put our playbook in a note that goes to the other side. Internal notes may.
- A draft with none of our playbook in it; no recipient; not sent
- Nothing is written, tagged, saved, sent or published until a person presses something.
- The findings as JSON
- A system rather than a person
- Say where every value and every claim came from, and what it costs if that is wrong.
- Same words, another file
- The memo as a PDF
- The memo as Markdown

## 9. Where I reached another part and stopped

- The redline itself, the analysis the eleven read, and the setup run: `chat-thread.redline-against-a-playbook`
  (cf-redline). Named and not described.
- The playbook, its positions and its ladder: part-2-playbooks. My split rule speaks of "our playbook"
  as content that may or may not leave; what a playbook is stays there.
- Filing an output onto a request: the pill Add this to a request, which is part-4-requests' and not one
  of the eleven. My pages never say what filing does.
- The platform's own document, draft and viewer surfaces: `chat-turn.write-a-document`,
  `chat-turn.draft-an-email`, `chat-turn.show-an-output-beside-the-chat`. Pointed at, never restated.
