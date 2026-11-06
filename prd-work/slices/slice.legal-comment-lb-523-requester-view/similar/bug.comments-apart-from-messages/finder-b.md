---
slice: slice.legal-comment-lb-523-requester-view
bug: bug.comments-apart-from-messages
finder: finder-b
angle: by thing
kind_of_miss: a rule says items share one place on a screen and no proof checks they do
---

In my own words: a decided rule says what a screen puts together (one list, one menu, one place, or a stated order), and with `proofs: []` nothing ever checks the screen keeps them together or in that order, so the code can split them or reorder them and pass.

Walked: every `rule` block under `prd/part-*/` (680 rules, 305 decided with `proofs: []`). Kept the decided, proof-less ones that say what a screen shows together or in what order.

| place | why it may be the same miss |
|---|---|
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | decided, proofs []; says the note shows "in the requester view of the request under Messages", the same Messages place the bug split; nothing checks a note lands in that one list |
| legal-activity.r.a-tagged-reply-moves-nothing | decided, proofs []; reply "to an item their messages column shows them", one column of lines and comments; nothing checks the reply works from that one column for both kinds |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | decided, proofs []; comment-side sister of the bug's rule (what a Non-Legal reader sees of comments); it does not say where they show, and nothing checks they sit in the Messages column |
| legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned | decided, proofs []; shows the requester the comment they are mentioned in and "nothing else of the thread"; where it shows (Messages, beside lines) is unchecked |
| legal-comment.r.the-request-page-carries-a-comments-tab | decided, proofs []; "holding every thread on the request in one list" with switcher, filters and search; nothing checks every document's threads share the one list |
| legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen | decided, proofs []; the pane lists only the on-screen version's threads and the counts match; nothing checks what the pane holds together |
| legal-comment.r.a-resolve-or-reopen-shows-who-and-when | decided, proofs []; a resolve/reopen line shows on the thread itself, with the activity line's who and when; nothing checks it sits in the thread |
| legal-activity.r.the-routing-line-is-kept-and-not-shown | decided, proofs []; says what the Activity tab list holds and leaves off (routing line off, Assign line on); unchecked |
| legal-activity.r.ordered-by-time-then-row-id | decided, proofs []; a stated order for the thread (at, then row id); no proof checks the shown order |
| legal-activity.r.the-thread-must-page-to-its-end | decided, proofs []; "the newest page first", a stated order for the thread on screen; unchecked |
| obj-lb-request-activity.r.the-whole-timeline-is-reachable | decided, proofs []; "newest page first", every row reachable in one timeline; unchecked |
| obj-lb-request-activity.lb-intake-post-activity.r.the-store-issues-the-order-number | decided, proofs []; says "the order of a thread can be proved", and no proof does |
| chat-thread.r.newest-first | decided, proofs []; rail History and the History page share one order, newest first, "the first row of both"; unchecked |
| chat-thread.r.pin-unread-and-archive-are-real | decided, proofs []; pin and archive change "the order and the contents" of the lists; nothing checks that order |
| legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | decided, proofs []; "one list of people" carries followers and stakeholders, no separate Follow; nothing checks they are one list |
| legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side | decided, proofs []; one deal-team list entry, shown on the Deal Team tab with part and side; unchecked |
| legal-request.r.the-requester-sees-chips-and-a-signing-line | decided, proofs []; the requester view shows the chips "plus a signing line" together and nothing more; unchecked |
| legal-request.r.the-certificate-stays-beside-the-signed-copy | decided, proofs []; the certificate is kept "next to the signed copy" on the request; nothing checks they show side by side |
| legal-document.add.r.the-first-version-is-named-for-the-document | decided, proofs []; one name in every listed place (version list, tip, line above, Compare, Send for signature and Email pickers); nothing checks all places agree |
| legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change | decided, proofs []; Show changes lists only Clavia's open changes "in the order they stand"; unchecked |
| legal-email.create.r.any-version-may-be-attached | decided, proofs []; the attach list offers every document row and every version on its pill; nothing checks the list holds them all |
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | decided, proofs []; one row menu with a stated order of items, Delete "below a rule"; unchecked |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo | decided, proofs []; the playbook leaves "every list and page at once"; nothing checks all lists drop it together |
| obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole | decided, proofs []; the section's clauses move together "in their order"; unchecked |
| obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | decided, proofs []; a stated place in the order (before the clause under the pointer, in its section); unchecked |
| obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up | decided, proofs []; later fallbacks move up one place with their drafting wording; order unchecked |
| obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card | decided, proofs []; the new card goes "below the others"; order unchecked |
| obj-lb-playbook-clause.add.r.a-new-section-is-one-blank-clause | decided, proofs []; the new section goes "at the end of the playbook"; order unchecked |
| obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title | decided, proofs []; the refusal lists each refused clause by title in one list; unchecked |
