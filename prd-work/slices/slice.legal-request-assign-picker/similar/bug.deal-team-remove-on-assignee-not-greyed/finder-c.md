---
slice: slice.legal-request-assign-picker
bug: bug.deal-team-remove-on-assignee-not-greyed
finder: finder-c
angle: by thing and rule
kind_of_miss: a second control that writes a gated field stays live for people the gate refuses
---

| place | why it may be the same miss |
|---|---|
| legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | Change Deal Team has `who_may: [actor.lawyer, actor.legal-admin]` and writes `legal-request.f.assignee`; its automation clears the assignee when the assignee is taken off, while assigning is a legal admin's alone; `proofs: []` |
| legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps | the run still accepts the `removed` flag from any signed-in user ("a caller reaching the automation directly can still hide a request"), while legal-request.delete.r.only-a-legal-admin-may-delete keeps deleting to a legal admin |
| legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change | every other field is written for "any signed-in user, whatever their role and whether or not they are on the request", while legal-request.r.who-may-read-a-request lets everyone else read nothing |
| legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | the name-only assign form "the run still accepts from any other caller"; nothing says the legal-admin check covers that path too, a second way to write the gated assignee |
| legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | the create run writes `legal-request.f.assignee` for any lawyer who raises a request, while update-field lets only a legal admin assign; two actions write one field under different who-may rules |
| obj-lb-request.lb-intake-route-request | Route Request has `who_may` lawyer, legal-admin, clavia and writes the assignee; the re-route controls left the screens, but the automation still runs, so a lawyer could re-route a request whose assignee only a legal admin may change |
| legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling | Update Draft writes status, stage and type and tests nobody, while legal-request.legal-intake-update-draft.r.who-may (decided) allows only the chat's owner or legal and update-field gates status to the assignee or a legal admin |
| legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked | one action, two rules: today any signed-in user may post on any request, while legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post (decided) limits it; the composer stays live for people the gate should refuse |
| legal-activity.take-channel-reply.r.where-the-pop-up-shows | decided: only the legal admin, the assignee and legal deal-team members may add a writer from the pop-up, while Change Deal Team (the write behind it) allows any lawyer; two who-may rules on one field |
| legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up | same pair as above: the pop-up's who-may is narrower than the deal-team Add on the Deal Team tab, so one of the two controls is live for people the other refuses |
| legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team | Add to deal team on the Word-tag prompt is for legal admins and the assignee only ("another lawyer sees ... no prompt"), yet that lawyer's Deal Team tab Add writes the same list |
| legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | a comment or a thread hand-over by any Legal writer adds a person to the deal team, a second writer of `legal-request.f.deal-team` beside Change Deal Team, with its own who-may and `proofs: []` |
| legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | a Legal writer's mention adds the person to the deal team, another control writing the deal team; nothing proves it uses Change Deal Team's gate |
| legal-comment.r.resolving-clears-the-assignee | resolving clears a thread's assignee and legal-comment.r.anyone-on-the-request-may-resolve-or-reopen lets anyone on the request do it, while handing a thread is limited (a Non-Legal writer is refused off the deal team); two writers of one field, two who-may rules |
| legal-repository-document.r.viewer-and-editor | the gate: only the owner and Legal Admins are Editors who may edit fields and delete; several actions below say "a Legal user" may write those same fields |
| legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date | "a Legal user" may change the End date, and the change works the status out again and clears a hand-set status, which legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it gates to the owner or a Legal Admin |
| legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status | an End date edit clears the hand-set status, a field only the owner or a Legal Admin may set; whether the End date calendar is greyed for a Viewer is not tested (`proofs: []`) |
| legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save | written for "a Legal user", while the gate says only Editors edit fields; a custom-field control may stay live for a Legal Viewer |
| legal-repository-document.set-type.r.a-picked-type-is-saved | "a Legal user picks a type" while only Editors may edit fields; the Type dropdown may stay live for a Viewer |
| legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | "a Legal user" edits or removes counterparty names while only Editors may edit fields; same control-live-for-a-refused-person shape |
| legal-repository-document.delete.r.asks-first | "a Legal user picks Delete in a document row's ⋯ menu", while legal-repository-document.r.viewer-and-editor gives delete to Editors only |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores | the owner may flip `obj-lb-playbook.f.status` back from archived, while obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives keeps that status a legal admin's; two actions writing one field under different who-may rules |
| obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes | Publish writes the audience chosen in the dialog for the owner or a Legal Admin, while obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view says only the owner sets who can view |
| obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view | the audience is written from two controls (Publish dialog and the list row's Share) and the page's two who-may rules differ (owner only, vs owner or Legal Admin via publish) |
