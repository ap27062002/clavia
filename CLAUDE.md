# Legal Brain

Legal Brain is a new app. It is built from a product book (PRD). The PM team decides what the
app does. Agents write the book with them, plan the work from it, and build and prove it.

The skills for this come from `unify-apps/product-book`. A copy lives in `.claude/skills/`, so
they load with no install step, on a laptop and in cloud sessions. This repo's settings for those
skills are in `product-book.json`.

- **Never edit `.claude/skills/` or `.claude/scripts/`.** Change the skill in
  `unify-apps/product-book`. Its GitHub Action then opens a PR here with the new copy.
  `git push` refuses a copy edited by hand.
- In a skill's commands, `<plugin>` means this repo's `.claude/` folder.
- Do not also install the `product-book` plugin here, or each skill shows up twice.

## All work comes from the book

The product book (`prd/`) is where people and agents agree on what Legal Brain does. The PM team
owns it. Everything else is built from it.

- **Agents build from the book, never from a guess.** Every design, plan, piece of code and test
  starts from the book pages for the things it touches. If the book does not say it, the agent
  does not invent it. It asks, or writes a question in the book.
- **The PM team is the reference.** Legal Brain copies no other product. A rule becomes `decided`
  only when a PM answer confirms it. PM answers live in `prd/data/answers.json` and are quoted as
  `pm:answers.md "<words>"`. A source names the file and the words, never a line number.
- **Every rule gets a plain-words test and a proof.** `write-proofs` writes the expected result
  before anything is built. `prove` runs it and saves the evidence. A rule with no proof is not done.
- **What we lack is written down.** Not built yet: `ours: no-code-yet`. Open: `unknown` with a
  question. Doubts: `prd-work/findings/` (one file per book part). Nothing lives only in someone's head, a chat or a ticket.
- **Every ticket, task and PR names the book ids it serves.** Work that changes behaviour with no
  book id is not started.

## How a PM idea becomes developer tasks

1. **The PM writes the idea.** Run `write-prd` with the idea in plain words. It saves the request
   word for word in `prd-work/pm/request-<date>.md`.
2. **Agents write the book pages.** Things, actions, rules, links, screens. Every fact they are
   not sure of becomes a question.
3. **The PM answers the questions in one place.** `/next-step` shows them as question cards
   (pm-loop `session`), and saves each answer in `prd/data/answers.json`.
4. **The book is ready** when `check.py prd --done` exits 0 (see "Ready" below).
5. **The work is planned, feature by feature.** A feature is one row of a feature page's "In and
   out" table. Every action page names its home feature (`feature:` in its front matter). Run
   `/next-step`: the line skills inside it (`.claude/skills/LINE.md`) cut the book into
   slices. `plan-tasks` turns each slice into sized developer tasks. Each task names its book rows
   and proofs.
6. **Tasks go to Atlas.** Team "Legal BRAIN", ticket prefix `LB`.

## The prototype shows screens. The PM decides behaviour.

`prototype/` is where the team tries ideas fast and shares them on Vercel. The book reads it as
a **screens source**, quoted as `proto:<path> "<words>"`.

- **What a quote from the prototype can say:** which screens exist, their buttons and controls,
  what starts an action, and the text on the screen.
- **What it never says on its own:** how anything behaves. What a button does, what is saved,
  who can see it. Each of these becomes a question for the PM, with the prototype's way as the
  recommended option. The `check.py` check K67 blocks a decided rule that quotes only the prototype.
- **Sample data is never a rule.** The people, contracts and numbers in the prototype are made up.
- **The prototype keeps changing.** When quoted words change or go away, `check.py` shows it, and
  the book page is updated.

Run it locally with `node dev-server.mjs` in `prototype/` (port 4325). `node build.mjs` builds
`prototype/dist/`, which is what Vercel serves. See `prototype/README.md`.

## Nothing is built until the book is ready

No feature, change or fix starts until its book pages are **ready**. Agents may write pages and
questions, but a person on the PM team decides every one-way door.

**Ready means, for every action the work touches:**

1. **Who and where.** Who may do it (`who_may`), and which screen control or trigger starts it.
2. **Every case has a rule.** The happy path, plus each case that applies: not allowed, not found,
   bad input, empty input, too many, two people at the same time, a step that fails half way, the
   linked thing is gone.
3. **Every link has a ripple row.** For each link it touches, what happens to the other thing:
   block, clear, keep, cascade, or n/a with a reason. Links hidden inside stored data count.
4. **People part way through.** For anything with members, runs or queues, what happens to people
   already inside.
