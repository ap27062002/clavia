---
slice: slice.legal-comment-lb-523-requester-view
bug: bug.assignee-cannot-answer
finder: finder-a
angle: by thing
kind_of_miss: a field that names a person grants them nothing and no rule says what they may do
---

In my own words: a thing keeps a person in a field (assigned to, signs, copied, addressed to, sent by),
the screens or a run act as if that person has a part, but no who-may rule or open question says what
that person may see or do, so they can end up named and shut out.

Walked: every thing page under prd/part-*/ (canvas, chat-thread, chat-turn, service-hub-message,
e-playbook, obj-lb-playbook, obj-lb-playbook-clause, obj-lb-playbook-version, legal-template,
legal-activity, legal-comment, legal-document, legal-email, legal-request, obj-lb-request,
obj-lb-request-activity, obj-lb-contract-review-clause, obj-lb-document-version, legal-intake-settings),
every field that names a person. Left out as covered: obj-lb-playbook.f.owner-user-id and
obj-lb-playbook.f.shared-with (obj-lb-playbook.r.who-may-see-a-playbook, obj-lb-playbook.r.editors-are-the-owner-and-chat-openers),
legal-request.f.submitter and legal-request.f.deal-team (legal-request.r.who-may-read-a-request, actor.stakeholder),
legal-comment.f.author and legal-comment.f.replies (legal-comment.r.only-its-author-may-edit-or-delete-it),
legal-comment.f.mentions and legal-activity.f.mentions (legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags,
legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags), signers in legal-request.f.envelopes
(legal-request.r.everyone-signs-in-docusign-from-its-email), and history-only stamps (legal-activity.f.who,
obj-lb-document-version.f.by, obj-lb-playbook-version.f.by, obj-lb-contract-review-clause.f.decided-by,
obj-lb-playbook.f.last-modified-by). legal-request.f.resolved-by and legal-intake-settings.f.who-may-ask
already carry a question.

| place | why it may be the same miss |
|---|---|
| legal-comment.l.assignee | the link to whoever has the thread to answer says nothing of who may be picked; `assign` "hands it to someone or to nobody" and a reply "may move it to somebody else", with no rule or question limiting the pick to people who can reach the thread (the request side has q.obj-lb-request-assign-who-may-be-picked, the comment side has none) |
| legal-comment.f.assignee-name | the name copy of the assignee shows a person on screen as the one who must answer, with the same missing grant as legal-comment.f.assignee |
| legal-comment.r.resolving-or-reopening-notifies-author-and-assignee | decided: resolve or reopen tells the assignee, but a Non-Legal assignee not tagged may be unable to open the thread the notice points at; the notice assumes a right no rule gives |
| legal-comment.r.resolving-clears-the-assignee | treats the assignee as the one who holds the "task", yet nothing says the assignee may resolve or even read it; q.legal-comment-resolve-reopen-permissions was answered "anyone who can already reach the request", which leaves out an assignee who cannot reach it |
| legal-request.f.assignee | "the platform user key of the lawyer it sits with", but the picker offers any platform user (dec.2026-10-31.intake-people-are-platform-users) and the request page sends anyone not on Legal to the requester view (legal-request.r.roles-widen-who-may-read); a Non-Legal request assignee gets no rule letting them work it, and dec.2026-11-02.who-may-change-a-request speaks only of a lawyer assignee |
| legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | a request can be assigned by a name with no user key, so the field names a person who matches no user and can be granted nothing; no rule says what that named person may do |
| legal-request.l.assignee | the link rows carry the assignee as a user key only; no row says what being the target of this link gives the person beyond legal-request.r.who-may-read-a-request's "the attorney" |
| legal-activity.f.to | "who a reply is addressed to, as the caller passed it... nothing checks it against anything"; a reply addressed to a person who is not tagged does not reach their Non-Legal messages column (that column is built from mentions), and no rule says what the addressee may see or answer |
| legal-activity.legal-intake-add-note.r.a-channel-and-a-named-recipient-are-kept-on-a-reply-alone | stores the named recipient on a reply and says nothing of what the recipient may then read or reply to |
| obj-lb-request-activity.f.to-name | the superseded layer's same "first name a reply is addressed to", text only, with no rule giving that person sight of the line |
| obj-lb-request.f.signature-cc | "the people copied on the signature request": a list of people with no rule anywhere on what a copied person may see or do, in the app or in the signing service |
| legal-request.r.our-signers-are-workspace-defaults-picked-from-members | our side's signers are picked from members; legal-request.r.who-may-read-a-request names only requester, attorney and deal team, so a signer for our side who is none of those is named on the request and given nothing in the app |
| legal-intake-settings.f.signing | the settings column the workspace's default signers would live in; nothing reads it and no rule says what a person named there may do on a request |
| legal-request.r.the-assignee-and-legal-admins-send-and-manage | an envelope keeps `by` (who sent it) inside legal-request.f.envelopes; once the request moves to another assignee, nothing says whether the sender may still manage, void or change signer on the envelope they sent |
| legal-request.f.contact | "who signs or answers for the other side"; the field says the person may answer, but no rule says where or how they answer, nor that they may not open the requester view |
| legal-request.f.followers | still stored and still accepted by `Legal Intake \| Update Field`; a person on this list but not on the deal team is named as following and, by legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both, gets nothing |
| legal-email.f.to | recipients may include internal deal people (legal-email.conflict.recipients-are-wider-than-contact); an internal recipient who is not requester, attorney or deal team gets the email and no rule says what they may see of the request it came from or of the logged reply |
| legal-email.f.created-by | the draft lives in the drafter's own mailbox; no rule says whether only the drafter may reopen or send it, or what another lawyer on the request may do with a draft someone else made |
