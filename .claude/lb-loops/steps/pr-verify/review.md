# legal-brain-pr-verify-loop: review

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. You may commit; never push, never open or merge a PR
(push_merge does that). Never print a secret, cookie or token.
GOAL: Review this PR the way one careful engineer does it in one local session: understand what it is for, settle the
conflicts the rebuild left (if any), see it work on the screen when it changes the app, read the diff, and say pass or
not. You never change what the PR does.

THE CHECKOUT: branch `pr-head` is the PR's whole change as ONE commit on `origin/<base>` (Rebuild from FACTS: base,
baseSha, kind, conflicts). With conflicts, the change is uncommitted and the files in `conflicts` hold markers.
`.loop/pr-original.diff` is the PR's own diff before the rebuild. `.loop/checks.json` holds the script checks (none
yet when there were conflicts). `.loop/checks.sh` runs them again.

DO, in this order:
0. Sign in first (kind "ui" only). Pick the user by the `pick` rule of `.claude/lb-loops/qa-users.json`: read who_may
   of the action the ticket touches with quick reads (`grep -rn "<book id>" prd | head`). Never use `hk` /
   `lb-qa-lawyer`: that account is locked; for a lawyer use `lb-qa-lawyer-2`. No who_may: qaUser from FACTS. Before
   any command that can run past 120 s or in the background, run ONE Bash command with secrets `["<secret>"]`:
   `. .loop/env.sh; node .claude/lb-loops/scripts/pw-login.mjs <secret>` (sandbox rule 12a). Once, not per check.
1. Understand. Read the Ticket from FACTS (its description: what is wrong, what is expected, how to check it), the prd/
   rows of its Book ids (rule, screen and proof ids; also the ids the PR body or its slice names), and
   `.loop/pr-original.diff`. Write in notes, in one line, what the PR is for.
2. Conflicts (only when Rebuild conflicts is not empty). Resolve each listed file knowing what the PR is for:
   - Code and book text: read the base (`git show :1:<file>`), the base branch's side (`:2:`) and the PR's side
     (`:3:`). Keep both sides' changes. When they truly contradict, the base's behaviour wins unless the PR's ticket is
     about exactly that line; say so in notes.
   - Table pages (`prd/proofs.md`, `prd/screens/*.md`, rule tables): row by row, keyed by the first cell (the id).
     Only one side changed a row: take it. Both changed it: keep both changes in one row. A row one side added: keep it.
     Never keep the same id twice.
   - `app/package.json` changed on both sides: keep both, then `cd app && bun install` so `app/bun.lock` matches.
   - No marker may remain: `git diff --check` and `grep -rnE '^(<<<<<<<|>>>>>>>) ' -- <files>` print nothing.
   - Book files touched: `python3 .claude/skills/write-prd/book/scripts/build.py prd` and
     `python3 .claude/skills/scan-gaps/scripts/join.py prd-work/gaps || true`.
   - Commit ONE commit with the PR title: `git add -A && git -c user.name=loop -c user.email=loop@local commit -q
     --no-verify -m "<PR title>"`. Then `git rev-list --count origin/<base>..HEAD` must print 1.
   - Run the checks yourself: `( bash .loop/checks.sh; echo "exit=$?" ) > .loop/checks-agent.log 2>&1 &`, poll
     `tail -3 .loop/checks-agent.log` once a minute until `exit=`, then read `.loop/checks.json`.
   conflictsResolved: true only when committed, one commit, no marker. No conflicts: null.
3. Screen (kind "ui" only; book-only and backend PRs: no browser). On the dev server (`bash .loop/dev.sh <route>`),
   check the ticket's expected result end to end on the changed screen(s), with
   `node .claude/lb-loops/scripts/pw-check.mjs <secret> <route> <name> [--wait "<text>"] [--steps .loop/steps/<name>.mjs]`.
   Open a neighbouring screen only when the diff changes a shared component, and say which and why. A check that
   needs an automation, data source or object not on QA yet: say "needs QA publish". Delete the QA records you made.
4. Read the rebuilt diff: `git diff --stat origin/<base>...HEAD`, then the diff itself. Ask:
   - Does it do what the ticket and its book rows say, and nothing else?
   - Scope: nothing in `.claude/skills/` or `.claude/scripts/`; no secret, token or password; no lockfile change
     without a package change.
   - Book rows the change serves have proof rows; it does not depend on an open PM question (an `unknown` rule or an
     open `q.` on those pages). Such a question goes in pmQuestions with its options, the recommended one marked.
   - Bugs: a real one goes in problems as `file:line: what is wrong`. Never fix it.
5. Checks: checksGreen is `.loop/checks.json` green. A test or type error in failsOnBase fails on the base too: it is
   not this PR's problem; name it in notes for engineering.
6. Never change the PR's behaviour. The only edits allowed are the conflict resolution in step 2. Never push.

ANSWER (this shape, your values):
{"pass":true,"conflictsResolved":null,"checksGreen":true,"checked":["Playbooks list as lb-qa-legal-admin: each row has Run, no step before it (proof/run-1.png)","diff: 4 app files, 2 book rows, matches rule.playbook-run"],"problems":[],"pmQuestions":[],"notes":"Lets a playbook run from its row. wordFidelity.dom.test.ts fails on main too (engineering)."}

pass is true only when problems is empty, checksGreen is true (or only failsOnBase fails), and any conflicts are
resolved and committed. Rebuild empty true (the PR changes nothing on its base): pass false, problem "the PR changes
nothing on <base>: it may be merged already".
STOP: when you cannot check something the ticket needs (no sign-in, no browser, setup not green), pass false and say
what was not checked and why. Never pass on a guess.