5. **History and privacy.** What history row it writes, what it keeps, what a delete erases.
6. **What the screen shows.** The normal state, the empty state, the error state with the reason,
   and a deleted linked item.
7. **No open doors.** No `unknown` rule and no open question on these pages. Every one-way door
   is decided by a person (`decided_by` names them).
8. **A plain-words test and a proof for every rule.** Written before the build.
9. **The check passes.** `check.py` on the book is 0 blocking.

**One-way doors** are decided by a person, never an agent: stored data shape, messages sent to
real people, changes for people part way through, deleting data, money, law, privacy,
permissions. For a legal app, law and privacy doors come up often. Expect many PM questions there.

## The folders

| folder | what it is | who edits it |
|---|---|---|
| `prd/` | **The book.** What Legal Brain must do. | Only through `write-prd` and its scripts. |
| `prd-work/` | **The work folder.** PM requests and answers, findings, decisions, the gap list, slices. | Agents and people. |
| `prd-as-built/` | **What the code does today**, read from the code. Appears once there is code. | Nobody by hand. |
| `prototype/` | **The clickable prototype**, Clavia. Plain JavaScript, sample data, no real backend. Deployed to Vercel. | The team, freely. |
| `design/` | **The one true copy of the tokens and icons.** `node design/copy.mjs` copies them into `prototype/` and `app/`. See `design/README.md`. | Anyone. Never edit a copy. |
| `app/` | The React app. | Through the line skills. |

**The book's parts are fixed.** One part per main menu item, in menu order. Use these folder
names. Each one maps to an Atlas Area option in `product-book.json`, so a new name needs a new
Area option and a new row there.

`part-0-front` · `part-1-chat` · `part-2-playbooks` · `part-3-templates` · `part-4-requests` ·
`part-5-agents` · `part-6-vault` · `part-7-contracts` · `part-8-projects` · `part-9-settings` · `part-10-review-tables`

**Check before you finish a book change.** From the repo root:

- `python3 .claude/skills/write-prd/book/scripts/build.py prd`
- `python3 .claude/skills/write-prd/book/scripts/check.py prd`

Every blocking count must be 0. Never edit `prd/00-contents.md`, `prd/answers/` or
`prd/generated/` by hand; the build makes them.

## Every backend entity is linked and saved

Legal Brain's backend is built on the QA tenant (`qa.unifyapps.com`), in the solution "Legal Brain"
(`e_6af4bf612d067e7ff85c719f`). `backend/` is that solution's folder in this repo. Automations are
built and tested on QA, then moved to orbit UAT (solution `e_6ad809ea14919005cd488483`) by changeset.
Never change UAT by hand.

- **Link it the same day.** Every object, automation or AI agent you make or change on QA for
  this app is linked to the "Legal Brain" solution before the work is called done. Reading an
  entity you only use is not linking it.
- **The usual way:** UnifyApps Headless in `backend/` (`/ua:setup` once, then `solution locate
  --link` or `entity read`). If it is not set up, save a `solution_linked_assets` row through the
  tenant's solution tools (`asset_class` `WORKFLOW_DEFINITION`, `ENTITY_TYPE` or `ai_agent`), then
  read the solution back to prove the link.
- **Save it in the same PR.** Its export goes in `backend/entities/` (one file per item), and its
  feature doc in `backend/docs/`. Data sources cannot be linked: they belong to the app's global
  page, so list them with their ids in the feature doc.
- **Say it in the PR.** A table of every entity made or changed, with its id and why.

## How bugs and features go through the book

- **Every feature goes through the book first.** Then `/next-step` takes it through the line (S1 to S10).
- **No bug fix before we know why the book missed it.** `check-today` gives every bug a class:
  - code error: the book is right and the code is wrong. Fix the code.
  - book error: the book is wrong or says nothing. Fix the book first through `write-prd`.
    Write which step should have caught it.
- **A book error has brothers. Hunt them.** Look for the same kind of miss elsewhere in the book.
- **Every PR says where its work came from:** the book ids it serves, and whether the book found
  this work or missed it. A miss also fixes the book and the skill that should have caught it.

## Every ticket has its fields set

`sync_atlas.py ticket` files only the title and the text. So right after a ticket is filed, set
these 5 fields on it with `update_issues`. A ticket with an empty field is not done. The field
and option names are in `product-book.json` (`atlas.fields`, `atlas.options`).

| field | value |
|---|---|
| Book id | the ticket's book ids, joined with `; ` |
| Area | the book part's area (`atlas.options.area_by_part`), for example Playbooks |
| Severity | the worst severity of the ticket's gaps: Law, One-way door, Privacy, Part-way or Normal |
| Type | Feature when the action is not built yet; Bug when the code does it differently from the book |
| Dev Category | UI when only the browser changes, BE when only an automation or object changes, UI+BE for both; Product when a person must decide first |

