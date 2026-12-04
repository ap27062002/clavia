---
name: scan-gaps
description: Use when an app has a target product book (write-prd Way 4) and you need the list of every place its code, frontend and backend, does not do what the book says. Writes one gap row per difference into <book>/data/gaps.json and <work>/gaps/gaps.md, with the book row, a code quote, a severity and a slice, so a team can fix the gaps day to day. Also seeds the list from the book's findings (data/findings.json), the bugs already written down.
user-invocable: false
---

# scan-gaps

This skill lists every gap between an app's code and its target book.
A gap is one place where the code does not do what the target book says.
The list is the work list: each row says what to fix, where, how bad it is, and which slice it belongs to.

In three sentences:
1. `find.py` joins the target book, the as-built book, the code reader's inventory and an optional findings file, and lists candidate gaps.
2. One agent per book part reads the code and confirms or drops each candidate of its part.
3. `check.py` fails until every row has a book id and a code quote, and a fresh reviewer re-checks 20% of the confirmed rows.

Folder names in `<angle brackets>` come from `product-book.json` (see `SETTINGS.md`): `<book>/` is `folders.book`, `<work>/` is `folders.work`, `<as-built>/` is `folders.as_built`. `<plugin>` is the plugin folder, two folders above this skill's base directory. Run every command from the app repo root.

**No code yet?** Run `find.py` all the same. A new app has no inventory and no backend folder (the code reader stops with "no backend folder"), or an inventory with nothing read from code (frames are drawn, not code). Then every action of the book is not built. `find.py` writes one `missing-action` row per action and one per edge rule of that action, and confirms them itself in `done/no-code.json`: there is no code for a confirm agent to read. Each row quotes the book's own source, since there is no code to quote. A second run changes nothing, and a row close-done closed stays closed. No inventory while the backend folder exists means the reader has not run yet: `find.py` stops and says so.

## What it reuses

- **write-prd's book reader.** `scripts/common.py` imports `parse.py`, `ids.py` and `md.py` from `../write-prd/book/scripts/`. scan-gaps never reads a book page itself. If write-prd changes the book shape, scan-gaps follows.
- **write-prd's code reader output.** `inventory.json` from `write-prd/readers/<stack>/read.py`, including its `gaps` part (actions nothing starts, automation ids with no saved file, buttons that ask for a job the automation does not do).
- **write-prd's ids.** Book ids, source quotes (`alias:path "quote"`) and slice ids (`slice.<thing>-<slug>`) are the same as in the book.
- **write-prd's way of working.** Agent cards in the same 8 parts. One owner per part. A fresh reviewer who wrote nothing.

One new thing: the **gap row**. write-prd's review findings judge the book. A gap row judges the code against the book, so it needs a different shape.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/find.py` | step 1: lists candidate gaps; writes `candidates.json`, `todo/<part>.json`, `gaps.md` and the joined rows |
| `scripts/chunk.py` | splits a `todo/<part>.json` over 60 rows into `todo/<part>-<n>.json` chunks of at most 60, by thing |
| `scripts/seed.py` | turns the book's open findings into candidate rows (`find.py --seed` calls it) |
| `scripts/hazards.py` | the traps any app can fall in: what marks a line, and the question the confirmer answers |
| `scripts/join.py` | joins candidates with the agents' `done/<part>.json` into the gap list and `gaps.md` |
| `scripts/check.py` | checks the gap list: book id, source quote, kind, severity, slice, home feature, no candidate left |
| `scripts/pick_sample.py` | picks the 20% the fresh reviewer re-checks |
| `scripts/show_code.py` | shows an automation's code node bodies split the way a person reads them, and checks a candidate quote |
| `scripts/test_scan.py` | plants 3 known gaps in a tiny fixture and fails unless all 3 are found |
| `scripts/fixtures/` | a 2-thing sample book (customers and invoices), its code, an inventory, a sample findings file |
| `agents/gap-confirmer.md` | card for the agent that confirms the candidates of one book part |
| `agents/gap-reviewer.md` | card for the fresh agent that re-checks a sample |

## Inputs

| Input | Where | Needed |
|---|---|---|
| target book | `<book>/` (write-prd Way 4) | yes |
| inventory | `<work>/inventory.json`, from a fresh run of the code reader | yes |
| as-built book | `<as-built>/` (write-prd Way 4 step 1) | no, but without it the ripple, part-way, access and privacy joins are skipped, and the target book's `today` rules stand in for its rules |
| findings file | any markdown list of bugs, one bullet per bug that starts with a bold word | no |

Run the code reader again before you start. A gap list made from an old inventory lists gaps that are already fixed. `find.py` prints a `warning:` line for each inventory row that names a lower version of its file than one on disk.

## Outputs

All in `<work>/gaps/`:

| File | Who writes it | What it holds |
|---|---|---|
| `candidates.json` | `find.py` | every lead, status `candidate`; `old_inventory`: one line per item whose inventory names an older version than a file on disk (also printed as a warning; a script reads this list, never the warning); and `renamed`: `{old id: live id}` from the book's `old_ids` |
| `todo/<part>.json` | `find.py` | the candidates of one part, for its agent |
| `done/<part>.json` | the confirm agent of that part | its rows, each `confirmed` or `dropped` |
| `<book>/data/gaps.json` | `join.py`, through write-prd's `data.py` | the full list's rows: candidates, then the agents' rows on top. It is in the book, not here. A scoped or scratch folder keeps its own `gaps.json` instead |
| `gaps.md` | `join.py` | the same rows for people, worst first, with counts by severity, kind, slice and part |
| `review/sample-round-<n>.json` | `pick_sample.py` | the rows the reviewer must re-check |
| `only-<scope>/` | `find.py --only` | a scoped run: the same files, for that scope alone |
| `done/only-<scope>.json` | `join.py` on `only-<scope>/` | that scope's checked rows, so they reach `<book>/data/gaps.json` |
| `review/round-<n>.md` | the reviewer | what it found |

