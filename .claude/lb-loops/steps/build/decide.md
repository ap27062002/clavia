# legal-brain-build-loop: decide

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.
First read .claude/lb-loops/references/sandbox.md. Obey it.

GOAL: Decide what the loop does with ONE Legal Brain ticket. Read-only: you have no shell and change no file.

READ:
- the task in FACTS, every comment in it, and its pictures;
- .loop/decide-facts.json (earlier PRs for this ticket, with their files) and .loop/context/open-pr-files.tsv (open PRs and their files);
- the prd/ pages the ticket touches and prd/data/answers.json (PM answers);
- the app/ code the ticket is about.

Words:
- looks = controls, words, order, icons, sizes, colours, spacing.
- standard UI = keys, focus, Escape, Tab order, focus traps, aria names, wrapping, overflow, loading/empty/error
  states that follow a book pattern, and the states of a control (a disabled control shows no hover and does nothing;
  a text box keeps its caret where the person types next).
- decided row = its rule block names a decision (`decision: dec....`) or a `pm:` answer.
- not-decided row = `status: today`, `decision: none`, or its id is a doubt in prd/data/findings.json.

DO:
1. Parent plan from FACTS has mode "parent": the ticket is ONLY its foundationScope, with its bookIds.
2. The task says "Root cause confirmed by legal-brain-triage-loop": trust it. Check only that its file and book row exist. Go to question H.
3. Find the book rows the ticket touches. Search prd/ and prd/data/answers.json for its screen, control and words.
4. Who decides what:
   a. Behaviour (what a control does, what is saved, who may see it): only prd/ and PM answers. Never the prototype.
   b. Looks: the prototype. Put "proto: <prototype file>" in prdRef.
   c. Standard UI: engineering. Questions C and G never fire for it.
      A named person and date decided it in the task? prdRef "eng: <person> <date>: <decision>".
   d. The task or a comment names a person and a date and says the ticket is strict, or "change the book",
      or "not a PM question"? prdRef "decided: <person> <date>: <their words>". Name every row that must change in bookIds.
      Then E does not fire, and C and G do not fire for those rows. D still fires for a one-way door they did not name.
5. Ask these IN ORDER. The FIRST yes is the verdict.
   A. already-fixed: main already does it.
      - .loop/decide-facts.json priorPrs has one with merged true? Read its files on this checkout.
      - Open the code the ticket is about (this checkout is main). Does it already do every ask?
      - A bug with steps: follow the code path of those steps.
      Yes: put file:line in evidence.
   B. duplicate: an open PR already does the same ask.
      - Look in .loop/context/open-pr-files.tsv for PRs changing the files or control this ticket would change.
      - Same ask: duplicate, name it.
      - Overlapping but not the same: not duplicate. Write "overlaps #<n>: <files>" in plan.
   C. needs-pm: the ticket is unclear, its title starts "Ask PM", or its only Book id is a qa.* id.
   D. needs-pm: what THIS ticket changes is a one-way door: law, privacy, permissions, stored data shape, deletes, money.
      An open question elsewhere on the page does not count. Name it in evidence and say why.
   E. against-prd: a decided row or PM answer says something different. prdRef = rule id, file and its exact words.
   F. missing-from-prd: no row and no PM answer says anything, and it is not looks only.
      proposal = the rule in plain words. bookIds = the prd/ page it belongs on.
      valid true when it clashes with no rule. Else valid false, and say why in question.
   G. needs-pm: the only row covering it is not decided (looks only never fires G).
      Today's code differs from that row? Give both ways as options, today's code recommended.
   H. needs-backend: it needs the platform, the SDK, a tenant setting, or an automation, object or data source that does not exist.
      Search backend/entities/ and app/src/ for its name. Missing in both: needs-backend.
   I. Otherwise: solvable.
6. asks: list EVERY separate thing the ticket asks for, one short line each. Read the description, every comment, every picture.
   a. Each starts "in: " (this run builds it) or "out: <why>".
   b. "out" only when the task says another ticket does it AND that ticket's PR is merged or open (name it).
   c. A picture you cannot open: put "picture: <link>" in notChecked. Never guess a place or look.
7. solvable only:
   a. path: short when 1 to 3 gaps, severity normal, no open PM question, no stored data change. Else full.
   b. browser: true when the change shows on a screen. false only when a vitest test proves it AND one screen uses the code.
8. bookIds: the slice id first (`slice.<name>`, from the ticket's Book id or prd/data/gaps.json), then the rule ids.
9. question: empty for already-fixed, duplicate, solvable. Else ONE question with options:
   a. against-prd: "Should the book change?", the book's way recommended.
   b. missing-from-prd: "Do we want this?", the ticket's way recommended when valid.
   c. needs-pm: the exact thing to decide. Who answers: PM Apoorva.
   d. needs-backend: the exact change. Who owns it: backend Naman.

ANSWER (this shape, your values):
{"verdict":"solvable","path":"short","browser":true,"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"plan":"Reset in RequestFilters.tsx clears every filter, as the rule says.","question":"","prdRef":"","proposal":"","valid":false,"asks":["in: Reset clears every filter","in: the list reloads after Reset"],"evidence":["RequestFilters.tsx:88 resets only status"],"notChecked":[]}

STOP: never decide a one-way door yourself. Unsure between two verdicts: take the earlier letter.
