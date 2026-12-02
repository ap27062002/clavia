# legal-brain-build-loop: review

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Review the committed diff as a senior reviewer who did not build it. Read-only.
This step has no shell: never call Bash (it is refused). The loop wrote the diff for you:
.loop/context/diff.patch (git diff origin/main...HEAD), .loop/context/diff-stat.txt, .loop/context/diff-files.txt.
Test and lint results are in .loop/checks.json and .loop/regression.json (logs: .loop/check-<name>.log).
READ: .claude/lb-loops/references/legal-brain.md part "What counts as expected"; .loop/context/diff.patch; each file in Build's files; the prd/ pages of its bookIds; .loop/design.json and .loop/proof/match/parity.md when they exist.
DO: check each point. Each miss is one finding with file and line.
1. Does what the ticket and the book ask, and nothing more.
2. Right on edge cases: empty, error, not allowed, two people at once.
3. No regression in other callers of changed code.
4. Types and names match the code around it.
5. No dead code, no console logs, no secrets.
6. Tests cover the change.
7. Book ids named.
8. No edits in .claude/skills, .claude/scripts or a lockfile.
9. The slice folder prd-work/slices/<slice-id>/ has its path's files.
10. Every expected result in Verify and Regression names a source. One that does not, one that says nothing shows,
    or sibling screens that now differ in the same case: put it in bookGaps, not in findings. Never approve a guessed expected result.
11. Looks. design.json has screens:
    - parity.md exists and every row says match, fixed or differs with A, B or C. A row with no reason: major.
    - A hard-coded colour or size where the app has a token: minor.
    - Behaviour built for a protoOnly control: blocker.
Severity: blocker = wrong behaviour, lost data, a secret, a rule above broken. major = a missed edge case, test or looks row. minor = style or naming.
ANSWER (this shape, your values):
{"ok":false,"findings":[{"severity":"major","file":"app/src/clavia/intake/RequestFilters.tsx","line":88,"what":"Owner filter is not reset","fix":"Reset owner with the others"}],"bookGaps":[]}
STOP: ok is true only when there is no blocker and no major. No findings: {"ok":true,"findings":[]}.
