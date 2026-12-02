# legal-brain-research-loop: read

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey rules 1 to 6. Never push or open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands. Change no file.
GOAL: Read OUR side of one feature before anyone looks at another product: the book, the PM's words, earlier research, the code.
READ: .claude/lb-loops/references/legal-brain.md part "The rules that never bend"; CLAUDE.md part "The book's parts are fixed".

DO:
1. feature: the feature in plain words, from Task and Ticket now (title and description) from FACTS.
   Ticket now empty or failed: use Task alone.
2. slug: Feature slug given from FACTS, when it is not empty.
   Otherwise 2 to 5 lower-case words of the feature joined by "-", e.g. "clause-library". Letters, digits and "-" only.
3. Find the feature page:
   a. Grep prd/ for the feature's words and the ticket key.
   b. Pick the ONE `feature-*.md` page whose "In and out" table names it. Its front matter gives `part` and `id`.
   c. None: part = the part folder of its menu item (CLAUDE.md list). featurePage = "". The feature is new to the book.
4. actionPages: every prd/ page whose front matter says `feature: <that id>`. List the file paths. At most 15.
5. bookIds: the feature id, then the scope row ids and rule ids that touch it. At most 20.
   openQuestions: the q.* ids still open on those pages.
6. pmWords: grep prd-work/pm/request-*.md and prd-work/pm/answers.md for the feature's words.
   Copy each hit as {"file","words"}: the file name and the exact words, under 40 words each. At most 10.
7. earlier: list prd-work/research/. For every file about this feature, read its title and Summary: {"file","covers"}.
   A file with the same slug goes first. The next steps reuse these, not redo them.
8. code: grep app/src for the feature's screen words and control words.
   List the files that build it today as {"file","does"}, one line each. At most 15.
   None: [] and say "not built yet" in today.
9. today: two sentences. What Clavia does today for this feature, from the code and the book. Never from the prototype alone.
10. researchQuestions: 3 to 8 short questions the competitor step must answer.
    Each asks what the feature does, how it works, its screens or flow, or its limits.
    Skip any that earlier already answers.
11. Stop rule. Ask IN ORDER, stop at the first yes:
    A. feature is empty or unclear even after step 1? -> stop true, why "the task does not say which feature".
    B. Otherwise stop false.

ANSWER (this shape, your values):
{"feature":"a clause library lawyers pick standard clauses from","slug":"clause-library","part":"part-3-templates","featurePage":"prd/part-3-templates/feature-templates-clauses.md","actionPages":["prd/part-3-templates/clauses/insert-clause.md"],"bookIds":["feat.templates-clauses","feat.templates-clauses.scope.insert"],"openQuestions":["q.clause-library-who-edits"],"pmWords":[{"file":"request-2026-11-20-clauses.md","words":"lawyers should pick a clause from our library"}],"earlier":[{"file":"prd-work/research/chargepoint-playbooks-a-to-z.md","covers":"how playbook clauses are stored"}],"code":[{"file":"app/src/clavia/templates/TemplateEditor.tsx","does":"edits a template, no clause picker"}],"today":"Clavia has templates but no clause library. The book names it as in scope with one open question.","researchQuestions":["Where does a lawyer open the clause library?","Who may add or change a clause?"],"stop":false,"why":"","notChecked":[]}
notChecked: each source you could not read, with why.

STOP: stop true only for step 11 A. Never decide a rule. Never read another product here.
