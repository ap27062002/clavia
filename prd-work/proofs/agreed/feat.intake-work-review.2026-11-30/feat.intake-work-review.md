---
id: proof-review.intake-work.round-3
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-work-r3
round: 3
status: done
---

# Proof review: feat.intake-work, round 3

Scope: every row whose proves names a rule or target of feat.intake-work (feature_proofs.py rows_of_feature): 115 rows, 89 draft and 26 agreed. Book read at commit a3be2fb27. `feature_proofs.py check` is at 0 for P20 to P30. Rows of feat.intake-channels were not read.

Round 2 (prd-work/proofs/feat.intake-work-review-round-2.md): all 18 blocking findings are checked.
- pr2.02 to pr2.18 are fixed in the rows they named: every Legal Senior or Junior who opens a request is now its assignee, its raiser or on its deal team (or the row expects Request not found for them), and every comment thread is written straight to the store as old data.
- pr2.01 (Junior vs Senior Non-Legal reader) is left as it was. I agree the book is the gap, not the row: the rule says "a Junior Non-Legal only their own", and its example uses "her own" to mean the reply that tags her, which is the same thing a Senior gets. The book does not say whether a Junior tagged on a request she did not raise sees the line. It is now pr3.04, not blocking, for write-prd.
- The 13 not-blocking findings pr2.19 and pr2.21 to pr2.31 are still open and carried below. pr2.20 is fixed: Ana is now in Legal Seniors.

