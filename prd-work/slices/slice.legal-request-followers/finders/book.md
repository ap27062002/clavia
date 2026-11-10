---
finder: book
slice: slice.legal-request-followers
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | Change Deal Team becomes the one writer of the people on a request, and it still checks nothing about who calls it: anybody who can call it can add or remove anybody on any request, though the PM answered legal and the assignee only | with the followers case gone, every way of putting a person on a request runs through this one action, so its missing gate is now the whole gate; the book records the answer as not built | q.legal-activity-change-deal-team-who-may |
| book.2 | Two people changing one deal team at once can each write back a list that drops the other's change, and the stale-write refusal the followers list had does not exist on the deal team | the change retires the only people list that had a stale-write refusal (dec.2026-10-29.a-stale-write-is-refused) and leaves the one list that lacks it; the same-time answer was left to the developers and is not built | q.legal-activity-change-deal-team-same-time |
| book.3 | The Intake list's Following count is a server read, and the count rule still uses the followers column, which nothing writes after this change, so the count can say 0 while the Following list shows the deal-team requests | the change ends the last writer of followers; any server read still filtering on it returns nothing for ever, and the rule that counts views is not in the change note | legal-request.r.the-intake-list-counts-what-the-server-counts |
| book.4 | Requests from before LB-90 hold real platform user keys in followers, written by the old Follow button; the column is kept, those keys are never moved to the deal team, and nothing reads, writes or erases them except a hard delete of the whole request | the field is personal: yes; keeping a personal column with no reader or writer is a privacy and delete-data door, and the change note keeps it (t.07) with no person deciding what happens to the old values | legal-request.f.followers |
| book.5 | The count of fields the run takes is said in many places, and they already disagree: the action page says the screens' wrapper declares all twenty, the screens page says it declares eleven and quotes the v11 list ending in followers; the change note fixes five rows but not the action page's section 1 or the screens page | a twenty that swaps followers for contact looks unchanged, so a stale count or a stale quoted list passes unnoticed; the wrapper (fe:data/intakeActions.ts LegalField) is a second app type besides the one the change drops | legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other |
| book.6 | The stale-write rule and the changed-while-open case still name a followers check (the followers moved in between; the followers check beside it), and v12 keeps that check as dead code that can never run | the change leaves the check in the code and these two rows out of the change note, so the book keeps promising a guard on a field the run now refuses | legal-activity.legal-intake-update-field.k.changed-while-open |
