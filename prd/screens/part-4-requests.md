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
The nav rail says it in its own words: fe:clavia/Shell.tsx:22 "Contracts is the module once called Requests;",
and the one rail entry for that route is fe:clavia/Shell.tsx:31 "{ to: '/requests', label: 'Contracts', icon: 'requests' },".

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when you press it.** Each control's action has one answer page.

| control | words shown | answer page |
|---|---|---|
| screen.intake-list.assignee-option | one legal member's full name, or their member key when the row carries no name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.row-delete | Delete | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.intake-list.row-follow | Follow | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, In progress, Waiting or Done | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | [answers/legal-intake-settings-legal-intake-create-request.md](../answers/legal-intake-settings-legal-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder, over a picker, a box asking what they do on this deal (its hint names an Account Executive), a Business-or-Legal choice, and Add | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) |
| screen.request-page.assignee-option | one legal member's full name, or their member key when the row carries no name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.check-again | Check again, and Checking… while it runs | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.follow | Follow, and Unfollow once it is on | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-check | Check what is missing | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.request-page.more-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.status-option-cancelled | Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |

<!-- made by build.py: end -->

## Screens

| id | screen | where | source |
|---|---|---|---|
| screen.intake-list | Intake list | the Intake item in the nav rail, route /intake | fe:App.tsx:88 "element={<IntakeListScreen />}" |
| screen.request-form | New request form | a dialog over the Intake list, from Fill in a form | fe:clavia/intake/RequestForm.tsx:109 "export default function RequestForm(" |
| screen.request-page | Request page | one request, route /intake/:requestId | fe:App.tsx:89 "element={<RequestPage />}" |
| screen.requester-portal | Requester view | route /intake/:requestId/requester, outside the shell, so no nav rail | fe:App.tsx:62 "element={<RequesterPortal />}" |
| screen.request-artifact | Request preview in chat | the panel beside a chat thread, while the conversation fills a draft | fe:clavia/intake/RequestArtifact.tsx:42 "export default function RequestArtifact(" |

## Controls

Ninety-seven rows, in three groups:
**83 the code has today**, **6 controls of the superseded layer**, and **8 targets with no code yet**.
A target row names the control that hosts it, and rests on the walkthrough of 2026-10-28 under
dec.2026-10-28.prototype-is-the-target, never on code.

A superseded row is a control the code no longer has. Five were taken out by LB-72 and one, Reopen, by
LB-100, which took it out because the PM decided it should not be there. Its id and its row both stay,
so that a reader who meets it in an old screenshot, or on the action page that still names it, is told
here that it is gone rather than left to guess; the open change note on Intake's move to the `legal_*`
objects is where the PM's choice of 2026-10-29 to keep both layers on the record is written down. Of
the 97, 21 name an action.

Of the 83 the code has, **12 reach an automation today**: status 2, notes 3, assignment 2, deal team 2,
create 1, document add 1, follow 1. Every one of the twelve reaches an automation of the agent team's `Legal Intake` or
`Legal Document` set, and not one of them reaches any of the five retired `LB \| intake.*`
(fe:data/automationTypes.ts:34 "LB-72 replaced them with"). The action column still points at pages
written about the retired set, and closing that is the open change note's job, not this index's: the
column names the book's action, never the automation. Every other row navigates, opens something, or
only changes what is on screen.

Not every move a reader sees on a request has a row here. actor.clavia moves the status itself when it
starts work on a request, with nobody pressing anything, as the PM settled on 2026-10-28
(pm:answers.md:13 "routing leaves the status alone and Clavia moves it itself when it starts work"). It
is a start with no control, so this index holds no row for it; the action page carries it.