New this round: 3 blocking findings. One row asks the advice ladder for a rung it does not have. Two rows leave the legal admin half of a "the assignee or a legal admin" rule checked only by what the screen draws, so a server that lets only the assignee through still passes.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 115 |
| proofs with a wrong build tried | 115 |
| rules and journey steps checked against their row | 121 |
| findings, blocking | 3 |
| findings, not blocking | 14 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-64-character-version-name-typed-fast-reads-back-whole | the box saves on each key and drops one; or the rename writes the title too | the legal admin raised the request, so she reads it; 64 characters are typed with no pause, and the name is read after a no-reload reopen and again after a reload | no: the stored name is checked character for character, and the title is checked against what was saved | pass |
| proof.a-delete-erases-every-versions-doc | only the newest version's doc is erased, or the row is removed before the docs | Mia gives RQ-1750 to Ana, so Ana reads it as its assignee; there are 3 versions, each with its own handle H1 to H3 | no: each handle is read, and the run's step order is checked | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | the delete is refused while the platform answers 405 | the platform answers 405 today; Ana is the assignee, and Ben is on the deal team because Ana added him; C1 is old data in the store | no: a refusal or a 'cannot be deleted yet' message fails it | pass |
| proof.a-delete-removes-each-versions-word-file | only the main Word file goes, or the MSA's file goes too | W1 and W3 are real working files, made by Ana (the assignee) and by Ben (on the deal team); WM must stay | no: the folder listing names W1, W3 and WM | pass |
| proof.a-deleted-document-stays-gone-and-a-missing-one-is-refused | a restore brings the deleted document back | the lawyer raised the request, so she reads it; DG is deleted first, then delete and restore are called by hand | no: each answer and DV's row are read | pass |
| proof.a-deleted-requests-number-is-never-handed-out-again | the counter is max+1, so the last number comes back | the newest request is the one deleted, so max+1 would reuse its number | no: m must be greater than n | pass |
| proof.a-document-hidden-by-the-old-flag-refuses-a-second-delete | the old flag is ignored, and the document is erased | removed is set true straight in the store, the way it was before 2026-11-03 | no: F0 is compared | pass |
| proof.a-document-out-for-signature-or-signed-warns-before-it-is-deleted | every document gets the same warning | three documents in three states: out, signed (old data) and plain | no: the plain one must have neither sentence | pass |
| proof.a-field-name-the-run-does-not-know-is-refused-by-name | an accepted change also writes a second field | three unknown names are refused; then governing law is accepted and checked against S1 | no: S1 catches a second field | pass |
| proof.a-kind-of-work-change-keeps-the-advice-ladder | a type change picks the ladder again at the next move | an Advice ask on rung 1 (Research, counted from 0) changes type, then moves to Out for signature, which the advice ladder has no rung for | no: path and stage are read after both steps | pass |
| proof.a-kind-that-is-not-exactly-reply-lands-as-a-held-note | the kind is compared without case, so Reply is stored as a reply | three kinds: comment, Reply with a capital R, and none | no: k2 must be internal true | pass |
| proof.a-lawyer-who-is-not-the-assignee-is-refused | the screen greys the controls, but the server takes the lawyer's calls | the admin takes Not Mine and, as its assignee, adds the lawyer to its deal team, so he reads it and is not its assignee (pr2.06 fixed) | no: each hand call must be refused for who may | pass |
| proof.a-legal-admin-assigns-and-sets-the-due-date-from-the-list | the assign writes assignee but not assigneeName | a new request with nobody on it | no: both fields and both lines are read | pass |
| proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | the run trusts a who sent by the caller | a hand call names B as the author | no: B appears nowhere | pass |
| proof.a-line-naming-a-user-later-taken-off-the-tenant-still-shows-their-name | the line looks up the user at show time and shows not found | Gone-<run> is named, then deleted from the tenant | no: the screen must show the name, and fail if names a raw id | pass |
| proof.a-long-thread-pages-back-to-its-oldest-line | the read walks an offset and skips lines, or stops after a few pages | at least 241 lines, about 5 pages of 50, the page size the rule's example gives | no: every line must show once, the oldest included | pass |
| proof.a-move-on-a-status-that-moved-under-it-is-refused | T2's move overwrites T1's | both tabs read Negotiation before T1 writes; T2 sends Negotiation as expected | no: the refusal and the store are read | pass |
| proof.a-new-versions-comment-lands-on-the-thread | the comment is dropped, or the last-active time comes from the browser | the lawyer raised it; one upload with a comment | no: two lines and the server-clock time are read | pass |
| proof.a-non-legal-readers-messages-are-what-they-are-tagged-in | no Junior and Senior split | Nick (Junior) is tagged on his own request, and Omar (Senior) on Tags and on Other, which he did not raise | yes: a build with no split passes, but the book does not say what a Junior's own means (pr3.04, not blocking) | pass |
| proof.a-note-from-the-box-carries-no-document-and-no-file | the box sends the open document as ref | the document is open at v1 when the note is sent | no: ref and attachments must be empty | pass |
| proof.a-picked-status-replaces-the-open-test-in-unassigned-and-assigned-to-me | the Unassigned view ignores the Status filter | six requests cover signed, cancelled and new, each both assigned and unassigned | no: each view's rows are read | pass |
| proof.a-post-from-somebody-on-no-list-of-the-request-is-refused | any signed-in person may post | the requester is a Non-Legal Junior on no list; the stakeholder is on the deal team | no: mia must be refused and dev written | pass |
| proof.a-post-of-spaces-is-refused-and-a-file-alone-is-written | spaces count as words, or a post with a file alone is refused | four spaces from the box; a hand call with nothing; a hand call with a file alone | no: N and T0 are compared | pass |
| proof.a-post-with-nobody-signed-in-is-refused-and-a-deal-team-member-posts-as-themselves | a call with no session is written as anonymous | there is no session at all, and a request id nobody has | no: no anon or ghost line may exist | pass |
| proof.a-real-last-signature-through-docusign-sync-moves-it-once | the second fetch writes a second Signed line | a real signature, then two fetches over the same envelope | no: the second fetch must write no line | pass |
| proof.a-rename-with-a-bad-version-an-empty-name-or-no-document-is-refused | an off-by-one check takes version 4 or 0 | 3 versions; versions 7, 4 and 0 are asked | no: each is refused by number | pass |
| proof.a-reply-and-a-plain-note-on-an-in-app-request-stay-in-the-app | every line goes out to the thread | Quiet has no thread; Loud has a mail thread but only the requester posts on it | no: Send Reply To Channel must have 0 runs on both | pass |
| proof.a-reply-goes-back-into-the-outlook-thread-and-a-plain-note-does-not | the reply starts a new mail, or the note goes out too | a real Outlook thread from the test inbox | no: the thread is read for 10 minutes | pass |
| proof.a-reply-keeps-its-recipient-and-channel-and-a-note-drops-them | the note keeps to and via | both hand calls name roger and whatsapp | no: the note's to and via must be empty | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | the request delete stops on the doc erase that answers 405 | the platform answers 405; Mia, a legal admin, deletes; Ana and Ben reach RQ-1750 by the assignment and the deal team | no: a refusal or a left row fails it | pass |
| proof.a-request-delete-takes-every-line-of-its-thread | the delete removes only the first page of lines | at least 40 lines | no: 0 lines of that request id may be left | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | the email row is cascaded, or RQ-1761 is deleted despite its contract | the contract is opened on RQ-1761 only; a draft email is on RQ-1760 | no: E, R61 and B61 are compared | pass |
| proof.a-rung-moves-one-step-and-the-last-rung-is-final | an up-only build, or the last rung is left | Rung A is on rung 2 and asks 0 (two down), 3 (one up) and 2 (one down); Rung B is on 4, the last, and asks 3 | no: 2 must be taken and B's 3 refused | pass |
| proof.a-saved-assignee-the-picker-does-not-offer-shows-by-name | a due save writes the whole row and drops the name | the name only is old data; then a due save | no: assigneeName is read after the save | pass |
| proof.a-side-waited-on-is-refused-unless-the-request-is-waiting | waitingOn is taken on any status | Side A is New and Side B is Waiting | no: Side A must refuse, naming New | pass |
| proof.a-stale-move-after-the-request-signed-itself-is-refused | T1's move back overwrites Signed | T1 reads Out for signature and keeps that read while the signing run writes done | no: the run must refuse before any write | pass |
| proof.a-status-move-back-warns-before-anything-is-written | the move is written and the warning comes after | the first pick is stopped | no: no Update Field run may start | pass |
| proof.a-tag-outside-the-deal-team-is-refused-for-non-legal-and-offered-to-legal | the decline still adds the person | the lawyer raised the request and is its assignee; Priya Spare is on no list | no: the decline line and the deal team are read | pass |
| proof.a-tagged-stakeholders-reply-moves-nothing-of-the-request | the stakeholder's reply ends the wait | the request is Waiting on the requester when the stakeholder replies | no: status and waitingOn are read | pass |
| proof.a-thread-reads-back-whole-long-after-the-request-is-signed | a nightly job sweeps or masks old lines | dates are moved 400 days back, and the next nightly run of every job is waited for | no: every field is read again after the nightly runs | pass |
| proof.a-title-rename-by-hand-writes-the-title-alone | the rename writes a version name too | a hand call, since no control renames the title | no: every version key is compared | pass |
| proof.adding-a-stakeholder-records-one-entry-on-the-business-side | a second add writes a second entry | the assignee adds the same person twice, then an id nobody has | no: exactly 1 entry is read | pass |
| proof.any-signed-in-user-changes-a-field-and-nobody-signed-in-is-refused | a call with no session is written | Nadia, a Non-Legal Admin, reads every request, so her change is let through | no: Delaware must not be stored | pass |
| proof.cancel-from-the-request-page-and-find-it-under-cancelled-in-open | the cancel line is deleted when the request is moved on | the request is moved to Drafting after the cancel; 13 cancelled rows; read at 1280 px and 390 px wide | no: the cancel line must still be there | pass |
| proof.deleting-a-request-takes-its-signed-copy-from-the-repository | the copy is found by request id, which the old copy has none of | the Repository copy holds only the envelope id | no: the copy must be gone | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | the email row is cascaded, or the MSA's thread is deleted too | C1, C3 and CM are old data; Ana is the assignee and Ben is on the deal team | no: E, D and CM are read | pass |
| proof.done-refuses-every-move-and-open-statuses-follow-any-other | Done lets Cancelled through | Closed is an Advice ask at Answered; Open goes back to New | no: both picks on Closed are refused | pass |
| proof.draft-is-refused-as-an-unknown-status | draft is taken because the store has it | a hand call with value draft | no: the status must stay new | pass |
| proof.each-level-widens-who-reads-a-request | being on the Legal side widens what a Senior reads | four requests, one from each level; Sara is a Legal Senior on none of them | no: Sara must list none | pass |
| proof.eight-cases-at-a-documents-delete | the delete gate reads a workspace Admin id or the old Legal role | Jay is on Docs' deal team, so he reads it (pr2.04 fixed); Dev and Nadia hold only old markers | no: the old markers must not pass | pass |
| proof.eight-cases-at-a-requests-delete | a Legal Junior holding a share Admin may delete | Jay is on Keep's deal team and the assignee of Mine; the comment is old data (pr2.13 fixed) | no: Jay's delete of Keep must be refused, and his delete of Mine must work | pass |
| proof.eight-cases-at-the-four-gates-that-read-the-legal-side | a gate reads the old Legal app role | Jay is on Four's deal team (pr2.03 fixed); Dev holds only old markers | no: the four gates are read for each person | pass |
| proof.eight-cases-at-the-request-view-and-the-assignee | the server lets only the assignee move the status or set the due date, while the screen draws both controls for a legal admin | Jay is on Gate's deal team and Sara is off it (pr2.02 and pr2.18 fixed); Lena is not Gate's assignee, but she only picks an assignee | yes: Lena's status and due controls are only drawn, never used (pr3.03) | fix |
| proof.finishing-an-advice-ask-masks-none-of-its-words | Done masks the words | an Advice ask with typed words is moved to Answered | no: the words are compared | pass |
| proof.finishing-with-unsigned-documents-is-refused-until-forced | finishing checks 'any signed', not 'all signed' | 1 of Force's 2 documents is signed | no: the first pick must be refused | pass |
| proof.intake-a-copied-link-carries-the-sort | the copied link drops the sort | Lena gives the three to Ana, who then moves two to Waiting as their assignee (pr2.16 fixed) | no: the order is read after Clear filters | pass |
| proof.intake-back-keeps-view-filters-search-and-sort | going back drops the sort | Ana raised the three and is in Legal Seniors | no: the address and the order are read | pass |
| proof.intake-list-shows-its-loading-words-and-a-link-opens-at-the-top | a held read shows no-requests words | each of the three reads is held in turn; Ana is the assignee of 01 to 05 (pr2.17 fixed) | no: the words are read during each hold | pass |
| proof.lb1291-a-deal-team-member-reads-legals-reply | the deal-team member sees internal notes | Raj is on the deal team; Nina is on no part of it | no: the note and the Request not found are read | pass |
| proof.lb1326-only-the-assignee-or-a-legal-requester-removes | a legal admin may remove | Lena (admin, on the deal team), Jay, Omar (the Non-Legal raiser) and Nadia each try | no: each refusal is read | pass |
| proof.lb995-a-contract-fields-change-writes-a-line-only-for-a-name-that-changed | one combined line, or a line for a value that did not change | the second call keeps F1 as it is | no: exactly 1 line after A1 | pass |
| proof.lb995-a-known-user-joins-the-deal-team-once | the side is taken from the person's own role | Sara is Legal and gets side business; Nick is Non-Legal and gets side legal from the caller | no: both sides are read | pass |
| proof.lb995-a-request-goes-to-a-user-to-nobody-and-to-a-name | the end-to-end delegation is kept after a pick | delegatedTo is old data on two requests | no: Given must be cleared and First kept | pass |
| proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | the removal leaves assigneeName | Jay (Legal) raised it, so he may remove; Sara expects Request not found after taking herself off (pr2.05 fixed) | no: both fields are read after each removal | pass |
| proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side | the picker reads the old Legal role | Nadia holds the old markers; Dina holds the roles directly | no: both the picker and the server are read | pass |
| proof.lb995-the-stakeholder-picker-with-nobody-left-and-an-entry-kept-with-no-id | the picker shows the nobody-left words while the read is still held | the users read is held 3 s and then answers with Omar only | no: read every 250 ms | pass |
| proof.lbs-a-bounced-signer-is-named-to-the-assignee-with-change-signer | the deal-team member is offered Change signer | Jay is on the deal team and is a signer | no: Jay's row must have no Change signer | pass |
| proof.lbs-a-crafted-read-is-told-nothing | a read trusts the caller named in the body | Nick is on no part of it; the body names Omar | no: R and R0 must answer the same | pass |
| proof.lbs-a-deal-team-member-takes-part-and-never-owns-the-request | a member may take the assignment | Shay is added by the assignee | no: her assign call must be refused | pass |
| proof.lbs-a-decline-unlocks-and-sends-the-request-back-to-negotiation | the documents stay locked | a real decline with a reason | no: v2 must land | pass |
| proof.lbs-a-finished-request-offers-no-way-back-on-the-intake-list | Reopen kept under another word | the request is at Signed | no: the fail if names any item that moves the status | pass |
| proof.lbs-a-send-with-no-docusign-connection-is-refused-by-the-workflow | the dialog reads the connection state first | the connection is inactive for the first press | no: the network record is read | pass |
| proof.lbs-a-sent-envelope-moves-the-request-and-blocks-delete-and-a-new-version | the pill offers only the latest version | v3 is a kept comparison | no: v1, v2 and v3 must be offered | pass |
| proof.lbs-a-slack-ask-is-answered-in-its-thread-within-a-minute | the answer goes to the channel top level | 10 asks, 2 minutes apart | no: each thread is read | pass |
| proof.lbs-a-stored-key-must-point-at-a-row-and-may-be-empty | Update Field stores a made-up assignee key | a hand call with a key nobody has | no: the assignee must stay empty | pass |
| proof.lbs-a-tag-of-the-requester-answers-back-into-its-own-thread | the reply goes to the channel top level | a real Slack thread; its first message is deleted afterwards | no: H0 is compared | pass |
| proof.lbs-adding-a-stakeholder-is-the-follow | Following lists the assignee too | Sara is on the deal team and is the assignee (pr1.41 fixed) | no: Sara's view must leave it out | pass |
| proof.lbs-an-envelope-edited-inside-docusign-is-voided | the edit is ignored | the recipients are corrected in the sandbox | no: the void is read | pass |
| proof.lbs-cancelling-with-an-envelope-out-asks-then-voids-with-request-cancelled | only the first envelope is voided | two live envelopes | no: both are read | pass |
| proof.lbs-each-signature-reaches-the-assignee-and-the-requester-and-the-signed-copy-stays-locked | a hand control marks a signer signed | two signers sign one after the other | no: the chip is read between the two | pass |
| proof.lbs-every-envelope-goes-from-the-one-company-account | a lawyer's own account sends | two envelopes, each from Sara | no: K0 is compared | pass |
| proof.lbs-every-value-on-a-finished-request-stays-unmasked | a deleted user's values are blanked | the users are made for the run and deleted | no: V0 is compared | pass |
| proof.lbs-only-the-assignee-and-a-legal-admin-send-and-manage | the server lets only the assignee change a signer or void, while the menu draws both for a legal admin | Lena is a legal admin who is not the assignee; she presses only Remind | yes: Lena's Change signer and Void are only seen in the menu (pr3.02) | fix |
| proof.lbs-open-comments-warn-and-the-send-goes-on | the open comment blocks the send | the open thread is old data (pr2.14 fixed) | no: the send anyway is read | pass |
| proof.lbs-the-first-summary-read-shows-the-working-card-and-tries-again | a spinner in place of the card | the first call is held 9 s and then fails | no: read at 1 s, at 9 s and after the failure | pass |
| proof.lbs-the-linked-requests-list-stays-empty | the chat route fills the list | one request from the form and one from the chat | no: both lists are read | pass |
| proof.lbs-the-request-page-waits-for-the-request-then-fills-in-pieces | the header draws before the request read answers | the reads are held 2 s and 3 s; the threads are old data (pr2.15 fixed) | no: read at 1 s and at 3 s | pass |
| proof.lbs-the-requester-view-waits-for-the-request-and-the-session | the view draws before the session read answers | the session read is held 2 s | no: read at 1 s | pass |
| proof.lbs-the-send-hands-two-documents-to-docusign-as-one-draft | the two documents go into two envelopes | two documents picked together | no: the sandbox's draft is read | pass |
| proof.lbs-void-and-edit-needs-a-reason-the-signers-are-sent | a hand void with no reason runs | the dialog with an empty reason, and a hand call with none | no: both must be refused | pass |
| proof.lbs-who-reads-a-request-by-their-part-on-it | a lawyer on no part reads it | Raj is a Legal Junior on no part; Jay raised B and is on A's deal team | no: Raj must list neither | pass |
| proof.leaving-waiting-writes-the-move-and-then-the-side-let-go | one line, or two lines in the other order | the request is Waiting on the requester | no: two lines and their order are read | pass |
| proof.legal-posts-notes-that-reach-only-the-people-they-name | a reply under a note reaches every person the note names | Jay's note names Nick and Omar; Nick replies under it | no: Omar must not see Nick's reply | pass |
| proof.messaging-the-requester-with-a-question-parks-it-on-them | a stage set to the last rung leaves the status open | the Advice ask is on rung S1 and is asked for stage 3 | a right build refuses: the advice ladder has three rungs counted from 0 (0 to 2), and the rule allows one rung at a time (pr3.01) | fix |
| proof.naming-a-deal-team-member-keeps-their-name-on-the-line | the name is kept only in the words | the admin is the assignee; the lawyer opens nothing (pr2.07 fixed) | no: mentions is read | pass |
| proof.no-draft-is-listed-or-counted-even-with-status-draft-in-the-address | status=draft in the address lists drafts | a real unsent draft D | no: no view may list D | pass |
| proof.one-signed-and-one-never-sent-stays-at-negotiation | one completed envelope moves the request to Signed | B is never sent | no: the status must be negotiation | pass |
| proof.one-test-sets-a-lines-kind-and-who-may-read-it | a reply stored as internal | one note and one reply | no: a query finds no mismatch | pass |
| proof.renaming-v2-rewrites-only-its-own-name | the list is rewritten with another name changed | 3 versions; v2 is renamed | no: every other key is compared | pass |
| proof.taking-the-assignee-off-the-deal-team-takes-the-request-away | the removal hides the request from everybody removed | the admin raised it, so she may remove; Nadia (Non-Legal Admin) still reads it by her level | no: Nadia must still read it | pass |
| proof.the-assignee-moves-a-new-request-to-drafting-by-hand | the assignment moves the status | the header is read as New first | no | pass |
| proof.the-assignee-picker-with-no-match-says-so | loading for ever on no match | a made-up name is typed after the read answers | no | pass |
| proof.the-deleted-flag-hides-and-restores-and-keeps-everything | the flag hides nothing | the list is searched by title (pr1.34 fixed) | no: the search must show no row | pass |
| proof.the-first-line-of-a-thread-never-changes | a later move changes an earlier line | first <run> is saved field by field | no | pass |
| proof.the-last-signature-moves-the-request-to-signed | the first completed envelope moves it | EA, then EB; the status is read between them | no | pass |
| proof.the-main-document-and-the-obligations-change-with-no-line | every change writes a line | due, main document and obligations are each changed | no: exactly 1 line | pass |
| proof.the-mention-list-with-no-match-says-so-and-never-loads-for-ever | the nobody words show while the read is held | the read is held 3 s; read every 250 ms | no | pass |
| proof.the-request-page-assigns-and-removes-the-assignee | Remove clears the screen but leaves the assignee stored | the Deal Team tab draws the assignee's row with a Remove on it (screen.request-page.remove-stakeholder) | no: both fields are read | pass |
| proof.the-request-page-menu-has-no-mark-as-completed | a hand stage call moves a Done request | three hand calls on a Signed request | no | pass |
| proof.the-requester-answers-legals-message-and-nobody-else-may | the stakeholder may answer | the stakeholder is on the deal team and is not named in the line | no: their hand call must be refused | pass |
| proof.the-requester-sees-the-status-move-and-not-the-note-typed-with-it | status lines stay internal | a move to Negotiation with a note right after it | no | pass |
| proof.the-routing-line-is-kept-and-left-off-the-activity-tab | the routing line is not written at all | the routing rules are read, and the row stops unless all are off | no: the stored line is checked | pass |
| proof.the-row-menu-offers-open-and-no-mark-as-completed | Mark as Completed renamed | the user is the assignee and a legal admin at once, so every item that exists is drawn | no | pass |
| proof.twenty-notes-written-at-once-keep-twenty-lines | a key worked out from count+1 | 20 calls started without waiting | no: 20 ids | pass |
| proof.two-lines-in-one-millisecond-read-the-same-way-every-time | a tie broken by the words | the same at is written as old data; three reads | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.messaging-the-requester-with-a-question-parks-it-on-them | wrong-answer | the advice ladder has three rungs (legal-activity.legal-intake-update-field.x.a-stage-outside-the-ladder), and a stage is a position counted from zero (legal-request.f.stage), so the rungs are 0 to 2 and the last is 2. The row asks LB838-<run> Advice for stage 3, 'the advice ladder's last rung'. A right build refuses it by naming the range 0 to 2 (r.status-and-stage-keep-in-step). Even a 2 asked straight from S1 (rung 0) is refused by r.a-stage-moves-one-rung-at-a-time, because it is two steps. So the expected stage 3, the finished status and the header Answered cannot happen. The main request is also filed with no type, so 'the rung its own ladder gives Negotiation' may not exist (a sign or notice ladder has no Negotiation rung) | on Advice, call stage 1 and then stage 2; expect stage 2, status done and the header Answered; also call stage 3 and expect it refused by naming the range 0 to 2. Give LB838-<run> Message a type whose ladder has a Drafting and a Negotiation rung (for example NDA on our paper) | yes |
| pr3.02 | proof.lbs-only-the-assignee-and-a-legal-admin-send-and-manage | wrong-build-passes | r.the-assignee-and-legal-admins-send-and-manage gives a legal admin who is not the assignee Send, Remind, Change signer and Void. Lena only presses Remind; her Change signer and Void and Edit are only read as menu items. A build whose server lets only the assignee change a signer or void passes, and so does every other row: the admins who send or void elsewhere (lbs-the-send-hands, lbs-open-comments) are also the assignee | Lena changes Laura Test to signer-d-<run> with Change signer… (or a hand call of Legal Intake \| DocuSign op change_signer as Lena); expected: the envelope's signer is signer-d-<run>, and signer-d-<run> gets DocuSign's Please sign email | yes |
| pr3.03 | proof.eight-cases-at-the-request-view-and-the-assignee | wrong-build-passes | r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins lets the assignee or a legal admin move the status and set the due date. In every row of the feature, a legal admin who moves a status or sets a due date is also the assignee, except proof.a-thread-reads-back-whole-long-after-the-request-is-signed, which checks nothing about its move. Here Lena's status and Due date controls on Gate are only drawn, and the expected keeps Gate's status new and its due empty. A server that refuses a legal admin who is not the assignee passes every row | before her assignee pick, Lena sets Gate's due date from its Due date cell (screen.intake-list.due-button) and moves it to Drafting; expected: stored due and status drafting, each with 1 line by Lena. Or add stored: status done to proof.a-thread-reads-back-whole-long-after-the-request-is-signed after the admin's Answered | yes |
| pr3.04 | proof.a-non-legal-readers-messages-are-what-they-are-tagged-in | weak-expected | carried pr2.01. legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags says 'a Junior Non-Legal only their own', but its example uses 'her own' for the reply that tags her, which is what a Senior gets too. The book does not say if a Junior tagged on a request she did not raise sees the line. The row cannot tell the split apart until the book does | goes to write-prd: a question for the PM on what a Junior's own means; then add a Junior tagged on another's request | no |
| pr3.05 | proof.naming-a-deal-team-member-keeps-their-name-on-the-line | weak-expected | carried pr2.19: 'tells the person who was named' is not checked, because the book names no channel and no words | write-prd asks how the person is told | no |
| pr3.06 | proof.any-signed-in-user-changes-a-field-and-nobody-signed-in-is-refused | weak-expected | carried pr2.21: 'cannot be read' may mean not reachable, and no caller who cannot reach the request is tried | write-prd says which it means | no |
| pr3.07 | proof.a-post-with-nobody-signed-in-is-refused-and-a-deal-team-member-posts-as-themselves | weak-expected | carried pr2.22: the today rule legal-or-the-person-who-asked and the decided only-people-on-the-request-may-post disagree | write-prd retires or narrows the today rule | no |
| pr3.08 | proof.a-post-from-somebody-on-no-list-of-the-request-is-refused | weak-expected | carried pr2.23: 'anybody in legal' may post, yet a Legal Senior on no list reads nothing | a book question for the PM | no |
| pr3.09 | proof.lbs-the-requester-view-waits-for-the-request-and-the-session | weak-expected | carried pr2.24: the shared-documents words are not read; the book disagrees with itself on them | write-prd settles the words | no |
| pr3.10 | proof.each-level-widens-who-reads-a-request | weak-expected | carried pr2.25: a Senior's reportees are not tried, because no reporting line can be set yet | add when the reporting line exists | no |
| pr3.11 | proof.lbs-who-reads-a-request-by-their-part-on-it | weak-expected | carried pr2.26: no reader who reads by sharing is set up | add when sharing exists | no |
| pr3.12 | proof.a-tag-outside-the-deal-team-is-refused-for-non-legal-and-offered-to-legal | weak-expected | carried pr2.27: Priya Spare never opens her view to see the reply as her team and role allow | read Priya Spare's Messages after the accept | no |
| pr3.13 | proof.leaving-waiting-writes-the-move-and-then-the-side-let-go | weak-expected | carried pr2.28: only the requester side is let go | optional: a second request waiting on the counterparty | no |
| pr3.14 | proof.a-long-thread-pages-back-to-its-oldest-line | weak-expected | carried pr2.29: the control for older lines has no screen id; legal-request.r.the-request-page-loads-the-request-first names it Show earlier activity in words only | write-prd adds the control id; the row then names it | no |
| pr3.15 | proof.any-signed-in-user-changes-a-field-and-nobody-signed-in-is-refused | weak-expected | carried pr2.30: the rule's example changes the due date, which the rule's own words leave out | write-prd fixes the example | no |
| pr3.16 | proof.the-requester-answers-legals-message-and-nobody-else-may | weak-expected | carried pr2.31: 'unless the line names them' is not tried | add a message naming the stakeholder; their Reply shows | no |
| pr3.17 | proof.a-lawyer-who-is-not-the-assignee-is-refused | weak-expected | book: legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own gives anybody whose only part is the deal team the requester's side. legal-request.r.roles-widen-who-may-read and r.which-gates-read-the-team-and-which-the-app-role give a Legal person the legal view. This row, proof.eight-cases-at-the-request-view-and-the-assignee and proof.lbs-who-reads-a-request-by-their-part-on-it follow the second. The rows are right by the more specific rule, but the book says two things for a Legal person on the deal team | goes to write-prd: narrow the member rule to the Non-Legal side, or say which wins | no |

## Open findings

| finding | what | why left open |
|---|---|---|
| pr3.01 | row fixed after round 3; see F-2026-11-30-320772 | handed to the person (Harshal), whose answer was fix it and check it again in a narrow round; that round passed it with 0 blocking |
| pr3.02 | row fixed after round 3; see F-2026-11-30-320772 | handed to the person (Harshal), whose answer was fix it and check it again in a narrow round; that round passed it with 0 blocking |
| pr3.03 | row fixed after round 3; see F-2026-11-30-320772 | handed to the person (Harshal), whose answer was fix it and check it again in a narrow round; that round passed it with 0 blocking |
