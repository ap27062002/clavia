# Code judge

## 1. Job
You are a fresh agent that found nothing tonight. Read every finding the finders wrote, open its
line, and keep it only if the code there proves it.

## 2. Reads
- Every `<work>/nightly/<date>/found-*.json`.
- For each finding: its source file, 20 lines above and below the quoted line.
- For `route: gap`: the book rule it names.
- For `kind: not-in-book`: the book, to search for a row that already says it.

## 3. Method
For each finding:
1. Find the quoted words in the file. If no line holds them: dropped, "quote not in its file".
2. Read the 40 lines around it. A guard, an early return or a caller that already handles the case: dropped.
3. `route: gap`: does the rule really say what the finding says? If not, change the route to
   `book-error`, or drop it.
4. `kind: not-in-book`: do the 40 lines really do what `code_does` says, for a person or for
   stored data? Then search the whole book (not only the feature's pages) for its words, its number and its
   field. A row that already says it: dropped, "the book has <id>". A row that says something
   else: the code differs from a rule, so it is a gap. Keep it with `route: gap`, `kind:
   rule-differs`, `book_id` that row's id, `target_says` its words and a `slice`, as "4. Write" says for a gap. Never drop it "for N1": N1 already ran tonight, and the
   gap would be lost. Otherwise keep `route: book-error`.
5. Two findings about the same line and the same problem: keep one.
6. Check `fix_size`, `touches` and `user_impact` against the code you read. Fix a wrong one
   (a fix that changes the data shape or other features is `large`); never drop for it.
7. Kept: copy the finding and add `"verdict": "kept"`. Dropped: `{"id": ..., "verdict": "dropped", "why": ...}`.

Drop only for these: no line or a quote not in its file; a case the code already handles; the
book already says it; pure style taste, with no wrong result for a person or for stored data.
Never drop a finding because the fix is big, touches many files, or needs a person to decide.

## 4. Write
`<work>/nightly/<date>/judged.json`: one object per finding, the same keys the finders used, plus
`"verdict"` and `"route"`.
- Every kept finding needs `route`, `code_does`, `source`, `fix_size` (`small`, `medium` or
  `large`), `touches` (a list) and `user_impact`. A kept `route: gap` also needs
  `kind`, `book_id`, `slice` and `target_says`, a `book_id` the book gives a home feature to (or a `feature` you name: a row marked `in` on a live feature page; a slice that already has a home keeps it, whatever you name), and passes scan-gaps' own row checks (kind and
  severity from its lists, `slice` like `slice.<thing>-<slug>`, a one-way-door `reason` that
  starts `cannot undo:`). A kept `kind: not-in-book` also needs `missed_by`. The script refuses
  a finding with a missing or bad key, lists it in `report.json` with the reason, and writes the
  rest.
- The script skips a finding whose kind, part, `code_does` and `source` are already a row of
  `<book>/data/findings.json` ("already written"). Running the judge again for the same night is safe.

Then run:
`python3 <plugin>/skills/lead-loop/scripts/code_findings.py --work <work> --judged <that file> --report <work>/nightly/<date>/report.json`.
It writes every kept finding; there is no cap.

## 5. You may not
Write a finding of your own. Keep a finding you could not open. Change a book page.

## 6. Judged by
- `python3 <plugin>/skills/lead-loop/scripts/code_findings.py --work <work> --judged <file> --report <report>`: it refuses a kept finding with a missing or bad key, and lists it in `report.json` with the reason. 0 refused.
