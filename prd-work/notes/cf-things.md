# cf-things notes — the two thing pages, section 10

Written 2026-12-02 on branch `book/chat-flows-58`. I own exactly two files and edited only them:

- `prd/part-1-chat/chat-thread/00-about.md` — 21 verb rows added
- `prd/part-1-chat/chat-turn/00-about.md` — 13 verb rows added

34 rows in one pass, all from the 26 new action pages of
`prd-work/pm/request-2026-12-02-chat-flows.md` (Apoorva Ankit, 2026-12-02).

## 1. Where the rows went, and what I did not touch

Both tables sit in section 10. The `made by build.py` block on each page is in section 7
(chat-thread lines 78 to 223, chat-turn lines 103 to 251), nowhere near section 10, so no row of
mine is inside a built block. I appended after the last existing row of each table
(chat-thread: `| template | chat-thread.template-thread | ... |`; chat-turn:
`| show beside the chat | chat-turn.show-an-output-beside-the-chat | ... |`), so the prose that
follows each table ("The fourth create row is a maker nothing reaches", the history table) is
unchanged.

**No existing row, id, link, state or source was changed on either file.** The eight core-verb
rows and their long `n/a:` reasons stand exactly as they were, as do the three `create` rows, the
`ask` row, and every `today` row.

Every new row is `| <verb> | <action id> | pm:request-2026-12-02-chat-flows.md "<one line>" |`,
the shape the existing `pm:` rows on both pages already use. No cell is blank; no `n/a:` or
`no action:` was needed, because every one of the 34 actions has a page.

## 2. Nothing is built, so nothing is `today`

