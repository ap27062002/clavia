---
slice: slice.legal-request-assign-picker
bug: bug.assignee-picker-offers-everybody
finder: finder-c
angle: by thing and rule
kind_of_miss: a picker or a write accepts any user where a decided rule limits who may be picked
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.change-owner.r.who-may-be-the-new-owner | decided: the new owner must hold the Legal access side role, refused otherwise; `proofs: []`, so nothing tests that the Change owner picker or the write turns away a Non-Legal person |
| legal-repository-document.share.r.invite-adds-viewers | decided: Invite people picks "Legal users" only; `proofs: []`, and nothing says the server refuses a Non-Legal id sent to Share by hand |
| legal-repository-document.r.a-clavia-documents-viewers-are-copied-once | decided: Viewers are copied from the deal team "each only if they are on the Legal side"; `proofs: []`, a write that may copy every deal-team member the way the assignee picker offers every user |
| legal-repository-document.r.no-owner-without-a-legal-assignee | decided: a document's owner is left empty when the assignee is not on the Legal side; `proofs: []`; the page itself says the code that lands a Clavia document still reads the retired team id, not the side role |
| legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | today rule on the write the assignee picker calls: "Nothing of the person is read: the run stores the handle it is handed", and the name-only form is still accepted from any caller, so the write side of the bug sits here unproved |
| legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits | routing picks a member from the rule's list (named "by name, not a row") and stores them as owner; no rule or test checks the member picked is on the Legal side |
| obj-lb-request.lb-intake-route-request | removed page whose Route Request automation still runs after the gated create and writes the assignee from the routing-rule record; nothing on it limits the owner to the Legal side, and it has no proof rows |
| legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | decided: a request "somebody on the legal team" raises is assigned to them; the test of "on the legal team" may still read the retired team and not the Legal access side role (dec.2026-11-19), so a Non-Legal Admin could become assignee |
| legal-request.r.a-person-is-one-team-and-one-role | decided: every gate reads the side role from `legalAccess` and from nothing else; `proofs: []`; every picker that filters "legal" by a team id or a role name instead is the same miss |
| legal-request.r.our-signers-are-workspace-defaults-picked-from-members | rule now removed: our signers were to be picked only from Members, never a free-typed outsider; a decided limit on who may be picked that sat on removed text with `proofs: []` |
| legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee | rule now removed: only the assignee could change our side's signers in the dialog; a who-may-pick limit with `proofs: []` that may survive in code with nothing testing it |
| legal-request.r.the-assignee-and-legal-admins-send-and-manage | decided, `proofs: []`: Change signer picks a new signer, and no rule or proof says who may be picked or that the server checks the circle on that write |
| legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | decided, `proofs: []`: a Non-Legal writer handing a thread to someone off the deal team is refused; the thread-assignee picker may offer every user as the assignee picker does |
| legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | decided, `proofs: []`: a Non-Legal writer's tag outside the deal team is refused; a mention picker that lists every app user would accept it |
| legal-activity.legal-intake-add-note.r.naming-a-colleague-offers-the-team-and-tells-them | decided, `proofs: []`: naming a colleague offers only the legal team and the deal team to choose from; nothing tests the list is that narrow |
| obj-lb-request-activity.lb-intake-post-activity.r.mentions | decided rule on a removed page, `proofs: []`: the mention picker offers only the legal team and the deal team, the same removed-page pattern as the bug's own rule |
| legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it | decided, `proofs: []`: words from somebody off the deal team do not count until they are added; a reply taken in from any writer would accept any user |
| legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them | a Word tag of an app user off the deal team must not reach them until legal adds them; status unknown, so the limit on who a tag may name has no decided proof yet |
| legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | the deal-team picker adds any tenant user, with side always business, and reading follows deal-team membership (legal-request.r.who-may-read-a-request); no rule says who may be picked, and a lawyer picked gets the wrong side |
| obj-lb-request.add-stakeholder.r.records-the-person-and-their-part | removed page for the same deal-team picker: who may be picked as a stakeholder is not limited anywhere, with no proof rows |
| obj-lb-request.assign.r.points-it-at-the-person-picked | decided rule on the same removed page, `proofs: []`: "picks a member of the legal team" and marks it hand-assigned; the page says the hand-assigned mark is not done, the same never-asked-for-a-proof cause |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | decided: anyone given Admin or Contributor on the playbook's chat edits the playbook, while create and copy need the Legal side; the chat share picker may hand edit rights to a Non-Legal person with no rule limiting who may be picked |
