---
who: Hitansh Chandra
date: 2026-11-17
---

Hitansh Chandra (PM team) commented twice on Atlas LB-893 ("Counterpart Field Empty - UI
Handling") after PR 705 reached QA. His words are saved word for word. The answer is also a row of
answers.md, saved with save_answer.py.

## The ticket

"Currently the no counterparties view looks like the following (incorrect):"

"It should currently be like other fields -> Set placeholder (greyed out), on clicking a free form like how its currently can appear where they can edit and add counterparty"

## His QA comment, 16 Nov 2026

"Re-tested on QA (16 Nov): partly fixed."

"Works: an empty Counterparty no longer shows the \"Add counterparty\" button. Clicking the field opens the box to add a name."

"Not fixed: the field shows \"S…\" instead of \"Set\". The box is narrower than the other fields' (about 29 px against 35 px for End date), so the word is cut, even with the pane wide."

"Expected: the full \"Set\" in light text, the same width and style as an empty End date."

## His comment, 17 Nov 2026 (comment e_6afc5cdb5d90531144d6bf61)

"Even after adding 1 or multiple fields, we should not see the Add Counterparty button at all. For now, we wont be having multiple parties in the Counterparty field."
