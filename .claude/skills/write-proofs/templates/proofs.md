---
id: proofs.<slice slug>
kind: proofs
slice: slice.<thing>-<slug>
change: chg.<yyyy-mm-dd>.<slug>
written_by: <proof writer agent name; never a builder of this slice>
reviewed_by: <fresh proof reviewer agent name, one per review round: 'a, b'; may stay as it is until round 1>
status: draft   # lock.py sets status: locked when every proof in section 1 is locked
---
<!-- TEMPLATE for <work>/slices/<slice-id>/proofs.md. The proof writer writes sections 1, 4 and 5.
     lock.py writes sections 2, 3 and 6, and sets status: locked. prove (S8) reads sections 1 to 3. Nobody edits a locked row.
     Section 6 holds review findings the writer could not close after the last review round
     (lock.py --open-finding "<id>: <what>"). review-pack shows them to the person in its section 1.

     Section 1, one row per proof. The first 7 columns are the shape LINE.md gives S4, and prove's lock hash covers them:
     rule: one rule id: from the book, or one chg.md adds. For a ripple or part-way row, the rule that row names.
     kind: new (the rule is added or changed by chg.md) or ripple (an old rule the change could break).
     oracle: stored, screen, api, run (joined with ", "). Exactly the kinds of parts in "expected".
     setup: the records and people, by name, made the way a user makes them. Parts joined with "; ".
       Write rows straight to the store only for old data, and say so.
     action: the actor id, a name, and what they do, where.
     expected: parts that start with screen:, stored:, api: or run:, joined with "; ", then one "fail if:" part.
       At least one screen: or stored: part. Exact names, numbers and words. Never "correctly", "works", "handled".
       "fail if:" is the wrong result a bad build gives.
     The other columns are checked by check.py and are not in the hash:
     rows: the cases.md rows, chg.md rules and hp. ids this proof also proves, or none.
     decisions: every dec. id that settles a row it proves, or none.
     covers: rule, refusal, ripple, part-way, history, hidden-link, screen-text, other-case, hard-part, read-back.
       part-way: "states" lists every state the setup puts a person in.
       history: an expected screen: part says what the old row shows after the delete.
       hidden-link: "json path" is the link's "stored at" path, for example filter.rules[].labelId.
     actor: an actor id from the book. The action names it.
     fails today: yes (today's code fails it), no (it guards behaviour that stays), unknown.
     book: yes (every row is in the book), after-write-back (a row is new; write-back adds it), no (waiting only).
       Rows that live only in cases.md (`<action>.k.<case>`, `<action>~<history id>`) or chg.md are not in the book yet:
       use after-write-back. check.py P15 says so before the lock too.

     Section 2: lock.py adds one row per proof with the hash from prove's lock.py. Never by hand.
     Section 3: lock.py adds a row when write-back changes a locked proof. decided by: "person: <name>" or a dec. id.
     Section 4: every cases.md row answered "n/a: <reason>", with that reason.
     Section 5: proofs whose question is still open (a one-way door). Same columns, plus "waits on". book: no.
       When the person answers, write the expected and move the row to section 1; then lock it.
     A section with no rows has one line "None: <reason>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Proofs: slice.<thing>-<slug>

<Two sentences: the change, and the people and records the proofs seed.>

## 1. Proofs
<!-- EXAMPLE ROW below. -->
| id | rule | kind | oracle | setup | action | expected | rows | decisions | covers | states | json path | actor | fails today | book |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| proof.archive-cancels-waiting-reminder | project.archive.r.stop-reminders | new | stored, screen | project P1 holds task T1, owned by Ana, due tomorrow at 09:00, waiting for its reminder; P1 holds task T2, owned by Bo, done yesterday, reminder sent | actor.member Mia opens P1, presses Archive and confirms | stored: the reminder row of T1 has state cancelled, and T2 still has exactly 1 reminder row, state sent; screen: T1 shows "Reminder cancelled" under Reminders; fail if: T1's reminder row is still waiting, an email for T1 reaches Ana, or T2 has 0 or 2 reminder rows | project.archive~task.s.reminder-due | dec.2026-01-15.reminder-once | part-way, rule | task.s.reminder-due | none | actor.member | yes | yes |

## 2. Lock
None: not locked yet.

## 3. Changed after lock
None: no proof changed after the lock.

## 4. Rows with no proof
<!-- EXAMPLE ROW below. -->
| id | reason |
|---|---|
| project.archive.k.copy | n/a: projects cannot be copied |

## 5. Waiting proofs
None: no proof waits on an open question.

## 6. Open findings
<!-- lock.py writes this. finding | what | why left open. With none: the None line. -->
None: no open review findings.
