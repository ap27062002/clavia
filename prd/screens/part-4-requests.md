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
The nav rail says it in its own words: fe:clavia/Shell.tsx:21 "Contracts is the module once called Requests;",
and the one rail entry for that route is fe:clavia/Shell.tsx:30 "{ to: '/requests', label: 'Contracts', icon: 'requests' },".

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when you press it.** Each control's action has one answer page.

| control | words shown | answer page |
|---|---|---|
| screen.intake-list.assignee-option | one legal member's name, with yours marked (You) | [answers/obj-lb-request-assign.md](../answers/obj-lb-request-assign.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.row-delete | Delete | [answers/obj-lb-request-delete.md](../answers/obj-lb-request-delete.md) |
| screen.intake-list.row-follow | Follow | [answers/obj-lb-request-follow.md](../answers/obj-lb-request-follow.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/obj-lb-request-lb-intake-change-status.md](../answers/obj-lb-request-lb-intake-change-status.md) |
| screen.intake-list.row-reopen | Reopen | [answers/obj-lb-request-lb-intake-change-status.md](../answers/obj-lb-request-lb-intake-change-status.md) |
| screen.intake-list.status-option | New, In progress, Waiting or Done | [answers/obj-lb-request-lb-intake-change-status.md](../answers/obj-lb-request-lb-intake-change-status.md) |
| screen.request-form.submit | Submit Request, and Submitting… while it runs | [answers/obj-lb-request-lb-intake-create-request.md](../answers/obj-lb-request-lb-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder | [answers/obj-lb-request-add-stakeholder.md](../answers/obj-lb-request-add-stakeholder.md) |
| screen.request-page.assignee-option | one legal member's name, with yours marked (You) | [answers/obj-lb-request-assign.md](../answers/obj-lb-request-assign.md) |
| screen.request-page.check-again | Check again, and Checking… while it runs | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-check | Check what is missing | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-delete | Delete Request | [answers/obj-lb-request-delete.md](../answers/obj-lb-request-delete.md) |
| screen.request-page.more-mark-completed | Mark as Completed | [answers/obj-lb-request-lb-intake-change-status.md](../answers/obj-lb-request-lb-intake-change-status.md) |
| screen.request-page.more-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | [answers/obj-lb-request-activity-lb-intake-post-activity.md](../answers/obj-lb-request-activity-lb-intake-post-activity.md) |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | [answers/obj-lb-request-activity-lb-intake-post-activity.md](../answers/obj-lb-request-activity-lb-intake-post-activity.md) |
| screen.request-page.status-option-cancelled | Cancelled | [answers/obj-lb-request-lb-intake-change-status.md](../answers/obj-lb-request-lb-intake-change-status.md) |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | [answers/obj-lb-request-activity-lb-intake-post-activity.md](../answers/obj-lb-request-activity-lb-intake-post-activity.md) |

<!-- made by build.py: end -->

## Screens

| id | screen | where | source |
|---|---|---|---|
| screen.intake-list | Intake list | the Intake item in the nav rail, route /intake | fe:App.tsx:54 "element={<IntakeListScreen />}" |
| screen.request-form | New request form | a dialog over the Intake list, from Fill in a form | fe:clavia/intake/RequestForm.tsx:96 "export default function RequestForm(" |
| screen.request-page | Request page | one request, route /intake/:requestId | fe:App.tsx:55 "element={<RequestPage />}" |
| screen.requester-portal | Requester view | route /intake/:requestId/requester, outside the shell, so no nav rail | fe:App.tsx:48 "element={<RequesterPortal />}" |
| screen.request-artifact | Request preview in chat | the panel beside a chat thread, while the conversation fills a draft | fe:clavia/intake/RequestArtifact.tsx:42 "export default function RequestArtifact(" |

## Controls

Ninety-five rows: the 84 the code has today, and 11 marked `target, no code yet`. A target row names
the control that hosts it, and rests on the walkthrough of 2026-10-28 under
dec.2026-10-28.prototype-is-the-target, never on code. Of the 95, 19 name an action; **of the 84 the
code has, only 11 reach an automation today** (change_status 3, post_activity 3, route_request 2,
check_details 2, create_request 1). Every other row navigates, opens something, or only changes what
is on screen.

Not every move a reader sees on a request has a row here. actor.clavia moves the status itself when it
starts work on a request, with nobody pressing anything, as the PM settled on 2026-10-28
(pm:answers.md:13 "routing leaves the status alone and Clavia moves it itself when it starts work"). It
is a start with no control, so this index holds no row for it; the action page carries it.

### Intake list

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.intake-settings | Intake settings (the aria-label of the cog) | top right, beside New Request | no action: navigates to /settings/rules, the Intake settings area, which is part-9 and not written this run | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:327 "Intake settings" |
| screen.intake-list.new-request | New Request | top right of the list | no action: opens the two-ways menu under it | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:339 "New Request" |
| screen.intake-list.new-with-ai | Submit with AI | first item of the New Request menu | no action: navigates to a new chat thread. The conversation fills a draft and writes nothing stored, which is the scope row feat.intake-submit.scope.ai-path-writes-nothing-real | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx:218 "Submit with AI" |
| screen.intake-list.new-with-form | Fill in a form | second item of the New Request menu | no action: opens screen.request-form | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx:219 "Fill in a form" |
| screen.intake-list.view-picker | the current view's name, for example Open | top left of the list | no action: opens the view menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:180 "{VIEWS.find((v) => v.k === view)!.label}" |
| screen.intake-list.view-open | Open | the view menu | no action: sets the server view filter to open | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:41 "k: 'open', label: 'Open'" |
| screen.intake-list.view-unassigned | Unassigned | the view menu | no action: sets the server view filter to unassigned | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:42 "k: 'unassigned', label: 'Unassigned'" |
| screen.intake-list.view-mine | Assigned to Me | the view menu | no action: sets the server view filter to mine | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:43 "k: 'mine', label: 'Assigned to Me'" |
| screen.intake-list.view-following | Following | the view menu | no action: sets the server view filter to following, which reads a stored flag nothing on screen writes yet (see screen.intake-list.row-follow) | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:44 "k: 'following', label: 'Following'" |
| screen.intake-list.view-all | All | the view menu | no action: sets the server view filter to all | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:45 "k: 'all', label: 'All'" |
| screen.intake-list.filter-type | Type | the filter bar above the table | no action: opens the Type filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:51 "key: 'types', label: 'Type'" |
| screen.intake-list.filter-source | Source | the filter bar above the table | no action: opens the Source filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:52 "key: 'sources', label: 'Source'" |
| screen.intake-list.filter-assigned-to | Assigned to | the filter bar above the table | no action: opens the assignee filter menu, which lists the legal members and has no search box | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:197 "{k === 'assignees' ? 'Assigned to'" |
| screen.intake-list.filter-submitted-by | Submitted by | the filter bar above the table | no action: opens the submitter filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:197 ": 'Submitted by'}" |
| screen.intake-list.filter-option-tick | the option's own label, for example NDA | inside any of the four filter menus | no action: adds or removes one value from the server filter | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:253 "aria-checked={on.includes(code)} onClick={() => narrow(" |
| screen.intake-list.clear-filters | Clear filters | the filter bar, once something is ticked | no action: empties all four filter sets | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:206 "Clear filters" |
| screen.intake-list.search | Search intake (the placeholder and the aria-label) | top of the list, rendered by the shared list table | no action: sends a server search after a 300 ms pause | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:351 "Search intake" |
| screen.intake-list.prev-page | Previous | under the table | no action: reads the previous page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:314 "Previous" |
| screen.intake-list.next-page | Next | under the table | no action: reads the next page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:317 "Next" |
| screen.intake-list.row-open-link | the row itself, which shows no words of its own | every row of the table | no action: navigates to /intake/:requestKey, opening screen.request-page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:354 "rowHref={(r) => `/intake/${r.request_key}`}" |
| screen.intake-list.row-more | More Actions (aria-label) | the kebab at the end of every row, rendered by the shared list table | no action: opens the row menu | actor.lawyer, actor.legal-admin | fe:clavia/shared/ListPage.tsx:379 "More Actions" |
| screen.intake-list.row-open | Open | the row menu | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:370 "label: 'Open', onSelect: () => navigate(" |
| screen.intake-list.row-mark-completed | Mark as Completed | the row menu, while the request is not done | obj-lb-request.lb-intake-change-status | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:372 "label: 'Mark as Completed', onSelect:" |
| screen.intake-list.row-reopen | Reopen | the row menu, while the request is done. **A control the PM has decided to take off the menu** (2026-10-28): Done is the end. It is on the menu today and can only ever be refused, because the move table the status automation holds gives Done no onward move at all, so every press ends in the refusal message and nothing is written. The choice is to remove the control, not to make it work. It still calls the status automation, which is what refuses it | obj-lb-request.lb-intake-change-status | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:373 "label: 'Reopen', onSelect: () => void move" · pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'waiting': ['progress', 'done'], 'done': []]" |
| screen.intake-list.status-button | the request's status, for example In progress | the status cell of every row | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:203 "{labelOf(REQUEST_STATUS_LABEL, st)}" |
| screen.intake-list.status-option | New, In progress, Waiting or Done | the status menu, which the list and the request page share | obj-lb-request.lb-intake-change-status | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:221 "{labelOf(REQUEST_STATUS_LABEL, k)}" |
| screen.intake-list.assignee-button | the assignee's name, or Unassigned | the owner cell of every row | no action: opens the assignee menu, which holds one item only | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:276 "{name ?? 'Unassigned'}</span>" |
| screen.intake-list.assignee-reroute | Run the routing rules again | the only item in the assignee menu | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:288 "onSelect={() => void reroute(r)}>Run the routing rules again" |
| screen.intake-list.row-follow | Follow | target, no code yet: inside screen.intake-list.row-more, the row kebab, under dec.2026-10-28.prototype-is-the-target. Nothing on any screen writes the stored Following flag today | obj-lb-request.follow | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:38 "Follow (get updates on it), Mark as Completed, and Delete" |
| screen.intake-list.row-delete | Delete | target, no code yet: inside screen.intake-list.row-more, under dec.2026-10-28.prototype-is-the-target | obj-lb-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:38 "Follow (get updates on it), Mark as Completed, and Delete" |
| screen.intake-list.assignee-option | one legal member's name, with yours marked (You) | target, no code yet: inside screen.intake-list.assignee-button, which today offers re-routing and no person list, under dec.2026-10-28.prototype-is-the-target | obj-lb-request.assign | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:90 "An assignee picker that searches the legal team" |
| screen.intake-list.view-needs-my-approval | Needs My Approval | target, no code yet: a sixth item inside screen.intake-list.view-picker, under dec.2026-10-28.prototype-is-the-target. The record already carries the approval fields the view would read | no action: sets the server view filter, as the five views that exist do | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:29 "Open, Unassigned, Assigned to Me, Following, Needs My Approval, and All" |
| screen.intake-list.filter-due | Due | target, no code yet: a fifth filter menu beside screen.intake-list.filter-type, its options ticked like screen.intake-list.filter-option-tick, under dec.2026-10-28.prototype-is-the-target. Due is a column and part of the server sort today, never a filter | no action: adds a due window to the server filter | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:35 "Due: Overdue, Today, This week, Next week, Later" |

