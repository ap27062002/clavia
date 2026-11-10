---
slice: slice.legal-document-word-live-sync
kind: decision-review
round: 2
reviewer: decision-reviewer-lb535-r2
judged: 0ef08061d498ed4aba90be1b9100142cf82954f5c072e8d5096cb2ffce84a111
status: done
skill_version: git:none files:e3b0c442
---

# Decision review, round 2: slice.legal-document-word-live-sync

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 6 |
| two-way doors re-tested | 1 |
| pre-mortems written | 4 |

## Blind door tests
The slice has no decision page of its own (blind-doors/ is empty). The one row re-tests the book decision the slice uses, dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open, from its question and the book rules, before reading the maker's tests of the three questions.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open | no: no stored shape changes | yes: people with Word already open get a different timing and writes into their open document | no: nothing is removed | yes: the pane writes the page's changes and comments into a file other people open, outside the app | no: nothing is charged | yes: tracked changes and comments in a contract credited to the Word user, a record of who proposed what | no: the same people may edit and comment |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open | wrong-door | Not changed (the decision is the PM's, decided_by Apoorva Ankit). The card still says "door: two-way" and "It is timing: no stored shape, message or permission changes, and closing the pane goes back to the old timing", while its own may_change_if names q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name and the questions mark sends, law and privacy and people part way as yes. What the pane wrote into Word files stays there under the Word user's name, and the page asks every 2 seconds for any document open in Word, pane closed too. The door tests of the decision are still three yes. It is handed to the person. | yes | open |
| rv1.02 | q.legal-document-what-a-pane-merge-records-as-its-editor | missed-reference-page | Fixed. The question now reads pm:request-2026-11-05-concurrent-editing.md and is built on prd/part-4-requests/legal-document/reclaim-as-version.md:41 "credits the person who opened the file as the last editor and adds one Activity line \"edited <title> in Word\"". The 10-minute limit is in be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "one line per person per document per 10 minutes". Options, recommendation, default, step 5 and the proof ("exactly one \"edited Northwind NDA in Word\" line by Roger") all match, and option 3 keeps crediting the Word user as the alternative. | yes | fixed |
| rv1.03 | q.legal-document-word-sessions-open-when-the-pane-ships | part-way-missed | Fixed. Step 6 now says "On the first pane round, every page change saved since their session opened lands at once in the open document, as tracked changes under the Word user's name ... which may be many at once after a long session", and the proof gives "Ana changed 3 clauses on the page since he opened it" and "Word shows Ana's 3 changes as tracked changes within 10 seconds of the pane opening". | yes | fixed |
| rv1.04 | q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | weak-proof | Fixed. Step 10 now says "within 10 seconds ... a tracked change whose author (read back from Word's track-changes list) is Roger", so a build with another name or a 40 second delay fails. | yes | fixed |
| rv1.05 | q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | missing-option | Fixed. A fourth option is in the options line and step 5 ("tracked under the Word user, and also add a Word comment on each naming the true author"), and step 8 now says option 2 "shows no name and no review mark at all". | yes | fixed |

## Pre-mortems
- It is 3 months later and dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open failed. The likely reason: the PM did not accept the Word user's name, and the page-side 2 s asks plus words already written into shared Word files could not be taken back by closing the pane. Guarded: no (rv1.01, open).
- It is 3 months later and q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name failed. The likely reason: a counterparty reads a tracked change under Roger's name that Ana proposed. Guarded: yes, the question goes to the PM with all four options, the law note and a proof that reads back the author.
- It is 3 months later and q.legal-document-word-sessions-open-when-the-pane-ships failed. The likely reason: people with Word open at release opened the pane and their pending page changes landed at once under their name. Guarded: yes, step 6 and the proof name the burst.
- It is 3 months later and q.legal-document-what-a-pane-merge-records-as-its-editor failed. The likely reason: Activity names the opener while the Word user typed. Guarded: yes, the book's crediting is stated, the Word-user option is offered, and the proof checks the credited name and the single line.

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv1.01 | Not changed (the decision is the PM's, decided_by Apoorva Ankit). The card still says "door: two-way" and "It is timing: no stored shape, message or permission changes, and closing the pane goes back to the old timing", while its own may_change_if names q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name and the questions mark sends, law and privacy and people part way as yes. What the pane wrote into Word files stays there under the Word user's name, and the page asks every 2 seconds for any document open in Word, pane closed too. The door tests of the decision are still three yes. It is handed to the person. | the decision is the PM's (decided_by Apoorva Ankit); an agent may not change its door; its one-way parts are asked in questions.md (authorship, sessions open at release, what a pane merge records) |