### Intake list

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.intake-settings | Intake settings (the aria-label of the cog) | top right, beside New Request | no action: navigates to /settings/rules, the Intake settings area, which is part-9 and not written this run | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:283 "Intake settings" |
| screen.intake-list.new-request | New Request | top right of the list | no action: opens the two-ways menu under it | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:295 "New Request" |
| screen.intake-list.new-with-ai | Submit with AI | first item of the New Request menu | no action: navigates to /assistant, the Clavia Intake agent. Since LB-99 (dec.2026-10-29.submit-with-ai-opens-the-agent) the agent stores the draft and submits it through Create Request, so the conversation ends in a real request; it no longer opens the simulated chat thread | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx:201 "Submit with AI" |
| screen.intake-list.new-with-form | Fill in a form | second item of the New Request menu | no action: opens screen.request-form | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx:202 "Fill in a form" |
| screen.intake-list.view-picker | the current view's name, for example Open | top left of the list | no action: opens the view menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:161 "{VIEWS.find((v) => v.k === view)!.label}" |
| screen.intake-list.view-open | Open | the view menu | no action: sets the server view filter to open | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:43 "k: 'open', label: 'Open'" |
| screen.intake-list.view-unassigned | Unassigned | the view menu | no action: sets the server view filter to unassigned | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:44 "k: 'unassigned', label: 'Unassigned'" |
| screen.intake-list.view-mine | Assigned to Me | the view menu | no action: sets the server view filter to mine | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:45 "k: 'mine', label: 'Assigned to Me'" |
| screen.intake-list.view-following | Following | the view menu | no action: sets the server view filter to following, which narrows on the request's own list of followers, written by screen.request-page.follow since LB-90 and read through the same one accessor, so the view and the button cannot disagree | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:46 "k: 'following', label: 'Following'" · fe:data/intakeRecords.ts:1137 "property: 'properties.followers'" |
| screen.intake-list.view-all | All | the view menu | no action: sets the server view filter to all | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:47 "k: 'all', label: 'All'" |
| screen.intake-list.filter-type | Type | the filter bar above the table | no action: opens the Type filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:53 "key: 'types', label: 'Type'" |
| screen.intake-list.filter-source | Source | the filter bar above the table | no action: opens the Source filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:54 "key: 'sources', label: 'Source'" |
| screen.intake-list.filter-assigned-to | Assigned to | the filter bar above the table | no action: opens the assignee filter menu, which lists the legal members and has no search box | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:178 "{k === 'assignees' ? 'Assigned to'" |
| screen.intake-list.filter-submitted-by | Submitted by | the filter bar above the table | no action: opens the submitter filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:178 ": 'Submitted by'}" |
| screen.intake-list.filter-option-tick | the option's own label, for example NDA | inside any of the four filter menus | no action: adds or removes one value from the server filter | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:233 "onToggle={(code) => narrow(codeFilter.key, code)}" |
| screen.intake-list.clear-filters | Clear filters | the filter bar, once something is ticked | no action: empties all four filter sets | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:187 "Clear filters" |
| screen.intake-list.search | Search intake (the placeholder and the aria-label) | top of the list, rendered by the shared list table | no action: sends a server search after a 300 ms pause | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:307 "Search intake" |
| screen.intake-list.prev-page | Previous | under the table | no action: reads the previous page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:269 "Previous" |
| screen.intake-list.next-page | Next | under the table | no action: reads the next page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:272 "Next" |
| screen.intake-list.row-open-link | the row itself, which shows no words of its own | every row of the table | no action: navigates to /intake/:requestKey, opening screen.request-page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:310 "rowHref={(r) => `/intake/${r.request_key}`}" |
| screen.intake-list.row-more | More Actions (aria-label) | the kebab at the end of every row, rendered by the shared list table | no action: opens the row menu | actor.lawyer, actor.legal-admin | fe:clavia/shared/ListPage.tsx:418 "More Actions" |
| screen.intake-list.row-open | Open | the row menu | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:334 "label: 'Open', onSelect: () => navigate(" |
| screen.intake-list.row-mark-completed | Mark as Completed | the row menu, while the request is not done | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:349 "label: 'Mark as Completed', onSelect:" |
| screen.intake-list.row-reopen | Reopen | **gone from the code, and gone on purpose.** The PM answered q.obj-lb-request-reopen-a-done-request on 2026-10-28 with Done is the end, and LB-100 took the item off the menu; a closed row's menu now offers Open and nothing else, and the code says so where the item used to sit. It came off a **cancelled** request too, not only a done one, because the one test the item hung on is false for both — so the control that was offering to reopen a cancelled request has gone with it. There is nothing to press and nothing is called; the action id stays in this row because the row is now the record of an item that was | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:335 "NO REOPEN. A request that is finished stays finished" · fe:clavia/intake/IntakeListScreen.tsx:348 "...(isOpen(r)" · pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'waiting': ['progress', 'done'], 'done': []]" |
| screen.intake-list.status-button | the request's status, for example In progress | the status cell of every row | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:331 "{labelOf(REQUEST_STATUS_LABEL, st)}" |
| screen.intake-list.status-option | New, In progress, Waiting or Done | the status menu, which the list and the request page share | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:347 "name: labelOf(REQUEST_STATUS_LABEL, k)" |
| screen.intake-list.assignee-button | the assignee's name, or Unassigned | the owner cell of every row | no action: opens the assignee menu, which lists the legal side and offers Unassign under them, and whose options are screen.intake-list.assignee-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:439 ">Unassigned</span>}" |
| screen.intake-list.assignee-reroute | Run the routing rules again | **gone from the code: a control of the superseded layer**, kept under the rule set out above the tables. LB-72 took the re-route item out of the assignee menu, which now holds the legal person list instead, and that list is screen.intake-list.assignee-option. No screen reaches `intake.route_request` any more | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts:33 "The five retired intake automations" |
| screen.intake-list.row-follow | Follow | target, no code yet: inside screen.intake-list.row-more, the row kebab, under dec.2026-10-28.prototype-is-the-target. The row menu holds two items today, Open and Mark as Completed, and neither follows. **What is built is on the request page, not here**: LB-90 put the button at screen.request-page.follow, so following can be turned on and off, but only with the request open. The PM settled on 2026-10-29 that a follower is a list held on the request and not a person row of its own, replacing dec.2026-10-28.follower-is-a-person-row | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:38 "Follow (get updates on it), Mark as Completed, and Delete" |
| screen.intake-list.row-delete | Delete | target, no code yet: inside screen.intake-list.row-more, under dec.2026-10-28.prototype-is-the-target. The row menu holds two items today and neither deletes. `Legal Intake \| Update Field` takes a `removed` field, a soft delete with an Undo, but the PM answered on 2026-10-29 that the decision stands and the code is the one in the wrong, so Delete still means a permanent delete here and this row is not re-described as a soft one | legal-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:38 "Follow (get updates on it), Mark as Completed, and Delete" |
| screen.intake-list.assignee-option | one legal member's full name, or their member key when the row carries no name | the assignee menu, one item per member on the legal side, the one who has it already greyed out, and an Unassign item under them which is this same control choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control). **This has code now and is no longer a target**: LB-72 put the person picker in, where the menu used to offer re-routing and no person list, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. There is no (You) mark and no search box; the picker does not search, so the walkthrough's searching picker is still a target of its own on the action page | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:455 "const n = m.full_name ?? m.member_key" |
| screen.intake-list.view-needs-my-approval | Needs My Approval | target, no code yet: a sixth item inside screen.intake-list.view-picker, under dec.2026-10-28.prototype-is-the-target. The record already carries the approval fields the view would read | no action: sets the server view filter, as the five views that exist do | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:29 "Open, Unassigned, Assigned to Me, Following, Needs My Approval, and All" |
| screen.intake-list.filter-due | Due | target, no code yet: a fifth filter menu beside screen.intake-list.filter-type, its options ticked like screen.intake-list.filter-option-tick, under dec.2026-10-28.prototype-is-the-target. Due is a column and part of the server sort today, never a filter | no action: adds a due window to the server filter | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:35 "Due: Overdue, Today, This week, Next week, Later" |

