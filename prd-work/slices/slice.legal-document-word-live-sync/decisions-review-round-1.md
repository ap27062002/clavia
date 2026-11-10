---
slice: slice.legal-document-word-live-sync
kind: decision-review
round: 1
reviewer: decision-reviewer-lb535
judged: 7901304c4e5110733835b0421f573a66ef83b23a2506526b4b0feba9b79364a4
status: done
---

# Decision review, round 1: slice.legal-document-word-live-sync

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 6 |
| two-way doors re-tested | 1 |
| pre-mortems written | 4 |

## Blind door tests
The slice has no decision page of its own (blind-doors/ is empty: no two-way decision of this slice). The one row below re-tests the book decision the slice uses, dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open, written from its question and the book rules, before reading the maker's tests of the three questions.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open | no: no stored shape changes | yes: people with Word already open get a different timing and writes into their open document (the card's own q.legal-document-word-sessions-open-when-the-pane-ships) | no: nothing is removed | yes: the pane writes the page's changes and comments into a file other people open, outside the app (the card's own q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name marks this yes) | no: nothing is charged | yes: tracked changes and comments in a contract credited to the Word user, a record of who proposed what | no: the same people may edit and comment |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open | wrong-door | The card says "door: two-way" and "It is timing: no stored shape, message or permission changes, and closing the pane goes back to the old timing". Three of its tests are yes: sends (the pane writes into the Word file others open; the same slice's q1 door_tests say "sends to real people: yes"), law or privacy (q1: "law or privacy: yes"), people part way (q2: "people part way: yes"). Its own may_change_if names q1, so the choice cannot be undone by closing the pane: what the pane wrote stays in the Word file ("What was already written into Word files stays there under the Word user's name", q1 section 7). "Closing the pane goes back" is also not true of the page: prd/part-4-requests/legal-document/edit-in-place.md r.the-page-asks-for-a-sync-while-word-is-open says the page asks "every 2 seconds ... in place of the usual 5 seconds" for any document open in Word, with the pane closed too (hp.page-asks-without-pane). The door is one-way: it must become a question, or be split so that only the page-side timing is two-way. | yes | open |
| rv1.02 | q.legal-document-what-a-pane-merge-records-as-its-editor | missed-reference-page | The question says "reference: silent: what history a merge from Word writes when no person saved on the page" and reads only pm:request-2026-11-10-... and pm:request-2026-11-03-edit-in-place.md; section 4 says "the slice did not read whose lastEdited it sets". prd/part-4-requests/legal-document/reclaim-as-version.md:41 says the Word sync "credits the person who opened the file as the last editor and adds one Activity line \"edited <title> in Word\"", and Sync Now calls the automation Legal Document, Add (be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json "Add under the same lease"), which carries a 10-minute limit (be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "10 minutes"). So the book and code already say who is credited (the person who opened the file in Clavia, not necessarily the Word user "Roger") and the line text ("in Word", not "in place"). The options, the recommended pick, the default ("no last editor change and no Activity line"), the section 5 line and the proof's "edited Northwind NDA in place" all need to be re-made from that page. | yes | open |
| rv1.03 | q.legal-document-word-sessions-open-when-the-pane-ships | part-way-missed | Section 6 says "Option 1: faster timing for them, nothing lost". Not covered: Roger's Word has the old minute-late file; on his first pane round the page's changes saved over the last minute or more (the page's own sync reads a file "up to a minute older", hp.two-sources-of-word-text) are written into his open document in one burst, as tracked changes under his name, with no warning. Given Ana saved 5 clauses a minute before Roger opens the pane, When the pane opens, Then 5 changes land at once in Roger's document under his name; step 6 and step 10 do not name this state. | yes | open |
| rv1.04 | q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | weak-proof | Step 10 says "Then within seconds Word shows the change as a tracked change and the reply as \"Ana Ortiz: Fees are out.\"". "Within seconds" is not the 10-second bound the PM asked for (pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md line 17), and the Then never reads back the author Word shows on the tracked change, which is the thing asked ("shows in Word as Roger's"). A build that wrote the change under another name or after 40 seconds would still pass. | yes | open |
| rv1.05 | q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | missing-option | The options are keep the wrong name, write untracked, or do not carry. Left out: carry the page's change as a tracked change and also write a Clavia comment on that spot naming the true author, so Word shows who proposed it without relying on the revision's author. Option 2 (untracked) is also offered as "no wrong name is shown", but an untracked edit in a contract shows no name at all and no mark to review; section 8 does not say so. The choice between these is the PM's, so it should have all of them. | yes | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open failed. The likely reason: the PM did not accept the Word user's name, and the page-side 2 s asks plus words already written into shared Word files could not be taken back by "closing the pane". Guarded: no (rv1.01).
- It is 3 months later and q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name failed. The likely reason: a counterparty reads a tracked change under Roger's name that Ana proposed, in a negotiated contract. Guarded: partly, the question goes to the PM and asks it, but options and proof are thin (rv1.04, rv1.05).
- It is 3 months later and q.legal-document-word-sessions-open-when-the-pane-ships failed. The likely reason: people with Word open at release opened the pane and a minute of page changes landed at once under their name. Guarded: no (rv1.03).
- It is 3 months later and q.legal-document-what-a-pane-merge-records-as-its-editor failed. The likely reason: the Activity shows "edited ... in Word" under the opener while the new rule credits the Word user, or the default of no history hides who changed a legal document. Guarded: no (rv1.02).
