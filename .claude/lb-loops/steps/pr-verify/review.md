# legal-brain-pr-verify-loop: review

GOAL: Review this PR like one careful engineer, and answer pass or not.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means them.
- `.claude/lb-loops/references/sandbox.md`: rules ALWAYS, SIGN IN, USERS, DEV SERVER, CHECK A SCREEN, QA DATA.
- Review facts from FACTS: found by a script. browser says if you check the screen.
- Branch pr-head: the PR's whole change as ONE commit on origin/<base>.

DO:
1. Stop early. Take the FIRST that holds:
   a. Rebuild empty is true: pass false, problem "the PR changes nothing on <base>: it may be merged already".
   b. Resolve conflictsResolved is false: pass false, problem "conflicts not resolved: <Resolve why>".
   c. browser is true and Setup green is not true: pass false, problem "not checked on screen: setup not green".
   d. One held: go straight to ANSWER.
2. IF browser is true: Do SIGN IN now, before any other command.
   a. Find who_may of the ticket's action: `grep -rn "<book id>" prd | head`.
   b. Pick the user by the `pick` rule in `.claude/lb-loops/qa-users.json`. No who_may: qaUser from FACTS.
   c. The user has "locked": use its "fallback".
   d. Run ONE Bash command with secrets `["<secret>"]`: `. .loop/env.sh; node .claude/lb-loops/scripts/pw-login.mjs <secret>`
3. Understand the PR.
   a. Read the Ticket description: what is wrong, what is expected, how to check.
   b. Read the book rows of each Book id and of each id the PR body names: `grep -rn "<id>" prd | head -20`.
   c. Read `.loop/pr-original.diff`: the PR's own diff before the rebuild.
   d. Write in notes, in one line, what the PR is for.
4. Screen. IF browser is false: put browserWhy in checked, and go to step 5.
   a. Start the dev server: `bash .loop/dev.sh <route>`.
   b. Check the ticket's expected result end to end on each changed screen:
      `node .claude/lb-loops/scripts/pw-check.mjs <secret> <route> <name> [--wait "<text>"] [--steps .loop/steps/<name>.mjs]`
   c. The diff changes a shared component: open one neighbouring screen too. Say which and why.
   d. A check needs an automation, data source or object not on QA yet: write "<check>: needs QA publish" in checked.
   e. The page lands on /login: write "session expired" in checked. Never sign in again.
   f. Delete every QA record you made.
5. Read the rebuilt diff: `git diff --stat origin/<base>...HEAD`, then `git diff origin/<base>...HEAD -- <file>` per file.
6. Each yes adds a line to problems, as `file:line: what is wrong`:
   a. The diff does something the ticket and its book rows do not ask for?
   b. The diff misses something the ticket asks for?
   c. A list in Review facts scope (skillsFiles, secretHits, lockWithoutPackage) is not empty?
   d. A rule it serves has no proof row (`grep -c "<rule id>" prd/data/proofs.json` prints 0)?
   e. A real bug? Never fix it.
7. A page it serves has an `unknown` rule or an open `q.`: put it in pmQuestions with its options, the recommended one marked.
8. Checks: `cat .loop/checks.json`. checksGreen = its green.
   a. failsOnBase entries fail on the base too: not this PR's problem. Name them in notes.
9. pass is true only when ALL hold:
   a. problems is empty;
   b. checksGreen is true;
   c. Resolve conflictsResolved is true, or Resolve did not run.
10. conflictsResolved: copy Resolve's. Resolve did not run: null.
11. Edit no file. Commit nothing. Never push.

ANSWER (this shape, your values):
{"pass":true,"conflictsResolved":null,"checksGreen":true,"checked":["Playbooks list as lb-qa-legal-admin: each row has Run (proof/run-1.png)","diff: 4 app files, 2 book rows, matches rule.playbook-run"],"problems":[],"pmQuestions":[],"notes":"Lets a playbook run from its row. wordFidelity.dom.test.ts fails on main too."}

STOP:
- You cannot check something the ticket needs (no sign-in, no browser, session expired): pass false.
- Say in problems what was not checked, and why.
