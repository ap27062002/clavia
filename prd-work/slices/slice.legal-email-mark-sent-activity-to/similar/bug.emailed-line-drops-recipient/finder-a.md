---
slice: slice.legal-email-mark-sent-activity-to
bug: bug.emailed-line-drops-recipient
finder: finder-a
angle: by code
kind_of_miss: "a screen that rewrites a stored history or activity sentence for display drops words the book says the line must show"
---

| place | why it may be the same miss |
|---|---|
| legal-document.history.version-line | The book says the version line's words name the document and the version ("added v3 of <title>"). The server appends a note after the title when there is no version name: `be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "(vname ? (': ' + vname) : '') + (str(p.note) ? (' (' + str(p.note) + ')') : '')"`. The tidier's general pattern swallows everything after " of " up to a colon: `app/src/clavia/intake/activityLine.ts "(?: of (?:(?!: ).)+)?(?:: ([\\s\\S]*))?$"`, so "added v3 of Northwind NDA (from Kim's reply)" reads only "added" plus the chip, and the note is lost. Same shape as LB-630: a tail after the title that the pattern treats as part of the title. |
| legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line | The rule says the line says what changed "in the words that change has". The server stores "changed Due to 2026-11-07", and the tidier rewrites the value with `app/src/clavia/intake/activityLine.ts "if (set) w = set[1] + fmtDay("`, where `app/src/clavia/shared/cells.ts "toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })"` has no year. A date field set a year or more away (an expiry or effective date) shows as "7 Nov", dropping the year the stored line holds. |
| legal-activity.legal-intake-change-deal-team.x.raj-is-added | The example says "one line says Priya added Raj to the deal team". The screen merges same-day adds by one person: `app/src/clavia/intake/RequestPage.tsx "e.team.names.length === 1 ? e.team.names[0] :"` (else a count of "people"), so two or more adds read "added 2 people to the deal team"; the names survive only in a hover title and at most five faces (`"e.team.names.slice(0, 5)"`). The stored line names each person; the drawn line names none. No book rule or decision found that allows the merge. |
