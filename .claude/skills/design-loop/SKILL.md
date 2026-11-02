---
name: design-loop
description: Use when a Design Todo ticket changes what a screen shows and a designer must turn it into a locked spec before a dev builds it. Runs `/design-loop start <TICKET>` (lists every state the screen must answer for, from the book's own rules, into the slice's design.md), `/design-loop spec <TICKET>` (matches an app pattern first, drafts the new frame or a plain spec only where nothing fits, in the same design.md), `/design-loop review <TICKET>` (a fresh read-only agent checks the spec against the book, Design Review → Dev Todo), and `/design-loop check-build <TICKET>` (after the dev's build, measures the live screen against the locked spec, state by state). A ticket with nothing visible to design skips straight to Dev Todo with a comment saying why.
---

# design-loop

The designer's own loop. It turns a
Design Todo ticket into a spec the book and a fresh reviewer both agree is complete, then
checks the real build against it.

Folder names like `<book>/`, `<work>/` and `<frontend>/` come from `product-book.json` (`folders.*`).
Atlas ids come from its `atlas.*` keys. `<plugin>` is the folder of this plugin.

In three sentences:
1. `start` reads the ticket's action page and lists every state the book's rules can reach —
   the 4 states the book's readiness check names (normal, empty, error with a reason, deleted linked item) plus
   any extra the rules really need (loading, disabled) — never fewer, never invented, into the
   slice's `design.md`.
2. `spec` matches an existing app pattern for each state before drawing anything new, and adds
   the answer, with a Figma frame or a plain reason there is none, into the same `design.md`.
3. A fresh agent reviews the spec against the book and the app (`review`); once clean the
   ticket moves to Dev Todo, and once the dev releases to test, `check-build` measures the
   live screen against the same spec, state by state.

`design.md` is the only slice file this skill commits — a slice folder is scratch
space: only `evidence.md` and `design.md` survive a slice folder; everything else
(`touched.json`, `build-match.md`, `design-review.md`) is a working file, gitignored, read by
the next stage and then left behind.

## Job

Turn a Design Todo ticket into a locked screen spec — every state the book's rules can reach,
each matched to an app pattern or a new one with a reason, a Figma frame or a named reason to
skip one — checked by a second agent, ready for a dev to build; and later prove the built
screen really matches it.

## Reads

| input | from |
|---|---|
| the ticket | Atlas, the team in `atlas.team_id`; its title carries the slice id in `[slice.<id>]`, and the `book_id` custom field holds the same id |
| the action page | the book id in the ticket's description ("Book:"), or found by `scripts/touched.py` from the slice's `chg.md` seed |
| the screen control | `<book>/screens/index.md` (or the menu-area screens page it links to), for the control's own words |
| an existing pattern | `<frontend>/src/` — grep for the state's own kind of component before asking anyone to draw one |
| a Figma frame | the Figma MCP, one call at a time (may be unreachable — see "Must ask") |
| what dev already built | the test tenant, once `/dev-loop build` has released to it (stage `check-build` only) |

## Method

### 1. `start <TICKET>` — Design Todo → In Design

1. Read the ticket (`fetch_issue_details`). Refuse if its status is not Design Todo.
2. Find the slice id (`[slice.<id>]` in the title, or the `book_id` custom field) and the
   action id (the ticket's "Book:" line, or `<book>/screens/index.md`'s row for the control it
   names).
3. **Skip rule, checked first:** `python3 <plugin>/skills/design-loop/scripts/touched.py <book> <action-id> --out
   <work>/slices/<slice-id> --slice <slice-id>`. It lists the action's rules, ripple rows and
   part-way rows, and exits `2` (SKIP) when `started_from` names no `screen.*` control — the
   action has nothing visible to design. On SKIP: comment on the ticket why, move it straight
   to Dev Todo, and stop. Do not run `spec` on a skipped ticket.
4. On DESIGN: move the ticket to In Design. Write `design.md`'s front matter (`slice:`,
   `action:`) and its `## 1. States` section: a row for every state a rule, ripple row or
   part-way row of `touched.json` can really put on the screen — the 4 named in
   readiness point 6 always get a row (`n/a: <reason>` is a real answer for one the book
   cannot reach), plus `loading` or `disabled` only when a rule needs them. Each row cites the
   rule or ripple id that reaches it, or `n/a: <reason>`.

### 2. `spec <TICKET>` — stays In Design

1. For each state, search the app first: `python3 <plugin>/skills/design-loop/scripts/spec.py precedent <frontend>/src --state
   <state>`. A hit means match that pattern; only a state with no hit, or one whose hit is
   really a different state wearing the same component name, gets a new frame.