Nobody edits `<book>/data/gaps.json`, `gaps.md` or `candidates.json` by hand. Change `done/<part>.json` and run `join.py`.

**A person closes a row the same way.** Find the `done/<part>.json` file that holds the row, set its `status` to `dropped` and its `reason` to why (for example `fixed: <what> (<date>)`). A row in no `done/` file goes in `done/by-hand.json`, as a list of rows. Then run `join.py`. Never close a row in `data/gaps.json`: the next join opens it again, with no word. `check.py` G14 blocks it.

## The gap row

```json
{
 "id": "missing-action:invoice.void",
 "kind": "missing-action",
 "book_id": "invoice.void",
 "part": "part-1-billing",
 "target_says": "Void an invoice. A clerk voids an open invoice. Started from: screen.invoice-list.void.",
 "code_does": "invoice statuses are open and paid only; nothing voids an invoice",
 "source": "app:server/billing.py \"INVOICE_STATUSES = [\"",
 "severity": "one-way-door",
 "slice": "slice.invoice-void",
 "feature": "feat.billing.scope.invoices",
 "level": "",
 "status": "confirmed",
 "reason": "",
 "found_by": "gap-confirmer-part-1",
 "hint": ""
}
```

- `id` is `<kind>:<book id>` when `find.py` makes the row. The id keeps the kind find.py first gave it, even when a confirmer changes `kind`. It is the key `join.py` matches a done row to its candidate by, so a renamed id leaves the candidate open (G7). Read a row's kind from `kind`, never from its id. A seeded row starts as `seed:<first words>` and keeps that id.
- `book_id` is a row id from the target book (action, rule, ripple row, part-way row, control, history row, keep row), or an id the inventory has when the target book has no page for it.
- `source` is what the code does, as `alias:path "3 to 8 words from one line of the file"`. For a gap where something is missing, quote the nearest code that shows it is missing: the list of statuses, the menu items, the job switch. With no code at all, it is the book's own source for the row: its rule's, else its home feature row's.
- `slice` is a slice id from the target book's `slices.md`. If no slice there holds the row, or the book has no `slices.md` yet, `find.py` suggests one: `slice.<thing>-<action>` (for example `slice.invoice-void`). The next step of the line picks gap rows by slice.
- `feature` is the row's one home feature: a row marked `in`, in the "2. In and out" table of a feature page (`feat.<page>.scope.<row>`). People get tickets feature by feature, so every row of one slice names the same one. `find.py` copies it from the `feature:` front matter of the slice's trigger action in `slices.md`, else of the row's own action (write-prd K78). A row on a thing or a screen takes the feature of its thing's first action, or of what the screen's controls call (`common.home_feature`). The confirmer may pick a better one. Only a row the book gives no home is blank, such as a seeded row, and the confirmer picks it. Every writer of a row uses the same home: `code_findings.py` takes its slice's first, and refuses a finding with none. A row with no `feature` key at all was confirmed before rows had one. `join.py` takes its candidate's feature if it has one, and guesses nothing else. R3 lists a row still with no key, and it blocks nothing, because a copy may not add blocking items to an app's list. A row being written cannot have no key: `check.py` on its done file fails it (G12).
- `level` is `main`, `edge` or blank. `find.py` copies it from the `level:` of the rule the row's `book_id` names (write-prd K79). It is blank when the row is not on a rule, or its rule names none. Blank, or no key on an old row, lets write-prd's `levels.gap_level` decide from the row: law or privacy is main, a ripple, part-way or case row is edge, the rest is main. Law or privacy is main even when the rule says edge. dev-loop then makes one ticket per slice per level. G13 blocks any other value.
- `reason` is needed when `status` is `dropped`, and on a confirmed `one-way-door` row as `cannot undo: <what is sent or lost for good>` (G10).
- `hint` is where a seeded row came from, and where its evidence may be.
- `keep_near` (optional) is a list, one line per guard, early return or why-comment the confirmer saw in its 20-line read around the quoted line, as `alias:path "quote"`. A fix of the gap must keep each one, or say why not. dev-loop's `pick.py` copies it into the group's gaps, the build brief lists it, and the review checks the diff does not remove it.
- `reader` is on a confirmed `seed:hazard-...` row only: `<what reads the value next>: <what it does with the value>`, or `n/a: <why>` when the trap hands on no value. The same value can be harmless in one reader and harmful in another, so `join.py` lists a confirmed row with no `reader` as a problem and exits 1. `not read: confirmed before rows named a reader` is the mark `upgrade_book.py` gave a row confirmed before this field. A confirmer who reads that row again replaces it.

### Kinds

| Kind | Means |
|---|---|
| `missing-action` | the target has an action the code does not have, or a button asks for a job the code does not do |
| `missing-screen-control` | the target has a screen control the code does not have |
| `rule-differs` | the code follows a rule differently from the target |
| `ripple-differs` | an action does something to a linked thing that the target does not say |
| `part-way-differs` | people part way through get something the target does not say |
| `privacy` | personal data is kept, copied or not erased against the target |
| `access` | who may do it differs from the target, or a check is missing |
| `stale-code` | code that nothing starts, or that the target does not want |
| `missing-automation-file` | the frontend calls an automation that has no saved file |
| `marked-not-built` | the book marks an action `ours: no-code-yet`, but the code starts it, or one of its rules is `today` |
| `reader-misses-shape` | a stored value has more than one shape, a writer makes one, and a reader handles only another; or a reader reads a stored field no writer sets any more; or one read of a thing's rows lacks a field that a near copy of the read names |