### New request form

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-form.close | Close (aria-label) | top right of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:188 "Close" |
| screen.request-form.title | Request Title | first field of the dialog | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:194 "Request Title" |
| screen.request-form.pick-templates | Our templates, or Add a template once one is picked | the Documents row of the dialog | no action: opens the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:222 "{tpls.length ? 'Add a template' : 'Our templates'}" |
| screen.request-form.upload-their-paper | Their paper | the Documents row of the dialog | no action: opens the browser's own file chooser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:230 "<b>Their paper</b>" |
| screen.request-form.template-search | Find a template… (the placeholder and the aria-label) | top of the template picker | no action: filters the template list in the browser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:65 "Find a template…" |
| screen.request-form.template-row | the template's name | each row of the template picker | no action: ticks or unticks that template | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:75 "{t.name}</span>" |
| screen.request-form.template-done | Done | bottom of the template picker | no action: closes the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:88 "Done" |
| screen.request-form.remove-item | Remove <name> (aria-label) | the X on each chosen template or file | no action: drops that template or file from the draft, not from any stored request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:209 "onClick={it.x}" |
| screen.request-form.counterparty | Counterparty Name | below the Documents row | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:251 "Counterparty Name" |
| screen.request-form.address | Counterparty Address, marked Optional | below Counterparty Name | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:256 "Counterparty Address" |
| screen.request-form.cancel | Cancel | bottom of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:263 "Cancel" |
| screen.request-form.submit | Submit Request, and Submitting… while it runs | bottom right of the dialog | obj-lb-request.lb-intake-create-request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:266 "{isPending ? 'Submitting…' : 'Submit Request'}" |

