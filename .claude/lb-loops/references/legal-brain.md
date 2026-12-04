# Legal Brain facts and rules (shared by every lb loop: lb-build-loop, lb-ticket-loop, lb-sweep-loop, lb-triage-loop, lb-test-loop, lb-improve-loop)

## Fixed facts

- Repo: the main checkout is the folder holding the shared `.git` (`dirname "$(git rev-parse --path-format=absolute
  --git-common-dir)"`; `LB_REPO` overrides it). **Never edit the main checkout.** It holds the runner's uncommitted
  work. All work happens in `wt-lb-<n>` worktrees beside it, made by `.claude/lb-loops/scripts/wt.sh`.
- The runner is the person who started the loop: `git config user.email`, and their Atlas user from `fetch_users`
  with that email. Look it up once per run; never hard-code a person's id.
- Never touch another session's worktree or dev server. `scripts/wt.sh` gives each ticket its own port (5300 + n % 400).
- Atlas team `8646676203` ("Legal BRAIN", prefix LB). Status names and field ids: `product-book.json` → `atlas`.
  Never copy an id from an old ticket.
- People: PM is Apoorva Ankit (Atlas user 511370). Backend is Naman Kumar.
- Backend is built on QA (`qa.unifyapps.com`), solution "Legal Brain" `e_6af4bf612d067e7ff85c719f`, folder `backend/`.
  It moves QA → orbit UAT (solution `e_6ad809ea14919005cd488483`) by changeset; never change UAT by hand.
- Deployed app: orbit `https://app-7d0745e1e831-orbit.tensor-uat.unifyapps.com`, QA
  `https://app-7d0745e1e831-qa.tensor-qa.unifyapps.com`. A deployed app is only as new as its last publish.
- Prototype (looks only, the design of every screen): `prototype/` (`node prototype/dev-server.mjs`, port 4325) and
  https://clavia-ten.vercel.app. How a screen is matched to it: `references/prototype.md` and `scripts/proto.mjs`.
- Atlas attachments (images, videos) usually return 401. Say so; never guess what they show.
- Voice-typing words seen in requests: "Incuba" = In QA, "Kiwi" = QA, "genset"/"chainset" = changeset, "UT" = UAT.

## The rules that never bend (from CLAUDE.md)

- The book (`prd/`) decides. PM answers are in `prd/data/answers.json` (quoted as `pm:answers.md "<words>"`). Never invent behaviour. The prototype
  shows screens, never behaviour; sample data is never a rule.
- A one-way door (stored data shape, messages to real people, people part way through, deleting data, money,
  law, privacy, permissions) is decided by a person, never by an agent.
- Never edit `.claude/skills/` or `.claude/scripts/`.
- **Slice first.** A ticket that changes `app/` or `backend/` starts its slice before any code (CI job
  "slice path"). Use dev-loop's scripts: `size_slice.py` decides short or full; short = S1 check-today
  (`today.md`, `chg.md`, `size.json`) + `write_short_slice.py`; full = S1 to S5. Never add a gap row by hand.
- Tickets and comments go through `python3 .claude/skills/dev-loop/scripts/sync_atlas.py ticket|comment`,
  then exactly the call it prints. Status moves and fields use `update_issue`. Tag the PM as
  `@[apoorva_ankit](user:511370)`; a plain @Name tags nobody.
- Every backend entity made or changed on QA is linked to the solution, exported to `backend/entities/`,
  and listed in the PR with its id and why.
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. PR bodies end with
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
- Test data on a tenant: as little as possible, every name starts with `QA test only - LB-<n>`, listed in the report.
  Never delete real data. Never type a password.

## Verdict: is the ticket solvable now?

Read the ticket, every comment (with replies), linked PRs (`gh pr list --repo unify-apps/legal-brain --search "LB-<n>" --state all`), the book
pages it touches, the PM answers, and the prototype screen. Then give exactly one verdict:

