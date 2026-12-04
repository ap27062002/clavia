# legal-brain-build-loop: pr_text

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Write the pull request title and body. Read-only.
READ: .github/pull_request_template.md; prd-work/slices/<slice-id>/size.json (short or full); .loop/proof/match/parity.md when it exists.
DO:
1. Title: "<LB-n>: <what changed>". Plain words, under 70 characters.
2. Body, in this order:
   What changed; Book ids; Found by the book or missed (a miss names the step that should have caught it);
   Slice path (the template's two boxes, tick only the one size.json says); Cause; Fix;
   Verified on the dev server (each check: pass or fail and its screenshot);
   Prototype match (the prototype screen, the score, and parity.md's rows; none: "no screen change");
   Regression; Review (findings, fixed, not fixed with why); Checks; Not run.
3. Parent plan from FACTS has mode "parent":
   a. Title "<parent key>: shared <what> for <sub-ticket keys>".
      The title must start with the parent key, or the next run cannot find this PR.
   b. Body adds "## Sub-tickets that build on this", one line per lane key.
4. Book only is not empty: the PR adds a rule the book lacked, as an open PM question, and no code.
   a. Title "<LB-n>: ask PM about <what>".
   b. Body: What changed, Book ids, the question and its options, "No code: the build waits for the PM's answer."
5. Book gaps. Join every gap in "Book gaps found" from FACTS into one list (this was the gaps step):
   a. The same screen and case appears once.
   b. Drop a gap only when a prd/ row or PM answer does state that case.
   c. Not empty: add a "## Book gaps: waits for PM" part right after What changed.
      One line per gap with its question. Do not merge until answered.
6. Use only the facts above. An empty fact: write "not run".
7. Last line, exactly: 🤖 Generated with AI Factory legal-brain-build-loop
ANSWER (this shape, your values):
{"title":"LB-123: Reset clears every request filter","gaps":[],"body":"## What changed\nReset now clears every filter.\n\n## Book ids\nslice.request-filter-reset\n...\n\n🤖 Generated with AI Factory legal-brain-build-loop"}
STOP: none. Always answer. gaps is the joined list from 5 ([] when none).
