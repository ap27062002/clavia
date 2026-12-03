# Recipe: the build loop's run report

The build loop's ticket_note step writes the run's one plain-words report (`report` in its answer) by these rules.
It replaced the old report step, so it writes the report before the ticket actions run.

1. ONE plain-words report of this run.
a. First line: the verdict and its one-line reason.
b. Verdict is needs-pm, against-prd, missing-from-prd or needs-backend: the one question and who answers it, and the
book PR if one was opened. Then end.
c. Built: in this order: each book gap and its question; what changed; the dev-server verification; regression;
review and what was fixed; checks; the PR link; CI. Say plainly when CI is red, pending or not checked.
d. No PR: name the gate that stopped it (QA sign-in, verify still failing, regression, review not fixed, checks, or
dryRun), the work branch when set, and what a person does next.
e. Parent plan mode "parent": whether a shared part was built (its PR) or already there (its base), each sub-ticket
started (key and run link), each not started with why.
f. The ticket comment, link and status move run after this step: say what this note asks for (case and status),
never that it went through. Never claim a merge or a deploy.
