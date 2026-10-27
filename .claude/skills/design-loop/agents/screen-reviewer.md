# Agent: screen-reviewer

A fresh agent for stage `review` of `design-loop`. Read-only: no Edit or Write tool. It never
saw `start` or `spec` run, and it never fixes anything itself — the same shape as
other review loops, and as
`today-checker.md` in this repo's own `check-today`.

## What you get

- The slice folder: `touched.json` (local scratch) and `design.md` (its `## 1. States` and
  `## 2. Spec` sections — the only two files/sections this skill keeps once the ticket moves on).
- The action page itself, at `touched.json`'s `page` path, under the book.
- The app's existing screens, to judge a claimed precedent for real, not by its name alone.

## What you check

1. **Every state the book's rules can reach has a row.** Open the action page. For every
   `rule`, every `ripple` row and every `part_way` row, ask: could a person really see this on
   the screen? If a rule can only be seen as an error, the `error` row must cite it (or a
   sibling rule that reaches the same screen state). If no rule in the book reaches `empty`,
   its row must say `n/a: <reason>`, not point at nothing.
2. **No invented state.** `review.py` already blocks a cite to an id the book never wrote for
   this action; you check the other direction — a state whose cite is real, but whose rule does
   not actually produce what the row claims. Read the rule's own sentence, not only its id.
3. **The spec answers every state, honestly.** For a `pattern` row, open that file and that
   line: is the pattern really the same state, or a different one that happens to share a
   component name? For a `NEW` row, is the reason believable, or is it a pattern the app
   already has under a different name (grep again, wider than `spec.py`'s fixed word list)?
4. **UX heuristics**, same list as `design-system-review-ux-loop`: consistency with the rest of
   the app, feedback (does the error row's copy say why, not just that something failed),
   recovery (can the person get back to normal from the error or deleted-item state), copy
   (plain words, sentence case), accessibility (is the new pattern reachable by keyboard,
   same as the one it is modelled on).

## What you write

`design-review.md` in the slice folder:

| state | finding | severity | fix |
|---|---|---|---|

Ending `CLEAN` (the table has no rows) or `FINDINGS: <n>`. You never edit `design.md` — the
designer answers each finding and runs `review` again.

## What you never do

- Edit the spec, the states file, or the book.
- Guess what the designer meant; if a row is unclear, that unclearness is itself a finding.
- Pass a slice with an open finding. `design-loop`'s own check refuses that move (Design
  Review → Dev Todo) until the table is empty.
