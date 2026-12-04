---
id: book.note-cf-fix-req-note
kind: note
title: cf-fix-req-note — check fixes on the nine request-and-note chat flow pages
status: draft
---

# cf-fix-req-note

Nine pages owned: `say-where-a-request-stands`, `update-a-request-from-chat`, `plan-my-day`,
`help-me-negotiate`, `summarise-every-open-request`, `write-a-note`, `read-my-habits`,
`keep-a-correction`, `read-how-they-negotiate` (all in `prd/part-1-chat/chat-thread/`).

Not one word of Apoorva Ankit's wording was changed anywhere on these nine pages. Every rule
statement reads exactly as it did in round 1.

## What was fixed

| check | fixed | how |
|---|---|---|
| K21 | 58 | two causes, no rewording. (1) 54 statements were hard-wrapped over 3 to 6 source lines. `rule_sentence` reads only the last non-blank line above the rule block, so a wrapped statement is judged on its tail ("nothing.", "point stands on nothing"), and a statement over 3 lines also pushed the `#### <id> ·` heading out of the 4-line window the heading test reads — the two round-1 messages per wrapped rule are one fault. Each statement was rejoined onto one source line, word for word: a pure reflow. (2) 4 rules whose statement opens `**Where**` were declared `ears: state`, which asks for `While`. The one-word `ears:` key became `optional`, the book's own pairing for `**Where**` (see `legal-intake-settings.save-company.r.a-blank-name-is-saved-blank`). The four are `plan-my-day.r.a-place-it-cannot-reach-is-gated-and-then-named`, `read-how-they-negotiate.r.one-round-is-named-as-one-round`, `say-where-a-request-stands.r.a-source-behind-a-connector-is-gated-and-then-named` and `keep-a-correction.r.a-correction-holds-for-the-notes-after-this-one` (its `status: unknown`, its question and its `remembers:` line are untouched). |
| K26 | 5 | `same-time` said `n/a` on `help-me-negotiate`, `plan-my-day`, `say-where-a-request-stands` and `summarise-every-open-request` while each page's `outside` case is answered. Each n/a cell already named, in brackets, the rule that makes two runs at once safe; the cell now names that rule alone and the book's own reason for it moved into prose under the table. `plan-my-day.k.time` held a rule id, prose and a question id in one cell, which is not a readable answer; it now names `q.chat-thread-plan-my-day-whose-today`, with the ordering rule it also named kept in prose below the table. |
| K68 | 8 | eight `~chat-turn.s.running` part-way rows named `chat-thread.ask.r.one-typed-message-at-a-time`, which `dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why` changes. Each row now says what that decision left in place — the press is refused, the words stay in the box, and the box shows that Clavia is still answering — and names the decision. The ninth row, on `keep-a-correction`, was patched the same way although no check can see it yet (see below). |
| K42 | 2 | `update-a-request-from-chat` carried two wrapped prose lines that read as near copies of `CHANGES.md:143` and of `ask.md:44`. Both of those pages belong to someone else, so this page's copy was reworded: linking prose of the book, not her words. |
| K03 | 2 | `update-a-request-from-chat` named two of its own examples as bare `x.<slug>` inside `given:` lines, which the id grammar reads as an action `x.<slug>` that nothing defines. Both now carry the full id. |

K05, K51 and K22 had no instance on these nine pages. After these fixes K21, K22, K68, K05 and K51
are at 0 for the nine pages.

## Not fixed, and why

**K42 (2) — both sides of the pair are my pages, which the brief says to leave.**

- `plan-my-day.r.as-a-dashboard-is-offered-and-never-done` and
  `say-where-a-request-stands.r.as-a-document-is-offered-and-never-done` have identical tails: "as a
  pill the person may press or ignore, and shall turn the answer into a page only when it is pressed".
- `say-where-a-request-stands.r.ends-by-naming-what-it-did-not-read` and
  `summarise-every-open-request.r.names-what-it-did-not-read` share "end it by naming what it did not
  read — anything said on a call, and anything in a system that is not connected".

