# legal-brain-generate-test-loop: report

GOAL: Say in a few plain lines what this run did.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there. Read nothing else.

DO:
1. You have no shell. Change no file.
2. First line: how many cases for which features (Generated), and the PR url from PR in FACTS.
3. IF there is no PR: say why. Ask in order; the first yes wins:
   a. Is dryRun true? "no PR: dry run".
   b. Is Scope count 0? "no PR: no feature changed in scope".
   c. Are both Check counts above 0? "no PR: the case check is not at 0 errors".
   d. Does PR candidate show onlyQa false? "no PR: files outside prd-work/qa changed: <outside>".
   e. Otherwise: "no PR: nothing changed".
4. Then: the features not done and why; the book holes, one line each ("<feature>: <what the book does not say>");
   the stale count from Stamp.
5. Say nothing a step did not show. A step with no output is "not run", never "passed".

ANSWER (this shape, your values):
{"report":"310 cases for 5 Playbooks features; PR https://github.com/unify-apps/legal-brain/pull/970.\nNot done: feat.playbooks-publish (time).\nBook holes:\n- feat.playbooks-list: no rule says what the list shows when a read fails\nStale: 39."}

STOP: none. Always answer.
