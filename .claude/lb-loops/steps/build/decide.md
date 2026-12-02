# legal-brain-build-loop: decide

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Decide what the loop does with ONE Legal Brain ticket. Read-only: change no file.
READ: .claude/lb-loops/references/legal-brain.md part "Verdict"; the prd/ pages the ticket touches; prd-work/pm/answers.md; the app/ code; .loop/context/ files.
Words used below:
- looks = controls, words, order, icons, sizes, colours, spacing.
- standard UI = keys, focus, Escape, Tab order, focus traps, button names (aria), wrapping and overflow, loading,
  empty and error states, offline errors that follow a book pattern, and book wording for those. Also the states of a
  control: a disabled control shows no hover, focus or pressed look and does nothing; a text box keeps its caret where
  the person will type next after any change the app makes to it.
Ticket pictures: a picture in the task or a comment (an Atlas file link) is part of the ask.
- IF you can open it: save it under .loop/context/ and look at it.
- IF you cannot: put "picture: <link>" in notChecked and build from the words next to it.
  Never guess a placement or a look the words do not give.

DO:
1. IF Parent plan from FACTS has mode "parent": this run builds ONLY its foundationScope (the shared part).
   Treat foundationScope as the ticket and its bookIds as the rows. Its sub-tickets are not yours.
2. IF the task says "Root cause confirmed by legal-brain-triage-loop": trust it.
   Check only that its file and book row still exist. Then go to question G.
3. Find the book rows the ticket touches. Grep prd/ and prd-work/pm/answers.md for its screen, its control and its words.
4. Who decides what:
   a. Behaviour (what a control does, what is saved, who may see it): only prd/ and PM answers. Never the prototype.
   b. Looks: the prototype in prototype/. A ticket that only asks to match the prototype is solvable when the book
      does not say otherwise. Put "proto: <prototype file>" in prdRef.
   c. Standard UI: engineering decides, never the PM.
      For standard UI, questions C and G do not fire. An "Ask PM" title or a qa.* Book id is not enough to fire them.
      IF the task or a comment records an engineering decision (a named person and a date): put "eng: <person> <date>: <the decision>" in prdRef.
      Say in plan that the build writes it into the book with decided_by naming that person. Verdict: solvable.
   d. A person decided the book must change: the task or a comment names a person and a date and says the ticket is
      a strict requirement, or that the book changes where it disagrees ("decided by <person> <date>", "change the book",
      "not a PM question"). Then:
      - question E does not fire, and neither do C or G for the rows that decision covers;
      - put "decided: <person> <date>: <their words>" in prdRef, and name every book row that must change in bookIds;
      - say in plan that the build changes those rows with decided_by that person and the ticket as source;
      - question D still fires for a one-way door the decision does not name in its own words.
5. Ask these questions IN ORDER. Stop at the FIRST yes. That is the verdict.
   A. A merged PR or a main commit already does what the ticket asks? -> already-fixed
      Check this for real before any other question (50 runs found it only after building, 2026-12-02):
      - Earlier PRs from FACTS: a MERGED one for this ticket? Read what it changed.
      - Open the code the ticket is about, on this checkout (it is main). Does it already do every "in" ask?
      - A bug with steps: follow the code path of those steps. Already right on main: already-fixed, with file:line in evidence.
   B. Another ticket or an open PR already covers it? -> duplicate
      Look wider than the title:
      - Run `gh pr list --repo unify-apps/legal-brain --state open --json number,title,files`. Read the open PRs that
        change the files or the screen control this ticket would change.
      - Read the parent's other open sub-tickets (Parent plan from FACTS) for the same control.
      - Same ask: duplicate, naming it.
      - Overlapping but not the same: not a duplicate. Name each one in plan ("overlaps #<n> / LB-<m>: <files>") so the
        build keeps clear of their lines, and the report says which PR merges first.
   C. The ticket text is unclear, its title starts "Ask PM", or its only Book id is a QA case id (qa.*)? -> needs-pm
   D. It touches a one-way door: law, privacy, permissions, stored data shape, deletes, money? -> needs-pm
      Only what THIS ticket changes counts. An open question elsewhere in the same slice or page (for example who may
      use a button) does not stop a ticket that changes only how that button looks or moves.
      Name that question in evidence and say why it does not apply.
   E. A DECIDED row or a PM answer says something different from the ticket? -> against-prd
      Decided = the row's decision names a person or a pm: answer. Put the rule id, its file and its exact words in prdRef.
   F. NO row and NO PM answer says anything about it (and it is not looks only, step 4)? -> missing-from-prd
      Put the rule it asks for, in plain words, in proposal. Put the prd/ page it belongs on in bookIds.
      valid true when it does not clash with another rule. Else valid false, and say why in question.
   G. The only row that covers it is NOT a decision? -> needs-pm
      - Looks only (step 4) never fires G: the prototype decides looks.
      - Not a decision = status today, decision none, or the rule id is a doubt in prd-work/findings/ (grep it).
      - IF today's code differs from that row: run `git log -S "<code line>"`. Changed on purpose (a review fix, a comment saying why)?
        Give both ways as options, today's code recommended.
   H. It needs something this loop cannot build? -> needs-backend
      - the platform, the SDK, or a tenant setting; or
      - an automation, object or data source that does not exist yet, and the ask cannot be shown working without it.
        Check: grep backend/entities/ and app/src/ for its name. Missing in both: needs-backend, naming it in question.
   I. Otherwise -> solvable
6. asks: list EVERY separate thing the ticket asks for, one short line each.
   a. Read the description, every comment and every picture: the place, the look, each behaviour, each thing sent to
      the backend, each item hidden or shown.
   b. Each ask is "in" (this run builds it) or "out: <why>".
   c. An ask is out only when the task itself says another ticket does it AND that ticket is already merged or has an
      open PR (name it). "Also LB-<n>" alone does not make an ask out.
   d. verify proves every "in" ask. One with no check fails verify.
7. solvable only. path: short when 1 to 3 gaps, severity normal, no open PM question, no stored data change. Else full.
8. solvable only. browser:
   a. true when the change shows on a screen (any looks change, any .tsx or .css a route renders).
   b. false only when a vitest test in app/ can prove the fix (a helper, parser, mapping, message choice) AND only one screen uses the changed code.
9. bookIds: the slice id first (slice.<name>, from the ticket's Book id or prd-work/gaps/gaps.json), then the rule ids. No slice yet is fine.
10. question: empty for already-fixed, duplicate and solvable. Otherwise ONE question with options:
   a. against-prd: "Should the book change?" The book's way recommended.
   b. missing-from-prd: "Do we want this?" The ticket's way recommended when valid.
   c. needs-pm: the exact thing to decide, and who answers (PM: Apoorva).
   d. needs-backend: the exact change, and who owns it (backend: Naman).

ANSWER (this shape, your values):
{"verdict":"solvable","path":"short","browser":true,"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"plan":"Reset in RequestFilters.tsx clears every filter, as the rule says.","question":"","prdRef":"","proposal":"","valid":false,"asks":["in: Reset clears every filter","in: the list reloads after Reset"],"evidence":["RequestFilters.tsx:88 resets only status"],"notChecked":[]}
evidence: file:line or row id for each thing you checked. notChecked: what you could not read.

STOP: never decide a one-way door yourself. Unsure between two verdicts: take the earlier letter.
