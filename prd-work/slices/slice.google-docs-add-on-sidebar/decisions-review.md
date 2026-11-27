---
slice: slice.google-docs-add-on-sidebar
kind: decision-review
round: 2
reviewer: decision-reviewer-fresh-s3-round-2
judged: 43048ba5cd41ede8fd9597b138eb7b87aa965ed7bafa84fa2c1cc2cb6b3b51ee
skill_version: git:37cdd11a5 files:882d9a07
---

# Decision review, round 2: slice.google-docs-add-on-sidebar

| measure | count |
|---|---|
| outcomes checked | 8 |
| reference quotes opened | 5 |
| two-way doors re-tested | 2 |
| pre-mortems written | 8 |

Outcomes: 2 two-way decisions and 6 one-way questions in questions.md (the 5 of round 1 plus the new q.google-docs-add-on-erase-a-run-how-soon-after-removal, batch 2, `status: open`). The two pm:answers.md quotes of the decisions were opened and are in answers.md word for word.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call | no: the place list is a constant in the page, nothing is saved | no: a card lives only in the sidebar's memory for one run | no: nothing is erased; a refused clause leaves the Doc unchanged | no: it only narrows the Apply choices; the one real call is in a test Doc | no: nothing is charged | no: the same clause words are read and nothing new is kept | no: who may apply is unchanged |
| dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day | no: no new field; the 90 days count from the run row's last write | no: a run puts nobody in a wait | no: what is erased was the person's decision in dec.2026-11-26; the 90-day rate only sets the sweep | no: the sweep writes only inside the app | no: nothing is charged | yes: its title, question and chosen still say "a removed reader's runs go on its next run, so within a day", and its proof checks Lee's removed run is gone, so it still sets how long a removed person's clause words outlive the account (GDPR Art. 17) | no: no right or role changes |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day | wrong-door | Round 2 re-check: only half fixed. rule_text no longer changes google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed, and q.google-docs-add-on-erase-a-run-how-soon-after-removal (one-way, open, batch 2) now asks it. But the decision still decides it: title and chosen "once a day, and a removed reader's runs go on its next run, so within a day"; question "does a removed reader's run go at once or on the timer's next run?"; section 10 "Lee's run and its review clause rows are gone"; law or privacy door test still `no`. It still `answers: [q.google-docs-add-on-erase-a-run-how-often]`, and prd/part-7-contracts/google-docs-add-on/erase-a-run.md holds the removal rule "as soon as q.google-docs-add-on-erase-a-run-how-often settles", so the agreed two-way decision settles the one-way removal timing and contradicts the open question. The decision's question, options, chosen, title, section 1/5/9/10 must drop the removed-reader half, and the removal rule must name the new question | yes | open |
| rv1.02 | dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call | weak-proof | Round 2 re-check: section 10's Given now names "one in a merged table cell" and "one across two tabs", the real call writes into "a plain cell, a merged cell, a header and a footer", and the Then refuses both the two-cell and two-tab clauses with the Doc unchanged. Matches section 9's guard | yes | fixed |
| rv1.03 | dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call | unclear | rule_text still "as one real Google call on a table cell, a header and a footer shows": the place list rests on a call no row records yet; its result should land in the rule or a case row once made | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call failed. The likely reason: the real call was run on one kind of cell and a merged cell or a clause across tabs still reached Google and errored. Guarded? yes: section 10 now names a plain cell, a merged cell, a header, a footer, two cells and two tabs (rv1.02 fixed).
- It is 3 months later and dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day failed. The likely reason: the build read the agreed "within a day" as settled and shipped it, while the person later answered "at the removal itself" on q.google-docs-add-on-erase-a-run-how-soon-after-removal, and removed people's clause words stayed a day too long. Guarded? no (rv1.01).
- It is 3 months later and q.google-docs-add-on-erase-a-run-how-soon-after-removal failed. The likely reason: the removal rule still points at the answered how-often question, so the book showed the rule as settled and nobody waited for this answer. Guarded? no (rv1.01).
- It is 3 months later and q.google-docs-add-on-google-writes-role-check failed. The likely reason: it sat open and the build shipped a default. Guarded? yes: open one-way door with the person, blocks ready.
- It is 3 months later and q.google-docs-add-on-apply-suggestion-a-write-half-done failed. The likely reason: a half-written Doc with no rule. Guarded? yes: open with the person, blocks ready.
- It is 3 months later and q.google-docs-add-on-erase-a-run-runs-stored-as-word failed. The likely reason: old word-source runs never erased. Guarded? yes: open one-way door with the person.
- It is 3 months later and q.google-docs-add-on-ask-clavia-erase-a-chat failed. The likely reason: Ask chats kept for good under GDPR Art. 17. Guarded? yes: open with the person.
- It is 3 months later and q.google-docs-add-on-install-for-customers failed. The likely reason: an install path chosen without the PM. Guarded? yes: open one-way door with the person.

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv1.01 | Round 2 re-check: only half fixed. rule_text no longer changes google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed, and q.google-docs-add-on-erase-a-run-how-soon-after-removal (one-way, open, batch 2) now asks it. But the decision still decides it: title and chosen "once a day, and a removed reader's runs go on its next run, so within a day"; question "does a removed reader's run go at once or on the timer's next run?"; section 10 "Lee's run and its review clause rows are gone"; law or privacy door test still `no`. It still `answers: [q.google-docs-add-on-erase-a-run-how-often]`, and prd/part-7-contracts/google-docs-add-on/erase-a-run.md holds the removal rule "as soon as q.google-docs-add-on-erase-a-run-how-often settles", so the agreed two-way decision settles the one-way removal timing and contradicts the open question. The decision's question, options, chosen, title, section 1/5/9/10 must drop the removed-reader half, and the removal rule must name the new question | after round 2 the agreed two-way decision still picks 'a removed reader's runs go on its next run, so within a day' and still answers q.google-docs-add-on-erase-a-run-how-often, which the removal rule waits on; the removal timing is a privacy and delete one-way door, now asked in q.google-docs-add-on-erase-a-run-how-soon-after-removal, so the person must say whether the decision drops its removed-reader half |
