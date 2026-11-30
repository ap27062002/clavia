# Review tables book run: the brief every agent reads first (2026-11-30)

You are one agent of a write-prd run (Way 3, a feature added to a book that exists) for the
Review tables feature of Legal Brain. Your role card is the whole brief for your role; this file
adds what is the same for every agent in this run.

## Where to work
- Only in the git worktree `/Users/chandra/legal-brain-rt-book` (branch `prd/review-tables`). Run
  every command from its root. Never `cd` to `/Users/chandra/legal-brain` or any other worktree.
- Never use bare `git stash`. Do not commit, push or rebase: the coordinator does.
- Never edit `.claude/skills/` or `.claude/scripts/`. Never edit `prd/00-contents.md`,
  `prd/answers/` or `prd/generated/` by hand.
- Write only the files the plan gives your owner name (`prd-work/plan-review-tables.md`, its owner
  table). Anything another owner's file needs goes in your notes file as a request.
- Your notes file: `prd-work/notes/<your owner name>.md` (questions, ids you need from others,
  what you could not do, requests to other owners).

## The feature, in one paragraph
Review tables is a new top-level area for Legal people only: ask the same questions (columns) of
many documents (rows) and read the answers as a table, each answer with its source in the
document, verified or flagged by a person, beside a chat with Clavia. It is a NEW part of the book,
`prd/part-10-review-tables` (the person: "you first have to create a new part for the review
tables feature"). It sits in the rail after Repository.

## Read before you write
1. `.claude/skills/write-prd/SKILL.md` (Way 2 and Way 3), `STRUCTURE.md`, `CONTRACT.md`, `CASES.md`,
   the page template(s) for what you write in `.claude/skills/write-prd/book/templates/`, and the
   repo's `CLAUDE.md`.
2. `prd-work/plan-review-tables.md` (once the planner has written it): its answers section first,
   then every section your owner name appears in, and the request coverage map. **Every coverage
   row whose home is one of your pages is yours to write, with exactly that id.**
3. The PM request, word for word: `prd-work/pm/request-2026-11-30-review-tables.md` (Part A, Part B,
   the decisions log, the answers in chat, and the plain-line copy of its tables at the foot).
4. The worked example of the last feature run: `prd-work/plan-templates.md`,
   `prd-work/notes/templates-run-brief.md`, and the pages of `prd/part-3-templates/`.
5. The pages you change, and the pages your rules link to.

## Truth sources
- `pm:request-2026-11-30-review-tables.md "<words>"`: a line of the request. Who: Hitansh Chandra,
  for the PM team. A rule the request states plainly is `decided` under
  `dec.2026-10-27.pm-is-the-reference`, quoting it. One-way doors decided by the request get
  `decided_by: Hitansh Chandra`.
- `proto:prototype/review-tables/src/<file> "<words>"` (and `prototype/src/review-tables.js`):
  screens, controls, screen text and what starts an action only. Never a behaviour rule on its own
  (K67). Where the prototype differs from the request, the request wins. Known differences: the
  prototype says Vault where the product says Repository (the request: "import from Repository
  everywhere", no Save to Repository); its own Home and chat are a copy of the app's. Sample data
  is never a rule. NOTE: the prototype folder is on branch `prototype/review-tables`; in this
  worktree read it at `/Users/chandra/legal-brain-rt/prototype/` (same relative paths).
- The code (`be:`, `fe:`): what runs today, for `today` rows only. No code does Review tables yet:
  every new action page is `ours: no-code-yet`.
- A rule the request does not settle: `unknown`, with a question; your best guess is the
  recommended option.

## The person's standing instruction
Clavia's behaviour in Part B is written in full: every routing step, rule, card kind, suggestion,
re-run outcome, "never" rule and exact message. Never summarise a list the request spells out;
keep exact message words exactly as the request has them. A fresh agent will trace every request
line to your ids after you finish.

## Quoting the request
- A fact the request gives only in a table can be quoted from "The tables above, one plain line per
  row" at the foot of the request. Quote the words of one cell (a quote cannot span two cells).
- A source quote cannot hold a `"`. Quote a message's words without its quote marks.

## Before you stop
- Run `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed <path>` on each page
  you wrote and fix what blocks on your own pages.
- Report: the files you wrote, the ids you defined, the coverage rows you covered and any you
  could not, questions you opened, and requests to other owners.