Neither can be fixed the way K42 asks. `see <rule id>` cannot be used: a rule needs its own
statement to pass K21, and each page's rule is named by that page's own case rows, examples and
journeys, so pointing one at the other would merge two flows' rules. The only other move is to
reword one of her sentences, which is not a shape fix. Left for a person to decide whether these are
one fact with two labels (in which case they belong on one page both point at) or two.

**K01 (18), K18 (1), K26 (5), K29 (1) — one fault, and not a shape problem on the page.**
`chat-thread.keep-a-correction` is not a legal action id: `ids.py`'s `NOT_PART` is
`(?!(?:f|s|l|c|r|x|k|t|reach|history|keep|conflict)\b)`, and the `\b` fires between `keep` and the
hyphen, so an action verb whose first word is a part word is rejected. The page itself is well
formed: its five "missing" case rows (`k.same-time`, `k.copy`, `k.outside`, `k.who-may`, `k.time`)
are all present and answered, its part-way row exists, and
`kind.chat-flow.flow-45-correcting-the-agent-s-memory-of-you` does call the action. They read as
missing only because nothing on the page parses as an id. Book-wide the same fault hits
`chat-turn.keep-the-receipt`, which accounts for most of the rest of K01's 41.

The rename is being done centrally, across this page, the change note, the flow index and the verb
rows. **No new id was added under this page**: the only edits to it were the two statement reflows,
the one `ears:` key, and the decision id written into its part-way row cell.
`keep-a-correction.r.a-correction-holds-for-the-notes-after-this-one` stays `unknown` behind
`q.chat-thread-where-a-remembered-habit-or-correction-is-kept`.

A one-character alternative, if the rename is ever reconsidered: `NOT_PART`'s `\b` becomes
`(?![\w-])` (and `NOT_THING`'s likewise). That clears K01, K18, K29 and the five K26 rows across both
pages with no edit to the book at all.

**K12 (1) — `chat-thread` verb `read` names `chat-thread.read-my-habits` and
`chat-thread.read-how-they-negotiate`, and both have `started_from: [screen.composer.send]`.** K12
asks two actions under one verb row to be told apart by their start. Both are typed asks in the chat
composer, so the start really is the same control; what tells them apart is the sentence the person
typed, which the book has no field for. Both ways to settle it sit outside my files: either
`chat-thread/00-about.md` carries one `read` row rather than two, or these two pages take
`verb: domain` as their seven siblings in this part do (`say-where-a-request-stands` and
`summarise-every-open-request` also only read and are `domain`) — but a page's verb must match that
actions table, which another writer owns and which deliberately files both under `read` with her
quotes. Left for the thing-page writer. `J8` ("a read action that no journey runs") rests on the same
two rows.

**K78, J4, J9, K65, K43 and the remaining K03** name my pages or their feature rows but are fixed on
the feature pages, the thing page, `kinds-chat-flow.md` and the change note, which other writers own.
K78 cleared on its own while I worked, as the feature pages landed.

## Real faults, not shape

1. **`ids.py` rejects a legal action verb.** Above. Its own self test never tries a verb whose first
   word is a part word, so `GOOD`/`BAD` pass while two real pages are invisible to every check. Worth
   a case in `GOOD` (`task.keep-a-note`) once it is fixed.
2. **`rule_sentence` reads a line, not a sentence** (`check.py:2930`: "the last line with text above
   its rule block"). K21 is therefore a test of how the author wrapped the paragraph: 54 of my 58 K21
   failures were wrapping, and every one of them was a correctly formed EARS rule. Conversely a real
   trailing sentence that does not open with an EARS word passes whenever it happens to sit mid-line.
   The same wrapping dependence runs through `prose.copies` (K42), which judges one source line at a
   time, so both of my cross-page K42 pairs were wrapped fragments rather than whole sentences — and
   rejoining the statements for K21 is what surfaced the two whole-sentence pairs above, which were
   always there and were being hidden by the wrapping.
3. **K42 has no shape for two sibling flows that must say nearly the same thing.** Four chat flows
   each end by naming what they did not read, and four offer a result as a pill. The book's stated fix
   (`see <rule id>`) cannot be used for a rule, because a rule must carry its own statement. The only
   move left is to say the same thing in different words on each page — which is what makes the pairs
   that pass pass. That is a check pushing prose around rather than finding a repeated fact.