### Severity (worst first)

| Severity | Use it when the gap |
|---|---|
| `one-way-door` | the code does a thing that cannot be undone: an email or other message sent to real people, data lost with no restore, stored shape changed. The row's `reason` says `cannot undo: <what>` (G10). A delete the target refuses is not one-way by itself: if the deleted thing can be restored, or only a link breaks that the fix can repair, it is `normal` or `part-way` |
| `law` | breaks a duty in the target's `goals-duties-cost.md` (consent, unsubscribe, keep-for limits) |
| `privacy` | keeps, copies or shows personal data it should not |
| `part-way` | changes what happens to people already part way through a flow, a wait or a sequence |
| `normal` | none of the above |

Pick the first one that fits. `gaps.md` lists rows in this order, so the worst come first.
`find.py`'s own guess for a `rule-differs` or `stale-code` row is `part-way` only when the rule's thing has `runs: yes` in its front matter (a thing people run through over time); otherwise `normal`. That guess fits most rules, but not every one: a confirmer still reads the rule, not only the thing's front matter, before picking the severity.

Two cases the table above does not spell out, so two agents picked different severities for the same gap (todo.20):
- **Harm from a later step, not this one.** The code this row quotes looks harmless by itself (it stores a wrong value, or skips a check), but a later step reads what it stored and sends, charges or deletes for real. Pick the severity of that later harm (`one-way-door`, `privacy`, ...), not `normal`, even though the quoted code itself does nothing yet.
- **A screen that says an effect happened when the code never does it.** The screen says "Synced", "Sent" or "Deleted", and the code does not sync, send or delete. Pick the severity of the effect the screen promises, never `normal`: every person who reads it acts as if it happened. Example: a Taskboard toast says "We emailed every member" and no email goes; that is `one-way-door`, with `reason: cannot undo: every member was told the email went, and acted on it`. `find.py` guesses this for screen-text rows from the door words (`DOOR_WORDS` in make-decisions) in the text shown and the rule it cites.
- **Data lost only after a person turns a setting on.** The code drops or overwrites data today only when a setting is off by default; once a person turns it on, the same code loses data for good. This is still `one-way-door` (or whatever the loss is worth): a gap a setting can trigger is still the gap, not a lesser one because today's default hides it.

When one gap is found twice and the rows merge into one (the same `id`, or a ripple/part-way/keep row folded into the rule it cites), the merged row keeps the worse of the two severities, never whichever one happened to be written first.

## Step 0. Seed from the book's findings (if the team has any)

People often write bugs down while they write the book. Do not lose them.
Pass `--seed` to `find.py`. Each open row of `<book>/data/findings.json` becomes one candidate row:

```
{"id": "F-2026-01-15-100002", "kind": "privacy", "text": "The send log copies the customer's email address. (billing-writer)", ...}
```

The finding's kind picks the gap kind (`bug` and `mismatch` become `rule-differs`, `gap` becomes `missing-action`, `stale` becomes `stale-code`; an unknown word becomes `rule-differs` and is kept in the hint).
The words in brackets at the end go in the hint. They usually name the notes file that holds the quote.
A seeded row has no book id and no source yet. Its part is `unplaced`. The confirm agent fills both, or drops it.
Every step that reads findings reads them through write-prd's `data.py`. A findings file it refuses stops `seed.py` and `find.py --seed` with a `refused:` line that names the faults; fix the rows, then run again. The kinds `log` and `code-quality` are not gaps and are not seeded.

A finding that names a rule, ripple, part-way, question or decision id `find.py` already made a candidate for (directly, or through a question's `blocks` or a rule's `decision`) is not seeded again. A finding naming 2 or more such ids holds more than one gap; it is split into one row per id, so a confirmer does not have to untangle several gaps hiding in one finding.

**Known platform hazards.** A trap of the app's platform (an emptiness test that lets an empty value through, a library's own address rule) is fixed once and then ships again, when it is written only in notes no scan reads. Write it in the app's settings as `platform.hazards` (`SETTINGS.md`): one sentence, and the code text that marks a line that may fall in it. `find.py` lists every code line under the inventory's code roots that holds that text, saved automation files too, as a candidate `seed:hazard-<words>@<alias>:<path>`, part `unplaced`. The confirmer drops each line the hazard cannot reach, quoting why.

**Traps any app can fall in.** `scripts/hazards.py` holds the same idea for traps that are not about one platform, so every run lists them with no setting. A script finds code worth reading, and the confirmer decides. So a mark is wide: a wrong lead costs one read. A clear is narrow: a wrong clear loses a fault with no word. Its words must answer the trap's question, within 20 lines of the mark and in the same function. Each row's `target_says` ends in the question the confirmer answers:

