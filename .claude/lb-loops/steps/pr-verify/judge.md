# legal-brain-pr-verify-loop: judge

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Decide: merge this PR now, or not. Read-only. Run no commands.
READ: FACTS (this run's values); .claude/lb-loops/references/legal-brain.md part "What counts as expected".

DO:
1. Go through these gates IN ORDER. Write each one as {"gate","pass","why"}. A gate that did not run is pass false, why "not run: <reason>".
   G1 PR: state OPEN, base main, and mergeable not CONFLICTING (PR info), or Checkout from FACTS has main "synced-pushed" (the loop merged main into the PR branch by script; CI runs again on it, so G2 waits for that run).
   G2 CI: every check on the PR is green; none pending, none failed (PR info checks).
   G3 Repro: needed false, or reproduced true, or reproduced false with a verify check that the screen is right.
   G4 Verify: pass true, every check passed, no notRun about the ticket's own result.
   G5 Regression: regression green true, and regression_browser pass true (or not needed: no areas).
   G6 Review: ok true (no blocker, no major finding).
   G7 Book: no bookGaps in verify, regression plan, regression browser or review.
   G8 Scope: the PR changes nothing in .claude/skills, .claude/scripts or a lockfile; no secret in its diff (Review).
2. merge: true only when every gate passes and dryRun from FACTS is not "true".
3. problems: one line per failed gate, plain words, what is wrong and what must happen next (who does it: the PR author, the PM Apoorva, or engineering).
4. question: only when G7 failed: the PM question with options, the recommended one marked.

ANSWER (this shape, your values):
{"merge":false,"gates":[{"gate":"G2 CI","pass":false,"why":"product-book check failed"}],"problems":["CI: product-book check failed on PR #950 (3 blocking in prd/part-4-requests). The PR author fixes the book page and pushes."],"question":""}

STOP: never pass a gate you have no evidence for. When unsure, merge false.
