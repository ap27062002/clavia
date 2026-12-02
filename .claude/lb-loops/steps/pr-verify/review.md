# legal-brain-pr-verify-loop: review

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
You may commit. Never push. Never open or merge a PR (push_merge does that).
GOAL: Review this PR like one careful engineer in one local session: understand it, settle conflicts,
see it on screen when it changes the app, read the diff, say pass or not. Never change what the PR does.

THE CHECKOUT (Rebuild from FACTS gives base, baseSha, kind, conflicts):
- Branch `pr-head` is the PR's whole change as ONE commit on `origin/<base>`.
- With conflicts: the change is uncommitted, and the files in `conflicts` hold markers.
- `.loop/pr-original.diff` is the PR's own diff before the rebuild.
- `.loop/checks.json` holds the script checks (none yet when there were conflicts).
- `.loop/checks.sh` runs them again.

DO, in this order:
0. Sign in first (kind "ui" only, and only when step 3 will open the browser: read step 3's skip rule first).
   a. Pick the user by the `pick` rule of `.claude/lb-loops/qa-users.json`.
      Read who_may of the ticket's action quickly (`grep -rn "<book id>" prd | head`).
      No who_may: qaUser from FACTS.
   b. A user marked "locked" in qa-users.json: use its "fallback" instead.
   c. Before any command that can run past 120 s or in the background, run ONE Bash command with secrets `["<secret>"]`:
      `. .loop/env.sh; node .claude/lb-loops/scripts/pw-login.mjs <secret>` (sandbox rule 12a). Once, not per check.
1. Understand. Read:
   - the Ticket from FACTS (its description: what is wrong, what is expected, how to check it);
   - the prd/ rows of its Book ids (rule, screen and proof ids; also the ids the PR body or its slice names);
   - `.loop/pr-original.diff`.
   Write in notes, in one line, what the PR is for.
2. Conflicts, only when Rebuild conflicts is not empty. Resolve each listed file knowing what the PR is for:
   a. Code and book text: read the base (`git show :1:<file>`), the base branch's side (`:2:`) and the PR's side (`:3:`).
      Keep both sides' changes.
      They truly contradict: the base's behaviour wins, unless the PR's ticket is about exactly that line. Say so in notes.
   b. Table pages (`prd/proofs.md`, `prd/screens/*.md`, rule tables): row by row, keyed by the first cell (the id).
      - Only one side changed a row: take it.
      - Both changed it: keep both changes in one row.
      - A row one side added: keep it.
      - Never keep the same id twice.
   c. `app/package.json` changed on both sides: keep both, then `cd app && bun install` so `app/bun.lock` matches.
   d. No marker may remain: `git diff --check` and `grep -rnE '^(<<<<<<<|>>>>>>>) ' -- <files>` print nothing.
   e. Book files touched: run `python3 .claude/skills/write-prd/book/scripts/build.py prd`
      and `python3 .claude/skills/scan-gaps/scripts/join.py prd-work/gaps || true`.
   f. Commit ONE commit with the PR title:
      `git add -A && git -c user.name=loop -c user.email=loop@local commit -q --no-verify -m "<PR title>"`.
      Then `git rev-list --count origin/<base>..HEAD` must print 1.
   g. Run the checks yourself: `( bash .loop/checks.sh; echo "exit=$?" ) > .loop/checks-agent.log 2>&1 &`.
      Poll `tail -3 .loop/checks-agent.log` once a minute until `exit=`. Then read `.loop/checks.json`.
   conflictsResolved: true only when committed, one commit, no marker. No conflicts: null.
3. Screen. Kind "ui" only. Book-only and backend PRs: no browser.
   SKIP the browser when ALL three hold (the build loop already checked this PR on screen):
   - the PR head from FACTS starts with `chore/loop-`;
   - Rebuild conflicts lists no file under app/;
   - this prints nothing (the base did not change the PR's app files since the PR was made):
     `git diff --name-only "$(git merge-base origin/<base> origin/<head>)" origin/<base> -- $(grep '^app/' .loop/pr-files.txt)`
   Then put in checked: "screen: skipped, checked on screen by the build loop; base did not touch its app files".
   Any one does not hold, or the grep finds no app/ file: do the screen check below.
   a. Start the dev server: `bash .loop/dev.sh <route>`.
   b. Check the ticket's expected result end to end on the changed screen(s), with
      `node .claude/lb-loops/scripts/pw-check.mjs <secret> <route> <name> [--wait "<text>"] [--steps .loop/steps/<name>.mjs]`.
   c. Open a neighbouring screen only when the diff changes a shared component. Say which and why.
   d. A check needs an automation, data source or object not on QA yet: "needs QA publish".
   e. Delete the QA records you made.
4. Read the rebuilt diff: `git diff --stat origin/<base>...HEAD`, then the diff itself. Ask:
   a. Does it do what the ticket and its book rows say, and nothing else?
   b. Scope: nothing in `.claude/skills/` or `.claude/scripts/`; no secret, token or password;
      no lockfile change without a package change.
   c. Do the book rows the change serves have proof rows?
      Does it depend on an open PM question (an `unknown` rule or an open `q.` on those pages)?
      Such a question goes in pmQuestions with its options, the recommended one marked.
   d. Bugs: a real one goes in problems as `file:line: what is wrong`. Never fix it.
5. Checks: checksGreen is `.loop/checks.json` green.
   An error in failsOnBase fails on the base too: not this PR's problem. Name it in notes for engineering.
6. Never change the PR's behaviour. Your only edits are step 2's conflict resolution. Never push.

ANSWER (this shape, your values):
{"pass":true,"conflictsResolved":null,"checksGreen":true,"checked":["Playbooks list as lb-qa-legal-admin: each row has Run, no step before it (proof/run-1.png)","diff: 4 app files, 2 book rows, matches rule.playbook-run"],"problems":[],"pmQuestions":[],"notes":"Lets a playbook run from its row. wordFidelity.dom.test.ts fails on main too (engineering)."}

pass is true only when ALL hold:
- problems is empty;
- checksGreen is true (or only failsOnBase fails);
- any conflicts are resolved and committed.
Rebuild empty true (the PR changes nothing on its base): pass false, problem "the PR changes nothing on <base>: it may be merged already".
STOP: you cannot check something the ticket needs (no sign-in, no browser, setup not green)?
Then pass false, and say what was not checked and why. Never pass on a guess.