| Row id starts | The code holds | Left alone when, within 20 lines |
|---|---|---|
| `seed:hazard-mock-gate@` | a branch on a name with the word mock, demo or fixture in it. In a script or screen file, also a branch on a dev build's own mark (`import.meta.env.DEV`, `PROD` or `MODE`, `process.env.NODE_ENV`, `__DEV__`, `kDebugMode`, `BuildConfig.DEBUG`), and on a name made from those alone (`const SHOW_X = MOCK_CALLABLES`, `isDev = import.meta.env.DEV && FLAG === '1'`) in the file that makes it or a file that imports it. A mock word alone starts a flag only in a test (`&&`, `\|\|`, `!`, `===`): `const rows = MOCK_ROWS` is mock data. A value a flag picks (`MOCK ? useMock : useLive`) is no flag (#247) | never: only code that never runs is not read |
| `seed:hazard-capped-read@` | a read with a limit of 100 rows or more, or a limit in a constant | it sits in a loop that reads to the end: the loop runs for ever (`while (true)`), or while the store says there is more and nothing else (not `while (res.has_more && page < 5)`), or over the pages a pager gives, each added whole. No exit stops it on a count (a row cap, a page count); an exit on a match found or in a `catch` is fine. Or the read serves one page on purpose: its function returns the read's own next cursor, or it is the page read of `useInfiniteQuery`. A paging word alone clears nothing: a 5-page loop, a has-more that leads to a refusal, a loop over items with one capped read each, and a picker that loads more on scroll all hold one |
| `seed:hazard-floating-menu-keys@` | a menu or popover on its own layer | a key handler, a focus move, an arrow key and Escape, all of them, in its own function |
| `seed:hazard-grid-pick-keys@` | a grid whose rows are picked by click, over any number of lines | a key handler and an arrow key, in its own function |
| `seed:hazard-history-every-key@` | a loop over keys in a file that names history, or any loop with a history name in its next 5 lines, whatever it names its item | never: a file that names no history is not read |
| `seed:hazard-seeded-once@` | a screen part's state that starts from a value the part was given, one of its parameters (`useState(record.mode)`, `useState(toMode(cadence))`), not from a fixed value or from what no record gives (`Date.now()`, `Math.random()`, `window`, `localStorage`) | an effect whose list of what it watches names that same value, in its own function |
| `seed:hazard-loading-from-empty@` | a loading mark worked out from an empty list (`loading = tags.length === 0`, `!values.length ? <Spinner />`) | the request's own flag (loading, fetching, pending, a status) joined to the empty test by `&&` on the mark's own line (`isFetching && data.length === 0`). Joined by `\|\|`, an empty answer still loads for ever |
| `seed:hazard-effect-calls-prop@` | in a file with a box a person types in, an effect that calls a function and names that same function in what it watches (`useEffect(() => { onTerm(term) }, [term, onTerm])`) | the function was not given to the screen part: it is none of the part's parameters and not read from its props, so it is the part's own. A callback kept in a ref (`onTermRef.current(term)`) is no mark. Nor is a call inside a function the effect makes or hands on (a listener, a timer, a `.then`): it does not run when the effect runs. A box named only inside a string (`querySelector('textarea')`) is not one the file draws |
| `seed:hazard-reads-in-a-row@` | an awaited read (a call whose name starts get, fetch, load, read, query, list, find or select), then on the next line a second awaited read whose call does not name what the first one gave | never: reads asked at once (`Promise.all`) or a second read that uses the first answer are no mark |

One row per file and trap: the first mark no clear covers. A stretch in a mark reads at most 400 characters, so one long line in a generated file cannot stop a scan. A branch word further than that from its mock name gets no row. A trap needs a mark a script can read. A trap only a person can see belongs in a question, like the `outside-values` and `not-ok-answer` rows below.

Check how many will be seeded first: `python3 <plugin>/skills/scan-gaps/scripts/seed.py <book>`.

**Code that never runs is never read.** Every join reads the code roots through one list. It leaves out test files, in the shapes test tools look for: the folders `tests/`, `test/`, `__tests__/`, `__mocks__/` and `__fixtures__/`, and the files `x.test.ts`, `x.spec.ts`, `x.stories.tsx`, `test_x.py`, `x_test.py` and `x_test.go`. It leaves out `.nebula/` too, where UnifyApps Headless keeps its own work. So a line there is never a lead, and a write there never clears a read. A name guess is not on the list: `fixtures/` is a feature of a sports app, `.server/` holds code that runs, and `stub.ts` may be a real screen. Skipping real code would lose its faults with no word.

## Step 1. List candidates

```
python3 <plugin>/skills/scan-gaps/scripts/find.py <book> --as-built <as-built> --inventory <work>/inventory.json [--seed] [--only <id prefix>]
```

