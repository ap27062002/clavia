---
slice: slice.legal-comment-lb-523-requester-view
bug: bug.comments-apart-from-messages
finder: finder-a
angle: by screen
kind_of_miss: a rule says items share one place on a screen and no proof checks they do
---

In my words: the book says two or more kinds of item sit in one list, tab or column on a screen, and
nothing written before the build checks that they really come out together, so code that draws
them apart passes.

Walked: prd/screens/part-1-chat.md, part-2-playbooks.md, part-3-templates.md, part-4-requests.md,
part-7-contracts.md, then the rule each row names. Note for the judge: `prd/proofs.md` does not
exist in this worktree; proofs live on each rule's `proofs:` line, and 674 of 680 rules say
`proofs: []`. Every place below has `proofs: []`.

| place | why it may be the same miss |
|---|---|
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | the requester view's Messages must hold the notes that name the person in the same list as the rest (screen.requester-portal.comment-reply); `proofs: []` |
| legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not | status lines reach the requester and share the Messages column with tagged lines and comments; no proof checks status lines land in that one list, not a list of their own |
| legal-activity.r.a-tagged-reply-moves-nothing | says a tagged reply is made "per item and in both places alike" from the one messages column, while the "Legal needs something from you" board stays apart; no proof checks which items sit where |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | the comment half of the bug rule: the comments a Non-Legal reader is tagged in are the ones that join their Messages list; `proofs: []` |
| legal-comment.r.the-request-page-carries-a-comments-tab | "holding every thread on the request in one list" across every document, with filters; `proofs: []`, so threads drawn per document would pass |
| legal-comment.r.origin-does-not-change-who-may-read-it | comments synced from Word or Google Docs and comments made in the app share one pane (screen.request-page.comments-toggle); no proof checks both origins come out in the same list |
| legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen | the pane and its count hold the threads of the version on screen in one place; `proofs: []` |
| legal-email.create.r.writes-the-draft-created-line | the "Draft created" line joins the request's Activity tab beside notes and status lines (screen.request-page.tab-activity); no proof checks it shows in that same timeline |
| legal-document.edit-in-place.r.each-save-records-its-editor | "edited <title> in place" is one more kind of line on the same Activity tab; no proof checks it lands in that list |
| legal-activity.r.the-routing-line-is-kept-and-not-shown | the Activity tab shows a person's Assign line among the others and leaves the routing line out; a rule about what shares the timeline with `proofs: []` |
| legal-activity.r.ordered-by-time-then-row-id | the one timeline orders every kind of line by `at` then row id; no proof checks lines of different kinds interleave in one order rather than in groups |
| obj-lb-request-activity.r.the-whole-timeline-is-reachable | one thread, newest page first, is what the Activity tab and the Overview's recent-activity block (screen.request-page.activity-view-all) draw; `proofs: []` |
| screen.request-page.compare-pending | the pending redline is drawn "first in the document lists", in the Documents tab and the Overview's Recent Documents alike, beside real documents; no rule id carries it and no proof checks both lists |
| legal-request.r.the-certificate-stays-beside-the-signed-copy | the certificate is kept "next to the signed copy" on the request's documents; no proof checks they sit together on the Documents tab |
| legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | "one list of people carries both parts" on the Deal Team tab (screen.request-page.tab-deal-team); `proofs: []` |
| legal-email.conflict.recipients-are-wider-than-contact | the "+ Add" picker offers deal people and the external contact "together in one" dropdown; no proof checks the one list |
| chat-thread.r.history-lists-only-the-agents-conversations | the rail's History is "one list" of the agent's conversations, whatever playbook they are about, with Pinned above; `proofs: []` |
| chat-thread.r.the-history-page-sorts-four-ways | the History page's Pinned table and Recents (screen.history-screen.row) are both listed again in the chosen order; no proof checks both tables follow it |
| chat-thread.r.the-history-page-search | the search narrows "both tables"; no proof checks the two tables stay in step |
| screen.thread-screen.more-view-files | "each thing this conversation has carded, once each and newest first" in one menu, mixing playbooks, requests and documents; no rule id behind it, so no proof |
| screen.thread-screen.comment | the chat's Comments panel lists every comment oldest first in one place; the row says the book has no comment action page, so no rule and no proof |
| obj-lb-contract-review-clause.history.redline-line | the web Review History lists every accept, reject, edit and restore in one list, newest first (screen.web-review.history); the store is `unknown` and no proof exists |
| legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change | Show changes must list only Clavia's changes, leaving people's own tracked edits out of that list (screen.request-page.live-doc-show-changes); `proofs: []` |
