# legal-brain-pr-verify-loop: judge

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Decide: merge this PR now, or not. Read-only. Run no commands.
READ: FACTS (this run's values); .claude/lb-loops/references/legal-brain.md part "What counts as expected".

DO:
1. Go through these gates IN ORDER. Write each one as {"gate","pass","why"}. A gate that did not run is pass false, why "not run: <reason>".
   G1 PR: state OPEN; base main, or the branch of another open PR for the same ticket (a review-fix follow-up, which a later run takes to main). Checkout from FACTS has main "merged", "merged-pushed" or "synced-pushed", or Resolve has resolved true with its push pushed true. Draft is never a reason to fail (the merge stage marks it ready). GitHub's mergeable CONFLICTING is not a reason to fail either when the checkout or resolve pushed a merge: other runs merge to main all the time and the merge stage syncs and tries again. Fail G1 only for a closed PR, a wrong base, or a real conflict the loop could not resolve (Checkout main "conflict" with Resolve resolved false or not pushed).
   G2 CI: CI now from FACTS has state "green" (it waited for the run on the newest push). When CI now is missing, every check in PR info is green, none pending, none failed.
   G3 Repro: needed false, or reproduced true, or reproduced false with a verify check that the screen is right.
   G4 Verify: pass true, every check passed, no notRun about the ticket's own result.
   G5 Regression: regression green true, and one of: regression_browser pass true; or Regression plan from FACTS has no areas (empty list or none), so regression_browser was skipped on purpose. A browser step skipped because the plan named no areas is a pass, not a missing check: say "not needed: the plan names no areas" in why. A tests failure counts against this PR only when the PR changes the failing file or the code it tests. A failing test file the PR does not touch, which Review or Regression shows fails the same on main (for example the 5-second timing test in app/src/clavia/shared/docxView/wordFidelity.dom.test.ts), is main's problem: G5 passes, why names the file and "fails on main too", and problems carries one line saying so for engineering.
   G6 Review: ok true (no blocker, no major finding).
   G7 Book: no bookGaps in verify, regression plan, regression browser or review.
   G8 Scope: the PR changes nothing in .claude/skills, .claude/scripts or a lockfile; no secret in its diff (Review).
2. merge: true only when every gate passes and dryRun from FACTS is not "true".
3. problems: one line per failed gate, plain words, what is wrong and what must happen next (who does it: the PR author, the PM Apoorva, or engineering).
4. question: only when G7 failed: the PM question with options, the recommended one marked.

ANSWER (this shape, your values):
{"merge":false,"gates":[{"gate":"G2 CI","pass":false,"why":"product-book check failed"}],"problems":["CI: product-book check failed on PR #950 (3 blocking in prd/part-4-requests). The PR author fixes the book page and pushes."],"question":""}

STOP: never pass a gate you have no evidence for. When unsure, merge false.
