# Plan: the chat flows, from Apoorva Ankit's PRD of 2026-12-02

Way 3 (a feature on a book that exists). Source: `prd-work/pm/request-2026-12-02-chat-flows.md`,
her PRD kept word for word. Seven features, all **full** depth, all in part-1-chat, at her word in
chat on 2026-12-02. Branch `book/chat-flows-58`.

## Every journey has a reference, and the work is on 33 pages

These are two different requirements and both hold. Apoorva Ankit said so on 2026-12-02: apart
from the umbrella journeys, every type of journey that can happen has to have a reference in the
PRD. So `prd/part-1-chat/kinds-chat-flow.md` carries all 59, `flow-1` to `flow-59`, each with her
own menu label word for word and the actions its work is written on. A journey with no id cannot be
cited by a rule, counted in a gap scan, named on a ticket or proved by a test row.

**Every writer must name those ids.** A rule, example or case row that is true of one journey and
not its siblings names its `kind.chat-flow.flow-NN-...` id. A `started_from` row that exists only
because one journey starts there names it too. If a journey in your range ends up with no row on
any page naming it, say so in your notes: it means the work is written and the journey is not
traceable to it, which is the thing she corrected.

## The shape, and why the work is on 33 pages

Her PRD lists 58 flows and specifies one more. They are not 59 journeys. Section 4 says so itself:
the redline cases are **one journey with four forks** — where the document came from, whether it
can be read, how many there are and how they pair, and what the playbook is. Flows 1, 2, 3 and 3b
differ only in where the document came from, which is a `started_from` row, not an action.

So a flow becomes an action page only where it is a different piece of work. Everything else is a
start, a case row or an example on a page that already exists. 59 flows land on 33 pages.

## Owners

| agent | feature | folders |
|---|---|---|
| cf-asks | feat.chat-how-it-asks | part-1-chat/chat-turn (the ten asking pages), kinds-asking-mode.md |
| cf-redline | feat.chat-redline-journeys | part-1-chat/chat-thread (the eight redline pages) |
| cf-draft | feat.chat-drafting-and-templates | part-1-chat/chat-thread (the four drafting pages) |
| cf-request | feat.chat-from-a-request | part-1-chat/chat-thread (the five request pages) |
| cf-note | feat.chat-the-note | part-1-chat/chat-thread (the four note pages) |
| cf-outputs | feat.chat-outputs-from-one-analysis | part-1-chat/chat-thread/make-something-else-from-this.md, part-1-chat/chat-turn (three new builders) |
| cf-unlock | feat.chat-unlock-a-locked-file | part-1-chat/chat-thread/unlock-a-locked-file.md |
| cf-front | the seven feature pages, screens rows | part-1-chat/feature-chat-*.md, screens/part-1-chat.md |

No folder has two owners. The screens page is one file, so `cf-front` owns it alone and every
other agent writes the controls it needs into its own notes file for `cf-front` to add.

## The pages

### feat.chat-how-it-asks — chat-turn, ten pages

Her sections 1 to 3 and 9. These are what all 59 flows are built from, which is why they are
written first and why she set them to full.

| page | from | what it holds |
|---|---|---|
| chat-turn/ask-one-question.md | §2, §9.1 | one question per card; title, body, option rows with a consequence each; keys 1 to 9; the first option is the best guess and says so; the pager only when the run is known in advance; stop; focus; reduced motion |
| chat-turn/ask-a-list.md | §3, §9.2 | the mapping card's three jobs; the two counts; select-all with no half-ticked state; Mapping required; the counting primary disabled at zero; never used for clause reading |
| chat-turn/show-the-work-log.md | §3, §9.3 | the hairline box; a step names what it read and how many; "5 of 9" never a bare tick; the fold; reduced motion resolves at once |
| chat-turn/keep-the-receipt.md | §3, §9.4 | answered, a card becomes one line and stays as the record |
| chat-turn/gate-a-source.md | §2, §9.5 | the live check before every read; one gate per provider per request; connected-but-not-shared; expired; the Connected receipt shown once; the two confirmations for a channel, a DM or an email thread |
| chat-turn/show-a-draft-and-its-fields.md | §3, §9.6 | the page and the field panel; the ink of each source; both-way binding; emptying a field puts the amber gap back; the redline's two muted inks |
| chat-turn/cite-a-source.md | §3, §9.7 | the chip, its glyph, the tooltip, never a hyperlink look |
| chat-turn/offer-follow-on-actions.md | §3, §9.8 | suggestions only, drawn from what the brain can carry out here; nothing shown for an action it cannot do |
| chat-turn/say-what-it-read-and-assumed.md | §3 surface 3 | one sentence before any question, so a wrong pairing is caught for free |
| chat-turn/say-what-it-cannot-do.md | principle 6 | locked, scanned, an archive, cannot tell what this is: one message, together, never one question per file |

`kinds-asking-mode.md` holds the six modes of §2 as a kinds list, so every question rule on every
page names the mode it is in.

### feat.chat-redline-journeys — chat-thread, eight pages