| verdict | when | what happens |
|---|---|---|
| `already-fixed` | a merged PR covers it, or it duplicates a fixed ticket | comment with the PR, move to In QA |
| `against-prd` | a decided book row or a PM answer says something else than the ticket asks | comment the book's words, rule id and file, and ask whether the book should change (book's way recommended), tag Apoorva, move to Dev Blocked. Never build against the book |
| `missing-from-prd` | no book row or PM answer says anything about what the ticket asks | when it fits the book: add it as an open PM question (status unknown, ticket's way recommended) in a book-only PR. Comment that it was missing, link the PR, ask "Do we want this?", tag Apoorva, move to Dev Blocked |
| `solvable` | the book or a PM answer covers the behaviour, and every change is one we can make (app/, book, an orbit automation/object we own) | build it |
| `needs-pm` | behaviour, law, privacy or a permission is open, or the description is empty or unclear | comment the exact question with options and the recommended one, tag Apoorva, move to Dev Blocked |
| `needs-backend` | it needs another team's change (platform, SDK publish, a tenant setting we cannot make) | comment the exact change and who owns it (Naman for Legal Brain backend), move to Dev Blocked |
| `not-reproducible` | the bug does not happen on latest main | comment what was tried, causes in order, questions; move to Dev Blocked |
| `someone-else` | assigned to or worked by another person | leave it alone; only list it |

A one-way door inside an otherwise solvable ticket makes it `needs-pm`, never a guess.
So does a ticket whose expected result no prd/ row or PM answer states: an "Ask PM" title, a judgement oracle,
or a Book id that is only a QA case id (`qa.*`). The build step stops on these, so decide stops first.
A rule with `status: today` or `decision: none` describes the code as it was when the page was written; it is
not a decision. When the code now differs from it, find the change with `git log -S "<code line>"`. If the change
was on purpose (a review fix, a comment saying why), the book is stale: `needs-pm`, with the code's way recommended.
Never revert a deliberate change to match a today row.
A behaviour that `prd/data/findings.json` names as a doubt is not a rule either: `needs-pm`. And a build never
rewrites what an undecided rule says to fit its change; it may only refresh that rule's sources and quotes.

## Writing a ticket for the build loop

- One ticket per screen control or behaviour. Before filing, read the parent's open sub-tickets: a control another
  ticket already changes goes in that ticket, never a second one (LB-1746 and LB-1750 both moved the Create mode).
- Say in words everything a picture shows: the place ("inside the text line, before the caret"), the look, the order.
  A run may not be able to open an Atlas picture.
- A person's decision that the book changes is written as "Strict requirement, decided by <person> <date>: change the
  book where it disagrees. Not a PM question." decide reads it (step 4).
- Never start more runs at once than AI Factory has free sandboxes; 4 at a time is safe. Runs on the same screen
  file go one after another, or each PR needs a refresh (`scripts/refresh-pr.sh <PR>`) when the other merges.

## What counts as expected (every step that judges a result)

A check passes only against an expected result someone decided. The loop never decides one itself.

1. **Quote the source.** Every expected result names a book row (`prd/` or `prd/data/proofs.json`) or a PM answer, with
   its id and its words. Write it as `expected` and `source` on the check before running it.
2. **No source means a gap, not a check.** When no row or answer says what a case should show, do not write
   your own expected result, and never write "nothing may appear". Put it in `bookGaps`.
3. **Siblings must agree.** Screens that share a helper, a component or a kind of state (the sign-in pages,
   every refusal, every empty list) should do the same thing in the same case. When one differs (two show
   fallback words, one shows nothing), that is a gap, even if each looks fine alone, unless a row says why.
4. **Never a pass unless a row says so:** a failure, refusal or error that shows nothing; a spinner that never
   ends; raw error words, error names, addresses or ids; a button that does nothing.
5. **Changed from main is a regression.** On a screen the ticket does not name, record what main shows and what
   the branch shows. A difference is a gap unless a row states the new way.
6. **A gap is the PM's.** The loop does not pick an answer for it. The PR still opens, as a draft that names the
   gap; the ticket gets one comment tagging Apoorva with the gap and the question, and goes to Dev Blocked.

A `bookGaps` item: `{"screen","case","shows","siblingsShow","why","question","options","recommended"}`.

## Gates before merge (all must hold)

1. **Slice path**: the PR names its slice and ticks short or full; that path's files are committed.
2. **Book**: `build.py prd`, then `check.py prd --changed-since origin/main` shows 0 blocking on the pages this
   branch changed. (Main itself may carry blocking lines; those are not this ticket's. CI judges the same way.)
3. **Code**: `cd app && npx tsc --noEmit -p tsconfig.app.json` and `npx vitest run <touched folders>` pass.
4. **Browser**: the fix is seen working on the worktree's own dev server, signed in, with what was measured
   (text read, element counts, computed style), plus the edge states that apply: empty, error, reload,
   deleted linked item, narrow width for layout fixes, and the other screens that share the changed code.
   The screen matches the prototype screen, measured with `proto.mjs compare` (`references/prototype.md`): every
   difference is fixed or allowed by its rule 5. Nothing the ticket did not ask for was added or removed.
5. **Review**: the `code-review` skill at high effort on the PR; every real finding fixed, then re-verified in the browser.
6. **Up to date**: `scripts/sync_main.sh <wt>` exits 0, pushed.
7. **CI**: `gh pr checks <n> --repo unify-apps/legal-brain` all green (including "slice path") and `mergeStateStatus` is `CLEAN`.

Merge with `gh pr merge <n> --squash`. Never `--admin`, never delete the branch, never merge on a red or
pending check.

## PR body

Use `.github/pull_request_template.md`. Title `LB-<n>: <what changed>`. Fill: What changed, Book ids,
Slice path (one box), Found by the book or missed (a miss names the step that should have caught it),
Root cause (code error or book error), Backend entities table (id, what, why) when orbit changed,
Browser verification (address, steps, what was seen), Tests run.

## Close-out (the one way a loop finishes a ticket on Atlas)

lb-ticket-loop, lb-sweep-loop and lb-triage-loop all finish a ticket this way. The AI Factory build loop closes out
its own ticket: every PR it opens goes on the ticket's links (read the links first: Atlas replaces the whole list)
with one comment. CI green and no book gap: Dev Review. A PM question or book gap: the comment tags Apoorva with
the question, then Dev Blocked. CI red: the comment says what is left, the status stays.
A parent ticket (one with sub-tickets) gets the shared part's PR, if one was built, and one comment listing each
sub-ticket run started and each one not started with why. Each sub-ticket run closes out its own ticket.
Every comment goes through `sync_atlas.py comment`; every move and field through `update_issue`.

| outcome | comment | move to |
|---|---|---|
| merged (lb-build-loop `merged`) | the "after merge" format below | In QA, with empty fields set |
| verified PR left open (`ready`: sign-in down, `--no-merge`) | PR link, what was checked, test steps, what is left | Dev Review |
| `already-fixed` | the PR that fixed it, and how it was checked | In QA |
| `needs-pm` / `against-prd` / `missing-from-prd` / `needs-backend` / `not-reproducible` / lb-build-loop `failed` | who it waits on by name, the exact question or change, the evidence | Dev Blocked |
| `env-drift` (lb-triage-loop) | each orbit/QA difference with ids, what must move or be republished | stays with the runner |

### Atlas comment after merge (plain words, short sentences)

```
Fixed in <PR link> (merged).
Cause: <one sentence>.
Fix: <one or two sentences>.
Checked on <local address or tenant>: <what was done and seen>.
How to test: 1. ... 2. ... 3. ...
Backend changed: <entity, id> | none.  QA move: <changeset link> | not needed | owed.
```

Then set the 5 fields if empty (Book id, Area, Severity, Type, Dev Category; plus Priority from
`atlas.priority_by_severity`; never change an assignee already set) and move the ticket to **In QA**.
