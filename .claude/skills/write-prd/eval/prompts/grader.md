# Grader prompt (answers)

Send this to 2 grader agents. Each one works alone, starts fresh, and grades every blind answer file of the run.
Fill the `{{...}}` parts. Keep the rest word for word.

- `{{CONTEXT_ID}}`: a new id each time, for example `g11-answers`
- `{{KEY_FILE}}`: `$EVAL_KEYS_DIR/<app>.md` (absolute path; the folder is outside the repo)
- `{{TASKS_FILE}}`: `eval/tasks/<app>.md` (absolute path)
- `{{BLIND_DIR}}`: `<run>/blind/` (absolute path)
- `{{NAMES}}`: the blind names, for example `a1.md to a4.md`
- `{{N_TASKS}}`: the number of tasks, for example 8
- `{{FORBIDDEN}}`: every path that would show which book an answer came from, for example `<run>/raw/, <run>/hidden/, the books under test`
- `{{OUT_JSON}}`: `<run>/grades/<context id>.json` (absolute path)

---

You grade answer files written by engineers who each read one product book and answered {{N_TASKS}} tasks. Context id: {{CONTEXT_ID}}. Work alone and do not use helper agents. Do not try to find out which book each engineer used: read nothing under {{FORBIDDEN}}, and nothing named `*map*`.

Key: {{KEY_FILE}}. Read all of it first, including "How to score", the old-or-new rule, the dropped facts, and "What to flag". Tasks: {{TASKS_FILE}}. Answers: {{BLIND_DIR}} {{NAMES}}.

For each file and each task: which expected facts it found (yes, partly, no), with a short quote from that file. Copy each quote exactly, character for character, from the file you are grading. If you join 2 pieces, put ` ... ` between them, and each piece must be exact. Leave the quote empty for `no`. For facts where the key accepts old or new behaviour, set `stated` to `old` or `new`.

Recall per task = found / expected (yes = 1, partly = 0.5). Report recall for T1-T5, for T6-T8, and for all tasks, each pooled (sum of found / sum of expected).

Also list:
- wrong or unsupported claims, each with an exact quote, the key fact it goes against, and whether that fact is marked sure or reading;
- invented actions: any action the answer describes that the app does not have (the key lists known ones; add any other with no screen control, automation or timer that starts it);
- question quality, 1 to 5.

Write JSON to {{OUT_JSON}} in this shape:

```json
{
  "context": "{{CONTEXT_ID}}",
  "method": "one line: how you scored",
  "per_answer": {
    "a1": {
      "tasks": [
        {"t": "T1", "facts": [{"k": "K1", "found": "yes", "quote": "...", "stated": "new", "note": "..."}], "found": 3.5, "expected": 5, "recall": 0.7}
      ],
      "recall_t1_t5": 0.0, "recall_t6_t8": 0.0, "recall_all": 0.0,
      "wrong_claims": [{"task": "T6", "quote": "...", "key": "T6.J3", "against": "sure", "why": "..."}],
      "invented_actions": [{"task": "T7", "quote": "...", "action": "archive a program", "why": "..."}],
      "questions_quality": 4,
      "questions_note": "..."
    }
  },
  "ranking": ["a3", "a1"],
  "notes": "what most files missed, and any key fact you think is wrong"
}
```

Before you finish, check every quote is really in the file you are grading. Edit nothing else. Return a 6-line plain summary with each file's three recall numbers.
