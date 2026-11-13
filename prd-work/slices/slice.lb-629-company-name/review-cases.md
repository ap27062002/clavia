---
slice: slice.lb-629-company-name
round: 2
status: done
checked: [feat.intake-requester-view.k.company-read-sends-the-whole-row, feat.intake-requester-view.k.settings-read-fails, feat.intake-requester-view.k.long-company-name]
skill_version: git:a264ba28 files:829bc25f
---

# Review of cases: slice.lb-629-company-name, round 2

Rows checked: 3 (one-way rows checked: 1 of 1). These are round 1's `checked:` rows, which hold every row that is one-way now (feat.intake-requester-view.k.company-read-sends-the-whole-row) and every row the decider changed (that row and feat.intake-requester-view.k.long-company-name). legal-intake-settings.k.who-edits-the-company was read outside sample, because its question was answered since round 1.

- feat.intake-requester-view.k.company-read-sends-the-whole-row: holds. Now `keep`, one-way, with q.intake-requester-view-company-read answered and recorded: pm:answers.md "the requester view reads the whole settings row as built". The reason matches the code (`useIntakeSettings` reads the whole `default` row, `limit: 1`) and the grant (`"permissions": ["V"], "principalType": "GLOBAL"`), so who may read the row does not change. The door stays one-way and a named person decided it. Note, not a finding: the question named the PM in round 1, and the answer comes from Harshal Kotti. answers.md already holds 13 of his answers, and the card does not judge who may answer.
- feat.intake-requester-view.k.settings-read-fails: holds, unchanged since round 1.
- feat.intake-requester-view.k.long-company-name: r1.01 fixed. The source now quotes fe:clavia/clavia.css ".rqo-brand > span:not(.rqo-q) { overflow: hidden; text-overflow: ellipsis;", which is in the file. The quill renders as a `span` with class `rqo-q` (fe:clavia/Quill.tsx "<span"), so the narrowed selector cuts only the name. `.rqo-brand` has `min-width: 0` inside the flex `.rqo-bar`, and "Exit requester view" and "Signed in as" are `flex: none`, so the name is the one that shrinks.
- legal-intake-settings.k.who-edits-the-company (outside sample): the answer `keep` and the door two-way hold against pm:answers.md "I do not want to expose it in settings". The reason still says "this waits on q.legal-intake-settings-company-editor", but that question is now answered. Finding r2.01 is non-blocking wording.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | feat.intake-requester-view.k.long-company-name | wrong-fact | outside sample (round 1). The reason said "`.rqo-brand` does not cut it yet, so the code owes this", but the branch cuts it. Re-read in round 2: the row now cites fe:clavia/clavia.css ".rqo-brand > span:not(.rqo-q) { overflow: hidden; text-overflow: ellipsis;" and no longer says the code owes it | yes | fixed |
| r2.01 | legal-intake-settings.k.who-edits-the-company | unclear | outside sample. The reason says slice:cases.md "this waits on q.legal-intake-settings-company-editor", but the question is answered: pm:answers.md "I do not want to expose it in settings". The answer and door are right; the reason should say it is answered rather than that it waits | no | open |
