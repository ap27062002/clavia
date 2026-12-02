# Legal Brain QA: the test case store, its categories and its rules

Shared by `lb-generate-test-loop` (writes the cases) and `lb-validate-test-loop` (runs them and reports). Both read
`legal-brain.md` first for the fixed facts and the rules that never bend.

## Why this exists next to `prd/data/proofs.json`

`prd/data/proofs.json` (shown as `prd/generated/proofs.md`) is the book's own test store: one heavy row per rule, written before the build, agreed by a
fresh review, run by `lb-test-loop` and the nightly. It proves the rules the book holds. It does not look at
the product the way a tester does: every state of every screen, every step of every feature in a row, the
sharp corners (reload, back, two tabs, slow network, a role that must be refused), or craft (a loading state
that flashes, a transition that jumps, an empty state that is a blank).

The QA cases fill that gap. They are **derived** from the book, the prototype and the code, by agents,
again and again as the app grows. They are cheaper, broader and shallower than proof rows, and they never
replace one: a case that proves a rule names its proof row in `covers_proof` and the runner reads both.

The rule from `CLAUDE.md` still holds: **the book decides.** A case does not invent behaviour. Every case
names its oracle. When the oracle is only an agent's judgement, a failure is a **finding for the PM**, not a
bug.

## The three categories

| category | question it asks | unit | oracle, in order of preference |
|---|---|---|---|
| `ui` | Does every screen look and move right in every state it can be in? | one screen (`screen.<id>` from `prd/screens/`) | the proofs' "Screen states" table → the book's screen-text rows (`.t.`) → `prd/conventions/` → the prototype's screen (`proto:`) → `design/` tokens → judgement |
| `flow` | Does the feature do, end to end, what the book says, including every case in the grid? | one feature (`feat.<id>`), its "How a user does it" steps and the action pages they call | the action pages' rules (`.r.`), examples, "Other cases" (`.k.`), ripple rows → PM answers → judgement |
| `access` | Who may, what ripples, and does it survive the real world? | one action (`<thing>.<verb>`) | `who_may`, ripple rows (`~`), "People part way through", conventions → judgement |

`access` is the third category: permissions per actor, ripple when a linked thing goes, people part way
through, and the cross-cutting corners that no single screen or step owns: reload on the address, deep link,
browser back, a second tab, a slow or dropped network, a very long or very large input, a very long list.

### The state grid for `ui` (one case per cell that applies, else a `n/a` line with the reason)

normal · empty · loading (the held read: what shows while it is out, and that it does not flash for a read
under 300 ms) · error (the failed read or write, with the reason on screen) · deleted-item (a linked thing
that is gone reads as gone, `conv.deleted-link`) · long-content (the longest name, the most rows) · narrow
(the window at 1024 and at 768 wide, no overflow, no clipped control) · transition (what moves when you
open, close, switch a tab or a row: no jump, no double draw, focus lands where the book or the prototype
says) · keyboard (Tab order, Escape, Enter where the prototype shows them) · words (every label, title,
empty-state line and error line matches the book's `.t.` rows or the prototype's words, letter for letter).

### The case grid for `flow` (from `CLAUDE.md` "Ready", point 2)

happy path · not allowed · not found · bad input · empty input · too many · two people at the same time ·
a step that fails half way · the linked thing is gone. Plus: the history row it writes, and what the screen
shows after.

### The grid for `access`

one case per `who_may` actor that may (does), one per actor that may not (is refused, with the book's
words) · one per ripple row (`~`): do the thing, then open the linked thing's screen · people part way
through · reload, deep link, back button, second tab · slow network (`slow 3g` in the driver), offline on a
write · long input, large file, long list.

## Where things live

| path | what |
|---|---|
| `prd-work/qa/inventory.json` | the surface: features, screens, actions, routes, prototype files, proofs per feature. Made by `qa_inventory.py`, never by hand |
| `prd-work/qa/cases/<part>/<feature>.json` | the cases of one feature, all three categories. Written by the cases loop |
| `prd-work/qa/cases/INDEX.md`, `coverage.md` | the human view and the coverage matrix. Made by `qa_cases.py index` |
| `prd-work/qa/state.json` | per feature: the commit it was generated at, when, by which model |
| `prd-work/qa/runs/<yyyy-mm-dd-hhmm>/` | one run: `plan.json`, `results/*.json`, `evidence/`, `results.json`, `report.md` (local only; only `summary.json` is committed) |
| `prd-work/qa/findings.md` | judgement findings the PM has not answered yet, one line each, with the run that found it |
| `~/.lb-qa/actors.json` | which tenant user plays each actor, per tenant (never in the repo; never holds a password) |
| `~/.lb-qa/sessions/` | the browser driver's sockets and profiles |

## The case schema (one object per case; a feature file is `{"feature": ..., "cases": [...]}`)

