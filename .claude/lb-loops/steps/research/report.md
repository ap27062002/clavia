# legal-brain-research-loop: report

GOAL: Write ONE plain-words report of this run.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there. Read nothing else.

DO:
1. You have no shell. Change no file.
2. First line. Ask in order; the first yes wins:
   a. Did a step stop (stop true in FACTS)? "stopped at <step>: <why>".
   b. Is dryRun true and a file written? "dry run: <path> written in the sandbox only".
   c. Is a file written? "written: <path>".
   d. Otherwise: "nothing written: <why>".
3. Web: did the sandbox reach the web (Web probe in FACTS)? How did the competitor step read pages?
4. Written: the PM questions and sources counts from File check in FACTS (else from Written); the library pick;
   the top items of Not checked.
5. IF File check shows "ok": false: say "the file check found: <first 3 errors>".
6. PR: the link. Or "no PR" and why. Ask in order; the first yes wins:
   a. Is dryRun true? "no PR: dry run".
   b. Did a step stop? "no PR: <step> stopped".
   c. Does PR candidate show onlyResearch false? "no PR: other files changed".
7. Ticket: say the comment and the link were made only when their output in FACTS shows they worked.
   They did not run or failed: say so plainly.
8. Never claim a merge, a book change or a decided rule.
9. pr is "none" when no PR was opened. file is "none" when nothing was written.

ANSWER (this shape, your values):
{"report":"written: prd-work/research/2026-12-02-clause-library.md. Web reached by curl. 4 PM questions, 17 sources, pick tiptap. Not checked: Legora's clause editor (behind sign-in). PR https://github.com/unify-apps/legal-brain/pull/960; comment and link on LB-1434 posted.","file":"prd-work/research/2026-12-02-clause-library.md","pr":"https://github.com/unify-apps/legal-brain/pull/960"}

STOP: none. Always answer.