Set 2 more things in the same `update_issues` call:

- **Priority**, from the Severity: `atlas.priority_by_severity` in `product-book.json`. Today Law,
  One-way door and Privacy are high, and Part-way and Normal are medium.
- **Assignee**, from the Dev Category: `atlas.assignee_by_dev_category` in `product-book.json`.
  Today UI goes to Sujal Aggarwal, BE to Pranshu Lakhotia, UI+BE to both, and Product to Hitansh
  Chandra. The skills set no owner by Dev Category, so set it in the same `update_issues` call,
  or on the create call. A feature ticket with no Dev Category gets the UI+BE owners.

## When a skill gets something wrong

The skills' home is `unify-apps/product-book`, not this repo. They are shared with other apps.

- Fix them in `unify-apps/product-book`, in general words, never Legal Brain words.
- Anything app-specific goes in `product-book.json`, never in a skill.

<!-- product-book:start. Written by copy_to_app.py; do not edit by hand. -->
## Working with the product book (from product-book 0.88.0)

This part is written by the product-book skills and updated with each new version. Do not edit
it here. Change `templates/claude-md.md` in `unify-apps/product-book`. Write this app's own
rules above or below it.

### The goal

A person runs one command and sees the work open to their group. They pick one, and the loops
finish it. Nobody writes the steps of a loop in a prompt.

### The one command

- **`/next-step`** lists each step with work open to your group, with its count. Pick one. With
  only one step, it runs without asking. It lists again until nothing is left.
- **`/next-step <words>`** starts a new app, a new feature or a bug fix from your words. It picks
  the step itself, with no list.
  A request goes into the feature whose area it is in. A new feature is a new area of the app,
  named in a few words, such as "Playbooks".
- **`/next-step <ticket key>`** runs the step for that ticket's status.

The other product-book skills are steps inside it. Nobody calls them by name.

### See the whole book

`python3 .claude/skills/write-prd/book/scripts/book_site.py <book folder> --port 8799`, then open
`http://127.0.0.1:8799`. The first page lists what is left per feature: open gaps, open questions,
rules with no test, and tests that are draft, stale, failing or never run. Each feature page lists
every problem, with a "Copy prompt" button that holds a ready prompt for Claude. It reads the book
once at start (about a minute on a large book) and writes nothing.

### Who does what

Groups and their people are in `product-book.json`, under `people`. With no `people`, everyone
sees every step.

- **product** answers its questions on cards. Its `done` step is the accept review of built work.
- **engineering** answers its questions. Its `build` step builds the Dev Todo tickets, and
  `check` checks the In QA tickets. People review and merge the pull requests.
- **Anyone** may open edge for a feature once its main questions are answered.
- **No person** is needed for the `book`, `proofs` and `gaps` steps. Agents write the book, write
  its tests, and turn it into tickets.
- **Every night**, a timer runs `/lead-loop --mode nightly` in a fresh worktree on branch
  `nightly/<date>`. It reviews the feature reviewed longest ago, runs every agreed test, and
  opens one pull request. After a person merges it, the `gaps` step sends its work to the tracker.
  With `nightly.merge: true`, the night merges that pull request itself when every step and check
  is green, then sends the work to the tracker and merges that change too. Anything red waits for a person.

### Rules

- **The book decides.** Every design, plan, piece of code and test starts from the book pages
  it touches. If the book does not say it, do not invent it. Ask, or write a question in the book.
- **Tests live in the book**, in the book's `data/proofs.json` (shown as `generated/proofs.md`), one row per expected result. A ticket is done when
  its rows pass after its release, with evidence.
- **Settings come from `product-book.json`.** Never guess an id, and never copy one from an old
  ticket.
- **A saved prompt is setup plus one command.** A loop's steps belong in its skill. improve-loop
  flags a saved prompt that holds them.
- **Never write a ticket or a comment straight into the issue tracker.** Write it as JSON, run
  `python3 .claude/skills/dev-loop/scripts/sync_atlas.py ticket` (or `comment`), and make exactly
  the call it prints. When it refuses a ticket, fix the ticket.
- **Never edit `.claude/skills/` or `.claude/scripts/`.** They are a copy. `git push` refuses a
  copy edited by hand.

### Not built yet

- The "is ready" check of a ticket is not a `/next-step` step. 5 of its 9 points still need a
  person to read the book pages.
<!-- product-book:end -->