### New request form

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-form.close | Close (aria-label) | top right of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:211 "Close" |
| screen.request-form.title | Request Title | first field of the dialog | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:217 "Request Title" |
| screen.request-form.pick-templates | Our templates, or Add a template once one is picked | the Documents row of the dialog | no action: opens the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:245 "{tpls.length ? 'Add a template' : 'Our templates'}" |
| screen.request-form.upload-their-paper | Their paper | the Documents row of the dialog | no action: opens the browser's own file chooser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:253 "<b>Their paper</b>" |
| screen.request-form.template-search | Find a template… (the placeholder and the aria-label) | top of the template picker | no action: filters the template list in the browser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:78 "Find a template…" |
| screen.request-form.template-row | the template's name | each row of the template picker | no action: ticks or unticks that template | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:88 "{t.name}</span>" |
| screen.request-form.template-done | Done | bottom of the template picker | no action: closes the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:101 "Done" |
| screen.request-form.remove-item | Remove <name> (aria-label) | the X on each chosen template or file | no action: drops that template or file from the draft, not from any stored request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:232 "onClick={it.x}" |
| screen.request-form.counterparty | Counterparty Name | below the Documents row | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:285 "Counterparty Name" |
| screen.request-form.address | Counterparty Address, marked Optional | below Counterparty Name | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:290 "Counterparty Address" |
| screen.request-form.cancel | Cancel | bottom of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:297 "Cancel" |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | bottom right of the dialog. The control is still here, but what it reaches changed: it now calls the agent team's `Legal Intake \| Create Request`, not the retired `intake.create_request` the named action page describes | legal-intake-settings.legal-intake-create-request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:300 "{isPending ? 'Submitting…' : upload.isUploading ? 'Uploading…' : 'Submit Request'}" |