### Request page

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.error-back | Back to Intake | the error state, when the read fails | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:338 "Back to Intake" |
| screen.request-page.notfound-back | Back to Intake | the not-found state, when no such request is read | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:351 "Back to Intake" |
| screen.request-page.show-document | Show the document (aria-label) | the header, while the document pane is hidden | no action: unhides the right-hand document pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:725 "Show the document" |
| screen.request-page.back-to-intake | Intake | the breadcrumb at the top left | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:737 "Intake" |
| screen.request-page.status-button | the request's status, for example Waiting | the header, beside the title | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:740 "<StatusButton r={r} index={index} className=" |
| screen.request-page.more | More (aria-label) | the kebab at the top right | no action: opens the request menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:741 "More" |
| screen.request-page.more-reroute | Run the routing rules again | the request menu | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:871 "label: 'Run the routing rules again', run:" |
| screen.request-page.more-check | Check what is missing | the request menu | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:872 "label: 'Check what is missing', run:" |
| screen.request-page.more-requester-view | Open requester view | the request menu | no action: navigates to /intake/:requestKey/requester, opening screen.requester-portal | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:873 "label: 'Open requester view', run: () => navigate" |
| screen.request-page.more-copy-link | Copy link | the request menu | no action: writes the page address to the clipboard and toasts Link copied. | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:874 "label: 'Copy link', run: () => navigator.clipboard" |
| screen.request-page.assignee-button | the assignee's name, or Unassigned | the header, under the title | no action: opens the assignee menu, whose only item is screen.intake-list.assignee-reroute | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:759 "<AssigneeButton r={r} index={index} />" |
| screen.request-page.tab-overview | Overview | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:75 "'summary', 'Overview'" |
| screen.request-page.tab-documents | Documents | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:76 "'docs', 'Documents'" |
| screen.request-page.tab-details | Details | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:77 "'details', 'Details'" |
| screen.request-page.tab-deal-team | Deal Team | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:78 "'team', 'Deal Team'" |
| screen.request-page.tab-activity | Activity | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:79 "'activity', 'Activity'" |
| screen.request-page.ai-summary-toggle | AI Summary | the top of the Overview tab | no action: folds the AI summary open or shut | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:627 "<span>AI Summary</span>" |
| screen.request-page.check-again | Check again, and Checking… while it runs | the what-is-still-needed block of the Overview tab | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:542 "{checking ? 'Checking…' : 'Check again'}" |
| screen.request-page.docs-view-all | View all | the recent-documents block of the Overview tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:654 "View all" |
| screen.request-page.activity-view-all | View all | the recent-activity block of the Overview tab | no action: switches to the Activity tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:667 "View all" |
| screen.request-page.details-documents-link | the count, for example 2 documents | the Details tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:520 "{plural(docs.length, 'document')}" |
| screen.request-page.upload-document | Upload a document | the bottom of the Documents tab | no action: a stub. It only toasts `Uploading to a request comes with file storage, in a later phase.` and stores nothing | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:698 "Upload a document" |
| screen.request-page.doc-row | the document's short title | each row of the Documents tab and of the recent-documents block | no action: shows that document in the right-hand pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:270 "data-doc={d.id} onClick={onOpen}" |
| screen.request-page.doc-version-badge | v<n> | inside a document row | no action: a button with no handler of its own; the click bubbles to screen.request-page.doc-row | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:276 "v{d.versions.length}</button>}" |
| screen.request-page.say-reply | Reply to the requester | the composer's kind picker, under the Activity tab | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:86 "label: 'Reply to the requester'," |
| screen.request-page.say-comment | Comment | the composer's kind picker | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:92 "label: 'Comment'," |
| screen.request-page.say-note | Internal note | the composer's kind picker | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:98 "label: 'Internal note'," |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | the composer, under the Activity tab | obj-lb-request-activity.lb-intake-post-activity | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:588 "placeholder={SAY_KINDS.find((k) => k.k === sayKind)!.placeholder}" |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | the composer's send button | obj-lb-request-activity.lb-intake-post-activity | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:602 "aria-label={sayKind === 'reply' ? 'Send the reply' : 'Post it'}" |
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: navigates to a chat thread on Enter | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:779 "placeholder={`Ask about ${r.request_key}`}" |
| screen.request-page.doc-switcher | the open document's short title | the toolbar of the document pane | no action: opens the document list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:792 "setMenu({ anchor: e.currentTarget, kind: " |
| screen.request-page.doc-menu-item | <title> · v<n> | the document list menu | no action: shows that document in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:855 "label: `${shortTitle(d, cpName)}" |
| screen.request-page.version-switcher | v<n> | the toolbar of the document pane | no action: opens the version list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:799 "v{at + 1}" |
| screen.request-page.version-menu-item | v<n> · <name> · <who>, <when> | the version list menu | no action: shows that version in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:862 "label: `v${i + 1}" |
| screen.request-page.download | Download (aria-label) | the toolbar of the document pane | no action: a stub. It joins the version's stored paragraphs into a text/plain blob and clicks a made-up link, then toasts that the file is downloading. The file is plain text, not the document the row shows | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:806 "Download" |
| screen.request-page.email-outlook | Email with Outlook (aria-label) | the toolbar of the document pane | no action: a stub. It only toasts `Sending from Outlook comes with the connector, in a later phase.` and sends nothing | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:812 "Email with Outlook" |
| screen.request-page.open-in-word | Open in Word | the toolbar of the document pane | no action: a stub. It calls the same text-blob download as screen.request-page.download, so Word is never opened and nothing comes back | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:818 "Open in Word</span>" |
| screen.request-page.hide-document | Hide the document (aria-label) | the toolbar of the document pane | no action: hides the right-hand document pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:820 "Hide the document" |
| screen.request-page.back-to-latest | Back to v<n> | the document pane, while an older version is shown | no action: returns the pane to the newest version | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:833 "Back to v{latestI + 1}" |
| screen.request-page.more-mark-completed | Mark as Completed | target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds four items today and this is not one of them, so the only way to this move from the request page is the status menu. It is a shortcut to a move the app already makes, not a new one | obj-lb-request.lb-intake-change-status | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:91 "menu: Mark as Completed, Open Requester View" · proto:src/modules-work.js:4127 "label: 'Mark as Completed', icon: 'use', run: () => { const was = r.status;" |
| screen.request-page.more-delete | Delete Request | target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target | obj-lb-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:91 "Copy Link, and Delete Request." |
| screen.request-page.assignee-option | one legal member's name, with yours marked (You) | target, no code yet: inside screen.request-page.assignee-button, which today offers re-routing and no person list, under dec.2026-10-28.prototype-is-the-target | obj-lb-request.assign | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:90 "An assignee picker that searches the legal team" |
| screen.request-page.status-option-cancelled | Cancelled | target, no code yet, and a decided one: the PM answered on 2026-10-28 that the value is to be added. A fifth option inside screen.intake-list.status-option, the shared status menu, under dec.2026-10-28.prototype-is-the-target. The record declares four values only, so this needs a new stored value and not just a control. **The option is offered from New, In progress and Waiting only, and never on a request that is Done**, so the menu shows four options on a Done request and five on every other | obj-lb-request.lb-intake-change-status | actor.lawyer, actor.legal-admin | pm:answers.md:14 "add it, and allow it from New, In progress and Waiting but not from Done" · pm:request-2026-10-28.md:89 "New, In progress, Waiting, Completed, Cancelled" |
| screen.request-page.add-stakeholder | Add a stakeholder | target, no code yet: on the Deal Team tab, screen.request-page.tab-deal-team, which lists the assignee and the submitter and holds no control at all, under dec.2026-10-28.prototype-is-the-target. The reference's own class survives on the button that now reads Upload a document | obj-lb-request.add-stakeholder | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:96 "Deal Team: The people involved, plus" |

