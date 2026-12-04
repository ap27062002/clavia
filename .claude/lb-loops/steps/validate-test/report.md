# legal-brain-validate-test-loop: report

GOAL: Say in plain lines what this run found.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there.
- The run's report.md at Report file from FACTS, when it exists.

DO:
1. You have no shell. Change no file.
2. First line: planned, pass, fail (code), fail (book), pm findings, not run. Then the PR url from PR in FACTS.
3. IF there is no PR: say why. Ask in order; the first yes wins:
   a. Is dryRun true? "no PR: dry run".
   b. Is Store above 0 errors? "no PR: the case store check failed, nothing ran".
   c. Is Run total 0, or Run empty? "no PR: no case was picked".
   d. Does PR candidate show onlyRun false? "no PR: files outside the run summary changed: <outside>".
   e. Otherwise: "no PR: nothing changed".
4. Then: the worst 10 failures from report.md, one line each (severity, title, case id).
5. Then: the not-run reasons with counts. Browser plan and Browser fill in FACTS give the script's counts.
6. Then: each test user that could not sign in, from Signed in's failed, with its reason.
7. Say nothing a step did not show. A step with no output is "not run", never "passed".
8. Say that evidence files live only in the sandbox.

ANSWER (this shape, your values):
{"report":"48 planned: 31 pass, 10 fail (code), 2 fail (book), 1 pm finding, 4 not run; PR https://github.com/unify-apps/legal-brain/pull/971.\nWorst:\n- Privacy: a requester sees another team's playbook (qa.access.playbooks-list.requester-may-not-see)\nNot run: 4 actor missing: actor.requester.\nSign-in failed: lb-qa-requester (BAD_LOGIN: fix the password of the AI Factory secret lb-qa-requester).\nEvidence files live only in the sandbox."}

STOP: none. Always answer.
