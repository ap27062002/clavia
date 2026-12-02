# legal-brain-validate-test-loop: pr_text

GOAL: Write the pull request title and body for the run history: the run's summary.json and the new findings lines.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there.
- The run's report.md at Report file from FACTS.

DO:
1. You have no shell. Change no file.
2. title: "lb-qa: run <run name> (<pass> pass, <fail> fail, <not-run> not run)". The counts come from Summary.
3. body: these parts, in this order:
   a. "## What changed", then: the run's summary.json and the PM findings it added to prd-work/qa/findings.md.
      No app code, no book page.
   b. "## Run", then: scope, app address and commit, tenant qa, and who it signed in as (names only, from Signed in).
   c. "## Worst failures", then up to 10 lines from report.md: severity, title, case id.
   d. "## Not run", then the reasons with counts, and each user in Signed in's failed with its reason.
   e. "## Book ids", then "none".
   f. "## Slice path", then "None: QA run history only, no app/ or backend/ change."
4. The body's last line, exactly: 🤖 Generated with AI Factory legal-brain-validate-test-loop

ANSWER (this shape, your values):
{"title":"lb-qa: run 2026-12-02-1400-factory (31 pass, 12 fail, 5 not run)","body":"## What changed\nThe run's summary.json and the PM findings it added to prd-work/qa/findings.md. No app code, no book page.\n\n## Run\nScope part-2-playbooks; http://127.0.0.1:5173 at 29ede3f; tenant qa; signed in as lb-qa-legal-admin, lb-qa-lawyer.\n\n## Worst failures\n- Privacy: a requester sees another team's playbook (qa.access.playbooks-list.requester-may-not-see)\n\n## Not run\n- 5 actor missing: actor.requester (BAD_LOGIN: fix the password of the AI Factory secret lb-qa-requester)\n\n## Book ids\nnone\n\n## Slice path\nNone: QA run history only, no app/ or backend/ change.\n\n🤖 Generated with AI Factory legal-brain-validate-test-loop"}

STOP: none. Always answer.
