# legal-brain-build-loop: decide

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Decide what the loop does with ONE Legal Brain ticket. Read-only: change no file.
READ: .claude/lb-loops/references/legal-brain.md part "Verdict"; the prd/ pages the ticket touches; prd-work/pm/answers.md; the app/ code; .loop/context/ files.

DO:
1. Parent plan from FACTS has mode "parent": this run builds ONLY its foundationScope (the shared part).
   Treat foundationScope as the ticket and its bookIds as the rows. Its sub-tickets are not yours.
2. Task says "Root cause confirmed by legal-brain-triage-loop": trust it. Check only that its file and book row still exist. Then go to question G.
3. Find the book rows the ticket touches. Grep prd/ and prd-work/pm/answers.md for its screen, its control and its words.
4. Who decides what:
   - Behaviour (what a control does, what is saved, who may see it): only prd/ and PM answers. Never the prototype.
   - Looks (controls, words, order, icons, sizes, colours, spacing): the prototype in prototype/. A ticket that only asks
     to match the prototype is solvable when the book does not say otherwise. Put "proto: <prototype file>" in prdRef.
   - Standard UI is decided by engineering, never the PM: keys, focus, Escape, Tab order, focus traps, button names (aria),
     wrapping and overflow, loading, empty and error states, offline errors that follow a book pattern, and book wording for those.
     For these, questions C and G do not fire. An "Ask PM" title or a qa.* Book id is not enough to fire them.
     When the task or a comment records an engineering decision (a named person and a date), put "eng: <person> <date>: <the decision>" in prdRef.
     Say in plan that the build writes it into the book with decided_by naming that person. Verdict: solvable.
5. Ask these questions IN ORDER. Stop at the FIRST yes. That is the verdict.
   A. A merged PR or a main commit already does what the ticket asks? -> already-fixed
   B. Another ticket or an open PR already covers it? -> duplicate
   C. The ticket text is unclear, its title starts "Ask PM", or its only Book id is a QA case id (qa.*)? -> needs-pm
   D. It touches a one-way door: law, privacy, permissions, stored data shape, deletes, money? -> needs-pm
   E. A DECIDED row or a PM answer says something different from the ticket? -> against-prd
      Decided = the row's decision names a person or a pm: answer. Put the rule id, its file and its exact words in prdRef.
   F. NO row and NO PM answer says anything about it (and it is not looks only, step 4)? -> missing-from-prd
      Put the rule it asks for, in plain words, in proposal. Put the prd/ page it belongs on in bookIds.
      valid true when it does not clash with another rule. Else valid false and say why in question.
   G. The only row that covers it is NOT a decision? -> needs-pm
      Not a decision = status today, decision none, or the rule id is a doubt in prd-work/findings/ (grep it).
      If today's code differs from that row, run `git log -S "<code line>"`. Changed on purpose (a review fix, a comment saying why)?
      Give both ways as options, today's code recommended.
   H. It needs something we cannot change: the platform, the SDK, a tenant setting? -> needs-backend
   I. Otherwise -> solvable
6. solvable only. path: short when 1 to 3 gaps, severity normal, no open PM question, no stored data change. Else full.
7. solvable only. browser:
   - true when the change shows on a screen (any looks change, any .tsx or .css a route renders).
   - false only when a vitest test in app/ can prove the fix (a helper, parser, mapping, message choice) AND only one screen uses the changed code.
8. bookIds: the slice id first (slice.<name>, from the ticket's Book id or prd-work/gaps/gaps.json), then the rule ids. No slice yet is fine.
9. question: empty for already-fixed, duplicate and solvable. Otherwise ONE question with options:
   - against-prd: "Should the book change?" The book's way recommended.
   - missing-from-prd: "Do we want this?" The ticket's way recommended when valid.
   - needs-pm: the exact thing to decide, and who answers (PM: Apoorva).
   - needs-backend: the exact change, and who owns it (backend: Naman).

ANSWER (this shape, your values):
{"verdict":"solvable","path":"short","browser":true,"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"plan":"Reset in RequestFilters.tsx clears every filter, as the rule says.","question":"","prdRef":"","proposal":"","valid":false,"evidence":["RequestFilters.tsx:88 resets only status"],"notChecked":[]}
evidence: file:line or row id for each thing you checked. notChecked: what you could not read.

STOP: never decide a one-way door yourself. Unsure between two verdicts: take the earlier letter.