2. Read the Figma file for this screen through the Figma MCP, one frame at a time. **If the
   Figma MCP is unreachable** (for example a connection refused error), say so
   in the figma column for every row and work from the app's existing screens instead; never
   leave the column blank and never guess a frame id.
3. Add `## 2. Spec` to the same `design.md`: one row per `## 1. States` state, `pattern or
   NEW` (a file:line, or `NEW: <why nothing fits>`), and `figma` (a frame id, or the plain
   reason there is none); and `## 3. Figma / pattern reference`, a short note naming the frame
   or saying why there is none, for the next stage to quote instead of re-deriving it.
   `python3 <plugin>/skills/design-loop/scripts/spec.py check <slice-dir>` must exit 0.
4. Write the per-state answer into the book's action page, through write-prd's own change-note
   path (never a hand edit), and the Figma frame id into the control's own row in
   `<book>/screens/`'s source citation — only once a human designer has actually chosen the
   pattern or frame for each state. A draft run that only produced `design.md`'s States and
   Spec sections has not reached this step yet, and says so plainly instead of writing to
   `<book>/`.

### 3. `review <TICKET>` — In Design → Design Review → Dev Todo

1. Start a fresh agent with `agents/screen-reviewer.md`. It has no Edit or Write tool and never
   saw `start` or `spec` run.
2. It writes `design-review.md`. `CLEAN` (zero rows): move the ticket to Dev Todo, with the
   locked spec's path in a comment. `FINDINGS: <n>`: stay in Design Review; the designer
   answers each row and reruns `review` — a fresh agent again, never the same one that wrote
   the spec marking its own work.

### 4. `check-build <TICKET>` — after the dev releases to test, may move back to In Dev

1. Read the exact served commit from the test tenant first (the same discipline
   as any release check) — never trust a stale screenshot.
2. Open every state from `design.md`'s `## 2. Spec` section in the designer's own signed-in
   browser (Claude in Chrome; never the in-app pane, and never the live app).
3. Write `build-match.md`: one row per real difference (`state | property | spec | build | fix
   site`). `python3 <plugin>/skills/design-loop/scripts/check_build.py <slice-dir>` must exit 0: the table is empty, or
   every row left is `accepted — <reason>`.
4. Pass: this is the screen's sign-off; `/dev-loop test` still runs the functional proofs on
   its own. Fail: comment the diff table and move the ticket back to In Dev.

### 5. `improve` — every run's last stage

1. Run `/improve-loop --from <work>/slices/<slice-id>/evidence.md <work>/notes/skills-todo.md`
   once the ticket reaches Dev Todo (or is skipped straight there) and this run's own
   skills-todo lines are written.
2. `improve-loop` owns the grouping, dedupe and filing; `design-loop` only hands it this run's
   own files.

## Thinking examples

- **A ticket with nothing visible to design.** `task.auto-close` (the fixture's own stand-in
  for a nightly job, like closing tasks that were done long ago) is started only by a
  timer, never a screen control. `touched.py` sees no `screen.*` in `started_from` and exits
  SKIP before anyone opens a states file — the ticket goes straight to Dev Todo with a comment,
  the same way dev-loop's batch mode never makes a slice wait on a person it does not need.
- **A state the book cannot reach gets `n/a`, not a blank.** Deleting a label
  (`label.delete`) does not make the task screen show a "deleted" state — the ripple
  row answer is `keep` (the page keeps serving the old copy). `design.md`'s `deleted-item` row
  for `task.save` says `n/a: this action's own ripple rows are all keep or clear, never block;
  nothing it touches disappears out from under this screen` — a real answer, checked by a
  human reading the ripple table, not an invented frame for a state that cannot happen.
- **A copy-only ticket skips the heavy pass.** Most gaps are a label or a toggle, not a
  new layout (in one early module, 10 of 13 slices needed no new frame). `spec.py
  precedent` finding a hit for every state before `design.md`'s Spec section is written means
  `review` sees a one-line table, not a blocked status with nothing in it — the risk a long, empty review would carry.
- **A ticket that does change a screen.** "Let a person edit a done task by making a draft."
  The book's `task.r.edit-while-done` is already `decided`. `touched.py` finds `screen.task-editor`
  in `started_from` — DESIGN, not skip. States: `normal` (editing the draft once Create Draft is
  clicked), `error` (n/a — the only `unwanted` rule on this page refuses a bad title, not
  anything a redesigned entry point changes), `empty` (n/a — the editor always has a task to
  show), `deleted-item` (n/a — this action's own ripple rows are `keep`, never `block`, so
  nothing this screen names disappears while editing). The real gap is `normal`: today's
  `TaskEditor.tsx` shows a read-only banner and no Create Draft button on a done task.
  `design.md`'s Spec section calls this a `NEW` row, matched to the same `ReadOnly`/banner
  pattern the file already uses, not a new component.
