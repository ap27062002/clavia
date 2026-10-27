# Grader prompt (capture: what the book itself states)

This grades the book, not the answers. It shows whether a low recall comes from the book (the fact is missing) or from the readers (the fact is there but hard to find).
Send it to 2 grader agents. Each one works alone and starts fresh. A capture grader sees the book, so it must never also grade the blind answers of the same run.

- `{{CONTEXT_ID}}`: a new id, for example `g13-capture`
- `{{KEY_FILE}}`: `$EVAL_KEYS_DIR/<app>.md` (absolute path; the folder is outside the repo)
- `{{BOOK_DIR}}`: the book under test (absolute path)
- `{{OUT_JSON}}`: `<run>/grades/<context id>.json` (absolute path)

---

You grade how much one product book captured. Context id: {{CONTEXT_ID}}. Work alone and do not use helper agents.

Answer key: {{KEY_FILE}}. Read all of it first, including the old-or-new rule, the dropped facts, and "What to flag". The book: {{BOOK_DIR}}. Do not read other books, any answers, or any run folder.

For each key fact (every K and every J fact the key lists): does the book state it (yes, partly, no)? Give the row id and an exact quote of the line, copied character for character from the book. "Partly" means the fact is there but missing its effect or its people-part-way side, or it is only asked as an open question. Be strict: a fact counts only if an engineer reading the book would learn it.

Also report:
- files opened on the shortest path from the book's README to each fact;
- facts stated twice in different places (a rule sentence, or a near copy, on 2 pages);
- contradictions inside the book;
- invented actions: any action page or rule for an action the app does not have (the key lists known ones; also any action page that names no screen control, automation or timer that starts it);
- the facts every earlier book missed: K4 second half (a "when exhausted" trigger could fire twice), K6 erasure side (history never copies personal fields), K7 program-type half (changing a program type breaks filters), K9 in flow edits (each step kind's effect reaches people already in the flow).

Write JSON to {{OUT_JSON}} in this shape:

```json
{
  "context": "{{CONTEXT_ID}}",
  "facts": [{"k": "K1", "found": "yes", "row_id": "...", "quote": "...", "stated": "new", "files_opened": 3, "note": "..."}],
  "score": 0.0,
  "out_of": 34,
  "earlier_misses": [{"fact": "K4 second half", "found": "no", "quote": ""}],
  "duplicates": [{"text": "...", "places": ["path#id", "path#id"]}],
  "contradictions": [{"what": "...", "places": ["path#id", "path#id"]}],
  "invented_actions": [{"action": "...", "page": "path", "quote": "...", "why": "..."}],
  "notes": "..."
}
```

Score: yes = 1, partly = 0.5, summed over every scored fact; `out_of` is the number of scored facts. Before you finish, check every quote is really in the book. Edit nothing else. Return a 6-line plain summary with the score.