### Request page

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.error-back | Back to Intake | the error state, when the read fails | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:628 "Back to Intake" |
| screen.request-page.notfound-back | Back to Intake | the not-found state, when no such request is read | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:628 "Back to Intake" |
| screen.request-page.show-document | Show document (aria-label) | the header, while the document pane is hidden | no action: unhides the right-hand document pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1253 "Show document" |
| screen.request-page.back-to-intake | Intake | the breadcrumb at the top left | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:721 "Intake" |
| screen.request-page.status-button | the request's status, for example Waiting | the header, beside the title | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1277 "<StatusButton r={r} index={index} className=" |
| screen.request-page.more | More actions (aria-label) | the kebab at the top right | no action: opens the request menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:891 "More" |
| screen.request-page.more-reroute | Run the routing rules again | **gone from the code: a control of the superseded layer**. The request menu holds two items today, screen.request-page.more-requester-view and screen.request-page.more-copy-link, and neither re-routes | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts:35 "the Legal Intake set and LB-74 deletes them" |
| screen.request-page.more-check | Check what is missing | **gone from the code: a control of the superseded layer**. It was an item of the request menu, which holds two items today and neither of them checks | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts:34 "`check_details`, `change_status`, `post_activity`) are not here" |
| screen.request-page.more-requester-view | Open Requester View | the request menu | no action: navigates to /intake/:requestKey/requester, opening screen.requester-portal | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1485 "label: 'Open Requester View', icon: 'open', run: () => navigate" |
| screen.request-page.more-copy-link | Copy Link | the request menu | no action: writes the page address to the clipboard and toasts Link copied | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1495 "label: 'Copy Link', icon: 'copy', run: () => navigator.clipboard" |
| screen.request-page.assignee-button | the assignee's name, or Unassigned | the header, under the title | no action: opens the assignee menu, whose options are screen.request-page.assignee-option. The list and the request page share one `AssigneeButton` | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1316 "<AssigneeButton r={r} index={index} />" |
| screen.request-page.follow | Follow, and Unfollow once it is on | the header, beside screen.request-page.assignee-button, which is deliberate: the two answer neighbouring questions, who owns this and who is watching it. Pressing it adds the signed-in person to the request's list of followers, or takes them off it, and the ONLY thing that list drives is the Following view on Intake — nothing is sent to a follower, because the app has no notifications of any kind. It said **Following** once it was on, which stated what was true and not what pressing it would do; it now says **Unfollow**, with the state carried by `aria-pressed` and a title saying what following is for. **It is not rendered at all** for somebody whose member row carries no platform user id, because there would be nothing to write and nothing the Following view could match — a button that could only refuse is worse than none | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/intake/RequestPage.tsx:1321 "<FollowButton r={r} index={index} />" · fe:clavia/intake/common.tsx:308 "{on ? 'Unfollow' : 'Follow'}" · fe:clavia/intake/common.tsx:289 "if (!canFollow) return null" |
| screen.request-page.tab-overview | Overview | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:87 "'summary', 'Overview'" |
| screen.request-page.tab-documents | Documents | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:88 "'docs', 'Documents'" |
| screen.request-page.tab-details | Details | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:89 "'details', 'Details'" |
| screen.request-page.tab-deal-team | Deal Team | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:90 "'team', 'Deal Team'" |
| screen.request-page.tab-activity | Activity | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:91 "'activity', 'Activity'" |
| screen.request-page.ai-summary-toggle | AI Summary | the top of the Overview tab | no action: folds the AI summary open or shut | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1107 "<span>AI Summary</span>" |
| screen.request-page.check-again | Check again, and Checking… while it runs | **gone from the code: a control of the superseded layer**. The block it sat in survives, now headed What legal still needs, but it only reads back the stored list and holds no button at all | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:900 "What legal still needs" |
| screen.request-page.docs-view-all | View all | the recent-documents block of the Overview tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1132 "View all" |
| screen.request-page.activity-view-all | View all | the recent-activity block of the Overview tab | no action: switches to the Activity tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1132 "View all" |
| screen.request-page.details-documents-link | the count, for example 2 documents | the Details tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:863 "cell('Documents', docs.length ? plural(docs.length, 'document') : null, () => setTab('docs'))" |
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | the bottom of the Documents tab | no action: **this is no longer the stub this page once called it.** LB-72 made it upload the file and add it to the request through the agent team's `Legal Document \| Add`, and the file-storage toast is gone. The book has no action page for that automation yet — the open change note on the move to the `legal_*` objects adds one — so there is no action id to name here | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1172 "Upload a document" · fe:clavia/intake/RequestPage.tsx:707 "const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })" |
| screen.request-page.doc-row | the document's short title | each row of the Documents tab and of the recent-documents block | no action: shows that document in the right-hand pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:378 "data-doc={d.id}" |
| screen.request-page.doc-version-badge | v<n> | inside a document row | no action: opens the version list of that document, the same list as screen.request-page.version-menu-item, and shows the document in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:397 "aria-label={`Versions of ${d.title}`}" |
| screen.request-page.say-reply | Reply to <the requester's first name> | the switch above the composer, under the Activity tab | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1020 "['reply', `Reply to ${eventCtx.first}`]" |
| screen.request-page.say-comment | Comment | **gone from the code: a control of the superseded layer**. The composer's kind picker offers two kinds today, screen.request-page.say-reply and screen.request-page.say-note, because `Legal Intake \| Add Note` writes those two only | no action: it picked what the composer would post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:675 "kind: sayKind, text:" |
| screen.request-page.say-note | Internal note | the switch above the composer | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1021 "['note', 'Internal note']" |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | the composer, under the Activity tab | legal-activity.legal-intake-add-note | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1047 "placeholder={sayKind === 'reply' ? `Write to ${eventCtx.first}` : 'Add a comment'}" |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | the composer's send button | legal-activity.legal-intake-add-note | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1060 "onClick={() => void say()}" |
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: navigates to a chat thread on Enter | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1342 "placeholder={`Ask about ${r.request_key}`}" |
| screen.request-page.doc-switcher | the open document's short title | the toolbar of the document pane | no action: opens the document list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1355 "setMenu({ anchor: e.currentTarget, kind: 'doc' })" |
| screen.request-page.doc-menu-item | <title>, and under it v<n> · <when> | the document list, one row per document with its file tile, the one on show ticked | no action: shows that document in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1431 "name: shortTitle(d, cpName)" |
| screen.request-page.version-switcher | v<n> | the toolbar of the document pane | no action: opens the version list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1362 "v{at + 1}" |
| screen.request-page.version-menu-item | v<n>, <name> (· Latest on the newest), and under it <when> · <who> | the version list, newest first, the one on show ticked | no action: shows that version in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1446 ">v{i + 1}</span>" |
| screen.request-page.download | Download (aria-label) | the toolbar of the document pane | no action: browser only, and no longer the plain stub this page once called it. It opens the version's stored file in a new tab when the version has one, and only when it has none does it join the stored paragraphs into a text/plain blob, click a made-up link and toast that the file is downloading. So a `.txt` arrives on a text-only version and not on every one | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1369 "Download" |
| screen.request-page.email-outlook | Email with Outlook (aria-label) | the toolbar of the document pane | no action: a stub. It only toasts `Sending from Outlook comes with the connector, in a later phase.` and sends nothing | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1375 "Email with Outlook" |
| screen.request-page.open-in-word | Open in Word | the toolbar of the document pane | no action: a stub. It calls the same text-blob download as screen.request-page.download, so Word is never opened and nothing comes back | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1381 "Open in Word</span>" |
| screen.request-page.hide-document | Hide the document (aria-label) | the toolbar of the document pane | no action: hides the right-hand document pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1383 "Hide the document" |
| screen.request-page.back-to-latest | Back to v<n> | the document pane, while an older version is shown | no action: returns the pane to the newest version | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1396 "Back to v{latestI + 1}" |
| screen.request-page.more-mark-completed | Mark as Completed | target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds four items today and this is not one of them, so the only way to this move from the request page is the status menu. It is a shortcut to a move the app already makes, not a new one | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:91 "menu: Mark as Completed, Open Requester View" · proto:src/modules-work.js:4127 "label: 'Mark as Completed', icon: 'use', run: () => { const was = r.status;" |
| screen.request-page.more-delete | Delete Request | target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds two items today and neither deletes. The soft-delete field the new automation takes does not make this a soft delete: the PM kept the permanent delete on 2026-10-29 and called the code the gap | legal-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:91 "Copy Link, and Delete Request." |
| screen.request-page.assignee-option | one legal member's full name, or their member key when the row carries no name | the same assignee menu, reached from screen.request-page.assignee-button. **This has code now and is no longer a target**, on the same LB-72 change as screen.intake-list.assignee-option, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. Picking a person calls `Legal Intake \| Update Field` on the `assignee` field, which is the write the named action page describes being done by a retired automation | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:459 "remove={name ? { label: 'Unassign', run: () => void assign(r, null) }" |
| screen.request-page.status-option-cancelled | Cancelled | target, no code yet, and a decided one: the PM answered on 2026-10-28 that the value is to be added. A fifth option inside screen.intake-list.status-option, the shared status menu, under dec.2026-10-28.prototype-is-the-target. The record declares four values only, so this needs a new stored value and not just a control. **The option is offered from New, In progress and Waiting only, and never on a request that is Done**, so the menu shows four options on a Done request and five on every other | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:answers.md:14 "add it, and allow it from New, In progress and Waiting but not from Done" · pm:request-2026-10-28.md:89 "New, In progress, Waiting, Completed, Cancelled" |
| screen.request-page.add-stakeholder | Add a stakeholder, over a picker, a box asking what they do on this deal (its hint names an Account Executive), a Business-or-Legal choice, and Add | the foot of the Deal Team tab, screen.request-page.tab-deal-team. **This has code now and is no longer a target**: LB-92 built it, and picking a person calls `Legal Intake \| Change Deal Team` at once, with the title and side copied from that person's member row; nothing on the screen asks for them. The picker offers **only members carrying a platform user id**, because that id is the handle the automation takes, and when none of them has one it says so in words instead of showing an empty picker. The tab also carries a Remove on each row the store kept an id for — screen.request-page.remove-stakeholder. The PM settled on 2026-10-29 that a deal-team member is a list on the request, not a person row | legal-activity.legal-intake-change-deal-team | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1220 "<span>Add a stakeholder</span>" · fe:clavia/intake/RequestPage.tsx:1227 "Find someone…" · fe:clavia/intake/RequestPage.tsx:1239 "void changeTeam('add', id, { title: m?.title, side:" · fe:clavia/intake/RequestPage.tsx:526 "!!m.platform_user_id?.trim()" · pm:request-2026-10-28.md:96 "Deal Team: The people involved, plus" |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | a ⋯ on every Deal Team row. Remove on a deal-team row the store kept a platform user id for calls `Legal Intake \| Change Deal Team` with that id and a remove. On the row of the person who has the request it unassigns them, through the same write as screen.request-page.assignee-option. On the row of the person who asked, and on a deal-team row kept with no id, Remove is shown but cannot be picked, and its tooltip says why | legal-activity.legal-intake-change-deal-team or legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:1202 "aria-label={`More for ${p.name}`}" · fe:clavia/intake/RequestPage.tsx:996 "const { userId } = row.remove" · fe:clavia/intake/RequestPage.tsx:994 "if (row.remove === 'assignee') return { ...base, run: () => void assign(r, null) }" · fe:clavia/intake/RequestPage.tsx:1004 "They asked for this request, so they stay on it." |