The actions table has no status column, so there is nothing to mark. Every source I added is a
`pm:` quote of her PRD, and not one of the 34 rows carries a code quote (K48 would block it; the
plan's rule 1 forbids it anyway). The existing rows that quote `fe:` stayed as they were.

## 3. The quotes

All 34 were verified with `grep -F` against
`prd-work/pm/request-2026-12-02-chat-flows.md`. For each I checked three things:

- it is found (every one on exactly one line, except `Same words, another file`, which is on two —
  flows 57 and 58 — which K24 is happy with);
- it holds no middle dot `·`, so it cannot split into two sources (K24);
- no line holding it starts with `|`, so no occurrence is a markdown table row (K47). Her tables
  are rendered as `- ` lines, which is why this works at all.

Where the writer's own page already used a quote I reused it, so the quote has been through K24
and K47 once already (both were 0 in `prd-work/check/round-1.txt`). Three quotes are new to the
book and were verified the same way:

- `One redline per document against the playbook on its row.` (R2 step 1) → redline-a-batch
- `Only fields about this deal are asked, one card each, with a recommendation and Leave it blank.`
  (§5.2 intro) → draft-from-a-template
- `Nothing attached is a refusal: it asks what to build from, because a template from house style
  looks exactly like one built from fifty signed agreements.` (D3) → make-a-template

## 4. Rows a writer asked for, and what I did with them

Only **cf-outputs** filed exact rows (its section 6, "The thing pages"). All four were placed word
for word, verb cell, action id and quote:

| row | placed |
|---|---|
| `outputs` → chat-thread.make-something-else-from-this | yes, as filed |
| `negotiation map` → chat-turn.build-a-negotiation-map | yes, as filed |
| `findings as json` → chat-turn.write-findings-as-json | yes, as filed |
| `memo as a file` → chat-turn.export-the-memo | yes, as filed |

The other six notes (cf-asks, cf-redline, cf-draft, cf-request, cf-note, cf-unlock) filed no verb
rows at all — I grepped each for `00-about`, `section 10`, `verb` and table-shaped lines and found
nothing. So the remaining 30 rows I wrote myself from the action pages: the verb cell from the
page's `title`, the action id from its `id`, the source from a `pm:` quote already on that page.

**Nothing was placed on a different thing.** I checked the `thing:` key of every page in both
folders against its folder name and found no mismatch, so chat-thread keeps the conversation-level
jobs (the twenty-one) and chat-turn keeps the surfaces of one turn (the thirteen). In particular
`chat-thread.unlock-a-locked-file` stays on the conversation, beside the other job pages, even
though the card it raises is a turn surface; the card itself is
`chat-turn.ask-one-question`'s shape, and cf-unlock wrote it that way.

**Two rows I did not write with the verb I first chose.** `chat-thread.read-my-habits` and
`chat-thread.read-how-they-negotiate` both have `verb: read` in their front matter, not
`verb: domain` like their four siblings in feat.chat-the-note. K12 holds an action's row on its own
thing to its front-matter verb, so their verb cells had to be `read`, not the `habits` and
`how they negotiate` I wanted. See the defect below.

## 5. What my pass cleared

Measured with
`check.py prd --changed prd/part-1-chat/chat-thread/00-about.md` (and the same for chat-turn),
against `prd-work/check/round-1.txt`:

| check | round 1 | now |
|---|---|---|
| K12 | block 34 | block 1 |
| K29 | block 1 | block 0 |
| K01 | block 41 | block 41 |
| K18 | block 1 | block 1 |

Nothing went up. No finding in either narrowed run names
`part-1-chat/chat-thread/00-about.md` or `part-1-chat/chat-turn/00-about.md`.

## 6. Two defects for other owners, which I could not fix from my files

### 6a. K12's last item: two `read` actions on one thing share one start

```
chat-thread verb read: chat-thread.read-my-habits and chat-thread.read-how-they-negotiate
share started_from ['screen.composer.send']
```

K12 lets one verb have two rows only when the actions share no `started_from` (check.py `k12`,
and the thing template's note on section 10). Both pages have
`started_from: [screen.composer.send]` and `started_by: [chat-thread.ask]`, and both have
`verb: read`, so there is no pair of verb cells that can satisfy both halves of K12 from my file:
`read` collides, anything else fails the front-matter match. Both rows are in, under `read`, so
neither action is missing a row; the collision is the one item left.

**For cf-note (owner of both pages):** one of the two needs a different `verb:`. Its four siblings
in the same feature (`write-a-note`, `keep-a-correction`) are `verb: domain`, and these two read a
record to say something back rather than answering the eight core verbs, so `verb: domain` on both
looks like what was meant and `verb: read` the slip. If either changes, my verb cell changes with
it (`habits` and `how they negotiate` were my first choice, and read better than two rows called
`read`). I have left the pages alone.

### 6b. K01 (41) and K18 (1): two action ids break the id grammar

These are **not** caused by a missing verb row, which is what the run brief expected. Both pages
parse and both ids are defined; they simply do not match `ids.py`'s `FULL`:

- `chat-thread.keep-a-correction`
- `chat-turn.keep-the-receipt`

`ids.py` reserves `keep` as a part word (`PARTS = [f, s, l, c, r, x, k, t, reach, history, keep,
conflict]`), and `ACTION` is `<thing>.(?!<part>\b)<word>`. The `\b` after `keep` falls on the
hyphen, so an action slug that *starts* with `keep-` is refused. Every id built on those two page
ids is refused with them, which is the whole of K01's 41: 18 on keep-a-correction (its rules,
examples, case rows and the reach row) and 23 on keep-the-receipt.

K18's single item is the same cause, not a missing row. The part-way row
`chat-thread.keep-a-correction~chat-turn.s.running` **is** on
`chat-thread/keep-a-correction.md` (line 134, answer `block`), but its id fails the grammar, so
`parse` never keys it and K18 sees the row as absent. K77 (4), K82 (1) and part of K26 (35) list
the same two pages' case ids for the same reason.

**For cf-note and cf-asks:** both pages need an action slug that does not start with a part word,
in the page id, the file name, every rule, example, case, text and part-way id on them, and
everywhere they are named — `prd/changes/open/chg.2026-12-02.chat-flows.md`,
`prd/part-1-chat/kinds-chat-flow.md` (flow 45 calls `chat-thread.keep-a-correction`, which is why
K29 named it before my pass), the feature pages, and **my two rows**, which name them as filed.
`take-a-correction` and `receipt-of-an-answered-card` are two slugs that pass; `keep-a-receipt`
does not. I did not rename anything: the ids are theirs and renaming them from the thing page
would leave 41 dangling halves.

## 7. Ids still undefined after my pass

Only the two of 6b and everything built on them (41 ids, all on
`chat-thread/keep-a-correction.md` and `chat-turn/keep-the-receipt.md`). No id that **my** rows
name is undefined: all 34 action ids resolve to a page. The other blocks still open on these
pages' neighbours belong to owners named in the plan and are untouched by this pass — K03 (the
seven `feat.chat-*` pages and their scope rows, cf-front's), K78 (the home feature of 35 action
pages, same cause), K05, K21, K22, K42, K43, K51, K68, and J4, J8 and J9 (the journeys writer).
