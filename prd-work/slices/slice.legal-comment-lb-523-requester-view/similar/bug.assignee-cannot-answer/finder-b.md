---
slice: slice.legal-comment-lb-523-requester-view
bug: bug.assignee-cannot-answer
finder: finder-b
angle: by link kind
kind_of_miss: a field that names a person grants them nothing and no rule says what they may do
---

In my own words: the book stores a person's id in a field (a link row to the platform USER table, or a
user id inside JSON) and gives that field a job, such as "has it to answer", "owns the deal" or
"signs for us". But no who-may rule says what that person may see or do because of it, so the
person is named and still locked out. Or the code gives them a right the book never states.

Walked: every `.l.` row on every thing page whose target is a person (platform `USER`, `OBJ_lb_member`,
or `unknown` for a user id), and the 17 `json_id_paths` in prd-work/inventory.json (the person paths are
`who.userId`, `author.userId`, `mentions[].userId`, `replies[].author.userId`,
`word.importedBy.userId`, `lastEdited.userId`, `deal.ownerUserId`, `dealTeam[].userId`,
`submitter.userId`). I also checked person data in JSON fields that have no link row
(`envelopes[].signers`, `envelopes[].by`, `to`).

Covered, so not listed: obj-lb-playbook.l.owner and obj-lb-playbook.l.shared-with (obj-lb-playbook.c.may-see names both),
chat-thread starter (chat-thread.r.only-the-starter-may-read-it), legal-request.l.deal-team-member
(legal-request.r.who-may-read-a-request), legal-activity.f.mentions on a note
(legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them).

| place | why it may be the same miss |
|---|---|
| legal-comment.r.resolving-or-reopening-notifies-author-and-assignee | decided: a resolve or reopen notifies the thread's assignee, but by legal-comment.r.a-non-legal-assignee-may-read-and-reply a Non-Legal assignee who is not mentioned can neither open nor answer the thread the bell points at. The assignee gets a notice and nothing else |
| legal-comment.l.author | `author.userId` names who started the thread. legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags gives a Non-Legal person only the comments they are *mentioned* in, and no rule says a Non-Legal author may still read and answer their own thread when nobody tags them in it |
| legal-comment.l.reply-author | `replies[].author.userId`: a Non-Legal person who replied (while they were mentioned) is named on the thread. legal-comment.r.only-its-author-may-edit-or-delete-it lets them edit the reply, but sight still hangs only on the mention. No rule says they keep sight of the thread they wrote in |
| legal-comment.r.only-its-author-may-edit-or-delete-it | code gives the importer of a Word-synced thread (`word.importedBy.userId`) the right to delete it: `be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_16.json "boolean importer = meId && str(asMap(asMap(c.word).importedBy).userId) == meId"`. The page calls it dormant, but no rule decides it. The person field has no field or link id of its own on the page |
| legal-comment.l.mentions | the door already asked as q.legal-comment-a-doc-comment-tag-outside-the-deal-team: a doc-comment mention outside the deal team names a person, and no rule says if that grants sight. Listed so the judge ties it to this hunt |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | legal-request.r.a-junior-reports-to-one-named-senior names a Senior for each Junior, and legal-request.r.roles-widen-who-may-read gives a Senior "all the things inside" a reportee's requests. But the comment rule gives a Senior Non-Legal only the comments *they* are tagged in, so the reporting line names a person and grants them nothing on the reportee's comment threads |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | the same Senior-reportee gap on activity lines: a Senior Non-Legal sees only lines they are tagged in, not their reportee's lines, against roles-widen's "see all the things inside" |
| legal-activity.l.who | `who.userId` names who wrote the line, and its target is unknown (q.legal-activity-who-userid-target). The messages column gives a Non-Legal reader only lines they are *tagged* in, and no rule says a Non-Legal writer sees their own line or the answers to it |
| legal-activity.f.to | `to` holds who a reply is addressed to, as a person's handle. "nothing checks it against anything". No rule says whether the addressee sees the reply, is told about it, or may answer it |
| legal-request.l.deal-owner | `deal.ownerUserId` names the deal's owner (a sales person), target unknown (q.legal-request-deal-owner-target). legal-request.r.who-may-read-a-request grants only the requester, legal and the deal team, so the deal owner is named on the request and may not read it. No rule says if that is meant |
| legal-request.l.followers | `followers[]` is a list of platform user keys kept apart from `dealTeam`. legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both says one list carries both, but legal-request.r.who-may-read-a-request uses only submitter, deal-team and assignee. A key in `followers[]` and not in `dealTeam` is named and granted nothing |
| legal-request.l.submitter | legal-request.f.submitter: "On a channel ask the caller may name somebody else as the submitter". The named submitter reads the request. But no rule says what the *caller* who raised it for them may see, or if the named person is told |
| legal-request.f.envelopes | `envelopes[].signers` and `envelopes[].by` hold people inside JSON with no link row. legal-request.r.our-signers-are-workspace-defaults-picked-from-members makes our signers members, but no rule says whether a member signer who is not on the request may open it or its document before or after signing |
| obj-lb-request.c.may-touch | old layer: "a requester may touch only a request whose submitter is their own member row", while obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own (now removed) said a stakeholder may post. A stakeholder named on the request is refused by the test, and no live rule says what they may do |
| obj-lb-request.l.submitter | the member-row submitter is the only person the old test lets a requester touch through. The old layer has no rule for a deal-team or stakeholder member, which is the same shape as the bug |
| obj-lb-request-activity.l.who | `who` names a member row on each old activity row. The read gives the requester view only rows marked for the requester's side, and no rule says the writer of an unmarked row may read it back |
| legal-document.l.editor-session-users | `editorFile.openedBy` lists who has the document open in Word. legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it uses it, but no rule says what an opener who is not legal (or who has lost the request) may save or reclaim because they are listed |
| legal-template.l.editor-session-users | the same `editorFile.openedBy` list on a template, `ours: no-code-yet`. No rule says what a listed opener may do |
| legal-email.l.created-by | `createdBy.userId` names who drafted the email. legal-email.create.r.who-may gates the draft to the assignee or a legal admin, but no rule says if the drafter keeps rights over the draft (open it again, discard it) after the request is given to someone else. mark-sent and log-reply name only actor.outlook-connector |
| legal-document.l.last-edited-by | `lastEdited.userId` names the last editor. It is probably display only, but no rule says it grants nothing. Low confidence |
| obj-lb-contract-review-clause.l.decided-by | `decided_by` names who decided a clause. obj-lb-contract-review-clause.r.who-may-redline gates by Legal role only, and no rule says if the decider may undo their own call. Low confidence |
