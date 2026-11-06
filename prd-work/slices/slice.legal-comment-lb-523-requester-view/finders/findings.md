---
finder: findings
slice: slice.legal-comment-lb-523-requester-view
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The assigned half of LB-523 needs three server changes, not a screen change: List Comments (gated) filters on mentions only, Change Comment's reply refuses a non-mentioned non-author, and the gated read admits only legal, submitter and deal team; the app change alone (mayReply) would draw a Reply the server refuses | the change ships the screen and leaves the assignee unknown; any later "yes" must move all three together | findings:findings.md "A Non-Legal person a doc comment is assigned to, or tagged in while off the deal team, cannot reply to it" |
| findings.2 | A person tagged in a doc comment while off the deal team gets "Request not found" and sees nothing, so they never reach the Messages list at all, while a note's tag is held to the deal team first | one of the reported "cannot respond" cases is a door before the list, and stays open after this change | findings:findings.md "a person legal tags in a doc comment while off the deal team gets" |
| findings.3 | The banner was seen naming the submitter and offering Exit requester view to a deal-team member; fixing the name alone leaves the lawyer's exit on the same banner for a non-lawyer if its own test is wrong | the change edits that banner; the finding saw both faults together | findings:findings.md "A deal-team member on the requester view sees" |
| findings.4 | The view said No messages yet before its reads answered; with comments and lines in one list, either read still running must not draw No messages yet over the other half | the empty state is now one box for two reads | findings:findings.md "The requester view says No messages yet and Nothing shared yet before" |
| findings.5 | The line half of Messages was found to keep only portal-marked rows and never to receive internal notes, so a tag in an internal note shows nothing; the one Messages list would show a doc-comment tag but drop a note tag, against "a tag grants sight" | the one list promises notes and doc comments that mention the person in the same place | findings:findings.md "The requester view's Messages list is drawn from portal-marked rows alone" · findings:findings.md "An internal note is excluded in the READ for this view" |
| findings.6 | A tagged deal-team member or stakeholder who is not the submitter was refused by Add Note, so a Reply under a line in Messages can be drawn and refused | part of the reported "tagged person cannot respond" is the line half, not the comment half | findings:findings.md "The shipped Add Note gate never tests the deal team" · findings:findings.md "No reply path exists for a tagged activity message" |
| findings.7 | Old legal_activity rows hold mentions as JSON text (at least 24 of the first 1000 of 1472), so a test of "this line names me" on an old row may miss, and a tagged person loses old notes from Messages | the line half of the merged list is chosen by who a line names | findings:findings.md "at least 24 of the first 1000 of 1472 rows with mentions stored as text" |