- **A committed slice file nobody reads is waste.** Slice working files that are committed and never read are waste. The
  first cut of this skill committed `touched.json`, `design-states.md` and `spec.md` as three
  separate slice files; the fix is architecture, not a one-off — one `design.md`, built by
  `.gitignore`'s own allow-list (only `evidence.md` and `design.md` survive a slice folder), so
  a future stage cannot quietly add a fourth tracked file without changing that list first.

## Writes

All in `<work>/slices/<slice-id>/`, unless said. Only `design.md` is committed — every other
file here is scratch, caught by `.gitignore`'s own allow-list (a slice folder is scratch space).

| file | made by | committed? |
|---|---|---|
| `touched.json` | `start` (`scripts/touched.py`) | no — local working data for `review`'s check |
| `design.md`, `## 1. States` | `start`, by the designer, from `touched.json` | **yes** |
| `design.md`, `## 2. Spec` and `## 3. Figma / pattern reference` | `spec`, by the designer, from `## 1. States` and `scripts/spec.py precedent` | **yes** (same file) |
| the book's action page, "screen text" rows, through a change note; the Figma frame id into the control's row in `<book>/screens/` | `spec`, only once a human has picked the real pattern or frame for every row | n/a — lives in `<book>/`, not the slice folder |
| `design-review.md` | `review` (`agents/screen-reviewer.md`) | no — read by the person deciding CLEAN vs FINDINGS, then left behind |
| `build-match.md` | `check-build` | no — its PASS/FAIL belongs in `evidence.md` once `check-build` writes one |
| Atlas status and comments | every stage, by the agent running it | n/a — lives in Atlas |
| `<work>/notes/skills-todo.md` | every stage's last step, the same shape every line skill uses | yes (not a slice file) |
| `<work>/pilots/design-loop.md` | the first real run, once | yes (not a slice file) |

## Judged by

A script, never the designer's or reviewer's own word: `<plugin>/skills/design-loop/scripts/test_design_loop.py` plants 8
faults (a missing required state, a cite to a rule the action never has, the wrong action in
front matter, a blank figma cell, a bare `NEW` with no reason, a state the Spec section never
answers, an unexplained open build diff, and "accepted" with nothing after the dash) that every
check must catch, plus the real passing shapes it must not block.

## Decides alone

Which app pattern matches a state (an agent's read of the component, not a guess from its
name — the fresh reviewer re-checks this); the exact wording of a state's "why" row, so long as
it cites a real rule or ripple id; whether a ticket's action has any screen start at all (the
skip rule, `touched.py`, a count — never a person's feeling that "this looks backend-only").

## Must ask

- **No frame at all, and the Figma MCP is reachable:** that is a real gap, not a stop — `spec`
  drafts the frame itself (stage 2) or asks the designer which existing frame it is closest to.
- **The Figma MCP is unreachable**: never guess a frame id or skip the figma
  column. Say so in `design.md`'s Spec section and `## 3. Figma / pattern reference`, and work
  from the app's existing screens.
- **A state reveals a one-way door** (for example: "what does the deleted-item state show a
  person already mid-way through the task?"): stop, write the row in the slice's
  `questions.md`, move the ticket to Awaiting Customer — the same path `check-today` uses for a
  book bug that is a one-way door. Never guess the PM's answer.
- **Every state `## 1. States` names has an app or Figma answer in `## 2. Spec`; `review` finds
  an open finding; `check-build` finds an unexplained diff:** none of these are the designer's
  or the running agent's call to wave through. The scripts above gate every one.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/common.py` | shared: reading a book page's front matter, rule blocks, ripple and part-way tables; reading a numbered section (`## N. Title`) and its table out of `design.md` |
| `scripts/touched.py` | finds the action page for `start`, lists its rules/ripple/part-way rows, decides the skip rule; writes the local, gitignored `touched.json` |
| `scripts/review.py` | checks `design.md`'s `## 1. States`: the 4 required states present, every cite real |
| `scripts/spec.py` | `precedent` greps the app for an existing pattern per state; `check` validates `design.md`'s `## 2. Spec` against its `## 1. States` |
| `scripts/check_build.py` | checks `build-match.md`: empty, or every row `accepted — <reason>` |
| `scripts/test_design_loop.py` | fixture-based tests with 8 planted faults |
| `fixtures/book/` | a tiny, app-agnostic sample book (a task board): one action with a screen start, one timer-only action with none |
| `fixtures/app/src/` | a tiny sample component with an `EmptyState` and an `ErrorBanner`, for the precedent search |
| `agents/screen-reviewer.md` | card for the fresh, read-only reviewer of stage `review` |
