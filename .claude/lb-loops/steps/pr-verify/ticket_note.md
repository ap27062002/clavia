# legal-brain-pr-verify-loop: ticket_note

GOAL: Write what goes on the Atlas ticket: a status, a comment, and maybe a block at the end of its description.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means them.
- Use only FACTS: PR info, Rebuild, Resolve, Checks, Review, Merged, dryRun, runId.
- Checks: use Checks after resolve when it is set. Else Checks.
- This step is read-only. Run no commands. Never write a secret, cookie or token.

DO:
1. Pick the case. Take the FIRST that holds:
   a. TOOLFAIL: PR info has toolFailed true.
   b. NOPR: the Ticket's pr is "". (This case writes even when dryRun is "true".)
   c. DRY: dryRun is "true".
   d. MERGED: Merged has merged true.
   e. BLOCKED: anything else (review not passed, rebuild failed, push or merge failed, PR not open).
2. TOOLFAIL: status "", updateDescription false, comment "". The fault is the loop's, so the ticket gets nothing.
3. DRY: status "", updateDescription false, comment "".
4. NOPR:
   a. status "". updateDescription true.
   b. description = the ticket's description from FACTS, EXACTLY as given, plus this block at the very end:
      ---
      **🤖 legal-brain-pr-verify-loop, <today's date>: PR couldn't be found**
      - <the Ticket's why from FACTS, as given>
      - Add the PR link to this ticket, then run the loop again.
      (AI Factory run <runId from FACTS>)
   c. comment: "🤖 legal-brain-pr-verify-loop: PR couldn't be found. Details are at the end of the description."
5. MERGED:
   a. status: "In QA" when PR info base is main.
   b. status: "" when the base is another branch (a stacked fix). The ticket moves when that PR reaches main.
   c. updateDescription false.
   d. comment, first line: "🤖 legal-brain-pr-verify-loop: merged <PR url> (<merge sha>)."
   e. Base is not main: next line "The fix is now on <base>. The ticket moves when that branch's PR reaches main."
   f. Then one line each:
      - rebuilt as one commit on <base>, and the conflicts Resolve settled, if any;
      - checks (book, types, tests): pass, or not run for a book-only PR;
      - what Review checked, as given;
      - anything in Checks failsOnBase, for engineering;
      - How to test on QA: numbered steps from the ticket.
6. BLOCKED:
   a. status: "Dev Blocked" when Review pmQuestions is not empty. Else "".
   b. updateDescription true.
   c. description = the ticket's description from FACTS, EXACTLY as given, plus this block at the very end:
      ---
      **🤖 legal-brain-pr-verify-loop, <today's date>: not merged** (PR <PR url>)
      - <one line for each item below that applies>
      (AI Factory run <runId from FACTS>)
   d. The items, each only when it applies:
      - the PR is not open: its PR info state;
      - Rebuild ok is false: Rebuild failed, as given;
      - Resolve conflictsResolved is false: Resolve why, as given;
      - one line per Review problem, as given;
      - Merged ran and merged is false: Merged error, as given;
      - each PM question with its options, starting with @[apoorva_ankit](user:511370).
   e. Keep every word that was there before. Never remove an older 🤖 block. Add the new block under it.
   f. comment: "🤖 legal-brain-pr-verify-loop: not merged. What is left is now at the end of the description."

ANSWER (this shape, your values):
{"case":"BLOCKED","status":"","updateDescription":true,"description":"**What is wrong today**\n...\n\n---\n**🤖 legal-brain-pr-verify-loop, 2026-11-30: not merged** (PR https://github.com/unify-apps/legal-brain/pull/950)\n- app/src/clavia/playbooks/List.tsx:88: Run shows for archived playbooks too\n(AI Factory run lr0c62)","comment":"🤖 legal-brain-pr-verify-loop: not merged. What is left is now at the end of the description."}

STOP:
- Never set a status other than "In QA", "Dev Blocked" or "".
- Never shorten the description. Never drop a word of it.