```json
{
  "id": "qa.ui.playbooks-list.empty-state",
  "category": "ui | flow | access | api",
  "part": "part-2-playbooks",
  "feature": "feat.playbooks-list",
  "screen": "screen.playbooks-list-screen",
  "action": "obj-lb-playbook.lb-playbook-archive-archive",
  "state": "normal | empty | loading | error | deleted-item | long-content | narrow | transition | keyboard | words | happy | not-allowed | not-found | bad-input | empty-input | too-many | same-time | half-way | linked-gone | who-may | ripple | part-way | reload | deep-link | back | second-tab | slow-network | offline | large-input",
  "title": "The Playbooks list with no playbook shows the empty line, not a blank table",
  "description": "Why this matters in two or three sentences: who hits it, what breaks for them when it is wrong.",
  "actor": "actor.lawyer",
  "preconditions": ["signed in as a lawyer who owns no playbook and was shared none"],
  "steps": ["open /playbooks", "wait for the read to settle"],
  "expected": ["screen: the table body holds 0 rows and the empty line reads exactly 'No playbooks yet'",
               "screen: no console error",
               "fail if: a spinner stays, or the table draws headers over a blank"],
  "oracle": [{"kind": "book", "ref": "proof.playbooks-list-empty-state", "quote": "No playbooks yet"},
             {"kind": "proto", "ref": "prototype/src/playbooks.js", "quote": "No playbooks yet"}],
  "covers_proof": ["proof.playbooks-list-empty-state"],
  "severity": "Normal | Part-way | Privacy | One-way door | Law",
  "review": "bug | pm",
  "automatable": true,
  "data": "none | makes: QA test only - <feature> ...",
  "status": "active | stale | retired",
  "generated": {"at": "2026-11-26", "commit": "a960fac12", "model": "claude-opus-5-5"}
}
```

Rules on a case:

- **One oracle at least.** `kind` is `book` (a book id and words that stand on that page), `proto`
  (a prototype file and words in it), `conv` (a conventions page), `design` (a token or a `design/` file),
  `code` (a `fe:`/`be:` path and words; allowed only to name where a thing is drawn, never what it should do),
  or `judgement` (no source; `review` must then be `pm`). `qa_cases.py check` refuses a quote that is not
  in the file it names.
- **`review`** is `bug` when a `book`, `conv` or `proto`-words oracle holds the expected; `pm` otherwise.
  A failed `pm` case goes to `prd-work/qa/findings.md`, never to a bug ticket.
- **`expected` is measurable.** Parts start with `screen:`, `stored:`, `api:` or `console:`; the last part is
  `fail if:`. A part says what to read and the value, never "looks right". Words are quoted letter for letter.
- **Steps start from a known place:** a route and an actor. Test data is named `QA test only - <feature> - <n>`.
  A case never deletes real data, never sends a message to a real person, never types a password.
- **Ids are stable:** `qa.<category>.<feature-short>.<slug>`. A regenerate keeps the id of a case whose
  title or expected it keeps, so the run history of a case joins across runs.
- **Severity** follows `CLAUDE.md` "Every ticket has its fields set": Law, One-way door, Privacy, Part-way,
  Normal. A `ui` case is Normal unless the words it checks are a legal or privacy line.
- **No duplicate of a proof row.** A case that would only re-run an agreed proof row names it in
  `covers_proof` and says what it adds (a state, a corner, a screen read), or it is not written.

## The fourth category: `api` (no browser)

A case whose `expected` needs no screen read is an `api` case. It never opens a page and never clicks. It
signs each actor in once, then calls the same backend the app calls (the automation, data source or
object read a control fires), and reads the answer and the stored records. It runs in seconds, so the run
loop runs every `api` case first, and a browser case is kept only for what the screen must show.

**What goes to `api`.** Rules, permissions (`who_may` for every actor, may and may not), bad and empty
input, not found, too many, two calls at the same time, a step that fails half way, a linked thing that is
gone, ripple rows (`~`), the history row an action writes, and what is stored after. A rule that also has
words on screen gets an `api` case for the stored half and keeps one browser case for the words.

**What stays in the browser.** Every `ui` case; one `flow` happy-path case per action (it proves the button
sends the call the `api` cases test); a `flow` or `access` case whose expected starts with `screen:`;
reload, back, second tab, deep link, narrow, keyboard, slow network and offline.

**Where the calls come from.** `prd-work/qa/callmap.json`, made by `qa_callmap.py` from `app/src`: one entry
per backend call the app makes, keyed `<area>.<verb>` (for example `playbook.archive`), with the automation
or data-source id, how it is sent, the parameters and their meaning, the book action it serves, and the
app file that sends it. A case names a key; it never copies an id. A key the map lacks is a hole for the
note, not a guess.