For a scoped run (one bug, one slice), pass `--only` with a book id prefix or a slice id, once or more: `--only task.task-delete --only flow.l.step-remind`. Never hand-filter `candidates.json`.
A rule with no row of its own keeps the row that holds it (#272). A main rule of an action the code lacks folds into that action's `missing-action` row, and a rule of a thing with no code at all into the `missing-action` rows of the thing's actions. So `--only` on such a rule (a ticket whose book id names it) keeps those rows, and the ticket still has work. A scope that keeps no row prints `--only <id>: no row`: the code already does what the book says there, or the id names nothing.
A scoped run writes to its own folder, `<work>/gaps/only-<scope>/`, so it never shrinks the full list and a second scope never writes over the first one's `done/` or `review/` files. Run steps 2 to 4 in that folder. Every reader of the gap list reads `<book>/data/gaps.json`, so `join.py` on that folder also copies its confirmed and dropped rows into `<work>/gaps/done/only-<scope>.json` and joins the full list again. A row a done file of the full list already holds keeps its home there: change it there, so a row closed there stays closed. `find.py` refuses `--out` on the full list's folder, or on another scope's folder once its confirmers wrote `done/` files.
`--only` drops every seeded findings row that names no prefix, and prints how many. A ripple or part-way row whose answer word is the same in both books, but whose case text differs, is a candidate when the target row is `decided` (the second run missed the A/B test row that way); the confirmer drops wording-only ones. A rule marked `ours: yes` is a candidate like any other unless it is `unknown` or `conflict`.

It prints the count by kind and by part. What it joins:

| Join | Candidate kind |
|---|---|
| target action with no inventory action | `missing-action` (its main rules, ripple rows and button are folded into this one row; each edge rule gets a `missing-action` row of its own, so its ticket waits until the feature opens edge) |
| target action marked `ours: no-code-yet` whose inventory entry under that exact id has no start (something else sharing the name is not this action's own code) | `missing-action` |
| target action marked `ours: no-code-yet` that the code starts (the inventory action's `started_from`, or a control whose `actions` name it), or that has a `today` rule: the mark is wrong. Its rules are compared like any other page's | `marked-not-built` |
| target screen control with no inventory control, unless the code shows it: a code quote in its `source` cell is found again (a cell may hold a reference quote too), an inventory control on the same screen has its words, or its words are a string or a text in the screen's own code file. Case and spaces do not count, in both | `missing-screen-control` (a control the code shows is a shifted inventory id, not a missing control) |
| inventory action with no target page and no not-written row, or whose page is `removed` (the row then says the page is removed) | `stale-code` |
| inventory action that nothing starts (`gaps.actions_with_no_start`), unless `gaps.screens_not_read` is not empty and the target book starts it on a screen the reader did not read (no control and no text of it in the inventory: a no-code page) | `stale-code` |
| button that asks for a job the automation does not do (`gaps.controls_with_unmatched_job`), unless the job was sent as a variable (unknown, not missing) or the control already joined to a real action | `missing-action` |
| automation id the frontend calls with no saved file (`gaps.frontend_ids_with_no_automation`), or an automation called only by another automation that has no saved file either | `missing-automation-file` |
| inventory catalogue entry (`inv.kinds`: a filter, trigger or step kind) with no target `kind.*` row of its own -- a mention of its id inside some other page's table cell does not count | `missing-catalogue-entry` |
| a writer of a history kind that a `built` or `gated` trigger kind `listens to` (its `writes_history` names it), whose inventory action writes the table itself and calls none of the shared steps. A shared step is an automation that writes the table and that another writer of the same history list reaches it through (`writes_through_calls`). The trigger engine reads what goes through that step, so a writer around it never fires the trigger. With no writer through a step, the code shows no shared step, and there is no row. The row also asks if the compared value sits under the key the matcher reads: no inventory shows the matcher's keys, so the confirmer reads them | `rule-differs` (id `rule-differs:<writer>.skips-trigger-path`) |
| rule whose target status differs from its as-built status (and whose own sentence is not word for word the same text), a `decided` rule the as-built book lacks, or a `today` rule the target dropped | `rule-differs` |
| with no as-built book, the same join, with the target book's `today` rules as the as-built copy: a `today` rule says what the code does now. So every `decided` rule is a row, as it is when an as-built book lacks it | `rule-differs` |
| a target `.t.` screen-text row marked `match: no` (the screen's own text does not match what the action really does) | `rule-differs` |
| a target `.t.` screen-text row whose own text claims WHEN its effect happens ("applies after", "until you", "right away", ...), checked against the rule it cites -- found even when `match` was never set to `no`, and even with no rule cited at all | `rule-differs` |
| ripple row whose answer differs, or a `decided` row the as-built book lacks (a `keep` row the as-built book lacks is not a candidate when the action never writes the linked table) | `ripple-differs` |
| part-way row whose answer differs, or a `decided` row the as-built book lacks | `part-way-differs` |
| a cross-cutting concern (rollback of a half-finished write, duplicate or repeated call, reach outside the caller's workspace, an allowed-list gate, HTML escaping, a write that shows in its list at once, nothing changed means nothing written, an item crossing between two areas) settled on one action of a verb and never mentioned on a sibling action of the same verb. Two `domain` actions are siblings only on one thing: `domain` is the verb of an action no other verb fits. A concern is settled by the same text that clears it: the action's page and the shared rules it follows, less its open questions and removed rules. One rule settles the same on the page or as a rule of the whole thing. A question settles nothing. One row per silent sibling. A sibling is cleared by: one mention in its own page (one line of prose saying why it does not apply is enough) or in a shared rule that holds (its thing's own rules, or another page's rule it names); its other-cases row that answers the concern (`same-time` answers duplicate, `part-done` answers rollback); for allowed-list and escaping, an action that writes no text field and sends nothing; for the rest but scope, an action that stores nothing and sends nothing. A silent sibling with no code gets no row: the concern goes in its `missing-action` row, so the build sees it | `sibling-differs` |
| a field whose `required` cell is `when <mode field id> = <value>` (a mode field picks which field holds the content): a code file that reads some of that mode's fields but not one that some code file writes | `reader-misses-shape` |
| every built action whose `outside` case is answered (one row per action, always): where each value it sends comes from. The value may sit in a helper, a constant or an argument, so a script cannot find it. The row holds the question, and quotes the book's `outside-value` case | `rule-differs` (id `rule-differs:<action>.outside-values`) |
| every built action that edits a kind list (`edits_kinds`), whose `read-when-run` case names a live rule of a built action (one row per action): does that runner read each setting the save keeps, under the same stored key? The book names no stored key for a setting, so a script cannot compare them. An answer that is `n/a` or an open question has no runner, and gets no row | `rule-differs` (id `rule-differs:<action>.read-when-run`) |
| a field that only create actions write (`writes_fields`), whose stored key a screen file reads off a record (`row.key`, or taken out of a row), in a file that names the thing or its table, on a thing that has an `update` action: which action changes it after create? A field whose meaning says the platform fills it gets no row, the same words the reads-no-writer check skips. A rule that uses the field, of the thing or of an action that is not a create, says what happens to it after create, so the field gets no row. So does a field another action writes, and a thing with no update | `rule-differs` (id `rule-differs:<field>.set-only-at-create`) |
| a `.t.` screen text row whose text shows a worked-out value (a `{slot}`, `<name>` or `${expr}` in its words), whose cited rule `uses` fields, when the control's code file reads none of those fields' stored keys: the screen is sent the value, or works it out from other inputs | `rule-differs` (id `rule-differs:<text row>.worked-out-apart`) |
| a field some code reads and no code writes, saved automation files read too. A write counts only in a file that names the field's thing or its table, and a key that holds an object in a JSON file is no write: a schema, or a call to an outside system, must not hide the fault. A field whose `meaning` says something else fills it (`outside`, `filled by`, `set by the`, `the platform`, `the database`) is left alone | `reader-misses-shape` (id `reader-misses-shape:<field>.no-writer`) |
| two tests of one field's stored key that differ on a stand-in value: both ask if it is empty and one also counts a fixed word as empty (`parent_id == null` here, `parent_id == null \|\| parent_id === 'root'` or `[null, 'root'].includes(parent_id)` there), or one names a word outside the values the book's `choice:` cell lists. One test may run over lines, and may hold other calls between its parts. Any other two tests may ask two different things (edit and delete), so they are left alone | `rule-differs` (id `rule-differs:<field>.decided-differently`) |
| two code files (not a test; a screen file, a backend file or a saved automation) that each map 2 or more of a field's stored values (its `choice:` cell, or its states' `stored as`) to the words a screen shows, in an object or dict keyed by them or a switch with a case for each, and no map of one gives each value the same words as a map of the other (a value one map lacks counts as different). A backend that makes the same words for an email or an export drifts from the screen the same way (#283). Words shown start with a capital letter, so a map to a colour, a count, a list or the next state is not compared. A file that imports the map holds none. Case and spaces do not count | `rule-differs` (id `rule-differs:<field>.mapped-twice`) |
| two reads of one thing's rows that each give 3 or more of its stored keys to a read: a list of strings or one string of names inside a fetch, query, select, find, get, load or read call, a list whose name such a call gets in the same file, or a SQL select. The files name the thing or its table; one read names every field of the other and 1 or 2 more, and code reads a field the shorter one lacks. A list no read gets (required fields, sortable columns, a help text) is not counted | `reader-misses-shape` (id `reader-misses-shape:<field>.near-copy@<alias>:<path>`) |
| an action with 2 or more refusal rules that each need one field, where a screen file of the action checks some of those fields before the call and not the others. A rule that says `server only`, `only the server` or `not checked on the screen` is not counted | `rule-differs` (id `rule-differs:<action>.uneven-pre-check`) |
| every screen with a control that calls something (one row per screen, always): what it shows when an answer is not a plain success. A script cannot see a screen, so the row holds 5 questions for the confirmer: `refused:`, `failed:`, `no status:`, `new scope:`, `dialog input:` | `rule-differs` (id `rule-differs:<screen>.not-ok-answer`) |
| a screen control that starts a built action (one row per control) when that save has a refusal rule that uses a field the save writes, on any number of fields, or when the control's code file fixes what can be typed: a box type other than text, an `inputMode`, `pattern`, `maxLength`, `min`, `max`, `step` or `accept`, or a hint or placeholder that names a split, a format or a limit (`comma`, `per line`, `e.g.`, `at most`, ...), or when the save writes a link to a thing with 2 or more states (the picker may offer one state while the link may hold any, #321). A control with none of these gets no row. The control and the save rule are written apart, so the control may offer, accept or promise what the save refuses, or refuse what it takes. The row holds 4 questions for the confirmer: `offers:`, `accepts:`, `refuses:`, `promises:` | `rule-differs` (id `rule-differs:<control>.control-matches-save`) |
| every screen, always, less any `where` cell that names an open question: where it opens and where each control sits, from the `where` cells. The confirmer reads the code against them | `rule-differs` (id `rule-differs:<screen>.where-actions-sit`) |
| every screen, unless its `how-records-open` row says `n/a` or names an open question or an open rule: how each record it names opens. The confirmer reads each record name the screen draws | `rule-differs` (id `rule-differs:<screen>.how-records-open`) |
| a screen control that starts a write (its action `writes` a table), in a code file with no busy state (`BUSY_WORDS`: disabled, loading, pending, busy, ...), unless every action it starts answers `input-while-busy` with `n/a` | `rule-differs` (id `rule-differs:<control>.second-press`) |
| an id kept inside a stored value (inventory `json_id_paths`: a filter, a step setting, a JSON field) whose link row says `keep` when the target is deleted, and neither that cell nor a rule that uses the link says what a reader does with an id that no longer resolves (refuse it, or mark it missing) | `rule-differs` (id `rule-differs:<link>.target-gone`) |
| a rule id of a thing the book has, in a code comment or string, that the book does not have, or has renamed (its `old_ids`). An expression of the same shape is code, not a citation | `rule-differs` (id `rule-differs:<cited id>.cited@<alias>:<path>`) |
| two or more book actions the code runs through one endpoint (one `automation` in the inventory, or one source line), whose `who_may` differ. The gate must ask the right of the action being done | `access` (id `access:<action>.gate-per-action`) |
| action whose `who_may` differs | `access` |
| as-built history row that copies a personal field the target does not let it copy; keep-and-erase rule that differs, for a thing that has a personal field | `privacy` |

`not-ok-answer` is a list of questions, not a guess: every other join reads the good answer only, so a refusal shown as an empty table, a failed count shown as 0, an answer with no status taken as success, old values kept live after a scope change, and a dialog that closed and lost its typed input were never listed (#91). The confirmer answers each question in the row's `reason` (dropped) or `code_does` (confirmed), or writes `n/a: <why>`. `check.py` G11 blocks a row that skips one.

`control-matches-save` is a list of questions too. A picker filter, a box's type and a hint are written in screen code, and the refusal in the save. Each looked right alone, so a picker offered a choice every save refused, and a hint promised a split the save never did (#324). The confirmer answers each question, or writes `n/a: <why>`. `check.py` G11 blocks a row that skips one.

`second-press` is the one join that reads how a control behaves when it is used. Every other join compares book text with book text. It is a text guess from the control's file, so a file with any busy word is left alone. The confirmer reads the handler of every write control in its rows for 3 more faults the script cannot see (see the gap-confirmer card): success shown before the write answers, a stored result taken from the caller's plan instead of the callee's answer, and a filter option whose words do not match the rows it picks.

`sibling-differs` reads no code: it compares two pages of the book with each other. It exists because every other join here works a page at a time, and two sibling create paths once disagreed on rollback and on workspace reach without a single page being wrong on its own. It compares named concerns rather than diffing rule-id tails, because two actions on different things are SUPPOSED to have different rules.

`reader-misses-shape` is the writer-against-reader pass. A stored value can come in more than one shape: a mode field picks which field holds the content, or a nested part may be left out. A writer that makes one shape and a reader that handles only another give an empty screen or a crash, with no error from the writer. The script reads the shapes from the book's fields table and finds writers and readers by the stored key's text in the code roots (a key in an object, an assignment to a member, or a keyword argument is a write; a comment, a type line of any language, a local name and a screen part's prop are neither; any other use is a read). It is a text guess, so each row is only a lead:
- the row names the reader, the writer it was compared with, and the shape the reader misses;
- the confirmer drops it when one fill step makes the value whole before any reader runs (it fills the missing field or the missing nested part), with that step's quote as the reason;
- the confirmer also lists, by hand, the readers of every field marked `required: no` that holds a nested part (a `json` field, or `stored as` with a `.`): a reader that uses the nested part with no check for a missing part is a confirmed `reader-misses-shape` row. The script does not find these; the confirmer reads the code for them;
- automation code inside saved automation files is not read by the script; the confirmer reads it with `show_code.py`.

`mapped-twice` and `near-copy` put two readers of one thing side by side, as `decided-differently` does for two tests. A view that shows what an editor shows, or an email the backend writes, builds its own words for a field's values, or reads a joined copy of a list that never got the list's new field. Each page is fine on its own, and the screens disagree. Both are text guesses, so each row is only a lead: the confirmer drops two maps that do different jobs, a list that is not a read, and a read whose rows no screen that uses the field ever shows.

**A renamed id is read as its live id.** A page's `old_ids` (`<old> -> <live>`) is the book's rename record. `find.py` reads every id through it before it compares or cites one: the as-built book's rows under an old id are compared with the target's live row, a finding that names an old id is not seeded again, and code that cites an old id gets a `.cited@` row naming the live one. `candidates.json` holds `renamed` (`{old: live}`), and `join.py` moves a done row on an old id onto its live row, so a close made before the rename stays closed.

It skips rules with status `conflict`: those are book questions, not code gaps.
A rule with `ours: yes` (ours, beyond the reference) is still compared, status and all, even when its sentence did not change. The second run lost `email.delete.r.check-again` because it was skipped.
A rule or ripple row with status `unknown` is skipped too, unless its open question has a `default_if_no_answer`. Then the default is the target until someone answers, and the row is a candidate whose `target_says` starts `[unknown, default of q.<id>]`.
A thing-level rule (`<thing>.r.x`, no action of its own) on a thing with not one action in the inventory is folded into that thing's `missing-action` rows, the same way an action's own rules are. Its suggested slice, when it needs one, is `slice.<thing>-rules`, not `slice.<thing>-<gap kind>`.
A ripple, part-way or privacy (keep) row whose `rule` column names a rule that already has its own `rule-differs` candidate is folded into that row, not added as a row of its own: one code cause gives one row. A row that names a rule of an action with no code folds into that action's `missing-action` row, so a cascade over many linked tables gives one row, not one per table.

## Step 2. Confirm, one agent per part

Start one agent per file in `todo/`, all in one message, so they run at the same time.
`todo/unplaced.json` holds the seeded rows and anything `find.py` could not place. It gets its own agent, with the same card.
If one part has more than 60 candidates, run `python3 <plugin>/skills/scan-gaps/scripts/chunk.py <work>/gaps` first. It splits every `todo/<part>.json` over 60 rows into `todo/<part>-1.json`, `todo/<part>-2.json`, ... by thing (one chunk never splits a thing across two agents unless the thing alone is over 60), and removes the single `todo/<part>.json` it replaces. A real run can have 200 to 900 candidates in a part; do not split one by hand. Start one agent per chunk file; each writes `done/<part>-1.json`, `done/<part>-2.json`, and so on. `join.py` reads every file in `done/`.

Use this brief. Fill the angle brackets.

```
Read <skill-folder>/agents/gap-confirmer.md and follow it exactly.
Target book: <book>. As-built book: <as-built>. Inventory: <work>/inventory.json.
Your name: <agent-name>. Your list: <work>/gaps/todo/<part>.json.
Write your rows to <work>/gaps/done/<part>.json. Write notes to <work>/gaps/notes/<agent-name>.md.
Before you return, run: python3 <plugin>/skills/scan-gaps/scripts/check.py <work>/gaps/done/<part>.json --draft. Fix every block line of your rows.
Return: counts confirmed, dropped and added; every one-way-door row; every id you could not place.
```

## Step 3. Join and check

```
python3 <plugin>/skills/scan-gaps/scripts/join.py <work>/gaps
python3 <plugin>/skills/scan-gaps/scripts/check.py <work>/gaps --draft
```

A scoped run is joined alone, but its confirmers may drop a row as `same as` a row of the main gap list. In its own folder, `join.py` looks that target up in `<book>/data/gaps.json` too. In a scratch folder (`find.py --out <scratch>`), join it with `join.py <scratch> --also <book>`. The folder's own scan lists the target again, still a candidate there, so a target is fine when either copy is confirmed. Only a target that no list holds as confirmed is a problem. A scratch folder's rows reach the full list only when its maker copies them (lead-loop does).

`check.py <work>/gaps/done/<part>.json` checks one agent's rows alone, before the join: it takes the book and inventory from `candidates.json`. Send each failing row back to the agent of its part. When no candidate is left, run `check.py` without `--draft`. It must exit 0.

| Check | Blocks | What it asks |
|---|---|---|
| G1 | yes | every confirmed row has a book id the target book, the as-built book or the inventory has |
| G2 | yes | every confirmed row has a source quote in the shape `alias:path "quote"` |
| G3, G4 | yes | kind and severity are from the lists |
| G5 | yes | every confirmed row names a slice id |
| G6 | yes | every row id is used once |
| G7 | yes (report with `--draft`) | no row is still a candidate |
| G8 | yes | every status is from the list; every dropped row has a reason, and that reason is not just the as-built text find.py already quoted (that text argues the gap is real, not that it should be dropped) |
| G9 | yes | every confirmed row says what the target says and what the code does |
| G10 | yes | every confirmed `one-way-door` row has `reason: cannot undo: <what>` |
| G11 | yes | every checked row of questions answers each one in its `reason` or `code_does` (`n/a: <why>` is an answer): a `<screen>.not-ok-answer` row answers `refused:`, `failed:`, `no status:`, `new scope:` and `dialog input:`; a `<control>.control-matches-save` row answers `offers:`, `accepts:`, `refuses:` and `promises:` |
| G12 | yes | every confirmed row with a `feature` key names a row marked `in` on a live feature page, and every row of one slice names the same one. On one `done/<part>.json`, a row with no `feature` key fails too, so a row being written always names one. On the whole list such a row is old, and R3 lists it |
| G13 | yes | every row's `level` is `main`, `edge` or blank |
| G14 | yes | the list (`<book>/data/gaps.json`, or a scratch folder's own `gaps.json`) and `gaps.md` are what `join.py` builds from `candidates.json` and `done/`. It runs the join in a temp folder and names each row that differs. A row closed or added by hand fails it. Not run on one `done/<part>.json` alone |
| G15 | yes, on one `done/<part>.json` | every confirmed row whose `book_id` is a live rule quotes that rule: its `target_says` is `find.py`'s own words for it, or holds 5 words in a row from the rule's own text (its heading and the sentence under it, not the rest of the page) and no number the rule lacks. A number counts in digits or spelled out (`1,000` is `1000`, `fifty` is `50`). A target written from memory, or from an older page, fails. G15 does not judge a wrong fact told in the rule's own words, or a rule that is silent on the case: the gap reviewer reads those. A row on a book id that is not a rule is not judged |
| R4 | report | the same on the whole list: an old row may be from before G15, so it blocks nothing there |
| R1 | report | source quotes not found again in their file |
| R2 | report | suggested slices the target book's `slices.md` does not have yet. A book with no `slices.md` (a new target book) reports 0: the suggested ids are the slice ids until write-back adds the file (`skills/LINE.md`) |
| R3 | report | confirmed rows with no `feature` key, from before rows named one. Confirm them again to give each one. No feature run files them until then |

## Step 4. Fresh review of a sample

```
python3 <plugin>/skills/scan-gaps/scripts/pick_sample.py <work>/gaps --round 1
```

It picks at least 20% of the confirmed rows of each part, at random, and at least 1 row of every slice. The reviewer does not choose.
Start one reviewer with `agents/gap-reviewer.md`. It must be a new agent that confirmed no row.
It writes `review/round-1.md`. Each refuted row goes back to the agent of its part. Then run step 3 again.
If round 1 refutes more than 1 row in 10, run round 2 with a new reviewer and `--round 2`. At most 3 rounds.
After round 3, any refuted row still open goes to the person, with the evidence.

## Done

Report each line as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code (no `--draft`) | 0 |
| rows still `candidate` (G7) | 0 |
| seeded rows confirmed or dropped (G7, G8) | 100% |
| R1 quotes not found again | 0 |
| inventory read on the day of the scan, and `find.py` printed no `warning:` line about an older file version | yes |
| findings in a file `find.py` named in a `warning: seed:` line | 0 |

Also give the person:
- every `one-way-door` row first, then `law`, `privacy`, `part-way`;
- the count of rows by slice, so the team can pick the next slice to fix;
- R2: the suggested slices that the target book does not have yet, for its owner to add;
- every note an agent wrote about the target book itself (a page that is missing or wrong). Those are book work, not code gaps.

## Who decides

- **Agents decide alone:** confirm or drop, kind, source quote, slice, and severity `normal` or `part-way`.
- **The person decides:** any row an agent marks `one-way-door` or `law` stays as the agent wrote it, but the person sees it first and may change the severity. Whether a `stale-code` row is deleted is always the person's call.
- scan-gaps never fixes code and never edits the book. It only lists.

## Rules for every agent

- Every confirmed row has a book id and a quote from the code. No quote, no row.
- Read the highest saved version of every automation. The inventory names it.
- One row per gap. The same gap found twice: keep one, drop the other with `reason: same as <id>`.
- Plain English. Short sentences. One idea per sentence.

## Time and the skill version

`find.py`, `join.py` and `check.py` take under 2 minutes. A confirmer: about 1 minute per candidate. The gap reviewer writes its file first, with only its front matter and `status: started`. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 600 python3 <plugin>/skills/scan-gaps/scripts/<script>.py ...` (macOS has no `timeout`).
Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <work>/gaps/gaps.md`.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice gaps --skill scan-gaps \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice gaps --skill scan-gaps`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