### Requester view

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.requester-portal.exit | Exit requester view | the banner at the top, for the lawyer previewing it | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequesterPortal.tsx:183 "Exit requester view" |
| screen.requester-portal.answer-box | Your answer (the placeholder and the aria-label) | the messages area | no action: a text area. Enter does not send | actor.requester | fe:clavia/intake/RequesterPortal.tsx:170 "Your answer" |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | under the answer box | legal-activity.legal-intake-add-note | actor.requester | fe:clavia/intake/RequesterPortal.tsx:230 "{isPending ? 'Sending…' : 'Send Answer'}" |
| screen.requester-portal.tracker-step | one step of the tracker, for example Drafting | target, no code yet: the step list above the documents, which today draws one item, the stage the request is on, and only while a stage is stored, under dec.2026-10-28.prototype-is-the-target. The target draws the whole path with the current step marked | no action: a step marks where the request is; nothing is clickable | actor.requester | pm:request-2026-10-28.md:109 "a progress tracker: Intake → Drafting → Negotiation → Signing → Signed" |

### Request preview in chat

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | the bottom of the preview panel | no action: sends the words Submit the request into the chat thread. The chat turn that follows is what reaches the automation, and that turn belongs to part-1-chat | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx:37 "{st.done ? `Open ${st.done}` : 'Submit Request'}" |
| screen.request-artifact.open-request | Open <request key> | the same button, once the draft has been sent | no action: navigates to /intake/:requestKey | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx:30 "st.done ? navigate(`/intake/${st.done}`)" |

