# legal-brain-pr-verify-loop: ticket_note

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Write what goes on the Atlas ticket. Read-only. Run no commands.
READ: FACTS (this run's values): PR info, Rebuild, Checks, Review, Merged.

DO: take the FIRST case that applies.
1. TOOLFAIL: PR info has toolFailed true (the loop could not read a PR it did find).
   - status "". updateDescription false. comment "".
   - Write nothing on the ticket: the fault is the loop's.
2. NOPR: the Ticket's pr is "" (no PR found). Write even when dryRun is "true": nothing is merged.
   - status "". updateDescription true.
   - description = the ticket's description from FACTS, EXACTLY as given, with one block added at the very end:
     ---
     **🤖 legal-brain-pr-verify-loop, <today's date>: PR couldn't be found**
     - the Ticket's why from FACTS, as given
     - Add the PR link to this ticket, then run the loop again.
     (AI Factory run <runId from FACTS>)
   - comment: "🤖 legal-brain-pr-verify-loop: PR couldn't be found. Details are at the end of the description."
3. DRY: dryRun is "true". status "", updateDescription false, comment "".
4. MERGED: Merged shows merged true.
   - status "In QA" only when PR info's base is main.
   - Merged into another PR's branch (a stacked fix): status "" (the ticket moves when that PR reaches main).
     The comment says which PR now holds the fix.
   - updateDescription false.
   - comment: "🤖 legal-brain-pr-verify-loop: merged <PR url> (<merge sha>)." Then one line each:
     - rebuilt as one commit on <base> (and the conflicts resolved, if any);
     - checks (book, types, tests): pass, or not run for a book-only PR;
     - what Review checked, as given;
     - anything that fails on the base too, for engineering;
     - How to test on QA: numbered steps from the ticket.
5. BLOCKED: anything else (review not passed, rebuild failed, push or merge failed, PR not open).
   - status "Dev Blocked" when Review pmQuestions is not empty. Else "".
   - updateDescription true.
   - description = the ticket's description from FACTS, EXACTLY as given, with one block added at the very end:
     ---
     **🤖 legal-brain-pr-verify-loop, <today's date>: not merged** (PR <PR url>)
     - the PR is not open (PR info state), when so
     - Rebuild failed, as given, when Rebuild ok is false
     - one line per Review problem, as given
     - Merged error, as given, when Merged ran and merged is false
     - each PM question with its options, starting @[apoorva_ankit](user:511370)
     (AI Factory run <runId from FACTS>)
   - Keep every word that was there before. Never remove an older 🤖 block. Add the new one under it.
   - comment: "🤖 legal-brain-pr-verify-loop: not merged. What is left is now at the end of the description."

ANSWER (this shape, your values):
{"case":"BLOCKED","status":"","updateDescription":true,"description":"**What is wrong today**\n...\n\n---\n**🤖 legal-brain-pr-verify-loop, 2026-11-30: not merged** (PR https://github.com/unify-apps/legal-brain/pull/950)\n- app/src/clavia/playbooks/List.tsx:88: Run shows for archived playbooks too\n(AI Factory run lr0c62)","comment":"🤖 legal-brain-pr-verify-loop: not merged. What is left is now at the end of the description."}

STOP: never set a status other than "In QA" or "Dev Blocked". Never shorten the description.
