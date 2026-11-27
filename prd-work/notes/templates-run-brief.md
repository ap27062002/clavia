# Templates book run: the brief every agent reads first (2026-11-27)

You are one agent of a write-prd run (Way 3, a feature added to a book that exists) for the
Templates feature of Legal Brain. Your role card is the whole brief for your role; this file adds
what is the same for every agent in this run.

## Where to work
- Only in the git worktree `/Users/chandra/legal-brain-tpl-book` (branch `prd/templates`). Run
  every command from its root. Never `cd` to `/Users/chandra/legal-brain`.
- Never use bare `git stash`. Do not commit, push or rebase: the coordinator does.
- Never edit `.claude/skills/` or `.claude/scripts/`. Never edit `prd/00-contents.md`,
  `prd/answers/` or `prd/generated/` by hand.
- Write only the files the plan gives your owner name (`prd-work/plan-templates.md` §12.1).
  Anything another owner's file needs goes in your notes file as a request.
- Your notes file: `prd-work/notes/<your owner name>.md` (questions, ids you need from others,
  what you could not do, requests to other owners).

## Read before you write
1. `.claude/skills/write-prd/SKILL.md` (Way 2 and Way 3), `STRUCTURE.md`, `CONTRACT.md`, `CASES.md`,
   the page template(s) for what you write in `.claude/skills/write-prd/book/templates/`, and the
   repo's `CLAUDE.md`.
2. `prd-work/plan-templates.md`: §A first (the person's answers at the plan check; it wins over
   everything below it), then every section your owner name appears in, and §16 + §16.1, the
   request coverage map. **Every §16 row whose home is one of your pages is yours to write, with
   exactly that id.** Read `prd-work/notes/templates-planner.md` too.
3. The PM request, word for word: `prd-work/pm/request-2026-11-26-templates.md` (Part A, Part B,
   and every "Answers in chat" / "Plan check in chat" section at its foot).
4. The pages you change, and the pages your rules link to.

## Truth sources
- `pm:request-2026-11-26-templates.md "<words>"`: a line of the request or its answers. Who:
  Hitansh Chandra, for the PM team. A rule the request states plainly is `decided` under
  `dec.2026-10-27.pm-is-the-reference`, quoting it. One-way doors decided by the request get
  `decided_by: Hitansh Chandra`.
- `proto:prototype/src/<file> "<words>"`: screens, controls, screen text and what starts an action
  only. Never a behaviour rule on its own (K67). Where the prototype differs from the request, the
  request wins (plan §9.3 lists the known differences). Sample data is never a rule.
- The code (`be:`, `fe:`): what runs today, for `today` rows only. The new template pages are
  `ours: no-code-yet`.
- A rule the request does not settle: `unknown`, with a question; your best guess is the
  recommended option.

## The person's standing instruction for this run
"Make sure the agent is used in the best way possible and no instruction is missed." Clavia's
behaviour in Part B is written in full: every step, case, point, source rule, "never" rule, card,
suggestion kind and choosing rule, field group, flow step, reply shape and exact message. Never
summarise a list the request spells out; keep exact message words exactly as the request has them.
A fresh agent will trace every request line to your ids after you finish.

## Before you stop
- Run `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed <path>` on each page
  you wrote and fix what blocks on your own pages.
- Report: the files you wrote, the ids you defined, the §16 rows you covered and any you could not,
  questions you opened, and requests to other owners.

## Quoting the request (added after wave 1)
- A fact the request gives only in a table can be quoted directly: the request file now ends with
  "The tables above, one plain line per row", a word-for-word copy of every table row as a plain
  line, so K47 accepts the quote. Quote the words of one cell (a quote cannot span two cells).
- A source quote cannot hold a `"`. Quote a message's words without its quote marks.
- Do not quote "the nearest non-table line" for a fact that sits in a table: quote the table words.

## Requests already waiting for you
Read `prd-work/notes/tpl-thing-writer.md` and `prd-work/notes/integrator.md` before you start:
they list what wave 1 needs from each owner (rules to define, ripple rows, writes_history entries,
K109 rows) and every id added beyond the plan.