### The two stubs, with their exact words

Two controls look like product and are not. Neither is a working control, so each row above says
`no action:`.

* screen.request-page.email-outlook toasts `Sending from Outlook comes with the connector, in a later phase.` and nothing else
  (fe:clavia/intake/RequestPage.tsx:1375 "Sending from Outlook comes with the connector, in a later phase.").
* screen.request-page.open-in-word calls the download handler (fe:clavia/intake/RequestPage.tsx:1369 "onClick={() => download(doc, ver)}"),
  which is declared at fe:clavia/intake/RequestPage.tsx:739 "const download = (d: IntakeDocument, v: LiveVersion) => {". Word is never
  opened and nothing comes back.

This page called four controls stubs before LB-72, and two of those four have stopped being stubs.
screen.request-page.upload-document now really uploads and really writes, through
`Legal Document \| Add`, and its row above says so. screen.request-page.download now opens the
version's stored file when it has one (fe:clavia/intake/RequestPage.tsx:742 "window.open(v.url, '_blank', 'noopener')"),
and only falls back to joining the stored paragraphs into a plain-text blob
(fe:clavia/intake/RequestPage.tsx:747 "new Blob([text], { type: 'text/plain' })") when the version
holds no file, so a `.txt` is what arrives on a text-only version and not on every one.

screen.request-page.download and screen.request-page.open-in-word are the only Intake rows the
reader's inventory already held, both marked browser only. Their ids here are the inventory's own.

### Dead code: no control row exists for it

`app/src/clavia/intake/compare.ts` and `app/src/clavia/intake/CompareDialog.tsx` are imported nowhere
in `app/src`: the only hit on the dialog's name is its own declaration, and the dialog does not import
the comparison file either. Neither file reaches a screen, so this page defines **no compare control**,
and nobody should write a page for one. Should an import appear later, its controls are read fresh from
the code.
