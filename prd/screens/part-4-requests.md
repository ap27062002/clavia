---
id: book.screens-part-4-requests
kind: screens
title: Screens index: Intake
status: draft
---

# Screens index: Intake

Every control on the Intake screens, with the one action it calls. Find the words you see in the app,
then follow the action id. A control that calls nothing says why. Behaviour is never written here; it
is on the action page.

Intake's route is `/intake`. `clavia/screens/RequestsScreen.tsx` is live and routed at `/requests/*`,
but it mounts the Contracts module, which kept the old route name, so none of its controls are here.
The nav rail says it in its own words: fe:clavia/Shell.tsx "Contracts is the module once called Requests;",
and the one rail entry for that route is fe:clavia/Shell.tsx "{ to: '/requests', label: 'Contracts', icon: 'requests' },".

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when you press it.** Each control's action has one answer page.

| control | words shown | answer page |
|---|---|---|
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.bot-turn.suggestion | the suggested question, in its own words, under the heading Suggestions | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.canvas.back | Back to Playbooks (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.close | Close (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.edit-with-chat | Edit with chat | [answers/chat-thread-playbook-thread.md](../answers/chat-thread-playbook-thread.md) or [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.canvas.escape | Escape | [answers/canvas-close.md](../answers/canvas-close.md) or [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.resize | Resize artifact panel (the aria-label); it shows no words | [answers/canvas-set-width.md](../answers/canvas-set-width.md) |
| screen.canvas.route-change | no words: nobody presses it | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.version-pick | one version: v<n>, its own title, and the day and time it was taken, or Latest on the newest | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.composer.enter | Enter, without Shift | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.intake-list.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.row-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.intake-list.row-follow | Follow, or Unfollow on a request you follow | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, Drafting, Negotiation, Waiting, Out for signature, Signed or Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.project-page.chat | the chat's own title | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.project-page.open-playbook | the item's own name | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.rename-chat.enter | Enter | [answers/chat-thread-rename.md](../answers/chat-thread-rename.md) |
| screen.rename-chat.update | Update, drawn off while the field is empty or a save is running | [answers/chat-thread-rename.md](../answers/chat-thread-rename.md) |
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | [answers/legal-intake-settings-legal-intake-create-request.md](../answers/legal-intake-settings-legal-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder, over a searchable picker of people | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) |
| screen.request-page.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.check-again | Check again, and Checking… while it runs | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.delete-document | Delete | [answers/legal-document-delete.md](../answers/legal-document-delete.md) |
| screen.request-page.download | Download (aria-label), and Download on the document's ⋯ menu for the newest version | [answers/legal-document-download.md](../answers/legal-document-download.md) |
| screen.request-page.email-review-open-in-outlook | Open in Outlook | [answers/legal-email-create.md](../answers/legal-email-create.md) |
| screen.request-page.follow | Follow, and Unfollow once it is on | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-check | Check what is missing | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.request-page.more-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-message | Message <the requester's first name> | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.request-page.open-in-word | Open in Word, or Open in Word (read only) on a locked document | [answers/legal-document-open-in-editor.md](../answers/legal-document-open-in-editor.md) |
| screen.request-page.reconnect-editor | Reconnect, inside a "Not syncing, reconnect" band | [answers/legal-document-reconnect-editor.md](../answers/legal-document-reconnect-editor.md) |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.rename-document | Rename | [answers/legal-document-update.md](../answers/legal-document-update.md) |
| screen.request-page.rename-version | Rename a Version | [answers/legal-document-update.md](../answers/legal-document-update.md) |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.status-option-cancelled | Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.upload-our-revision | Upload Our Revision | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.upload-their-markup | Upload Their Markup | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.template-page.create-draft | Create Draft | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.templates-list.edit-template | "Edit" | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.templates-list.new-template | "New Template" | [answers/legal-template-create.md](../answers/legal-template-create.md) |
| screen.templates-list.open-in-word | "Open in Word" | [answers/legal-template-open-in-editor.md](../answers/legal-template-open-in-editor.md) |
| screen.templates-list.publish | "Publish" | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.request-canvas | no words: nobody presses it | [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | [answers/chat-thread-remove.md](../answers/chat-thread-remove.md) |
| screen.vault-file.ask-clavia | Ask Clavia | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |
| screen.vault-page.ask-clavia | Ask Clavia | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |
| screen.web-review.accept-all | Accept all | [answers/obj-lb-contract-review-clause-accept-all.md](../answers/obj-lb-contract-review-clause-accept-all.md) |
| screen.web-review.clause-edit-save | Save | [answers/obj-lb-contract-review-clause-edit-clause.md](../answers/obj-lb-contract-review-clause-edit-clause.md) |
| screen.web-review.finish-review | Finish review | [answers/obj-lb-document-version-finish-review.md](../answers/obj-lb-document-version-finish-review.md) |
| screen.web-review.reject-all | Reject all | [answers/obj-lb-contract-review-clause-reject-all.md](../answers/obj-lb-contract-review-clause-reject-all.md) |
| screen.web-review.restore-original | Restore original | [answers/obj-lb-contract-review-clause-restore-original.md](../answers/obj-lb-contract-review-clause-restore-original.md) |
| screen.web-review.suggestion-accept | Accept | [answers/obj-lb-contract-review-clause-accept-suggestion.md](../answers/obj-lb-contract-review-clause-accept-suggestion.md) |
| screen.web-review.suggestion-reject | Reject | [answers/obj-lb-contract-review-clause-reject-suggestion.md](../answers/obj-lb-contract-review-clause-reject-suggestion.md) |

<!-- made by build.py: end -->

## Screens

| id | screen | where | source |
|---|---|---|---|
| screen.intake-list | Intake list | the Intake item in the nav rail, route /intake | fe:App.tsx "element={<IntakeListScreen />}" |
| screen.request-form | New request form | a dialog over the Intake list, from Fill in a form | fe:clavia/intake/RequestForm.tsx "export default function RequestForm(" |
| screen.request-page | Request page | one request, route /intake/:requestId | fe:App.tsx "element={<RequestPage />}" |
| screen.requester-portal | Requester view | route /intake/:requestId/requester, outside the shell, so no nav rail | fe:App.tsx "element={<RequesterPortal />}" |
| screen.request-artifact | Request preview in chat | the panel beside a chat thread, while the conversation fills a draft | fe:clavia/intake/RequestArtifact.tsx "export default function RequestArtifact(" |

## Controls

One hundred rows, in three groups:
**89 the code has today**, **6 controls the code no longer has**, and **5 targets with no code yet**.
A target row names the control that hosts it, and rests on the walkthrough of 2026-10-28 under
dec.2026-10-28.prototype-is-the-target, never on code.

A superseded row is a control the code no longer has. Three were taken out by LB-72, one, Reopen, by
LB-100, and two, Follow on the row menu and on the request page, by LB-90 (PR #120); LB-100 and LB-90 took
theirs out because the PM decided they should not be there. Its id and its row both stay,
so that a reader who meets it in an old screenshot, or on the action page that still names it, is told
here that it is gone rather than left to guess; the change note on Intake's move to the `legal_*`
objects is where the PM's choice of 2026-10-29 to keep both layers on the record is written down. Of
the 100, 26 name an action.

**Four rows left the groups they were in on 2026-10-30, because the code caught up.** Delete, on the
row menu and on the request menu, and the Cancelled status option moved from target to code; Check
again and Run the Routing Rules Again were read as gone and are not — the controls are there and reach
the live `Legal Intake` runs, and it is the automations their action cells name that are retired. Every
row below says which of the two it is in its own words.

Of the 89 the code has, **19 reach an automation today**: status 3, notes 4, assignment 2, deal team 2,
delete 2, create 1, re-route 1, check 1, document add 3. Follow reached one until LB-90 took both Follow
controls out; Upload Their Markup and Upload Our Revision were added to this index with LB-192's
document page, legal-document.add. Every one of the nineteen reaches an
automation of the agent team's `Legal Intake` or `Legal Document` set, and not one of them reaches any of
the five retired `LB \| intake.*`
(fe:data/automationTypes.ts "LB-72 replaced them with"). Every other row navigates, opens something,
or only changes what is on screen.

**The action column has been re-pointed, and it moved in three different ways.** The column names the
book's action, never the automation, which is why the three are not the same move:

* **Twenty-one cells now name a `legal_*` action.** The two status menus, Mark as Completed on both the
  row menu and the request menu, Cancelled, Reopen, the two Follow rows LB-90 took out, the two assignee pickers
  and the Deal Team's Remove all name legal-activity.legal-intake-update-field; the two composer
  controls and Send Answer name legal-activity.legal-intake-add-note, and the request menu's Message
  names that one and Update Field both, because a message holding a question also parks the request on
  the person who asked; Add a stakeholder and the same
  Remove name legal-activity.legal-intake-change-deal-team; the two Deletes name legal-request.delete;
  the form's Submit names legal-intake-settings.legal-intake-create-request; and the three upload
  controls of the Documents tab name legal-document.add.
* **One cell names a part-1-chat action.** The chat preview's Submit sends words into the conversation,
  and the turn that follows is what reaches an automation, so the cell names chat-thread.ask and the
  behaviour is written in that part, not here.
* **Four cells keep a retired action because the new layer has nothing to point at.** Re-routing and
  checking what is missing are the two of the five retired automations the Legal set replaced without
  the book writing the replacement down: there is no `legal-*` action page for either run. Two of the
  four rows are controls the code no longer has, and two — screen.request-page.more-reroute and
  screen.request-page.check-again — are live controls reaching the live `Legal Intake` run while the
  only page the book offers is the retired one. Replacing any of the four with `no action:` would
  strand the retired pages and tell a reader less than the truth; what is owed is a `legal-*` page for
  each of the two runs, and then this paragraph gets shorter.

**One action changes twenty fields, so the cell alone no longer says what a control does.**
`Legal Intake \| Update Field` is a single action that sets any one of twenty named fields
(be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_8.json "title | status | stage | assignee | urgent | due | followers"),
so ten cells here name it and no two of them do the same thing. Every row that names it says which
field it sets, and that sentence, not the action id, is what tells two of them apart.

Of those twenty fields, **an Intake control can reach exactly three**: `status`, `assignee` and
`waitingOn`. The wrapper the screens call declares eleven (fe:data/intakeActions.ts "export type LegalField ="),
and eight of the eleven have no control on any screen — `followers` was reachable while a Follow button
wrote it and is not since LB-90 (PR #120) took both Follow controls out, and `waitingOn` stopped being one when LB-177 put
screen.request-page.more-message on the request menu; `removed` is reachable from nothing, because Delete
is a run of its own now and nothing in the app sets that flag; and `title`, `stage`, `urgent`, `due`,
`paper` and `type` are reachable from no Intake screen at all. So the arrival of one
twenty-field action did not widen what a person can do here; it narrowed five old actions into one and
left most of it unreachable.

A control that reaches no action still says `no action: <reason>`, as it always did. Where that reason
is that the control draws but does nothing, conv.not-built-yet names the shape it is.

Not every move a reader sees on a request has a row here. actor.clavia moves the status itself when it
starts work on a request, with nobody pressing anything, as the PM settled on 2026-10-28
(pm:answers.md "routing leaves the status alone and Clavia moves it itself when it starts work"). It
is a start with no control, so this index holds no row for it; the action page carries it.

### Intake list

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.intake-settings | Intake settings (the aria-label of the cog) | top right, beside New Request | no action: navigates to /settings/rules, the Intake settings area, which is part-9 and not written this run | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "Intake settings" |
| screen.intake-list.new-request | New Request | top right of the list | no action: opens the two-ways menu under it | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "New Request" |
| screen.intake-list.new-with-ai | Submit with AI | first item of the New Request menu | no action: navigates to /assistant, the Clavia Intake agent. Since LB-99 (dec.2026-10-29.submit-with-ai-opens-the-agent) the agent stores the draft and submits it through Create Request, so the conversation ends in a real request; it no longer opens the simulated chat thread | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx "Submit with AI" |
| screen.intake-list.new-with-form | Fill in a form | second item of the New Request menu | no action: opens screen.request-form | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx "Fill in a form" |
| screen.intake-list.view-picker | the current view's name and how many requests it lists, for example Open 14 | top left of the list | no action: opens the view menu, where every view shows its own count, each a one-row server read of that view with the filters ticked now | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "{VIEWS.find((v) => v.k === view)!.label}" · fe:clavia/intake/IntakeListScreen.tsx "<Count filters={filters}" |
| screen.intake-list.view-open | Open | the view menu | no action: sets the server view filter to open | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "k: 'open', label: 'Open'" |
| screen.intake-list.view-unassigned | Unassigned | the view menu | no action: sets the server view filter to unassigned | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "k: 'unassigned', label: 'Unassigned'" |
| screen.intake-list.view-mine | Assigned to Me | the view menu | no action: sets the server view filter to mine | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "k: 'mine', label: 'Assigned to Me'" |
| screen.intake-list.view-following | Following | the view menu | no action: sets the server view filter to following, which since LB-90 narrows on the deal team: the requests where the signed-in person is on the deal team and is not the one it is assigned to, as legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both says. The request's own list of followers is no longer read. Adding somebody as a stakeholder is what puts a request in their view | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "k: 'following', label: 'Following'" · fe:data/intakeRecords.ts "property: 'properties.dealTeam.userId'" · fe:data/intakeRecords.ts "property: 'properties.assignee', filter: { operator: 'NOT_EQUAL' as const, value: myId }" |
| screen.intake-list.view-all | All | the view menu | no action: sets the server view filter to all | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "k: 'all', label: 'All'" |
| screen.intake-list.filter-type | Type | **gone from the code, and gone on purpose.** The PM's list of filters is Status, Assigned to, Submitted by, Source and Due, with no Type, and the Type column went with it, so the list now draws the columns the PM named and the reference draws. The row stays as the record of a control that was | no action: nothing to press | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "A table of every request: number, title, status, owner, who asked, created date, due date, and the channel it came from" |
| screen.intake-list.filter-status | Status, or Status: In progress once ticked | the filter bar above the table, first | no action: opens the Status filter menu: New, In progress, Waiting, Done and Cancelled, each with its status mark and its count | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "Status: New, In progress, Waiting, Completed." · fe:clavia/intake/IntakeListScreen.tsx "{ key: 'statuses', label: 'Status' }" |
| screen.intake-list.filter-source | Source, or Source: Outlook +1 once ticked | the filter bar above the table, fourth | no action: opens the Source filter menu, each source with its logo and its count. Form and chat are not choices of their own: they say Manual, and the one Manual choice lists all three (kind.legal-request-source) | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "{ key: 'sources', label: 'Source' }" |
| screen.intake-list.filter-assigned-to | Assigned to, or Assigned to: Grace Coleman +1 once ticked | the filter bar above the table, second | no action: opens the assignee filter menu: Unassigned first, then you marked (You), then every user of the app, each with its count and no search box. Unassigned stands alone: ticking it clears the people and ticking a person clears it, because the read can only AND its filters | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "{ key: 'assignees', label: 'Assigned to' }" |
| screen.intake-list.filter-submitted-by | Submitted by, or Submitted by: Priya Shah once ticked | the filter bar above the table, third | no action: opens the submitter filter menu, you first and marked (You), each with its count | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "{ key: 'submitters', label: 'Submitted by' }" |
| screen.intake-list.filter-option-tick | the option's own label, for example In progress, with how many requests it would list | inside any of the five filter menus | no action: adds or removes one value from the server filter. Due takes one window at a time | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "onToggle={(v) => narrow(key, v)}" |
| screen.intake-list.clear-filters | Clear filters | the filter bar, once something is ticked | no action: empties all five filter sets | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "Clear filters" |
| screen.intake-list.search | Search intake (the placeholder and the aria-label) | top of the list, rendered by the shared list table | no action: sends a server search after a 300 ms pause | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "Search intake" |
| screen.intake-list.prev-page | Previous | **gone from the code, and gone on purpose.** The PM asked on 2026-11-02 for the list to load as you scroll instead of page by page (see feat.intake-list.scope.paging). The row stays as the record of a control that was | no action: nothing to press | actor.lawyer, actor.legal-admin | pm:request-2026-11-02-infinite-scroll-lists.md "converting the page-based pagination currently implemented to infinite scroll-based pagination" |
| screen.intake-list.next-page | Next | **gone from the code, and gone on purpose**, with Previous: see screen.intake-list.prev-page | no action: nothing to press | actor.lawyer, actor.legal-admin | pm:request-2026-11-02-infinite-scroll-lists.md "converting the page-based pagination currently implemented to infinite scroll-based pagination" |
| screen.intake-list.list-end | no words while rows are drawn; Loading more… while a read is out; More could not be loaded. with Retry when one failed | the foot of the table | no action: the end of the table coming within about a screen of view reads the next batch of 25; Retry reads a failed batch again | actor.lawyer, actor.legal-admin | pm:request-2026-11-02-infinite-scroll-lists.md "Shouldn't that loading be done before I reach at bottom itself?" · fe:clavia/shared/ScrollMore.tsx "rootMargin: '800px'" · fe:clavia/shared/ScrollMore.tsx "Loading more…" |
| screen.intake-list.row-open-link | the row itself, which shows no words of its own | every row of the table | no action: navigates to /intake/:requestKey, opening screen.request-page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "rowHref={(r) => `/intake/${r.request_key}`}" |
| screen.intake-list.row-more | More Actions (aria-label) | the kebab at the end of every row, rendered by the shared list table | no action: opens the row menu | actor.lawyer, actor.legal-admin | fe:clavia/shared/ListPage.tsx "More Actions" |
| screen.intake-list.row-open | Open | the row menu, first, with the panel glyph | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "label: 'Open', icon: 'files'" |
| screen.intake-list.row-mark-completed | Mark as Completed | the row menu, while the request is not done | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "label: 'Mark as Completed', icon: 'use'" |
| screen.intake-list.row-reopen | Reopen | **gone from the code, and gone on purpose.** The PM answered q.obj-lb-request-reopen-a-done-request on 2026-10-28 with Done is the end, and LB-100 took the item off the menu; a closed row's menu now offers Open and nothing else, and the code says so where the item used to sit. It came off a **cancelled** request too, not only a done one, because the one test the item hung on is false for both — so the control that was offering to reopen a cancelled request has gone with it. There is nothing to press and nothing is called; the action id stays in this row because the row is now the record of an item that was | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx "NO REOPEN. A request that is finished stays finished" · fe:clavia/intake/IntakeListScreen.tsx "...(isOpen(r)" · pm:answers.md "no: Done is the end, and Reopen is taken off the row menu" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json "'waiting': ['progress', 'done'], 'done': []]" |
| screen.intake-list.status-button | the request's status, for example Out for signature | the status cell of every row, with one glyph and colour per status | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx "{labelOf(REQUEST_STATUS_LABEL, st)}" |
| screen.intake-list.status-option | New, Drafting, Negotiation, Waiting, Out for signature, Signed or Cancelled | the status menu, which the list and the request page share. All seven options are drawn on every request, whatever it is on now, the current one ticked. They are the store's own seven statuses by their own values (legal-request.s.new, .drafting, .negotiation, .waiting, .signature, .done, .cancelled), so the option picked is the value sent; the menu used to offer four words over them, drawing drafting, negotiation and signature alike as an In progress no record has ever held, and calling the finished one Done where the store calls it Signed. The eighth stored value, `draft`, is not offered: only the assistant's draft run writes it and nothing moves a request back to it | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx "name: labelOf(REQUEST_STATUS_LABEL, k)" · fe:clavia/intake/common.tsx "export const REQUEST_STATUSES" |
| screen.intake-list.assignee-button | the assignee's name, or Unassigned | the owner cell of every row | no action: opens the assignee menu, which lists the legal side and offers Unassign under them, and whose options are screen.intake-list.assignee-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx ">Unassigned</span>}" |
| screen.intake-list.assignee-reroute | Run the routing rules again | **gone from the code: a control of the superseded layer**, kept under the rule set out above the tables. LB-72 took the re-route item out of the assignee menu, which now holds the legal person list instead, and that list is screen.intake-list.assignee-option. No screen reaches `intake.route_request` any more | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts "The five retired intake automations" |
| screen.intake-list.row-follow | Follow, or Unfollow on a request you follow | **gone from the code, and gone on purpose.** It was the row menu's second item, the request page's own toggle written to the request's followers list. The PM ruled on 2026-10-30 that following is being a stakeholder and that no Follow control is to be built, and LB-90 (PR #120) took the item off the menu, and the code says so where the item used to sit. Adding a stakeholder on the request page's Deal Team tab is the Follow control now. There is nothing to press and nothing is called; the action id stays in this row because the row is now the record of an item that was | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:answers.md "no Follow control is to be built" · fe:clavia/intake/IntakeListScreen.tsx "NO FOLLOW (LB-90). Following is being a stakeholder, so Add a stakeholder on the" |
| screen.intake-list.row-delete | Delete Request | the last item of screen.intake-list.row-more, the row kebab, separated from the rest and drawn as a danger item so it is not a click away from Open. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30, and it is offered only to a lawyer or a legal admin. It never deletes on its own — picking it opens the same confirming dialog the request page uses, and the dialog's action is what calls `Legal Intake \| Delete Request`. What stands here is a permanent delete, not the `removed` flag: the PM answered on 2026-10-29 that the decision stands and the code was the one in the wrong, and nothing in the app sets that flag on a request any more | legal-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "Follow (get updates on it), Mark as Completed, and Delete" |
| screen.intake-list.assignee-option | one app user's name | the assignee menu, titled Assign an attorney, with a search box: one item per user of the app (dec.2026-10-31.intake-people-are-platform-users), the signed-in person first and marked You, the owner of the routing rule that matched it marked Suggested while nobody has it, the one who has it already marked, and a Remove assignee item under them which is this same control choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control). **This has code now and is no longer a target**: LB-72 put the person picker in and LB-126 gave it the search, the You mark and the suggestion, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. A routing rule still names a member, so its suggestion is that member's platform user, and a member with none suggests nobody | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx "const picker = people.users.map((u) => ({ id: u.id, name: u.name }))" · fe:clavia/intake/common.tsx "Assign to…" |
| screen.intake-list.view-needs-my-approval | Needs My Approval | target, no code yet: a sixth item inside screen.intake-list.view-picker, under dec.2026-10-28.prototype-is-the-target. The record already carries the approval fields the view would read | no action: sets the server view filter, as the five views that exist do | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "Open, Unassigned, Assigned to Me, Following, Needs My Approval, and All" |
| screen.intake-list.filter-due | Due, or Due: This week once ticked | the filter bar above the table, fifth. **Built**: it was a target under dec.2026-10-28.prototype-is-the-target. The windows are Overdue, Today, This week (tomorrow to Sunday), Next week (the seven days after) and Later, each with its count. One window at a time, because the read can only AND its filters. The PM's custom date range is not built | no action: adds a due window to the server filter | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "Due: Overdue, Today, This week, Next week, Later" · fe:clavia/intake/IntakeListScreen.tsx "{ key: 'due', label: 'Due' }" |

### New request form

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-form.close | Close (aria-label) | top right of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "Close" |
| screen.request-form.title | Request Title | first field of the dialog | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "Request Title" |
| screen.request-form.pick-templates | Our templates, or Add a template once one is picked | the Documents row of the dialog | no action: opens the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "{tpls.length ? 'Add a template' : 'Our templates'}" |
| screen.request-form.upload-their-paper | Their paper | the Documents row of the dialog | no action: opens the browser's own file chooser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "<b>Their paper</b>" |
| screen.request-form.template-search | Find a template… (the placeholder and the aria-label) | top of the template picker | no action: filters the template list in the browser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "Find a template…" |
| screen.request-form.template-row | the template's name | each row of the template picker | no action: ticks or unticks that template | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "{t.name}</span>" |
| screen.request-form.template-done | Done | bottom of the template picker | no action: closes the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "Done" |
| screen.request-form.remove-item | Remove <name> (aria-label) | the X on each chosen template or file | no action: drops that template or file from the draft, not from any stored request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "onClick={it.x}" |
| screen.request-form.counterparty | Counterparty Name | below the Documents row | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "Counterparty Name" |
| screen.request-form.address | Counterparty Address, marked Optional | below Counterparty Name | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "Counterparty Address" |
| screen.request-form.cancel | Cancel | bottom of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "Cancel" |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | bottom right of the dialog. The control is still here, but what it reaches changed: it now calls the agent team's `Legal Intake \| Create Request`, not the retired `intake.create_request` the named action page describes | legal-intake-settings.legal-intake-create-request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx "{isPending ? 'Submitting…' : upload.isUploading ? 'Uploading…' : 'Submit Request'}" |

### Request page

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.error-back | Back to Intake | the error state, when the read fails | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "Back to Intake" |
| screen.request-page.notfound-back | Back to Intake | the not-found state, when no such request is read | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "Back to Intake" |
| screen.request-page.show-document | Show document (aria-label) | the header, while the document pane is hidden | no action: unhides the right-hand document pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "Show document" |
| screen.request-page.back-to-intake | Intake | the breadcrumb at the top left | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "Intake" |
| screen.request-page.status-button | the request's status, for example Waiting | the header, beside the title | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "<StatusButton r={r} className=" |
| screen.request-page.more | More actions (aria-label) | the kebab at the top right | no action: opens the request menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "More" |
| screen.request-page.more-message | Message <the requester's first name> | the first item of screen.request-page.more, the request menu, with the reference's speech-bubble glyph, and drawn only when the request names a requester who is not the signed-in person — writing to yourself is not a thing to offer. **Built by LB-177**: the item opens a composer and writes nothing; the composer's `Post it to the request` is the one write. **It records and does not send.** It puts one reply on the thread addressed to the requester and tagged with the channel the request came in on, and `Legal Intake \| Add Note` holds no connector, no mail node and no Slack, so legal-activity.f.to and legal-activity.f.via are stored and read by nothing but this screen. The composer's own words say so — it names the channel and says no email and no message goes to it — and the toast says the line was recorded on the request for that person, who reads it there and in their own requester view; the reference's `Goes to Priya in Outlook` and `Sent to Priya in Outlook` are deliberately not copied. **A message holding a question mark also parks the request on the requester**: on a request already Waiting it writes the side, and on any other open status it moves the status to Waiting, which is the move that sets the side itself; a Done or Cancelled request is left alone and the composer says so before the press | legal-activity.legal-intake-add-note or legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | proto:src/modules-work.js "icon: 'ask', run: () => messageRequester()" · fe:clavia/intake/RequestPage.tsx "icon: 'ask' as const, run: () => setMsgOpen(true)" · fe:clavia/intake/RequestPage.tsx "Nothing is sent: no email, and no message in" · fe:clavia/intake/RequestPage.tsx "if (asked) await waitOnRequester()" |
| screen.request-page.more-reroute | Run the routing rules again | the request menu, which holds these items today: screen.request-page.more-message when there is a requester to write to who is not you, screen.request-page.more-mark-completed while the request is open, screen.request-page.more-requester-view, screen.request-page.more-share, screen.request-page.more-copy-link, this one (after the reference's items, since the reference has no re-route) and, for a lawyer or a legal admin, a rule and Delete Request. **The control is in the code and is not superseded**: it reads Run the Routing Rules Again and calls the live `Legal Intake \| Route Request` with the request and an `again` flag, and a second press is guarded while the first run is out. What is retired is the automation this row's action names, not the control. The book has no action page for the live run — only the superseded layer's — so this cell names the retired page because it is the only one there is, and a `legal-*` routing page is owed | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts "the Legal Intake set and LB-74 deletes them" |
| screen.request-page.more-check | Check what is missing | **gone from the code: a control of the superseded layer**. It was an item of the request menu, which holds six items today and none of them checks. Asking for the check again is not gone from the product, only from this menu: screen.request-page.check-again does it from the What legal still needs block | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts "`check_details`, `change_status`, `post_activity`) are not here" |
| screen.request-page.more-requester-view | Open Requester View | the request menu | no action: navigates to /intake/:requestKey/requester, opening screen.requester-portal | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "label: 'Open Requester View', icon: 'open', run: () => navigate" |
| screen.request-page.more-share | Share | the request menu, after Open Requester View | no action: writes the page address to the clipboard and toasts Link copied. Anyone in legal can open it. It grants nobody anything: the page is already open to everyone in legal | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "Share, Copy Link, and Delete Request" · fe:clavia/intake/RequestPage.tsx "label: 'Share', icon: 'share'" |
| screen.request-page.more-copy-link | Copy Link | the request menu | no action: writes the page address to the clipboard and toasts Link copied | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "label: 'Copy Link', icon: 'copy', run: () => navigator.clipboard" |
| screen.request-page.assignee-button | the assignee's name, or Unassigned | the header, under the title | no action: opens the assignee menu, whose options are screen.request-page.assignee-option. The list and the request page share one `AssigneeButton` | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "<AssigneeButton r={r} people={people} />" |
| screen.request-page.follow | Follow, and Unfollow once it is on | **gone from the code, and gone on purpose.** It sat in the header beside screen.request-page.assignee-button and added the signed-in person to the request's list of followers, or took them off it. The PM ruled on 2026-10-30 that following is being a stakeholder and that no Follow control is to be built, and LB-90 (PR #120) took the button out; the code says so where it used to sit. Adding a stakeholder on the Deal Team tab is the Follow control now, and the Following view reads the deal team. There is nothing to press and nothing is called; the action id stays in this row because the row is now the record of a control that was | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin, actor.requester | pm:answers.md "Add a stakeholder is the Follow control" · fe:clavia/intake/RequestPage.tsx "NO FOLLOW BUTTON (LB-90). Following is being a stakeholder, so Add a" |
| screen.request-page.tab-overview | Overview | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "'summary', 'Overview'" |
| screen.request-page.tab-documents | Documents | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "'docs', 'Documents'" |
| screen.request-page.tab-details | Details | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "'details', 'Details'" |
| screen.request-page.tab-deal-team | Deal Team | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "'team', 'Deal Team'" |
| screen.request-page.tab-activity | Activity | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "'activity', 'Activity'" |
| screen.request-page.ai-summary-toggle | AI Summary | the top of the Overview tab | no action: folds the AI summary open or shut | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "<span>AI Summary</span>" |
| screen.request-page.check-again | Check again, and Checking… while it runs | the What legal still needs block on the request page. **The control is in the code and is not superseded**: LB-86 put the button back, and pressing it calls the live `Legal Intake \| Check Details` against the workspace's checklist for this request's type, the label reading Checking… while the run is out. As with re-routing, what is retired is the automation this row's action names and not the control; the book has no action page for the live run, so this cell names the superseded layer's because it is the only one there is, and a `legal-*` check page is owed | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "What legal still needs" |
| screen.request-page.docs-view-all | View all | the recent-documents block of the Overview tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "View all" |
| screen.request-page.activity-view-all | View all | the recent-activity block of the Overview tab | no action: switches to the Activity tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "View all" |
| screen.request-page.details-documents-link | the count, for example 2 documents | the Details tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "cell('Documents', docs.length ? plural(docs.length, 'document') : null, () => setTab('docs'))" |
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | the bottom of the Documents tab | legal-document.add | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "addingDoc ? 'Adding…' : 'Upload a document'" · fe:clavia/intake/RequestPage.tsx "const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })" |
| screen.request-page.upload-their-markup | Upload Their Markup | a document's ⋯ menu on the Documents tab | legal-document.add | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "label: 'Upload Their Markup'," |
| screen.request-page.upload-our-revision | Upload Our Revision | a document's ⋯ menu on the Documents tab | legal-document.add | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "label: 'Upload Our Revision'," |
| screen.request-page.doc-row | the document's short title | each row of the Documents tab and of the recent-documents block | no action: shows that document in the right-hand pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "data-doc={d.id}" |
| screen.request-page.doc-version-badge | v<n> | inside a document row | no action: opens the version list of that document, the same list as screen.request-page.version-menu-item, and shows the document in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "aria-label={`Versions of ${d.title}`}" |
| screen.request-page.say-reply | Reply to <the requester's first name> | the switch above the composer, under the Activity tab | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "['reply', `Reply to ${eventCtx.first}`]" |
| screen.request-page.say-comment | Comment | **gone from the code: a control of the superseded layer**. The composer's kind picker offers two kinds today, screen.request-page.say-reply and screen.request-page.say-note, because `Legal Intake \| Add Note` writes those two only | no action: it picked what the composer would post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "kind: sayKind, text, mentions" |
| screen.request-page.say-note | Internal note | the switch above the composer | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "['note', 'Internal note']" |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | the composer, under the Activity tab | legal-activity.legal-intake-add-note | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "placeholder={sayKind === 'reply' ? `Write to ${eventCtx.first}` : 'Add a comment'}" |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | the composer's send button | legal-activity.legal-intake-add-note | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "onClick={() => void say()}" |
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: since LB-81 it navigates to this request's own ask screen on Enter, carrying the typed words in the address, and starts no conversation on the master chat (chat-thread.start.r.a-request-page-ask-leaves-this-surface) | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" · fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}" |
| screen.request-page.doc-switcher | the open document's short title | the toolbar of the document pane | no action: opens the document list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "setMenu({ anchor: e.currentTarget, kind: 'doc' })" |
| screen.request-page.doc-menu-item | <title>, and under it v<n> · <when> | the document list, one row per document with its file tile, the one on show ticked | no action: shows that document in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "name: shortTitle(d, cpName)" |
| screen.request-page.version-switcher | v<n> | the toolbar of the document pane | no action: opens the version list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "v{at + 1}" |
| screen.request-page.version-menu-item | v<n>, <name> (· Latest on the newest), and under it <when> · <who> | the version list, newest first, the one on show ticked | no action: shows that version in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx ">v{i + 1}</span>" |
| screen.request-page.download | Download (aria-label), and Download on the document's ⋯ menu for the newest version | the toolbar of the document pane | legal-document.download | actor.lawyer, actor.legal-admin, actor.requester, actor.stakeholder | fe:clavia/intake/RequestPage.tsx "disabled={wordGate.busy} onClick={() => download(doc, ver)}" |
| screen.request-page.email-outlook | Email with Outlook (aria-label) | the toolbar of the document pane, drawn only for the request's assignee or a legal admin (the Admin app role) | no action: opens the Email with Outlook modal at its Compose step. **Built** 2026-11-01; the modal's own Review, Back, Open in Outlook, Cancel and backdrop controls are the next five rows, under dec.2026-11-01.email-with-outlook-is-the-spec | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "canEmail(signedIn, r.assignee_user_id)" · fe:clavia/intake/RequestPage.tsx "Email with Outlook" |
| screen.request-page.email-compose-review | Review | the footer of the modal's Compose step, enabled only with ≥ 1 recipient, ≥ 1 attachment, a subject, and a typed message that names nothing unattached | no action: swaps the modal body to Review | actor.lawyer, actor.legal-admin | pm:request-2026-11-01-email-with-outlook.md "two-step modal (Compose → Review) that ends by handing a ready draft to Outlook" · fe:clavia/intake/EmailWithOutlook.tsx "disabled={!canReview}" |
| screen.request-page.email-review-back | Back | the footer of the modal's Review step | no action: returns the modal to Compose with all edits intact | actor.lawyer, actor.legal-admin | pm:request-2026-11-01-email-with-outlook.md "two-step modal (Compose → Review) that ends by handing a ready draft to Outlook" · fe:clavia/intake/EmailWithOutlook.tsx "onClick={() => setStage('compose')}" |
| screen.request-page.email-review-open-in-outlook | Open in Outlook | target, no code yet: the footer of the modal's Review step | legal-email.create | actor.lawyer, actor.legal-admin | pm:request-2026-11-01-email-with-outlook.md "two-step modal (Compose → Review) that ends by handing a ready draft to Outlook" |
| screen.request-page.email-cancel | Cancel, or × / Esc | the modal's own footer and chrome, on either step (Esc on Review goes back to Compose) | no action: closes the modal and discards the draft; asks "Discard this email?" first when the subject or message has been edited by hand (G3's fix), otherwise closes at once | actor.lawyer, actor.legal-admin | pm:request-2026-11-01-email-with-outlook.md "two-step modal (Compose → Review) that ends by handing a ready draft to Outlook" · fe:clavia/intake/EmailWithOutlook.tsx "Discard this email?" |
| screen.request-page.email-backdrop | the dimmed page behind the modal | outside the modal's own chrome, on either step | no action: does nothing (G3's fix); only Cancel, × or Esc can close the modal | actor.lawyer, actor.legal-admin | pm:request-2026-11-01-email-with-outlook.md "Gaps and bugs in the prototype" · fe:clavia/intake/EmailWithOutlook.tsx "backdrop={false}" |
| screen.request-page.open-in-word | Open in Word, or Open in Word (read only) on a locked document | the toolbar of the document pane and the document row's ⋯ menu, drawn for a lawyer or a legal admin only. It calls Legal Document \| SharePoint `op: "open"` and opens the document's one SharePoint file in Word for the web, in a new tab; with no SharePoint in the workspace it gives the Word copy instead (legal-document.download) | legal-document.open-in-editor | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "const wordLabel = (d: IntakeDocument) => (d.locked ? 'Open in Word (read only)' : 'Open in Word')" |
| screen.request-page.reconnect-editor | Reconnect, inside a "Not syncing, reconnect" band | target, no code yet: the document pane, beside the "Editing in Word since …" band, while the editor connector's token has expired. Neither the band nor the control exists today | legal-document.reconnect-editor | actor.lawyer, actor.legal-admin | pm:request-2026-10-31-sharepoint.md "make workflows to fetch comments from Word or send them there" |
| screen.request-page.hide-document | Close the document (aria-label), an × with the tip "Close", last in the toolbar | the toolbar of the document pane | no action: hides the right-hand document pane, and the comments pane with it | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "Close the document" |
| screen.request-page.comments-toggle | Show the comments, or Hide the comments (aria-label), with the open-thread count on it | the toolbar of the document pane | no action: opens or closes the comments pane. The pane lists only the threads this person may read (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned), read through `Legal Intake \| List Comments (gated)`, and leaves out the threads of a deleted document | actor.lawyer, actor.legal-admin, actor.requester, actor.stakeholder | fe:clavia/intake/RequestPage.tsx "aria-label={cmtPane ? 'Hide the comments' : 'Show the comments'}" |
| screen.request-page.comment-add | + Comment | the head of the comments pane, drawn for legal only (the Legal or Admin app role, decided by Harshal Kotti, 2026-11-01) | no action: opens a new thread's composer; sending calls `Legal Intake \| Change Comment` `op: "add"`, which refuses anyone else with "only legal can start a comment thread; you can reply to a comment that mentions you" | actor.lawyer, actor.legal-admin | fe:clavia/intake/CommentsPane.tsx "{legal && (" |
| screen.request-page.comment-on-selection | Comment, on a small button beside selected text | over the document, drawn for legal only | no action: opens a new thread's composer on the selected words | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "{selected && legal && (" |
| screen.request-page.comment-reply | Reply, under the @mention or reply box | the foot of a thread, drawn for legal on every thread and for anyone else only on a thread that mentions them or that they wrote | no action: calls `Legal Intake \| Change Comment` `op: "reply"`; the server refuses any other reply with "you can reply only to a comment that mentions you" | actor.lawyer, actor.legal-admin, actor.requester, actor.stakeholder | fe:clavia/intake/CommentsPane.tsx "canReply={mayReply(comment, legal, meId)}" |
| screen.request-page.comment-status | the thread's tick box, its status menu and its ⋯ Resolve or Reopen | the head of a thread, live for legal on every thread and for anyone else only on a thread they wrote; for everyone else the tick and the status are drawn but do nothing | no action: calls `Legal Intake \| Change Comment` `op: "resolve"`, `"reopen"` or `"status"`; the server refuses anyone else with "only legal can resolve or reopen a comment" | actor.lawyer, actor.legal-admin, actor.requester, actor.stakeholder | fe:clavia/intake/CommentsPane.tsx "{canChangeStatus ? (" |
| screen.request-page.back-to-latest | Back to v<n> | the document pane, while an older version is shown | no action: returns the pane to the newest version | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "Back to v{latestI + 1}" |
| screen.request-page.more-mark-completed | Mark as Completed | the first item of screen.request-page.more, the request menu, with the tick glyph, while the request is open. **Built**: it was a target under dec.2026-10-28.prototype-is-the-target. It is the status control's own move to Done, with the same guards and the same toast, so it is a shortcut to a move the app already makes, not a new one | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "menu: Mark as Completed, Open Requester View, Share, Copy Link, and Delete Request" · fe:clavia/intake/RequestPage.tsx "label: 'Mark as Completed', icon: 'use' as const" |
| screen.request-page.more-delete | Delete Request | the last item of screen.request-page.more, the request menu, after a rule and drawn as a danger item. **This has code now and is no longer a target**: ae288f3 built it on 2026-10-30, for a lawyer or a legal admin only. The item itself deletes nothing — it opens the confirming dialog, whose title asks `Delete <request key> for good?` and whose words name the requester and say the thread and the replies that person can read go too, as legal-request.delete.t.menu-item requires; `Delete it for good` is what calls the automation and `Keep this request` closes it. The dialog's state is held on the page rather than in the menu, because the menu unmounts on select. The permanent delete the PM kept on 2026-10-29 is what runs here; the `removed` flag is set by nothing in the app | legal-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md "Copy Link, and Delete Request." |
| screen.request-page.assignee-option | one app user's name | the same assignee menu, with its search, You and Suggested marks and Remove assignee item, reached from screen.request-page.assignee-button. **This has code now and is no longer a target**, on the same LB-72 change as screen.intake-list.assignee-option, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. Picking a person calls `Legal Intake \| Update Field` on the `assignee` field, which is the write the named action page describes being done by a retired automation | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx "remove={hasOne ? { label: 'Remove assignee', run: () => void assign(r, null) } : undefined}" |
| screen.request-page.status-option-cancelled | Cancelled | the last option inside screen.intake-list.status-option, the shared status menu, so it is on the list and on the request page alike. **This has code now and is no longer a target**: the record declares `cancelled` among its stored values and the menu is built from the whole list of seven. What the PM asked for is not all built. The answer of 2026-10-28 was that Cancelled be offered **from the open statuses only, and never on a request that is finished**; the menu draws every option on every request, so a Done request is still offered Cancelled. legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one is the rule that says what should happen, and closing the gap is the developers' work | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:answers.md "add it, and allow it from New, In progress and Waiting but not from Done" · pm:request-2026-10-28.md "New, In progress, Waiting, Completed, Cancelled" |
| screen.request-page.add-stakeholder | Add a stakeholder, over a searchable picker of people | the foot of the Deal Team tab, screen.request-page.tab-deal-team. **This has code now and is no longer a target**: LB-92 built it, and picking a person calls `Legal Intake \| Change Deal Team` at once, with no title and no side, so the entry gets no title and the automation's default side, business; nothing on the screen asks for them. The picker offers **every user of the app not on the deal team already**, by the platform user id the automation takes (dec.2026-10-31.intake-people-are-platform-users), and when everybody is on it already it says so in words instead of showing an empty picker. The tab also carries a Remove on each row the store kept an id for — screen.request-page.remove-stakeholder. The PM settled on 2026-10-29 that a deal-team member is a list on the request, not a person row | legal-activity.legal-intake-change-deal-team | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "<span>Add a stakeholder</span>" · fe:clavia/intake/RequestPage.tsx "Find someone…" · fe:clavia/intake/RequestPage.tsx "onPick={(id) => void changeTeam('add', id)}" · fe:clavia/intake/RequestPage.tsx "return people.users.filter((u) => !already.has(u.id))" · pm:request-2026-10-28.md "Deal Team: The people involved, plus" |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | a ⋯ on every Deal Team row. Remove on a deal-team row the store kept a platform user id for calls `Legal Intake \| Change Deal Team` with that id and a remove. On the row of the person who has the request it unassigns them, through the same write as screen.request-page.assignee-option. On the row of the person who asked, and on a deal-team row kept with no id, Remove is shown but cannot be picked, and its tooltip says why | legal-activity.legal-intake-change-deal-team or legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "aria-label={`More for ${p.name}`}" · fe:clavia/intake/RequestPage.tsx "const { userId } = row.remove" · fe:clavia/intake/RequestPage.tsx "if (row.remove === 'assignee') return { ...base, run: () => void assign(r, null) }" · fe:clavia/intake/RequestPage.tsx "They asked for this request, so they stay on it." |
| screen.request-page.rename-document | Rename | the document pane's ⋯ menu (`menu?.kind === 'docdots'`) | legal-document.update | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "label: 'Rename'," · fe:clavia/intake/RequestPage.tsx "run: () => setRenameDoc({ d, anchor: menu.anchor })," · fe:clavia/intake/RequestPage.tsx "await changeDocument({ documentId: d.id, op: 'rename', title })" |
| screen.request-page.rename-version | Rename a Version | the same ⋯ menu, offered only when the document has more than one version | legal-document.update | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "label: 'Rename a Version'," · fe:clavia/intake/RequestPage.tsx "run: () => setVerRenameMode({ d, anchor: menu.anchor })," · fe:clavia/intake/RequestPage.tsx "await changeDocument({ documentId: d.id, op: 'rename', version: n, name })" |
| screen.request-page.delete-document | Delete | the same ⋯ menu, drawn as a danger item | legal-document.delete | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "{ label: 'Delete', icon: 'trash' as const, danger: true, run: () => void doDeleteDoc(d) }," · fe:clavia/intake/RequestPage.tsx "await changeDocument({ documentId: d.id, op: 'delete' })" |

### Requester view

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.requester-portal.exit | Exit requester view | the banner at the top, for the lawyer previewing it | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequesterPortal.tsx "Exit requester view" |
| screen.requester-portal.answer-box | Your answer (the placeholder and the aria-label) | the messages area | no action: a text area. Enter does not send | actor.requester | fe:clavia/intake/RequesterPortal.tsx "Your answer" |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | under the answer box | legal-activity.legal-intake-add-note | actor.requester | fe:clavia/intake/RequesterPortal.tsx "{isPending ? 'Sending…' : 'Send Answer'}" |
| screen.requester-portal.comment-reply | Reply, under the @mention or reply box of a comment | the Comments section, which lists only the comments that mention this person or that they wrote, each under its document's name and version; empty, it says No comments for you | no action: calls `Legal Intake \| Change Comment` `op: "reply"`, the same as screen.request-page.comment-reply | actor.requester, actor.stakeholder | fe:clavia/intake/RequesterPortal.tsx "canReply={mayReply(c, isLegal, meId)}" |
| screen.requester-portal.tracker-step | one step of the tracker, for example Drafting | target, no code yet: the step list above the documents, which today draws one item, the stage the request is on, and only while a stage is stored, under dec.2026-10-28.prototype-is-the-target. The target draws the whole path with the current step marked | no action: a step marks where the request is; nothing is clickable | actor.requester | pm:request-2026-10-28.md "a progress tracker: Intake → Drafting → Negotiation → Signing → Signed" |

### Request preview in chat

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | the bottom of the preview panel. It sends the literal words Submit the request into the conversation, and the chat turn that follows is what reaches the automation. The action belongs to part-1-chat | chat-thread.ask | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx "{st.done ? `Open ${st.done}` : 'Submit Request'}" |
| screen.request-artifact.open-request | Open <request key> | the same button, once the draft has been sent | no action: navigates to /intake/:requestKey | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx "st.done ? navigate(`/intake/${st.done}`)" |

### No stub left, and two controls that now do their job

screen.request-page.email-outlook is built (2026-11-01). For the request's assignee or a legal
admin it opens Email with Outlook, and Open in Outlook puts a draft in Outlook through Legal Email
\| Create (fe:clavia/intake/EmailWithOutlook.tsx "onClick={() => void openInOutlook()}").
Clavia never sends. [legal-email.create](legal-email/create.md) holds the rules.

screen.request-page.open-in-word is built (2026-11-01). For a lawyer or a legal admin it opens the
document's one SharePoint file through Legal Document \| SharePoint (fe:clavia/intake/RequestPage.tsx "...(legal ? [{ label: wordLabel(d), img: word, disabled: !v || wordGate.busy, run: () => v && openWord(d, v) }] : []),");
anyone else is not offered it. While a file is open in Word the document row says "Editing in Word
since … by …", and the page re-reads the documents and comments so Word's changes show without a
reload. [legal-document.open-in-editor](legal-document/open-in-editor.md) holds the rules.

This page called four controls stubs before LB-72, and three of those four have stopped being
pure stubs. screen.request-page.upload-document now really uploads and really writes, through
`Legal Document \| Add`, and its row above says so. screen.request-page.download now runs
[legal-document.download](legal-document/download.md): a Word copy made for the person who pressed it, with
the comments they may read, and the stored file as it is for a signed copy or a PDF.

screen.request-page.download and screen.request-page.open-in-word are the only Intake rows the
reader's inventory already held, both marked browser only. Their ids here are the inventory's own.

### Dead code: no control row exists for it

`app/src/clavia/intake/compare.ts` and `app/src/clavia/intake/CompareDialog.tsx` are imported nowhere
in `app/src`: the only hit on the dialog's name is its own declaration, and the dialog does not import
the comparison file either. Neither file reaches a screen, so this page defines **no compare control**,
and nobody should write a page for one. Should an import appear later, its controls are read fresh from
the code.

## Screen cases
| id | case | rule, example or reason |
|---|---|---|
| screen.intake-list.k.figures | figures | legal-request.r.the-intake-list-counts-what-the-server-counts |
| screen.intake-list.k.before-first-answer | before-first-answer | legal-request.r.the-intake-list-loads-in-three-reads |
| screen.intake-list.k.loads-in-pieces | loads-in-pieces | legal-request.r.the-intake-list-loads-in-three-reads |
| screen.intake-list.k.partly-loaded | partly-loaded | legal-request.r.the-intake-list-loads-in-three-reads |
| screen.intake-list.k.piece-fails | piece-fails | n/a: a failed first batch shows Intake could not be loaded, a later one shows More could not be loaded with Retry, a failed count keeps its last number or shows a dash, and a failed people read leaves the people menus empty |
| screen.intake-list.k.direct-link | direct-link | legal-request.x.a-shared-link-opens-the-same-list |
| screen.intake-list.k.filter-cleared | filter-cleared | legal-request.x.a-shared-link-opens-the-same-list |
| screen.request-form.k.figures | figures | legal-request.r.the-request-form-counts-the-templates-it-holds |
| screen.request-form.k.before-first-answer | before-first-answer | n/a: the form reads nothing from the server; its templates come from the app's own list in the browser, so it draws at once |
| screen.request-form.k.loads-in-pieces | loads-in-pieces | n/a: nothing on the form waits on a read |
| screen.request-page.k.figures | figures | legal-request.r.the-request-page-loads-the-request-first |
| screen.request-page.k.before-first-answer | before-first-answer | legal-request.r.the-request-page-loads-the-request-first |
| screen.request-page.k.loads-in-pieces | loads-in-pieces | legal-request.r.the-request-page-loads-the-request-first |
| screen.request-page.k.partly-loaded | partly-loaded | legal-request.r.the-request-page-loads-the-request-first |
| screen.request-page.k.piece-fails | piece-fails | n/a: the rest of the page still shows; a failed activity read shows its own error line, failed comments say they could not be read, and a failed documents read shows No documents yet |
| screen.request-page.k.direct-link | direct-link | legal-request.x.a-link-to-rq-1052-opens-it |
| screen.request-page.k.filter-cleared | filter-cleared | n/a: the request page has no filter to clear |
| screen.requester-portal.k.figures | figures | legal-request.r.the-requester-view-waits-for-who-is-looking |
| screen.requester-portal.k.before-first-answer | before-first-answer | legal-request.r.the-requester-view-waits-for-who-is-looking |
| screen.requester-portal.k.loads-in-pieces | loads-in-pieces | legal-request.r.the-requester-view-waits-for-who-is-looking |
| screen.requester-portal.k.partly-loaded | partly-loaded | legal-request.r.the-requester-view-waits-for-who-is-looking |
| screen.requester-portal.k.piece-fails | piece-fails | n/a: the rest of the page still shows; failed comments show their own error box, and a failed thread or documents read shows No messages yet or No documents yet |
| screen.requester-portal.k.direct-link | direct-link | legal-request.x.roger-opens-his-link |
| screen.requester-portal.k.filter-cleared | filter-cleared | n/a: the requester view has no filter to clear |
| screen.request-artifact.k.figures | figures | n/a: the preview shows no number or total, only the draft's own words and dates |
| screen.request-artifact.k.before-first-answer | before-first-answer | n/a: the preview reads nothing from the server; it draws the draft the browser holds, or a placeholder saying the request takes shape here before the draft has a type |
| screen.request-artifact.k.loads-in-pieces | loads-in-pieces | n/a: the draft is held whole in the browser, so nothing comes in pieces |
