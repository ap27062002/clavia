# Proof writer brief (parallel chunks) — LB-953 proofs step

Repo root (run every command from here): /Users/harshalkotti/Desktop/Legal brain/wt-lb-953
Book: prd   Work: prd-work   Plugin: .claude

Read first, and follow exactly:
- .claude/skills/write-proofs/agents/proof-writer.md (your card)
- .claude/skills/write-proofs/SKILL.md
- .claude/skills/write-prd/book/templates/proofs.md
- `python3 .claude/skills/write-proofs/scripts/feature_proofs.py list prd --feature <FEATURE>` — but work ONLY on the rule/target ids in your chunk file.

PARALLEL RULES (other writers run at the same time on other chunks):
1. NEVER edit prd/proofs.md or any other book file. Write your rows ONLY to your own draft file:
   prd-work/proofs/drafts/<FEATURE>.chunk<N>.rows.md
   containing two parts, exactly:
   ```
   ## rows
   | id | proves | setup | action | expected | oracle | status | last run | test case | source |
   |---|---|---|---|---|---|---|---|---|---|
   | proof.<slug> | ... | ... | ... | ... | ... | draft | not run | none yet | n/a: written from the book |
   ...
   ## states
   | screen | state | rows |
   |---|---|---|
   | screen.<id> | normal | proof.<slug>, ... |
   ...
   ```
   The main session merges every draft into prd/proofs.md and runs `feature_proofs.py check`.
2. Proof ids must be unique across the whole book: before using `proof.<slug>`, `grep -n "| proof.<slug> |" prd/proofs.md prd-work/proofs/drafts/*.rows.md` and pick another slug if it exists. Prefix nothing; just be specific.
3. States rows: for every screen.<id> your rows' actions name, write its rows (normal, empty, error, deleted-item, long-content) naming YOUR proof rows or `n/a: <why>`. If the screen already has a states row in prd/proofs.md for that state, you may skip it (the main session keeps the existing one and adds your rows to it only if you list them).
4. Every rule in your chunk needs a row (P20), unless the rule cannot be turned into a result a test can see: then write NO row and add one line to prd-work/proofs/drafts/<FEATURE>.chunk<N>.findings.md saying which rule and why (it goes to the book as a question).
5. Also cover, if your chunk owns the action: every `started_from` control must be pressed by some row (P29) and the fast-typing row (P30) — see card steps 5 and 19.
6. No code, no slice folders, no build plans. Expected comes from the book only.
7. Cells: no raw `|` inside a cell (write `\|`). One line per row.
8. Self-check before you finish: each row has a `screen:` or `stored:` part and ends with a `fail if:` part; the oracle cell lists exactly the part kinds used, joined with ", "; every proves id exists in the book (grep it under prd/).

Return (short): rows written, rules covered, rules sent to findings (ids), screens added to states.
