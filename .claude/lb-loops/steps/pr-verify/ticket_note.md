# legal-brain-pr-verify-loop: ticket_note

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Write what goes on the Atlas ticket. Read-only. Run no commands.
READ: FACTS (this run's values).

DO:
00. PR info from FACTS has toolFailed true (the loop could not read a PR it did find): case TOOLFAIL.
   - status "". updateDescription false. comment "". Write nothing on the ticket: the fault is the loop's, not the ticket's.
     The report says the failed line from PR info, as given.
0. The Ticket's pr from FACTS is "" (no PR was found): case NOPR.
   - status "". updateDescription true. description = the ticket's description from FACTS, EXACTLY as given, with one block added at the very end:
     ---
     **🤖 legal-brain-pr-verify-loop, <today's date>: PR couldn't be found**
     - the Ticket's why from FACTS, as given
     - Add the PR link to this ticket, then run the loop again.
     (AI Factory run <runId from FACTS>)
     Keep every word that was there before. Never remove an older 🤖 block.
   - comment: "🤖 legal-brain-pr-verify-loop: PR couldn't be found. Details are at the end of the description." (one line)
   NOPR wins over DRY: it writes even when dryRun is "true", because nothing is merged.
1. Merged from FACTS shows merged true: case MERGED.
   - status "In QA" only when PR info's base is main. A follow-up merged into another PR's branch: status "" (the ticket moves when that PR reaches main), and the comment says which PR now holds the fixes. updateDescription false.
   - comment: "🤖 legal-brain-pr-verify-loop: merged <PR url> (<merge sha>)." Then lines: Checked on the dev server before the PR (the repro), and after (each verify check: what was done and seen). Regression: green, which areas. Review: no blocker or major. How to test on QA: numbered steps.
2. Otherwise: case BLOCKED.
   - status "Dev Blocked" when a gate failed on the PM or the book (G7), else "".
   - updateDescription true. description = the ticket's description from FACTS, EXACTLY as given, with one block added at the very end:
     ---
     **🤖 legal-brain-pr-verify-loop, <today's date>: not merged** (PR <PR url>)
     - one line per problem from Judge, as given
     - the PM question with its options, if any, starting @[apoorva_ankit](user:511370)
     (AI Factory run <runId from FACTS>)
     Keep every word that was there before. Never remove an older 🤖 block; add the new one under it.
   - comment: "🤖 legal-brain-pr-verify-loop: not merged. What is left is now at the end of the description." (one line)
3. dryRun from FACTS "true": case DRY. status "", updateDescription false, comment "".

ANSWER (this shape, your values):
{"case":"BLOCKED","status":"","updateDescription":true,"description":"**What is wrong today**\n...\n\n---\n**🤖 legal-brain-pr-verify-loop, 2026-11-29: not merged** (PR https://github.com/unify-apps/legal-brain/pull/950)\n- CI: product-book check failed ...\n(AI Factory run lr0c62)","comment":"🤖 legal-brain-pr-verify-loop: not merged. What is left is now at the end of the description."}

STOP: never set a status other than "In QA" or "Dev Blocked". Never shorten the description.
