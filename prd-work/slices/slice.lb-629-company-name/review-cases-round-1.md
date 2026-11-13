---
slice: slice.lb-629-company-name
round: 1
status: done
checked: [feat.intake-requester-view.k.company-read-sends-the-whole-row, feat.intake-requester-view.k.settings-read-fails, feat.intake-requester-view.k.long-company-name]
---

# Review of cases: slice.lb-629-company-name, round 1

Rows checked: 3 (one-way rows checked: 1 of 1; no `no one is part way through` line in section 1; sample: 4 other rows in sections 3 to 7, so number 1, feat.intake-requester-view.k.settings-read-fails; feat.intake-requester-view.k.long-company-name checked outside sample, as a brother on the same link feat.intake-requester-view.scope.branding and because the branch changed its code).

- feat.intake-requester-view.k.company-read-sends-the-whole-row: holds. `useIntakeSettings` reads the whole `default` row with no field list, `useCompanyName` calls it, and the requester view calls `useCompanyName`. The object grants view to everyone (`"permissions": ["V"], "principalType": "GLOBAL"`), so the question's "does not widen who may read it" holds. `unknown`, one-way, with q.intake-requester-view-company-read: right for a privacy door.
- feat.intake-requester-view.k.settings-read-fails: holds. `useData` returns a failed storage read as `error`, never throws; `useCompanyName` keeps only `data`, so a failed or refused read gives `''` and the header draws the quill alone, and nothing else on the page reads the result. Given a refused read, the same holds. Two-way is right: no send, no stored shape, nobody part way through.
- feat.intake-requester-view.k.long-company-name: answer `keep` (one line, ellipsis) holds, but its reason is stale: the branch now cuts the name in the header, so "the code owes this" is no longer a fact. Finding r1.01.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | feat.intake-requester-view.k.long-company-name | wrong-fact | outside sample. The reason says "`.rqo-brand` does not cut it yet, so the code owes this", but the branch cuts it: fe:clavia/clavia.css ".rqo-brand > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }", and `.rqo-brand` has `min-width: 0` in the flex `.rqo-bar`, so it shrinks. The reason and the source cell must name this line (the answer `keep` stays; the proof at 375 pixels still checks it) | yes | open |
