---
slice: slice.legal-request-assign-picker
bug: bug.assignee-picker-offers-everybody
finder: finder-b
angle: by screen
kind_of_miss: a picker or a write accepts any user where a decided rule limits who may be picked
---

| place | why it may be the same miss |
|---|---|
| legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them | decided: the box "offers the legal team and the deal team to pick from", but screen.request-page.say-box's @ picker "still offers every platform user minus yourself" (legal-intake-add-note.md, LB-430 note); the check happens only at post time |
| obj-lb-playbook.change-owner.r.who-may-be-the-new-owner | decided: the new owner must hold the Legal access side role, but screen.playbook-artifact.change-owner is "not built" and its page only says the owner "is picked from a list of people" with no word on which people the picker offers, the same gap the assignee picker fell into |
| legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | decided: a Non-Legal writer may not hand a thread to someone off the deal team, yet screen.request-page.comment-reply's @ list and Assign to menu are not said to narrow; the screen only toasts "is not on the deal team" after the person is picked |
| legal-repository-document.share.r.invite-adds-viewers | decided: Invite adds Legal users only (legal-repository-document.r.only-legal-roles-use-the-repository); screen.repository-share-dialog.person-option narrows the list on screen, but nothing says the share write refuses a non-Legal user id sent to it, which is how the assignee write let any id through |
| screen.request-page.add-stakeholder | the row says the picker offers "every user of the app not on the deal team already" (fe "return people.users.filter((u) => !already.has(u.id))"), the same users list the assignee picker used; check whether a decided deal-team rule (requester's side, legal members) limits who may be added |
| legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits | routing writes the rule's assign_to, any platform user id (screen.intake-list.assignee-option shows it as Suggested), as the assignee with no legal-side check, a second write of the assignee that obj-lb-request.assign's limit does not reach |
| screen.publish-playbook-dialog.add-people | Add people picks people to view the playbook with no row saying who the list offers; legal-repository-document.share says its picker "searches Legal users as Playbook Share's picker does", so check the playbook picker and screen.share-playbook-dialog.invite against obj-lb-playbook.r.who-may-see-a-playbook |
