# legal-brain-build-loop: decide

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Decide what the loop does with ONE Legal Brain ticket. Read-only: change no file.
READ: .claude/lb-loops/references/legal-brain.md part "Verdict"; the prd/ pages the ticket touches; prd-work/pm/answers.md; the app/ code; .loop/context/ files.

DO:
0. Parent plan from FACTS has mode "parent": this run builds ONLY its foundationScope, the shared part. Treat foundationScope as the ticket
   and its bookIds as the rows. Its sub-tickets are not yours: their own runs build them. Then go on with 1.
1. Task says "Root cause confirmed by legal-brain-triage-loop": trust it. Only check that its file and book row still exist. Then go to step 3, question G.
2. Find the book rows the ticket touches: grep prd/ and prd-work/pm/answers.md for its screen, its control and its words. Only prd/ and PM answers decide behaviour. The prototype never does.
3. Ask these questions IN ORDER. Stop at the FIRST yes. That is the verdict.
   A. Does a merged PR or a main commit already do what the ticket asks? -> already-fixed
   B. Does another ticket or an open PR already cover it? -> duplicate
   Engineering decisions first: standard UI is a two-way door that engineering decides, never the PM. That is keys,
   focus, Escape, Tab order, focus traps, button names (aria), wrapping and overflow at any width, loading, empty and
   error states, offline errors that follow a book pattern, and book wording for those. When the task or a ticket
   comment records an engineering decision on such a point (a named person and a date), or the point is one of these
   and no rule says otherwise, C and G below do not fire for it: an "Ask PM" title or a qa.* Book id is not enough.
   Treat that decision as decided, take verdict solvable (I), put "eng: <person> <date>: <the decision>" in prdRef,
   and say in plan that the build writes it into the book as a decision with decided_by naming that person.
   D still fires for a real one-way door.
   C. Is the ticket text unclear, its title starts "Ask PM", or its only Book id is a QA case id (qa.*)? -> needs-pm
   D. Does it touch a one-way door: law, privacy, permissions, stored data shape, deletes, money? -> needs-pm
   E. Does a DECIDED row or a PM answer say something different from what the ticket asks? -> against-prd
      Decided = the row's decision names a person or a pm: answer.
      Put the rule id, its file and its exact words in prdRef.
   F. Does NO row and NO PM answer say anything about what the ticket asks? -> missing-from-prd
      Put the rule the ticket asks for, in plain words, in proposal. Put the prd/ page it belongs on in bookIds.
      valid = true when it does not clash with another rule. Otherwise valid = false and say why in question.
   G. Is the only row that covers it NOT a decision? -> needs-pm
      Not a decision = status today, decision none, or the rule id is named as a doubt in prd-work/findings/ (grep it).
      If today's code differs from that row, run `git log -S "<code line>"`. If the change was on purpose (a review fix,
      a comment saying why), give both ways as options with today's code recommended.
   H. Does the change need something we cannot change: the platform, the SDK, a tenant setting? -> needs-backend
   I. Otherwise: a decided row or a PM answer covers it, and the change is in app/, prd/ or our own automation. -> solvable
4. solvable only. path: short when 1 to 3 gaps, severity normal, no open PM question, no stored data change. Otherwise full.
5. solvable only. browser: false only when a vitest test in app/ can prove the fix (a helper, parser, mapping, message
   choice) AND the changed code is used by one screen only. Shared code used by more screens: true.
6. bookIds: the slice id first (slice.<name>, from the ticket's Book id or prd-work/gaps/gaps.json), then the rule ids. No slice yet is fine: list the rule ids; the build step makes the gap rows and the slice.
7. question: empty for already-fixed, duplicate and solvable. Otherwise ONE question with options:
   - against-prd: "Should the book change?" The book's way recommended.
   - missing-from-prd: "Do we want this?" The ticket's way recommended when valid.
   - needs-pm: the exact thing to decide, and who answers (PM: Apoorva).
   - needs-backend: the exact change, and who owns it (backend: Naman).

ANSWER (this shape, your values):
{"verdict":"solvable","path":"short","browser":true,"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"plan":"Reset in RequestFilters.tsx clears every filter, as the rule says.","question":"","prdRef":"","proposal":"","valid":false,"evidence":["RequestFilters.tsx:88 resets only status"],"notChecked":[]}
evidence: file:line or row id for each thing you checked. notChecked: what you could not read.

STOP: never decide a one-way door yourself. When unsure between two verdicts, take the earlier letter.
