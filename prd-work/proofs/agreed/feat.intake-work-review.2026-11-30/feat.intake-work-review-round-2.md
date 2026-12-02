---
id: proof-review.intake-work.round-2
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-work-r2
round: 2
status: done
---

# Proof review: feat.intake-work, round 2

Scope: every row whose proves names a rule or target of feat.intake-work (feature_proofs.py rows_of_feature): 115 rows, 83 draft and 32 agreed. Book read at commit 1083aabf8. `feature_proofs.py check` is at 0 for P20 to P30.

Round 1 (prd-work/proofs/feat.intake-work-review-round-1.md): all 44 blocking findings, pr1.01 to pr1.44, are fixed in the rows they named. pr1.36 was fixed by a book change (rename-document out of started_from) and two new rows; pr1.05 and pr1.44 by three new rows. Four rows fixed for round 1 (pr1.06, pr1.20, pr1.21, pr1.22) now carry a new fault of their own, listed below. Of the 17 not-blocking findings, pr1.52 to pr1.56 are fixed; the rest are carried below as not blocking.

Two new brother groups were found this round:
- A reader the reach rules shut out (legal-request.r.who-may-read-a-request, legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away) is still made to open the request, press its controls or upload to it. A right build shows them Request not found, so the row fails before it reaches what it proves. 11 rows.
- A setup writes a comment with Add comment or Comment on a selection, but legal-comment.r.phase-1-comments-are-read-only (decided) offers no write on a comment in Phase 1. The other rows of this feature write such a thread straight to the store as old data. 6 rows.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 115 |
| proofs with a wrong build tried | 115 |
| rules and journey steps checked against their row | 121 |
| findings, blocking | 18 |
| findings, not blocking | 13 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-64-character-version-name-typed-fast-reads-back-whole | the rename box saves on each key and drops one, or the rename writes back only v2 and loses v1 | 64 characters typed with no pause into Rename v2 on screen.request-page.rename-version; v1 has its own name to keep; read with no reload and after a reload | no: the name is read whole twice and the list, title and line are compared | pass |
| proof.a-delete-erases-every-versions-doc | the delete erases only the newest version's doc | three versions H1 to H3 with a read of each handle; but Ana, a Legal Senior, is on no list of RQ-1750 (Priya filed it, nobody has it) and uploads, types and deletes on it | a right build shows Ana Request not found, so the row fails in its setup | fix |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | the delete is refused with a cannot-be-deleted-yet message while doc delete answers 405 | 405 today; but Ana is not on RQ-1750 and Ben posts a comment with Comment on a selection, which Phase 1 does not offer | a right build fails it in the setup, twice over | fix |
| proof.a-delete-removes-each-versions-word-file | the delete removes only the newest version's Word file | W1 and W3 plus the MSA's WM that must stay; but Ana and Ben are on no list of RQ-1750 | a right build fails it in the setup | fix |
| proof.a-deleted-document-stays-gone-and-a-missing-one-is-refused | restore brings DG back | the lawyer raised LBW1 Gone, so reads it; DG deleted from the screen, then delete and restore by hand on DG, DV and a missing id | no: each answer's words and DV's rows are read | pass |
| proof.a-deleted-requests-number-is-never-handed-out-again | the counter is max(existing)+1, so the deleted last number comes back | the newest request is the one deleted, then Next is filed | no: m must be greater than n | pass |
| proof.a-document-hidden-by-the-old-flag-refuses-a-second-delete | the old flag is ignored and DF is erased | removed true written as old data on a document the lawyer's own request holds | no | pass |
| proof.a-document-out-for-signature-or-signed-warns-before-it-is-deleted | one question for all three states | DO out, DSG signed (old data), DP plain, each read; the admin is the assignee | no: the plain one must lack both sentences | pass |
| proof.a-field-name-the-run-does-not-know-is-refused-by-name | a refused name writes anyway, or an accepted change also writes a second field | three unknown names refused, then governing law accepted with every other field compared against S1 | no: S1 is compared after the accepted call | pass |
| proof.a-kind-of-work-change-keeps-the-advice-ladder | a type change re-picks the ladder at the next move | Advice ask on rung 1 changes type, then moves to Out for signature | no: path and stage read after both steps | pass |
| proof.a-kind-that-is-not-exactly-reply-lands-as-a-held-note | the kind is compared without case, so Reply is a reply | three kinds: comment, Reply, none | no: k2 must be internal | pass |
| proof.a-lawyer-who-is-not-the-assignee-is-refused | the screen greys the controls but the run takes the lawyer's hand calls | Not Mine is filed by the admin and given to nobody; the lawyer, a Legal Senior, is on no list of it | a right build does not list Not Mine for the lawyer and shows Request not found, so the greyed cells and the who-may refusals cannot be read | fix |
| proof.a-legal-admin-assigns-and-sets-the-due-date-from-the-list | assign writes assignee but not assigneeName, or no line | new request with nobody on it; assign and due from the list | no | pass |
| proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | the run trusts a who the caller sends | a hand call names B as author | no: B appears nowhere | pass |
| proof.a-line-naming-a-user-later-taken-off-the-tenant-still-shows-their-name | the line is drawn by joining the user, so a deleted user shows as Unknown user | Gone-run is added by the assignee, named, then deleted from the tenant; the next post must not touch M0 | no: the name is read on screen and the mention in the store | pass |
| proof.a-long-thread-pages-back-to-its-oldest-line | the read walks an offset and skips lines written meanwhile, or stops after 5 pages | 241 lines or more, about 5 pages of 50 | no | pass |
| proof.a-move-on-a-status-that-moved-under-it-is-refused | T2's move is written over T1's | both tabs read Negotiation; T1 writes before T2 presses, so T2's read is before T1's write | no | pass |
| proof.a-new-versions-comment-lands-on-the-thread | the comment is dropped when a version line is written in the same run | v2 upload with a comment typed with it, on the lawyer's own request | no: exactly 2 lines | pass |
| proof.a-non-legal-readers-messages-are-what-they-are-tagged-in | no Junior and Senior split: every Non-Legal reader sees every line that tags them on any request they can open | Nick, the Junior, is tagged only on Tags, which he filed; only Omar, the Senior, is tagged on Other, which he did not file | yes: a build that gives Nick the Senior's reach is never tried | fix |
| proof.a-note-from-the-box-carries-no-document-and-no-file | the box sends the open document as ref | v1 is open when the note is sent | no | pass |
| proof.a-picked-status-replaces-the-open-test-in-unassigned-and-assigned-to-me | Unassigned keeps its open-only test and adds the tick | six requests, one per view and status pair | no | pass |
| proof.a-post-from-somebody-on-no-list-of-the-request-is-refused | only the deal team may post, so legal is refused | the admin assigns themselves, then adds the stakeholder; a Non-Legal Junior on no list holds the id | no: the outsider is refused and the deal-team member written | pass |
| proof.a-post-of-spaces-is-refused-and-a-file-alone-is-written | four spaces write a line | spaces from the box, an empty hand call, then a file alone | no | pass |
| proof.a-post-with-nobody-signed-in-is-refused-and-a-deal-team-member-posts-as-themselves | a post on an id no row has writes an orphan line | no session, a deal-team member, and IW1-run-none | no: 0 lines with that id | pass |
| proof.a-real-last-signature-through-docusign-sync-moves-it-once | the second fetch writes a second Signed line | the completion is fetched twice | no | pass |
| proof.a-rename-with-a-bad-version-an-empty-name-or-no-document-is-refused | off-by-one accepts 4 or 0 | 7, 4 and 0 on a 3-version document; empty name and title; nodoc for three ops | no | pass |
| proof.a-reply-and-a-plain-note-on-an-in-app-request-stay-in-the-app | the requester's own answer on a request with a mail thread is handed out | Quiet has no thread; Loud has one and only the requester posts on it | no: 0 Send Reply runs for Loud and nothing in its mail thread | pass |
| proof.a-reply-goes-back-into-the-outlook-thread-and-a-plain-note-does-not | the reply goes out as a new mail | a mailed request with a thread; reply, note and asker tag posted | no | pass |
| proof.a-reply-keeps-its-recipient-and-channel-and-a-note-drops-them | whatsapp checked against a list and refused | reply and note each name roger-run and whatsapp | no | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | the delete stops on the first copy it cannot erase | 405 today; but Ana and Ben are on no list of RQ-1750 and Ben posts C1 with Comment on a selection | a right build fails it in the setup | fix |
| proof.a-request-delete-takes-every-line-of-its-thread | the delete takes only the first page of 50 lines | 40 lines and more | no: 0 lines counted in the store | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | a delete with a contract goes ahead | RQ-1761 has contract K, RQ-1760 has none; comments are old data; Mia is a legal admin | no | pass |
| proof.a-rung-moves-one-step-and-the-last-rung-is-final | up-only steps, or the last rung steps down one | Rung A on 2 asks 0, 3, then 2; Rung B on 4 asks 3, then 0 | no: 2 accepted on A and 3 refused on B | pass |
| proof.a-saved-assignee-the-picker-does-not-offer-shows-by-name | a due save rewrites assigneeName from the picker | name-only assignee as old data, then a due save | no | pass |
| proof.a-side-waited-on-is-refused-unless-the-request-is-waiting | the side is taken at any status | Side A at New, Side B at Waiting, then a clear on A | no | pass |
| proof.a-stale-move-after-the-request-signed-itself-is-refused | the stale move writes over Signed | the signing run completes between the page read and the press | no | pass |
| proof.a-status-move-back-warns-before-anything-is-written | the warning shows after the write | Out for signature to New, stopped once and gone on once | no: no run between pick and stop | pass |
| proof.a-tag-outside-the-deal-team-is-refused-for-non-legal-and-offered-to-legal | a Non-Legal tag of an outsider lands | the lawyer is given it by the admin, then adds the stakeholder; Priya Spare is made for the run | no: decline, accept and the stakeholder's call are each read | pass |
| proof.a-tagged-stakeholders-reply-moves-nothing-of-the-request | a tagged reply lifts the wait | Waiting on the requester, then a tagged stakeholder replies | no | pass |
| proof.a-thread-reads-back-whole-long-after-the-request-is-signed | a nightly sweep removes old lines | dates moved 400 days back, then the next nightly run of every job, then read | no | pass |
| proof.a-title-rename-by-hand-writes-the-title-alone | the title rename also rewrites a version's name | v2 Draft-run must stay; hand call with no version | no | pass |
| proof.adding-a-stakeholder-records-one-entry-on-the-business-side | a second add writes a second entry | the admin is the assignee; added twice and a made-up id | no | pass |
| proof.any-signed-in-user-changes-a-field-and-nobody-signed-in-is-refused | the run requires the caller to be on a list | Nadia, a Non-Legal Admin on no list, changes governing law; no session; a missing id | no for that build; a build with no reach check passes too, see pr2.21 | pass |
| proof.cancel-from-the-request-page-and-find-it-under-cancelled-in-open | the cancel line is taken off on the move back | Waiting, Cancelled, then Drafting; 13 rows read at 1280 px and 390 px | no | pass |
| proof.deleting-a-request-takes-its-signed-copy-from-the-repository | the copy with no request is left | the copy holds only the envelope pair, a second copy must stay | no | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | the MSA's thread is deleted too | three threads, C1, C3, CM; but Ana and Ben are on no list of RQ-1750, and Ben posts all three with Comment, which Phase 1 does not offer | a right build fails it in the setup | fix |
| proof.done-refuses-every-move-and-open-statuses-follow-any-other | a done request is moved, or the open move is refused | Closed is an Advice ask at Answered; Open at Out for signature to New | no | pass |
| proof.draft-is-refused-as-an-unknown-status | draft is written because the record declares it | a hand call for draft on a New request | no | pass |
| proof.each-level-widens-who-reads-a-request | a Legal Senior reads every request, or an old marker lets Dev in | four requesters at each level, no reporting line, old markers on Nadia, Sara and Dev | no | pass |
| proof.eight-cases-at-a-documents-delete | Nadia passes by the old Legal role, or an empty legalAccess falls back | eight people; but Jay, a Legal Junior, is on no list of Docs (Nick filed it, Sara has it, Omar and Shay are its deal team) and is made to open it and press Delete on DJ | a right build shows Jay Request not found and the row fails | fix |
| proof.eight-cases-at-a-requests-delete | a Senior on the request sees Delete | Keep, Go and Mine; Sara adds a comment with Add comment, which Phase 1 does not offer | a right build fails it in the setup | fix |
| proof.eight-cases-at-the-four-gates-that-read-the-legal-side | one of the four gates still reads the old Legal role | eight people; but Jay is on no list of Four and is made to open it, press Open in Word on D4 and get its Word file | a right build shows Jay Request not found and the row fails | fix |
| proof.eight-cases-at-the-request-view-and-the-assignee | a lawyer gets an assignee picker | Gate is unassigned after Sara takes herself off; then Sara and Jay are on no list of Gate yet are expected to get its legal view with greyed controls | a right build shows both Request not found, so the expected legal view never draws | fix |
| proof.finishing-an-advice-ask-masks-none-of-its-words | the finish masks the ask | Advice ask finished with Answered | no | pass |
| proof.finishing-with-unsigned-documents-is-refused-until-forced | refused only when none is signed | 1 of 2 signed; b never sent, so the request stays at Negotiation as proof.one-signed-and-one-never-sent-stays-at-negotiation holds | no | pass |
| proof.intake-a-copied-link-carries-the-sort | Clear filters drops the sort | Waiting ticked, sort A to Z, Clear filters pressed; but Ana, a lawyer who is not the assignee, moves Cedar and Apple to Waiting | a right build refuses her moves, so no row is Waiting and the first expected fails | fix |
| proof.intake-back-keeps-view-filters-search-and-sort | the back link drops the search or the sort | three of Ana's own requests, New ticked, due turned round | no | pass |
| proof.intake-list-shows-its-loading-words-and-a-link-opens-at-the-top | a blank table while loading, or a link opens scrolled | the three reads are held; 30 rows scrolled past 25; page=3; but Ana, not the assignee, moves LBL 01 to 05 to Waiting | a right build refuses her moves, so the Waiting tick and the Clear filters part fail | fix |
| proof.lb1291-a-deal-team-member-reads-legals-reply | Raj is shown the internal note | Sara is given it by Lena and sends with Message Omar | no | pass |
| proof.lb1326-only-the-assignee-or-a-legal-requester-removes | any raiser removes, or anybody adds | Omar raised it and tries; Sara tries on Omar; Nadia and Jay each add | no | pass |
| proof.lb995-a-contract-fields-change-writes-a-line-only-for-a-name-that-changed | one combined line, or a line for an unchanged name | F1 same, F2 changed in the second call | no | pass |
| proof.lb995-a-known-user-joins-the-deal-team-once | a side taken from the person's own roles | Lena is the assignee; Sara on the Legal side is picked; Nick with a caller title | no | pass |
| proof.lb995-a-request-goes-to-a-user-to-nobody-and-to-a-name | delegatedTo not cleared | clavia on Given and clavia_first_pass on First | no | pass |
| proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | removing the assignee leaves assigneeName | Sara takes herself off; Jay raised it; but after that Sara, a Legal Senior on no list, reopens it and presses its assignee button | a right build shows Sara Request not found, so her header, tabs and assignee button cannot be read | fix |
| proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side | the picker offers a Non-Legal Admin with the old Legal role | Nadia with old markers, Dina with roles given directly | no | pass |
| proof.lb995-the-stakeholder-picker-with-nobody-left-and-an-entry-kept-with-no-id | an empty picker with no words | user reads held 3 s, then only Omar answered | no | pass |
| proof.lbs-a-bounced-signer-is-named-to-the-assignee-with-change-signer | Change signer re-sends to every signer | Jay is a second signer whose inbox is read | no | pass |
| proof.lbs-a-crafted-read-is-told-nothing | the read trusts a caller named in the body | Nick on no part, R against R0 | no | pass |
| proof.lbs-a-deal-team-member-takes-part-and-never-owns-the-request | a deal-team member may take the assignment | Shay added by the assignee, then a hand call | no | pass |
| proof.lbs-a-decline-unlocks-and-sends-the-request-back-to-negotiation | the decline leaves the lock | a v2 upload after the decline | no | pass |
| proof.lbs-a-finished-request-offers-no-way-back-on-the-intake-list | Reopen kept on the row menu | Signed, then menu, status cell and two hand calls | no | pass |
| proof.lbs-a-send-with-no-docusign-connection-is-refused-by-the-workflow | the dialog reads the connection first | the connection made inactive, network recorded | no | pass |
| proof.lbs-a-sent-envelope-moves-the-request-and-blocks-delete-and-a-new-version | the pill hides comparisons | v3 is a kept comparison | no | pass |
| proof.lbs-a-slack-ask-is-answered-in-its-thread-within-a-minute | the acknowledgement posts at the channel top level | 10 asks, 10 of 10 within 60 s | no | pass |
| proof.lbs-a-stored-key-must-point-at-a-row-and-may-be-empty | Update Field takes a made-up assignee key | six bad keys on create, one on update | no | pass |
| proof.lbs-a-tag-of-the-requester-answers-back-into-its-own-thread | the handle is checked and cleared when the message is gone | the Slack message is deleted after the reply | no | pass |
| proof.lbs-adding-a-stakeholder-is-the-follow | the assignee is listed in Following when on the deal team | Sara adds herself to the deal team before reading Following | no | pass |
| proof.lbs-an-envelope-edited-inside-docusign-is-voided | a signature on the edited envelope counts | the recipient is renamed in DocuSign, then signs | no | pass |
| proof.lbs-cancelling-with-an-envelope-out-asks-then-voids-with-request-cancelled | only the first envelope is voided | two live envelopes | no | pass |
| proof.lbs-each-signature-reaches-the-assignee-and-the-requester-and-the-signed-copy-stays-locked | the chip says signed before DocuSign | two signers, read after each | no | pass |
| proof.lbs-every-envelope-goes-from-the-one-company-account | a per-person account | two sends compared to K0 | no | pass |
| proof.lbs-every-value-on-a-finished-request-stays-unmasked | deleting a user blanks their name on the row | Owen-run and Shay-run made for the run and deleted | no | pass |
| proof.lbs-only-the-assignee-and-a-legal-admin-send-and-manage | an admin gets Remind alone | Lena reads Change signer, Void and Edit and the header | no | pass |
| proof.lbs-open-comments-warn-and-the-send-goes-on | the send is blocked by an open comment | one open comment; but it is added with Add comment, which Phase 1 does not offer | a right build cannot make the comment, so the warning is never reached | fix |
| proof.lbs-the-first-summary-read-shows-the-working-card-and-tries-again | Try again restarts from the first step | first call held 9 s then 500 | no | pass |
| proof.lbs-the-linked-requests-list-stays-empty | a chat-built request writes an entry | one form, one chat | no | pass |
| proof.lbs-the-request-page-waits-for-the-request-then-fills-in-pieces | the comments button counts every thread | two comments, one resolved; but both are added and one resolved with Add comment, which Phase 1 does not offer | a right build cannot make them | fix |
| proof.lbs-the-requester-view-waits-for-the-request-and-the-session | the page draws before the session | the session read held 2 s | no | pass |
| proof.lbs-the-send-hands-two-documents-to-docusign-as-one-draft | two envelopes for two documents | two documents in one dialog | no | pass |
| proof.lbs-void-and-edit-needs-a-reason-the-signers-are-sent | a hand void with no reason runs | empty reason from the dialog and by hand | no | pass |
| proof.lbs-who-reads-a-request-by-their-part-on-it | a lawyer on no part reads it | Raj on no part; Jay raised B and is on A's deal team | no | pass |
| proof.leaving-waiting-writes-the-move-and-then-the-side-let-go | one line only | Waiting on the requester to Negotiation | no | pass |
| proof.legal-posts-notes-that-reach-only-the-people-they-name | a reply under a note goes to everybody the note names | Jay's note names Nick and Omar; Nick replies | no: Omar must not see it | pass |
| proof.messaging-the-requester-with-a-question-parks-it-on-them | a rungless status resets the stage | Advice ask moved to Negotiation, then the last rung by hand | no | pass |
| proof.naming-a-deal-team-member-keeps-their-name-on-the-line | the name stays only in the words | the admin is the assignee and adds the stakeholder; but the action ends with actor.lawyer, a Legal Senior on no list, opening the mention list on IW1 Name | the last step cannot be done on a right build (Request not found) | fix |
| proof.no-draft-is-listed-or-counted-even-with-status-draft-in-the-address | status=draft in the address lists D | a draft left unsent | no | pass |
| proof.one-signed-and-one-never-sent-stays-at-negotiation | one signed envelope moves the request | B never sent | no | pass |
| proof.one-test-sets-a-lines-kind-and-who-may-read-it | a reply stored internal | a note and a reply, then a query of both combinations | no | pass |
| proof.renaming-v2-rewrites-only-its-own-name | the rename writes v2 alone and loses v3 | three versions | no | pass |
| proof.taking-the-assignee-off-the-deal-team-takes-the-request-away | everybody ever removed loses the request | the lawyer has no other way in; Nadia reads by her level; the admin raised it, so may remove | no | pass |
| proof.the-assignee-moves-a-new-request-to-drafting-by-hand | the status moves before the assignee presses | header read before the pick | no | pass |
| proof.the-assignee-picker-with-no-match-says-so | an empty picker with no words | a search no user matches | no | pass |
| proof.the-deleted-flag-hides-and-restores-and-keeps-everything | the list hides the row only further down | the list is searched for IW1 Flag | no | pass |
| proof.the-first-line-of-a-thread-never-changes | a later write rewrites the first line | every field saved, then two writes | no | pass |
| proof.the-last-signature-moves-the-request-to-signed | the first completion moves it | EA then EB | no | pass |
| proof.the-main-document-and-the-obligations-change-with-no-line | a line for the main document | due, main document and obligations, counted | no | pass |
| proof.the-mention-list-with-no-match-says-so-and-never-loads-for-ever | an empty list with no words | the people read held 3 s | no | pass |
| proof.the-request-page-assigns-and-removes-the-assignee | Remove leaves the assignee stored | the admin takes it, then removes | no | pass |
| proof.the-request-page-menu-has-no-mark-as-completed | a stage call moves a done request | three hand calls after Signed | no | pass |
| proof.the-requester-answers-legals-message-and-nobody-else-may | the stakeholder gets a Reply | the stakeholder is added by the assignee and reads it | no | pass |
| proof.the-requester-sees-the-status-move-and-not-the-note-typed-with-it | the status line is kept internal | a move and a note one after the other | no | pass |
| proof.the-routing-line-is-kept-and-left-off-the-activity-tab | the routing line shows | no routing rule on; the line is read in the store | no | pass |
| proof.the-row-menu-offers-open-and-no-mark-as-completed | Mark as Completed kept | the assignee is a legal admin at Negotiation | no | pass |
| proof.twenty-notes-written-at-once-keep-twenty-lines | two runs share a key and one is lost | 20 calls started with no wait | no | pass |
| proof.two-lines-in-one-millisecond-read-the-same-way-every-time | the tie is broken by arrival | two lines with one at, as old data | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.a-non-legal-readers-messages-are-what-they-are-tagged-in | wrong-build-passes | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags gives a Junior Non-Legal only their own and a Senior everything they are tagged in; Nick, the Junior, is tagged only on his own request, so a build with no Junior and Senior split passes | on Other, Sara also adds Nick to its deal team and posts a line naming him; expected: Nick's messages column on Other does not show it, as the Senior Omar's does. If the book does not say what a Junior's own means, write the question for write-prd first | yes |
| pr2.02 | proof.eight-cases-at-the-request-view-and-the-assignee | wrong-answer | after Sara takes herself off, Gate is raised by Nick, unassigned and its deal team is Omar and Shay; Sara (Legal Senior) and Jay (Legal Junior) are on no list of it, so legal-request.r.who-may-read-a-request and r.a-removal-takes-the-request-away show them Request not found, not the legal view with greyed controls; their hand calls are refused as not found, not with the assign words | read the greyed controls on Mine (Sara, its assignee) and on a request Jay is on; for Gate, expect Sara and Jay to get Request not found and their hand calls to tell them nothing | yes |
| pr2.03 | proof.eight-cases-at-the-four-gates-that-read-the-legal-side | wrong-answer | Jay is on no list of Four (Nick raised it, Sara has it, Omar and Shay are its deal team), so a right build shows him Request not found; the expected Open in Word, Delete and the Word file for D4 cannot happen | Sara also adds Jay to Four's deal team before the gates are tried (he is then a Legal reader on its business team) | yes |
| pr2.04 | proof.eight-cases-at-a-documents-delete | wrong-answer | Jay is on no list of Docs, yet he sees Delete on DK and deletes DJ; a right build shows him Request not found | Sara adds Jay to Docs' deal team in the setup | yes |
| pr2.05 | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | wrong-answer | after Sara takes herself off, LB995 Off is raised by Jay and Sara has no part in it, so r.a-removal-takes-the-request-away shows her Request not found; she cannot reopen it, read its header and tabs or press its assignee button | after her Remove, read the header, Deal Team tab, lines and Unassigned as Lena; expect Sara's reopen to show Request not found; drop Sara's assignee button press (lb995 or the eight-cases row on Mine covers it) | yes |
| pr2.06 | proof.a-lawyer-who-is-not-the-assignee-is-refused | wrong-answer | Not Mine is filed by the admin and given to nobody; the lawyer (Legal Senior) is on no list, so a right build does not list it for him and shows Request not found; the greyed cells and the who-may refusals cannot be read | add the lawyer to Not Mine's deal team (the admin assigns themselves first, then adds him), so he reads it and is still not the assignee | yes |
| pr2.07 | proof.naming-a-deal-team-member-keeps-their-name-on-the-line | not-runnable | the action ends with actor.lawyer opening the mention list on IW1 Name, which he is on no list of; a right build shows him Request not found, so the step cannot be done | drop the step, or add actor.lawyer to the deal team first | yes |
| pr2.08 | proof.a-delete-erases-every-versions-doc | wrong-answer | RQ-1750 is filed by Priya and given to nobody; Ana (Legal Senior) is on no list, so a right build shows her Request not found and she cannot upload, type or delete | Lena (actor.legal-admin) gives RQ-1750 to Ana from the assignee button first | yes |
| pr2.09 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | wrong-answer | Ana and Ben are on no list of RQ-1750, as pr2.08; and Ben makes C1 with Comment on a selection, which legal-comment.r.phase-1-comments-are-read-only does not offer | Lena gives RQ-1750 to Ana and Ana adds Ben to its deal team; write C1 straight to the store as old data, as the other rows do | yes |
| pr2.10 | proof.a-delete-removes-each-versions-word-file | wrong-answer | Ana and Ben are on no list of RQ-1750, as pr2.08 | Lena gives RQ-1750 to Ana and Ana adds Ben to its deal team | yes |
| pr2.11 | proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | wrong-answer | Ana and Ben are on no list of RQ-1750, as pr2.08; and Ben posts C1, C3 and CM with Comment, which Phase 1 does not offer | Lena gives RQ-1750 to Ana and Ana adds Ben; write C1, C3 and CM straight to the store as old data | yes |
| pr2.12 | proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | wrong-answer | Ana uploads and Ben comments on RQ-1750 while on no list of it, as pr2.08; Ben's C1 uses Comment on a selection, off in Phase 1 | Mia gives RQ-1750 to Ana first and Ana adds Ben; write C1 straight to the store as old data | yes |
| pr2.13 | proof.eight-cases-at-a-requests-delete | wrong-answer | Sara adds LBW1 go comment with Add comment (screen.request-page.comment-add), which legal-comment.r.phase-1-comments-are-read-only does not offer | write the comment straight to the store on GD's v1 as old data, as proof.eight-cases-at-a-documents-delete does | yes |
| pr2.14 | proof.lbs-open-comments-warn-and-the-send-goes-on | wrong-answer | the open comment is added with Add comment, off in Phase 1, so the warning is never reached on a right build | write LBS open point straight to the store as an open thread on the NDA's v1, as old data | yes |
| pr2.15 | proof.lbs-the-request-page-waits-for-the-request-then-fills-in-pieces | wrong-answer | the two comments are added and one resolved with Add comment and a resolve, both off in Phase 1 | write both threads straight to the store as old data, one open and one resolved | yes |
| pr2.16 | proof.intake-a-copied-link-carries-the-sort | wrong-answer | Ana is a lawyer who is not the assignee of the three requests; r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins refuses her move of Cedar and Apple to Waiting, so nothing is Waiting and the new tab's list is empty; the setup also says she holds an app Legal role, which r.a-person-is-one-team-and-one-role says does not exist | Ana in Legal Seniors; actor.legal-admin gives the three to Ana first (or moves them); then Ana moves Cedar and Apple to Waiting | yes |
| pr2.17 | proof.intake-list-shows-its-loading-words-and-a-link-opens-at-the-top | wrong-answer | the same as pr2.16: Ana, not the assignee, moves LBL 01 to 05 to Waiting, which a right build refuses | the same fix as pr2.16 | yes |
| pr2.18 | proof.eight-cases-at-the-request-view-and-the-assignee | missing-person | with Sara and Jay unable to read Gate (pr2.02), no Legal person who is not the assignee and not an admin reads a request and finds its status, Assigned to and Due date greyed; a build that gives every Legal reader on the deal team the status control passes | add Jay to Gate's deal team before Sara takes herself off; expect Jay's legal view with the three greyed and his hand calls refused for who may | yes |
| pr2.19 | proof.naming-a-deal-team-member-keeps-their-name-on-the-line | weak-expected | carried pr1.48: tells the person who was named is not checked; the book names no channel or words | write-prd asks how the person is told | no |
| pr2.20 | proof.intake-back-keeps-view-filters-search-and-sort | weak-expected | the setup says Ana holds an app Legal role, a phrase r.a-person-is-one-team-and-one-role retires; the row needs no move, so it still runs | say Ana is in Legal Seniors | no |
| pr2.21 | proof.any-signed-in-user-changes-a-field-and-nobody-signed-in-is-refused | weak-expected | r.any-signed-in-user-may-change refuses when the request named cannot be read; only a missing id is tried, so a build that lets a signed-in person change a request they may not reach passes, if cannot be read means reach | write-prd says whether cannot be read means not found or not reachable; if reach, add a Non-Legal Junior on no list, refused with nothing written | no |
| pr2.22 | proof.a-post-with-nobody-signed-in-is-refused-and-a-deal-team-member-posts-as-themselves | weak-expected | carried pr1.46: the today rule legal-or-the-person-who-asked and the decided only-people-on-the-request-may-post disagree | write-prd retires or narrows the today rule | no |
| pr2.23 | proof.a-post-from-somebody-on-no-list-of-the-request-is-refused | weak-expected | carried pr1.47: only-people-on-the-request-may-post lets anybody in legal post, but who-may-read-a-request lets a Legal Senior on no list read nothing | a book question for the PM | no |
| pr2.24 | proof.lbs-the-requester-view-waits-for-the-request-and-the-session | weak-expected | carried pr1.49: Nothing shared yet is not read; the book disagrees with itself on the words | write-prd settles the words | no |
| pr2.25 | proof.each-level-widens-who-reads-a-request | weak-expected | carried pr1.50: a Senior's reportees are not tried, since no reporting line can be set | add when the reporting line exists | no |
| pr2.26 | proof.lbs-who-reads-a-request-by-their-part-on-it | weak-expected | carried pr1.51: the shared-with-them reader is not set up | add when sharing exists | no |
| pr2.27 | proof.a-tag-outside-the-deal-team-is-refused-for-non-legal-and-offered-to-legal | weak-expected | carried pr1.57: Priya Spare never opens her view to see the reply as her team and role allow | read Priya Spare's Messages after the accept | no |
| pr2.28 | proof.leaving-waiting-writes-the-move-and-then-the-side-let-go | weak-expected | carried pr1.58: only the requester side is let go | optional second request waiting on the counterparty | no |
| pr2.29 | proof.a-long-thread-pages-back-to-its-oldest-line | weak-expected | carried pr1.59: the control for older lines has no screen id | write-prd adds the control id | no |
| pr2.30 | proof.any-signed-in-user-changes-a-field-and-nobody-signed-in-is-refused | weak-expected | carried pr1.60: the rule's example changes the due date, which the rule's words leave out | write-prd fixes the example | no |
| pr2.31 | proof.the-requester-answers-legals-message-and-nobody-else-may | weak-expected | carried pr1.61: unless the line names them is not tried | add a message naming the stakeholder; their Reply shows | no |
