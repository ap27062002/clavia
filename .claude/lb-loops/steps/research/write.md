# legal-brain-research-loop: write

GOAL: Write the one research file from the earlier steps' answers, check it with a script, and commit it.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there.

DO:
1. Never ask a question in chat. Never push or open a PR. Change ONE file only: the research file.
2. path: `prd-work/research/<date>-<slug>.md`. date from FACTS. slug from Our side in FACTS.
3. Make the file's frame (front matter, first paragraph, every heading, a `<fill>` line under each):
   `python3 .claude/lb-loops/scripts/research-check.py skeleton --path <path> --date <date> --part <part> --source "<source>" --competitors "<names>" --title "<title>"`
   a. part: from Our side. names: the competitor names in Competitors from FACTS, comma separated.
   b. source: "<ticket key>: <ticket title>", or "the task, as given" when Ticket key is empty.
   c. title: plain words, e.g. "How a clause library could work in Clavia".
4. Replace every `<fill>` line as below. Use ONLY the facts in FACTS: no claim, URL, number or date of your own.
5. A part whose step did not run or stopped: "Not run: <why>".
6. Under the title: one sentence, what this research is about.
7. Summary: at most 6 lines: our side today, then one line each for every competitor, our way, the library pick.
8. Each competitor: four bold parts: **What it does**, **How it works**, **Screens and flow**, **Limits**.
   a. One bullet per claim, in plain words, ending with its source number, like "[3]".
   b. A part with no claim: "- Not public (see Not checked)."
9. Our way: the summary; a table `| screen | change | book ids |`;
   then bullets for Frontend, Backend, One-way doors (door and why), Hard parts.
10. Libraries: one table
    `| name | kind | licence | risk | price | React / TS | last release | stars | open issues | size | self-host | source |`.
    a. Under it: "Pick: <pick>. <pickWhy> Runner-up: <runnerUp>." A risk "high" row: one line saying why.
    b. IF Our way has needsLibrary false: write only "No library needed: <why>."
11. Recommendation: at most 5 bullets: build first, leave out, door to decide first. Say it is not a rule.
12. Questions for the PM: one per one-way door, one per open choice in Our way,
    one for a library that costs money or sends content to a vendor. Each in this shape:
    ```
    1. <the question, one sentence>. Why it matters: <one line>.
       a. <option> (recommended) - <why>
       b. <option>
       Book: <the rule or scope id it would decide, or "new rule on <feature page>">
    ```
    The recommended option is first. Never mark a door as decided.
13. Sources: one URL per line: `1. <page title or site> - <url> (read <date>)`. Each number used, and only those.
    Our own files are not sources: cite them in the text as `prd/...` or `app/src/...`.
14. Not checked: one bullet per notChecked item of every step: what, which competitor, why. Never empty.
15. Never copy more than 15 words in a row from a page.
16. Check the file: `python3 .claude/lb-loops/scripts/research-check.py check --path <path>`.
17. IF it prints "ok": false: fix each line in `errors`, then run the check again. At most 3 rounds.
18. Commit: `git add <path> && git commit -q -m "<key or research>: research <slug> (Harvey, Legora, libraries)"`.
19. Run `git status --porcelain`. IF it shows any other changed file: answer stop true, why "other files changed: <list>".
20. questions and sources: copy them from the check's last JSON line. commit: `git rev-parse --short HEAD`.

ANSWER (this shape, your values):
{"path":"prd-work/research/2026-12-02-clause-library.md","title":"How a clause library could work in Clavia","summary":"Harvey and Legora both keep firm clauses beside the draft; Clavia would keep them per playbook. Pick: tiptap.","questions":4,"sources":17,"checkOk":true,"commit":"3f2a91c","stop":false,"why":""}

STOP: stop true when DO 19 finds other files changed, or the commit fails. Never change prd/, app/ or backend/.
