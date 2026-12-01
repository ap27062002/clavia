# legal-brain-research-loop: write

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey rules 1 to 5. Never push or open a PR. Never print a secret, cookie or token.
Skip rules 7 to 15. Change ONE file only: the research file below.
GOAL: Write the one research file from the earlier steps' answers, and commit it.
READ: prd-work/research/2026-11-19-chat-artifact-citations.md (the voice and the first paragraph); FACTS (this run's values).

DO:
1. path: `prd-work/research/<date>-<slug>.md`. date from FACTS. slug from Our side in FACTS.
   The file exists already (an earlier run): write it again in full, same path.
2. Use ONLY the facts in FACTS. Add no claim, URL, number or date of your own.
   A part whose step did not run or stopped: write "Not run: <why>" under its heading.
3. Write the file in EXACTLY this outline, these headings, this order:
   ```
   ---
   who: legal-brain-research-loop
   date: <date>
   kind: research
   part: <part>
   source: <ticket key and title, or "the task, as given">; public pages of <competitors>, read on <date>
   ---

   # <What this research is about, in plain words>

   <First paragraph.> This is not a PM source; nothing here decides a rule. It was written by an agent from
   public pages and our own book and code. Each choice below reaches the book only as a question for the PM
   (Questions for the PM). Legal Brain copies no other product.

   ## Summary
   ## Harvey
   ## Legora
   ## Our way
   ## Libraries
   ## Recommendation
   ## Questions for the PM
   ## Sources
   ## Not checked
   ```
   A competitor in FACTS other than Harvey or Legora gets its own "## <name>" heading after Legora.
4. Summary: at most 6 lines.
   - Our side today (from Our side: today, bookIds, openQuestions).
   - One line each: what each competitor does, our way, the library pick.
5. Each competitor heading: four short parts in bold: "What it does", "How it works", "Screens and flow", "Limits".
   - One bullet per claim, in plain words, ending with its source number, like "[3]".
   - No claim: "Not public (see Not checked)."
6. Our way:
   - the summary;
   - a table | screen | change | book ids |;
   - then Frontend, Backend, One-way doors (each door and why), Hard parts, as bullets.
7. Libraries:
   - one table | name | kind | licence | risk | price | React / TS | last release | stars | open issues | size | self-host | source |;
   - then "Pick: <pick>. <pickWhy> Runner-up: <runnerUp>.";
   - a risk "high" row: say why in one line under the table;
   - needsLibrary false: write "No library needed: <why>." instead.
8. Recommendation: at most 5 bullets. What to build first, what to leave out, which door to decide first.
   Say it is a recommendation, not a rule.
9. Questions for the PM: one per one-way door, one per open choice in Our way,
   one for the library when it costs money or sends content to a vendor. Each:
   ```
   N. <the question, one sentence>. Why it matters: <one line>.
      a. <option> (recommended) - <why>
      b. <option>
      c. <option>
      Book: <the rule or scope id it would decide, or "new rule on <feature page>">
   ```
   The recommended option is first and marked "(recommended)". Never mark a door as decided.
10. Sources: a numbered list, one URL per line: `N. <page title or site> - <url> (read <date>)`.
    - Every number used in the file is here. Every URL here is used.
    - Our own files are not sources. Cite them in the text as `prd/...` or `app/src/...`.
11. Not checked: one bullet per item of every step's notChecked: what, which competitor, why.
    Never empty: at least the parts behind sign-in.
12. Before saving, check:
    - no double curly braces;
    - no claim without a source number;
    - no line longer than 120 characters, except tables and URLs;
    - no more than 15 words in a row copied from a page.
13. Save. Run `git add <path>` and `git commit -m "<key or research>: research <slug> (Harvey, Legora, libraries)"`.
    Add only this file.
    `git status --porcelain` shows any other changed file: stop true, why "other files changed: <list>".

ANSWER (this shape, your values):
{"path":"prd-work/research/2026-11-29-clause-library.md","title":"How a clause library could work in Clavia","summary":"Harvey and Legora both keep firm clauses beside the draft; Clavia would keep them per playbook. Pick: tiptap.","questions":4,"sources":17,"commit":"3f2a91c","stop":false,"why":""}

STOP: stop true when step 13 finds other files changed, or the commit fails. Never change prd/, app/ or backend/.