### Requester view

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.requester-portal.exit | Exit requester view | the banner at the top, for the lawyer previewing it | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequesterPortal.tsx:109 "Exit requester view" |
| screen.requester-portal.answer-box | Your answer (the placeholder and the aria-label) | the messages area | no action: a text area. Enter does not send | actor.requester | fe:clavia/intake/RequesterPortal.tsx:152 "Your answer" |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | under the answer box | obj-lb-request-activity.lb-intake-post-activity | actor.requester | fe:clavia/intake/RequesterPortal.tsx:156 "{isPending ? 'Sending…' : 'Send Answer'}" |
| screen.requester-portal.tracker-step | one step of the tracker, for example Drafting | target, no code yet: the step list above the documents, which today draws one item, the stage the request is on, and only while a stage is stored, under dec.2026-10-28.prototype-is-the-target. The target draws the whole path with the current step marked | no action: a step marks where the request is; nothing is clickable | actor.requester | pm:request-2026-10-28.md:109 "a progress tracker: Intake → Drafting → Negotiation → Signing → Signed" |

### Request preview in chat

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | the bottom of the preview panel | no action: sends the words Submit the request into the chat thread. The chat turn that follows is what reaches the automation, and that turn belongs to part-1-chat | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx:37 "{st.done ? `Open ${st.done}` : 'Submit Request'}" |
| screen.request-artifact.open-request | Open <request key> | the same button, once the draft has been sent | no action: navigates to /intake/:requestKey | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx:30 "st.done ? navigate(`/intake/${st.done}`)" |