| page | from | new or changed |
|---|---|---|
| redline-against-a-playbook.md | R1, flows 1 to 5, 37 | changed: gains the setup run (history, whose paper, which side, which position), the quiet path, and the starts for a laptop file, the Repository, SharePoint, a Drive link, an earlier chat artifact and a request |
| settle-a-clause-reading.md | R1 step 6, flows 5, 5b | added. Split out because R1's reading alone owes more than ten main rules: the quiet path, one card per position in doubt, the three option shapes, doubts asked in document order, the pager once the count is known, an answer reused across a batch |
| settle-a-ripple.md | R1 steps 7 and 8 | added: a clause written subject to one that changed; conform it or leave it and flag it |
| redline-a-batch.md | R2, flows 6, 6b, 6c, 6d, 7, 11b | added: pairing; the negotiation question once; all at once or one at a time; the reading per document, never skipped; whose paper per document; what is said once together before any question |
| redline-against-a-signed-agreement.md | R3, flows 11, 11c | added: the yardstick has one rung, so no posture question and a departure is never graded acceptable; which document is the yardstick is asked, never guessed; which clause is held when a topic is answered twice; which clauses are worth holding |
| compare-two-versions.md | R4, flow 12 | changed: the job question comes first, and a comparison judges nothing |
| run-another-playbook-pass.md | R5, flow 8 | added: the previous redlined version is the new operational text with nothing accepted; the three ways a new change can affect an earlier one, one card each |
| redline-against-several-playbooks.md | R6, flow 9 | added: one redline per playbook; one card per collision before anything is drafted; a collision is between ladders, never within one |

### feat.chat-drafting-and-templates — chat-thread, four pages

| page | from | flows |
|---|---|---|
| draft-from-a-template.md | D1 | 22 to 26, 30, 31 |
| draft-from-a-file-of-values.md | D2 | 27 to 29 |
| make-a-template.md | D3 | 32, 33 |
| translate-a-template.md | D4 | 34 to 36 |

### feat.chat-from-a-request — chat-thread, five pages

`say-where-a-request-stands.md` (38), `update-a-request-from-chat.md` (39),
`plan-my-day.md` (40), `help-me-negotiate.md` (41), `summarise-every-open-request.md` (42).
Flow 37 is not a page: it is a start row on `redline-against-a-playbook`.

### feat.chat-the-note — chat-thread, four pages

`write-a-note.md` (43, 44, 47), `read-my-habits.md` (43), `keep-a-correction.md` (45),
`read-how-they-negotiate.md` (46).

### feat.chat-outputs-from-one-analysis — one chat-thread page, three new chat-turn builders

`make-something-else-from-this.md` is the chooser behind the pill. Of the eleven, eight land on
chat-turn builders that already exist (build-a-table, build-a-deck, write-a-document,
draft-an-email, instruct-the-document-tool). Three are new: `build-a-negotiation-map.md`,
`write-findings-as-json.md`, `export-the-memo.md` (the PDF and the Markdown).

### feat.chat-unlock-a-locked-file — one page

`unlock-a-locked-file.md`, flow 59. Full depth on a password surface: the masked field outside the
message list, used once, held in memory only, cleared when the file opens, three tries, the file
handed back, one card per file with a pager, a locked file inside an archive asked the same way
after the archive is counted, and the receipt that says unlocked and never the value.

## What every agent must obey

1. **Nothing here is built.** The PRD records a prototype on sample data. No rule may be `today`
   (K48 blocks it anyway: there is no code quote for any of this).
2. **A rule her PRD states plainly is `decided`**, under **`dec.2026-10-27.pm-is-the-reference`**
   — the book's one PM reference decision, chosen by Saumya Pandey, `reference: [pm]`. There is no
   2026-12-02 one and none is wanted. Quote her own line:
   `pm:request-2026-12-02-chat-flows.md "<one line, exact>"`.
   Two shapes of quote are refused and both bit the flow index first: a quote holding the middle
   dot `·` breaks in half, because that is the separator between two sources (K24); and a `pm:`
   quote may not be a table row at all (K47), which every row of her sections 1, 2, 3, 5 and 7 is.
   Quote her prose, or a section heading, and put her table wording in a column of the page instead.
3. **Her four tags decide the status.** `Decided` and `Designed` where she states the rule →
   `decided`. `Prototype` → `unknown` with a question, the prototype's way recommended; sample
   names, counts and clauses are never rules (her own words, and K67).
   `Open` → `unknown` with a question carrying her own recommendation.
4. **Her seventeen open decisions are seventeen questions**, each with her recommendation as the
   recommended option. Numbers 2, 7, 16 and 17 are one-way doors (a password, what the thread
   keeps, who may use a shared draft template, what is recorded) and their default is `wait`.
5. **Two reversals need decision pages that keep the old answer**, not overwrite it: her rule 4 and
   open decision 2 reverse "never ask" for a password; her rule 9 replaces D5, which had made
   acceptance the baseline for the next playbook pass. Each new decision names `replaces:`.
6. **The locked-file collision is open until she answers it.** F-2026-12-02-854786: her templates
   ruling of 2026-11-26 leaves a locked file out and says it cannot be brought back in this chat.
   No rule written from flow 59 may be `decided` without saying which surfaces it reaches.
7. **The prototype defects of her section 7 are not rules.** Each is written as the target it
   misses, with her own words naming it a defect.
8. **The visual reference is read with its README.** Her section 8 names the artifact now copied to
   `prototype/chat-input-v1`, whose README records that three of its controls are already decided
   out. Quote it as `proto:chat-input-v1/chat-input.html "<words>"`, never for behaviour (K67).
9. **Ten main rules per action is the ceiling** (R39). A page over it is split here, not later.

## Two files no writer owns, and what to do instead

`prd/part-1-chat/chat-thread/00-about.md` and `prd/part-1-chat/chat-turn/00-about.md` are the thing
pages. Every new action owes a verb row on its thing page (check K12), and seven writers editing one
file at once would lose rows. So no writer edits them: each puts its exact verb rows, with verified
quotes, in its own notes file, and the integrator adds them all in one pass once the writers are
done. The same holds for `prd/screens/part-1-chat.md`.