```json
{
  "id": "qa.api.playbooks-archive-and-delete.requester-may-not-archive",
  "category": "api",
  "state": "who-may | not-allowed | not-found | bad-input | empty-input | too-many | same-time | half-way | linked-gone | ripple | history | happy | after",
  "action": "obj-lb-playbook.lb-playbook-archive-archive",
  "actor": "actor.requester",
  "api_steps": [
    {"as": "actor.lawyer", "call": "playbook.create", "params": {"name": "QA test only - playbooks-archive-and-delete - ${run} - a"},
     "save": {"pb": "$.id"}, "expect": {"ok": true}},
    {"as": "actor.requester", "call": "playbook.archive", "params": {"playbookId": "${pb}"},
     "expect": {"ok": false}},
    {"as": "actor.lawyer", "read": "playbook.get", "params": {"playbookId": "${pb}"},
     "expect": {"equals": {"$.status": "draft"}, "absent": ["$.archivedAt"]}}
  ],
  "cleanup": [{"as": "actor.lawyer", "call": "playbook.archive", "params": {"playbookId": "${pb}"}}],
  "expected": ["api: the requester's archive call is refused", "stored: the playbook's status is still draft",
               "fail if: the call succeeds or the status changes"],
  "...": "every other field as in the schema above"
}
```

- A step is a `call` (a write) or a `read`, made `as` an actor. `params` may use `${run}` (a short tag unique
  to the run), `${now}` and any name an earlier step saved. `save` takes JSON paths from the answer.
- `expect`: `ok` (true when the call answered with no refusal or error), `status` (HTTP code), `equals`,
  `contains`, `matches` (regex), `length` and `absent`, each keyed by a JSON path into the answer.
- `{"parallel": [step, step]}` sends steps at the same moment (the `same-time` state).
- `cleanup` runs after the case whatever happened, and only on data the case made. A case never calls a
  delete, send or message on data it did not make.
- `qa_api.mjs` runs `api` cases with no model in the loop: it reads `api_steps`, calls, checks, and writes
  the same result JSON as a browser worker, with the request and the answer of each step as the evidence.

## Who writes and who runs (models)

- The lead that orchestrates a loop is whatever model the session runs. Workers (one per feature, in
  parallel) are **Opus 5.5** subagents: `model: "opus"` in the Agent call. Never more than 6 at once, so the
  machine and the tenant stay calm.
- Generation workers write; a **fresh reviewer** (also Opus) that did not write a file reads it against the
  book and cuts, merges or sharpens. The writer never reviews itself.
- Run workers drive their own browser sessions through `qa_browser.mjs --session <name>`, one session per
  (worker, actor). Sessions are separate browser contexts: separate cookies, so two actors never share a
  sign-in and two workers never touch each other's tab.

## Evidence (what a result must hold before it counts)

| status | what the result file holds |
|---|---|
| `pass` | every `expected` part with the value read (a text read, a count, a computed style, a record), the address, the time |
| `fail` | the same reads, the first part that failed, a screenshot (`evidence/<case-id>.png`), the console lines, the network calls that failed, the `class` (`code`: book right, code wrong; `book`: the book says nothing or is wrong; `judgement`: no book source) |
| `not-run` | the reason: actor missing, setup impossible, feature not deployed, a blocked one-way door. Never a pass |
| `blocked` | an earlier case in its chain failed, so it could not start |

A run report never says "looks fine". A reading is a number, a string or a record.

## The report (`report.md`, made by `qa_report.py`; `report.docx` only with `--docx`)

1. **Cover**: app, tenant or local address, build commit, date, who ran it, counts by status and category.
2. **Summary table**: per feature × category: pass / fail / not-run.
3. **Failures, worst first** (Law → One-way door → Privacy → Part-way → Normal): title, id, category, feature,
   actor, steps, expected (with the oracle quote and its source), seen, screenshot, console lines, class,
   suggested ticket title.
4. **Findings for the PM** (`review: pm` failures): the same, headed as questions with the recommended answer.
5. **Not run**, with reasons, and the data the run made on the tenant, by name.
6. **Coverage**: features and screens with 0 cases, states with `n/a` and their reasons.

## Filing (only on `--file`)

A `fail` becomes one Atlas ticket through `python3 .claude/skills/dev-loop/scripts/sync_atlas.py ticket`
(title `<screen or feature>: <what is wrong>`, Book id from the oracle refs, the steps, expected, seen,
address and commit, with the screenshot attached), under the run's parent ticket, then its 5 fields per
`CLAUDE.md`. Its status and Dev Category follow one rule, because the router builds every Dev Todo ticket
with Dev Category UI or UI+BE: a plain code bug is Dev Todo with UI or UI+BE; a `pm`, `book` or `judgement`
failure is Todo with Product; a Privacy or roles failure is Todo with UI or UI+BE, for a person to move;
a case stopped by test data or the test site is not filed. The table is in `/lb-validate-test-loop` stage 5.
A `class: book` failure also goes to `prd-work/findings/` through `.claude/scripts/add_finding.py`.
Nothing is filed without `--file`; the default is the report only.