### The four stubs, with their exact words

Four controls look like product and are not. None of them is a working control, so each row above says
`no action:`.

* screen.request-page.upload-document toasts `Uploading to a request comes with file storage, in a later phase.` and nothing else
  (fe:clavia/intake/RequestPage.tsx:694 "Uploading to a request comes with file storage, in a later phase.").
* screen.request-page.email-outlook toasts `Sending from Outlook comes with the connector, in a later phase.` and nothing else
  (fe:clavia/intake/RequestPage.tsx:812 "Sending from Outlook comes with the connector, in a later phase.").
* screen.request-page.download joins the version's stored paragraphs into a plain-text blob
  (fe:clavia/intake/RequestPage.tsx:424 "new Blob([text], { type: 'text/plain' })") and then toasts that the file is downloading
  (fe:clavia/intake/RequestPage.tsx:430 "is downloading"). What arrives is a `.txt` file, not the document the row shows.
* screen.request-page.open-in-word calls that same download (fe:clavia/intake/RequestPage.tsx:816 "onClick={() => download(doc, ver)}"),
  which is declared at fe:clavia/intake/RequestPage.tsx:421 "const download = (d: IntakeDocument, v: DocVersion) => {". Word is never
  opened and nothing comes back.

Two of the four are the only Intake rows the reader's inventory already held, both marked browser
only: screen.request-page.download and screen.request-page.open-in-word. Their ids here are the
inventory's own.

### Dead code: no control row exists for it

`app/src/clavia/intake/compare.ts` and `app/src/clavia/intake/CompareDialog.tsx` are imported nowhere
in `app/src`: the only hit on the dialog's name is its own declaration, and the dialog does not import
the comparison file either. Neither file reaches a screen, so this page defines **no compare control**,
and nobody should write a page for one. Should an import appear later, its controls are read fresh from
the code.
