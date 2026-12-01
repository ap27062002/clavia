# legal-brain-generate-test-loop: generate

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Write (or refresh) the QA case file of every feature in Features from FACTS, one at a time. Commit each.
READ: .claude/lb-loops/references/legal-brain.md; .claude/lb-loops/references/qa.md (categories, grids, case schema, rules);
".claude/commands/lb-generate-test-loop.md" part "Stage 1". That part is the rule book for this step.

DO:
1. Take Features from FACTS in the order given, one after another. No subagents, no parallel workers (sandbox rule 2).
   Category from FACTS limits what you write (empty: all four).
2. Per feature, do everything "Stage 1" says a worker does, with its inputs:
   inventory entry, feature page, action pages, screens, proofs.md rows, conventions, prototype files, PM answers;
   the code only for which words and states a screen has; the existing case file, keeping the ids it still believes in.
   Write prd-work/qa/cases/<part>/<feature-short>.json.
3. `. .loop/env.sh; python3 .claude/lb-loops/scripts/qa_cases.py check --feature <feature>`. Fix every line it prints.
   Up to three rounds. Still failing: remove the failing cases; say so in that feature's notDone reason.
4. Write the note .loop/qa-gen/<feature>.md: counts per category, the n/a cells and why, the book holes, the proof rows covered.
5. Commit that feature alone: `git add prd-work/qa/cases && git commit -q -m "lb-qa: cases for <feature> (<n> cases)"`.
6. After 150 minutes in this step, start no new feature. List the rest in notDone with reason "time".
7. Last: write .loop/qa-gen/done.json as the bare "done" array, e.g. [{"feature":"feat.x","cases":42}]. The stamp stage reads it.

ANSWER (this shape, your values):
{"done":[{"feature":"feat.playbooks-list","part":"part-2-playbooks","cases":42,"ui":14,"flow":12,"access":9,"api":7}],"notDone":[{"feature":"feat.x","reason":"time"}],"holes":["feat.playbooks-list: no rule says what the list shows when a read fails"],"stop":false}

STOP: a feature with no feature page or no steps table: write no file, put it in holes, go on.
"stop": true only when no feature could be written at all; the reason goes in holes.
