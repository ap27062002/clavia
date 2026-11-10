---
id: hard-parts.slice.legal-request-followers
kind: hard-parts
slice: slice.legal-request-followers
change: chg.2026-11-11.legal-request-followers
status: done
skill_version: git:none files:e3b0c442
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-request-followers/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, merged ("same as hp.<id>" in becomes), dropped (reason in becomes).
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-request-followers

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 6 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 6 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.old-follower-values-kept | the stored followers column is kept with the platform user keys the old Follow button wrote, and after this change no run can change or clear them; they were never moved to the deal team | this change closes the column's last writer (Update Field's followers case) but keeps the column (t.07), so old personal values become write-once data that no erase or correction can reach short of deleting the request; the finding's "take both out" stays half done; keeping, moving or clearing them is a stored-data and privacy door for the PM | book.4, code.3, findings.5, findings.1 | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" · fe:data/intakeRecords.ts "followers?: string[]" · findings:findings.md "taking both out is the developers' last step" | legal-activity.legal-intake-update-field.k.old-followers-kept; q.legal-request-old-followers-kept; proof: an old request whose followers list holds a key reads back the same list after a refused followers call | kept |
| hp.deployed-version-is-not-v12 | the saved Update Field v12 export is not what runs on the tenant (v17 and v19 since 2026-11-04 carry the signing cancel's `confirmed` handling, which v12 lacks), so proving or publishing from v12 tests or ships the wrong code | the followers refusal is only real on the live version; a proof run against the v12 file, or a publish from it, would pass while the tenant differs and would drop the signing cancel the app already sends `confirmed` for | code.1, findings.6 | be:docs/automations/legal-intake-signing.md "v17 also dropped `followers`" · fe:data/intakeActions.ts "confirmed: input.confirmed" · findings:findings.md "The saved exports of the Legal Intake runs still read member rows" | proof: the followers refusal is run against the Update Field version live on the tenant, and the cancel with an envelope out still asks for confirmed there; out of slice: slice.legal-activity-update-field-export-matches-tenant | kept |
| hp.list-requests-following-frozen | `Legal Intake \| List Requests` v0 still has a `following` view that filters on `properties_followers`, and the Intake list count rule still names the followers field; after this change nothing writes followers, so any server Following read or count built on it is frozen at pre-LB-90 values while the app's list reads the deal team | this change removes the last writer of the column that view reads; the reader stays live and linked, and the change note does not point it at the deal team or retire it | code.2, findings.3, book.3 | be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json "case 'following':  filters << [property: 'properties_followers'" · fe:data/intakeRecords.ts "property: 'properties.dealTeam.userId'" · legal-request.r.the-intake-list-counts-what-the-server-counts | out of slice: slice.legal-request-list-requests-following-view; proof: for a person on the deal team of a request made after LB-337, the Intake list's Following count equals the rows of its Following list | kept |
| hp.deal-team-who-may | Change Deal Team is now the one writer of the people on a request and checks nothing about who calls it, though the PM answered legal and the assignee only | with the followers case gone, every way of putting a person on a request runs through this one action, so its missing gate is the whole gate; the answer is settled in the book but not built | book.1 | q.legal-activity-change-deal-team-who-may | out of slice: slice.legal-activity-change-deal-team-who-may | kept |
| hp.deal-team-same-time | two people changing one deal team at once can each write back a list that drops the other's change, and the deal team has no stale-write refusal like the followers list had | this change retires the only people list with a stale-write refusal (dec.2026-10-29.a-stale-write-is-refused) and leaves the one without it; the same-time answer went to the developers and is not built | book.2 | q.legal-activity-change-deal-team-same-time | out of slice: slice.legal-activity-change-deal-team-same-time | kept |
| hp.deal-team-needs-user-view | Change Deal Team is refused by the platform for a caller without VIEW on platform users, and after this change it is the only route to put somebody on a request | the followers case did not read the user, so a direct caller had a path that worked; that path is gone, though the app's screens have used Change Deal Team since LB-92 | findings.4 | findings:findings.md "Add a stakeholder fails for a user without VIEW" | out of slice: slice.legal-activity-change-deal-team-user-view | kept |
| hp.field-count-stale-on-screens | the screens page still says the wrapper the screens call declares eleven fields, while the action page says nineteen declared and twenty taken | a count that swaps followers for contact looks unchanged, so a stale count or quoted list passes unnoticed; the change note fixes five rows but not the screens page | book.5 | legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other · fe:data/intakeActions.ts "export type LegalField =" | proof: every place the book states how many fields Update Field or the wrapper the screens call takes agrees with v12, including the screens page for part-4-requests | kept |
| hp.dead-follower-check | the changed-while-open case and the stale-write rule still name a followers check, and v12 keeps that check as dead code after the plan step's unknown-field refusal | the book keeps promising a guard on a field the run now refuses, and the change note leaves those rows out | book.6 | legal-activity.legal-intake-update-field.k.changed-while-open · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "followers changed under you while this change ran" | proof: a followers call that also sends the list it saw is refused as a field that cannot be changed here, never as a stale write, and stores nothing | kept |
| hp.second-app-type | two app types name the fields Update Field takes, so app code could still send followers typed | dropped: the wrapper's type is now the app type itself (fe:data/intakeActions.ts "export type LegalField = LegalUpdateFieldName"), so one declaration remains and it no longer names followers; the code finder checked no caller sends followers | findings.2 | fe:data/intakeActions.ts "export type LegalField = LegalUpdateFieldName" | dropped: LegalField is LegalUpdateFieldName, one type, and it has no followers | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.old-follower-values-kept |
| Scale and read limits | does not apply: Update Field v12 and Change Deal Team read one row each, and the scale finder found no read limit that decides anything about followers or the deal team |
| Abuse | hp.deal-team-who-may (a direct caller of Change Deal Team, now the only writer of the people, faces no role check) |
| Who may do it | hp.deal-team-who-may, hp.deal-team-needs-user-view |
| How it reaches people | does not apply: refusing followers sends nothing to anyone, and nothing in the app sends to followers |
| Links to other things | hp.list-requests-following-frozen, hp.field-count-stale-on-screens |
| History that must survive a delete | hp.old-follower-values-kept (old keys can be erased only by deleting the whole request); the old changed-who-follows-this activity lines stay, settled by q.obj-lb-request-history-personal |
| People part way through | does not apply: no reminder, run or queue waits on the followers list; a caller mid-way that sends followers is simply refused, as any unknown field |
| Different behaviour per kind | hp.dead-follower-check (the followers field now takes the unknown-field path, not its own case) |
| Two things at the same time | hp.deal-team-same-time |
| A trigger or timer that runs twice | does not apply: no trigger listens to a followers change, and a refused call writes no history line that could fire again |
| Old data and the move to the new rule | hp.old-follower-values-kept, hp.deployed-version-is-not-v12 |
