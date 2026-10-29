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
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.bot-turn.suggestion | the suggested question, in its own words, under the heading Suggestions | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.canvas.back | Back to Playbooks (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.back-to-latest | Back to latest | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.canvas.close | Close (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.edit-with-chat | Edit with Chat | [answers/chat-thread-playbook-thread.md](../answers/chat-thread-playbook-thread.md) or [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.canvas.escape | Escape | [answers/canvas-close.md](../answers/canvas-close.md) or [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.resize | Resize artifact panel (the aria-label); it shows no words | [answers/canvas-set-width.md](../answers/canvas-set-width.md) |
| screen.canvas.route-change | no words: nobody presses it | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.version-pick | one version, by its number | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.composer.enter | Enter, without Shift | [answers/chat-thread-start.md](../answers/chat-thread-start.md) or [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send | [answers/chat-thread-start.md](../answers/chat-thread-start.md) or [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.home-screen.send | no words of its own: this is what the ask box's send does on the greeting | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |
| screen.intake-list.assignee-option | one legal member's full name, or their member key when the row carries no name | [answers/obj-lb-request-assign.md](../answers/obj-lb-request-assign.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.new-with-ai | Submit with AI | [answers/chat-thread-request-thread.md](../answers/chat-thread-request-thread.md) |
| screen.intake-list.row-delete | Delete | [answers/obj-lb-request-delete.md](../answers/obj-lb-request-delete.md) |
| screen.intake-list.row-follow | Follow | [answers/obj-lb-request-follow.md](../answers/obj-lb-request-follow.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, In progress, Waiting or Done | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.playbook-artifact.restore-this-version | Restore this version, and Restoring… while it runs | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.project-page.chat | the chat's own title | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.project-page.open-playbook | the item's own name | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | [answers/legal-intake-settings-legal-intake-create-request.md](../answers/legal-intake-settings-legal-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder | [answers/obj-lb-request-add-stakeholder.md](../answers/obj-lb-request-add-stakeholder.md) |
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |
| screen.request-page.assignee-option | one legal member's full name, or their member key when the row carries no name | [answers/obj-lb-request-assign.md](../answers/obj-lb-request-assign.md) |
| screen.request-page.check-again | Check again, and Checking… while it runs | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-check | Check what is missing | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-delete | Delete Request | [answers/obj-lb-request-delete.md](../answers/obj-lb-request-delete.md) |
| screen.request-page.more-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.status-option-cancelled | Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.template-page.create-draft | Create Draft | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.thread-rename.commit | Conversation name (the aria-label); the name is in it, selected, when it opens | [answers/chat-thread-rename.md](../answers/chat-thread-rename.md) |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.request-canvas | no words: nobody presses it | [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | [answers/chat-thread-remove.md](../answers/chat-thread-remove.md) |
| screen.vault-file.ask-clavia | Ask Clavia | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |
| screen.vault-page.ask-clavia | Ask Clavia | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |

<!-- made by build.py: end -->

## Screens

| id | screen | where | source |
|---|---|---|---|
| screen.intake-list | Intake list | the Intake item in the nav rail, route /intake | fe:App.tsx:74 "element={<IntakeListScreen />}" |
| screen.request-form | New request form | a dialog over the Intake list, from Fill in a form | fe:clavia/intake/RequestForm.tsx:109 "export default function RequestForm(" |
| screen.request-page | Request page | one request, route /intake/:requestId | fe:App.tsx:75 "element={<RequestPage />}" |
| screen.requester-portal | Requester view | route /intake/:requestId/requester, outside the shell, so no nav rail | fe:App.tsx:56 "element={<RequesterPortal />}" |
| screen.request-artifact | Request preview in chat | the panel beside a chat thread, while the conversation fills a draft | fe:clavia/intake/RequestArtifact.tsx:42 "export default function RequestArtifact(" |

## Controls

Ninety-five rows, in three groups:
**81 the code has today**, **5 controls of the superseded layer**, and **9 targets with no code yet**.
A target row names the control that hosts it, and rests on the walkthrough of 2026-10-28 under
dec.2026-10-28.prototype-is-the-target, never on code.

A superseded row is a control LB-72 took out of the code. Its id and its row both stay, so that a
reader who meets it in an old screenshot, or on the action page that still names it, is told here that
it is gone rather than left to guess; the open change note on Intake's move to the `legal_*` objects is
where the PM's choice of 2026-10-29 to keep both layers on the record is written down. Of the 95, 22
name an action.

Of the 81 the code has, **10 reach an automation today**: status 3, notes 3, assignment 2, create 1,
document add 1. Every one of the ten reaches an automation of the agent team's `Legal Intake` or
`Legal Document` set, and not one of them reaches any of the five retired `LB \| intake.*`
(fe:data/automationTypes.ts:34 "LB-72 replaced them with"). Every other row navigates, opens something,
or only changes what is on screen.

**The action column has been re-pointed, and it moved in three different ways.** The column names the
book's action, never the automation, which is why the three are not the same move:

* **Nine cells now name a `legal_*` action.** The three status controls, Mark as Completed on the
  request menu and Cancelled all name legal-activity.legal-intake-update-field; the two composer
  controls and Send Answer name legal-activity.legal-intake-add-note; the form's Submit names
  legal-intake-settings.legal-intake-create-request.
* **Six cells keep the action they had, because the action stayed and only its automation moved.**
  Assign, Follow, Delete and Add a stakeholder are actions of the book in their own right, not names
  for a retired automation, and the open change note keeps all four live. So both assignee pickers
  still name obj-lb-request.assign even though the write is now `Legal Intake \| Update Field`.
* **Four cells keep a retired action because the new layer has nothing to point at.** Re-routing and
  checking what is missing are the two of the five retired automations the Legal set does not replace.
  Those four rows are controls that are gone from the code naming an action that is gone from the
  platform, which is the honest pair; replacing them with `no action:` would strand the retired pages
  and leave a reader who meets the control in an old screenshot nowhere to go.

**One action changes twenty fields, so the cell alone no longer says what a control does.**
`Legal Intake \| Update Field` is a single action that sets any one of twenty named fields
(be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:140 "title | status | stage | assignee | urgent | due | followers"),
so five cells here name it and no two of them do the same thing. Every row that names it says which
field it sets, and that sentence, not the action id, is what tells two of them apart.

Of those twenty fields, **an Intake control can reach exactly two**: `status` and `assignee`. The
wrapper the screens call declares eleven (fe:data/intakeActions.ts:212 "export type LegalField ="),
and nine of the eleven have no control on any screen — `followers` and `removed` are the writes behind
the two target rows above, and `title`, `stage`, `urgent`, `due`, `waitingOn`, `paper` and `type` are
reachable from no Intake screen at all. So the arrival of one twenty-field action did not widen what a
person can do here; it narrowed five old actions into one and left most of it unreachable.

A control that reaches no action still says `no action: <reason>`, as it always did. Where that reason
is that the control draws but does nothing, conv.not-built-yet names the shape it is.

Not every move a reader sees on a request has a row here. actor.clavia moves the status itself when it
starts work on a request, with nobody pressing anything, as the PM settled on 2026-10-28
(pm:answers.md:13 "routing leaves the status alone and Clavia moves it itself when it starts work"). It
is a start with no control, so this index holds no row for it; the action page carries it.

### Intake list

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.intake-settings | Intake settings (the aria-label of the cog) | top right, beside New Request | no action: navigates to /settings/rules, the Intake settings area, which is part-9 and not written this run | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:328 "Intake settings" |
| screen.intake-list.new-request | New Request | top right of the list | no action: opens the two-ways menu under it | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:340 "New Request" |
| screen.intake-list.new-with-ai | Submit with AI | first item of the New Request menu. The conversation it opens fills a draft and writes nothing stored, which is the scope row feat.intake-submit.scope.ai-path-writes-nothing-real. The action it starts belongs to part-1-chat, and until that part was written this row said `no action:` | chat-thread.request-thread | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx:219 "Submit with AI" |
| screen.intake-list.new-with-form | Fill in a form | second item of the New Request menu | no action: opens screen.request-form | actor.requester, actor.lawyer | fe:clavia/intake/IntakeListScreen.tsx:220 "Fill in a form" |
| screen.intake-list.view-picker | the current view's name, for example Open | top left of the list | no action: opens the view menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:181 "{VIEWS.find((v) => v.k === view)!.label}" |
| screen.intake-list.view-open | Open | the view menu | no action: sets the server view filter to open | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:42 "k: 'open', label: 'Open'" |
| screen.intake-list.view-unassigned | Unassigned | the view menu | no action: sets the server view filter to unassigned | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:43 "k: 'unassigned', label: 'Unassigned'" |
| screen.intake-list.view-mine | Assigned to Me | the view menu | no action: sets the server view filter to mine | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:44 "k: 'mine', label: 'Assigned to Me'" |
| screen.intake-list.view-following | Following | the view menu | no action: sets the server view filter to following, which reads a stored flag nothing on screen writes yet (see screen.intake-list.row-follow) | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:45 "k: 'following', label: 'Following'" |
| screen.intake-list.view-all | All | the view menu | no action: sets the server view filter to all | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:46 "k: 'all', label: 'All'" |
| screen.intake-list.filter-type | Type | the filter bar above the table | no action: opens the Type filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:52 "key: 'types', label: 'Type'" |
| screen.intake-list.filter-source | Source | the filter bar above the table | no action: opens the Source filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:53 "key: 'sources', label: 'Source'" |
| screen.intake-list.filter-assigned-to | Assigned to | the filter bar above the table | no action: opens the assignee filter menu, which lists the legal members and has no search box | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:198 "{k === 'assignees' ? 'Assigned to'" |
| screen.intake-list.filter-submitted-by | Submitted by | the filter bar above the table | no action: opens the submitter filter menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:198 ": 'Submitted by'}" |
| screen.intake-list.filter-option-tick | the option's own label, for example NDA | inside any of the four filter menus | no action: adds or removes one value from the server filter | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:254 "aria-checked={on.includes(code)} onClick={() => narrow(" |
| screen.intake-list.clear-filters | Clear filters | the filter bar, once something is ticked | no action: empties all four filter sets | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:207 "Clear filters" |
| screen.intake-list.search | Search intake (the placeholder and the aria-label) | top of the list, rendered by the shared list table | no action: sends a server search after a 300 ms pause | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:352 "Search intake" |
| screen.intake-list.prev-page | Previous | under the table | no action: reads the previous page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:315 "Previous" |
| screen.intake-list.next-page | Next | under the table | no action: reads the next page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:318 "Next" |
| screen.intake-list.row-open-link | the row itself, which shows no words of its own | every row of the table | no action: navigates to /intake/:requestKey, opening screen.request-page | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:355 "rowHref={(r) => `/intake/${r.request_key}`}" |
| screen.intake-list.row-more | More Actions (aria-label) | the kebab at the end of every row, rendered by the shared list table | no action: opens the row menu | actor.lawyer, actor.legal-admin | fe:clavia/shared/ListPage.tsx:379 "More Actions" |
| screen.intake-list.row-open | Open | the row menu | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:371 "label: 'Open', onSelect: () => navigate(" |
| screen.intake-list.row-mark-completed | Mark as Completed | the row menu, while the request is not done. **It sets one field: `status`**, to the legal value `done`, through the one shared `useStatusMove` the list and the request page both call (fe:clavia/intake/common.tsx:164 "await updateField({ id: r.id, field: 'status', value: toLegalStatus(status) })") | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:373 "label: 'Mark as Completed', onSelect:" |
| screen.intake-list.row-reopen | Reopen | the row menu, while the request is done. **A control the PM has decided to take off the menu** (2026-10-28): Done is the end. It is on the menu today and can only ever be refused, because the move table the status automation holds gives Done no onward move at all, so every press ends in the refusal message and nothing is written. The choice is to remove the control, not to make it work. It still calls the one automation that can refuse it, now `Legal Intake \| Update Field` on the `status` field and no longer the retired status automation | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/IntakeListScreen.tsx:374 "label: 'Reopen', onSelect: () => void move" · pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'waiting': ['progress', 'done'], 'done': []]" |
| screen.intake-list.status-button | the request's status, for example In progress | the status cell of every row | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:202 "{labelOf(REQUEST_STATUS_LABEL, st)}" |
| screen.intake-list.status-option | New, In progress, Waiting or Done | the status menu, which the list and the request page share. **It sets one field: `status`.** The four words shown are the UI's own four; the automation stores seven, and `progress` is sent as `drafting` (fe:clavia/intake/common.tsx:155 "UI status goes to Update Field as the LEGAL status (`progress` starts as `drafting`).") | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:220 "{labelOf(REQUEST_STATUS_LABEL, k)}" |
| screen.intake-list.assignee-button | the assignee's name, or Unassigned | the owner cell of every row | no action: opens the assignee menu, which lists the legal side and offers Unassign under them, and whose options are screen.intake-list.assignee-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:279 "{name ?? 'Unassigned'}</span>" |
| screen.intake-list.assignee-reroute | Run the routing rules again | **gone from the code: a control of the superseded layer**, kept under the rule set out above the tables. LB-72 took the re-route item out of the assignee menu, which now holds the legal person list instead, and that list is screen.intake-list.assignee-option. No screen reaches `intake.route_request` any more, and **the Legal set has no re-route automation to point at instead**: re-routing is the one thing of the five the new layer does not replace, so this cell still names the retired action and not a `legal-*` one. `Legal Intake \| Create Request` routes a request once, at creation, from the rules the form read; nothing runs the rules again | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts:33 "The five retired intake automations" |
| screen.intake-list.row-follow | Follow | target, no code yet: inside screen.intake-list.row-more, the row kebab, under dec.2026-10-28.prototype-is-the-target. The row menu holds three items today, Open, Mark as Completed and Reopen, and none of them follows. **The write exists and the control does not**: `Legal Intake \| Update Field` takes a `followers` field — **the one field this control would set** — and the PM settled on 2026-10-29 that a follower is a list held on the request and not a person row of its own, replacing dec.2026-10-28.follower-is-a-person-row. Still nothing on any screen writes it, so the cell names the book's Follow action, which the open change note keeps live | obj-lb-request.follow | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:38 "Follow (get updates on it), Mark as Completed, and Delete" |
| screen.intake-list.row-delete | Delete | target, no code yet: inside screen.intake-list.row-more, under dec.2026-10-28.prototype-is-the-target. The row menu holds three items today and none of them deletes. `Legal Intake \| Update Field` takes a `removed` field — **the one field this control would set** — a soft delete with an Undo, but the PM answered on 2026-10-29 that the decision stands and the code is the one in the wrong, so Delete still means a permanent delete here and this row is not re-described as a soft one. The cell names the book's Delete action, which the open change note keeps live | obj-lb-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:38 "Follow (get updates on it), Mark as Completed, and Delete" |
| screen.intake-list.assignee-option | one legal member's full name, or their member key when the row carries no name | the assignee menu, one item per member on the legal side, the one who has it already greyed out, and an Unassign item under them which is this same control choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control). **This has code now and is no longer a target**: LB-72 put the person picker in, where the menu used to offer re-routing and no person list, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. There is no (You) mark and no search box; the picker does not search, so the walkthrough's searching picker is still a target of its own on the action page. **It sets one field: `assignee`**, through `Legal Intake \| Update Field` (fe:clavia/intake/common.tsx:241 "field: 'assignee',"), which is the action named here and not a `legal-*` one, because the book's Assign action keeps its own page under the request | obj-lb-request.assign | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:298 "{m.full_name ?? m.member_key}" |
| screen.intake-list.view-needs-my-approval | Needs My Approval | target, no code yet: a sixth item inside screen.intake-list.view-picker, under dec.2026-10-28.prototype-is-the-target. The record already carries the approval fields the view would read | no action: sets the server view filter, as the five views that exist do | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:29 "Open, Unassigned, Assigned to Me, Following, Needs My Approval, and All" |
| screen.intake-list.filter-due | Due | target, no code yet: a fifth filter menu beside screen.intake-list.filter-type, its options ticked like screen.intake-list.filter-option-tick, under dec.2026-10-28.prototype-is-the-target. Due is a column and part of the server sort today, never a filter | no action: adds a due window to the server filter | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:35 "Due: Overdue, Today, This week, Next week, Later" |

### New request form

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-form.close | Close (aria-label) | top right of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:215 "Close" |
| screen.request-form.title | Request Title | first field of the dialog | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:221 "Request Title" |
| screen.request-form.pick-templates | Our templates, or Add a template once one is picked | the Documents row of the dialog | no action: opens the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:249 "{tpls.length ? 'Add a template' : 'Our templates'}" |
| screen.request-form.upload-their-paper | Their paper | the Documents row of the dialog | no action: opens the browser's own file chooser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:257 "<b>Their paper</b>" |
| screen.request-form.template-search | Find a template… (the placeholder and the aria-label) | top of the template picker | no action: filters the template list in the browser | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:78 "Find a template…" |
| screen.request-form.template-row | the template's name | each row of the template picker | no action: ticks or unticks that template | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:88 "{t.name}</span>" |
| screen.request-form.template-done | Done | bottom of the template picker | no action: closes the template picker | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:101 "Done" |
| screen.request-form.remove-item | Remove <name> (aria-label) | the X on each chosen template or file | no action: drops that template or file from the draft, not from any stored request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:236 "onClick={it.x}" |
| screen.request-form.counterparty | Counterparty Name | below the Documents row | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:289 "Counterparty Name" |
| screen.request-form.address | Counterparty Address, marked Optional | below Counterparty Name | no action: a text field, held in the draft until Submit | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:294 "Counterparty Address" |
| screen.request-form.cancel | Cancel | bottom of the dialog | no action: closes the dialog | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:301 "Cancel" |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | bottom right of the dialog. The control is still here, but what it reaches changed: it now calls the agent team's `Legal Intake \| Create Request`, not the retired `intake.create_request`. **It reaches two automations in turn, not one**: one Create Request call, then one `Legal Document \| Add` per chosen template and per uploaded file, each its own call, so a document that fails is named and the request stands (fe:clavia/intake/RequestForm.tsx:173 "Each document is its own call, so one that fails is named with its reason and the"). Only the first has an action page; the document one is a not-written row | legal-intake-settings.legal-intake-create-request | actor.requester, actor.lawyer | fe:clavia/intake/RequestForm.tsx:304 "{isPending ? 'Submitting…' : upload.isUploading ? 'Uploading…' : 'Submit Request'}" |

### Request page

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.error-back | Back to Intake | the error state, when the read fails | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:329 "Back to Intake" |
| screen.request-page.notfound-back | Back to Intake | the not-found state, when no such request is read | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:342 "Back to Intake" |
| screen.request-page.show-document | Show the document (aria-label) | the header, while the document pane is hidden | no action: unhides the right-hand document pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:745 "Show the document" |
| screen.request-page.back-to-intake | Intake | the breadcrumb at the top left | no action: navigates to /intake | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:757 "Intake" |
| screen.request-page.status-button | the request's status, for example Waiting | the header, beside the title | no action: opens the status menu, whose options are screen.intake-list.status-option | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:760 "<StatusButton r={r} index={index} className=" |
| screen.request-page.more | More (aria-label) | the kebab at the top right | no action: opens the request menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:761 "More" |
| screen.request-page.more-reroute | Run the routing rules again | **gone from the code: a control of the superseded layer**. The request menu holds two items today, screen.request-page.more-requester-view and screen.request-page.more-copy-link, and neither re-routes. The cell keeps the retired action for the reason given on screen.intake-list.assignee-reroute: the Legal set has no re-route automation | obj-lb-request.lb-intake-route-request | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts:35 "the Legal Intake set and LB-74 deletes them" |
| screen.request-page.more-check | Check what is missing | **gone from the code: a control of the superseded layer**. It was an item of the request menu, which holds two items today and neither of them checks. **The Legal set has no check automation either**, so this cell keeps the retired action: `legal_request` carries `missing` and `ready` as stored fields that the page reads back, and no screen and no automation recomputes them | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:data/automationTypes.ts:34 "`check_details`, `change_status`, `post_activity`) are not here" |
| screen.request-page.more-requester-view | Open requester view | the request menu | no action: navigates to /intake/:requestKey/requester, opening screen.requester-portal | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:896 "label: 'Open requester view', run: () => navigate" |
| screen.request-page.more-copy-link | Copy link | the request menu | no action: writes the page address to the clipboard and toasts Link copied. | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:897 "label: 'Copy link', run: () => navigator.clipboard" |
| screen.request-page.assignee-button | the assignee's name, or Unassigned | the header, under the title | no action: opens the assignee menu, whose options are screen.request-page.assignee-option. The list and the request page share one `AssigneeButton` | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:779 "<AssigneeButton r={r} index={index} />" |
| screen.request-page.tab-overview | Overview | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:74 "'summary', 'Overview'" |
| screen.request-page.tab-documents | Documents | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:75 "'docs', 'Documents'" |
| screen.request-page.tab-details | Details | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:76 "'details', 'Details'" |
| screen.request-page.tab-deal-team | Deal Team | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:77 "'team', 'Deal Team'" |
| screen.request-page.tab-activity | Activity | the tab strip on the left pane | no action: switches the left-hand tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:78 "'activity', 'Activity'" |
| screen.request-page.ai-summary-toggle | AI Summary | the top of the Overview tab | no action: folds the AI summary open or shut | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:635 "<span>AI Summary</span>" |
| screen.request-page.check-again | Check again, and Checking… while it runs | **gone from the code: a control of the superseded layer**. The block it sat in survives, now headed What legal still needs, but it only reads back the stored list and holds no button at all. The cell keeps the retired action for the reason given on screen.request-page.more-check | obj-lb-request.lb-intake-check-details | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:547 "What legal still needs" |
| screen.request-page.docs-view-all | View all | the recent-documents block of the Overview tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:662 "View all" |
| screen.request-page.activity-view-all | View all | the recent-activity block of the Overview tab | no action: switches to the Activity tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:675 "View all" |
| screen.request-page.details-documents-link | the count, for example 2 documents | the Details tab | no action: switches to the Documents tab | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:527 "{plural(docs.length, 'document')}" |
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | the bottom of the Documents tab | no action: **this is no longer the stub this page once called it.** LB-72 made it upload the file and add it to the request through the agent team's `Legal Document \| Add`, and the file-storage toast is gone. The book has no action page for that automation and will not get one: the open change note on the move to the `legal_*` objects makes `legal-document.add` a not-written row, because documents are out of scope under dec.2026-10-28.intake-documents-out. So there is no action id to name here, and that is settled rather than pending | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:706 "Upload a document" · fe:clavia/intake/RequestPage.tsx:405 "const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })" |
| screen.request-page.doc-row | the document's short title | each row of the Documents tab and of the recent-documents block | no action: shows that document in the right-hand pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:267 "data-doc={d.id} onClick={onOpen}" |
| screen.request-page.doc-version-badge | v<n> | inside a document row | no action: a button with no handler of its own; the click bubbles to screen.request-page.doc-row | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:273 "v{d.versions.length}</button>}" |
| screen.request-page.say-reply | Reply to the requester | the composer's kind picker, under the Activity tab | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:85 "label: 'Reply to the requester'," |
| screen.request-page.say-comment | Comment | **gone from the code: a control of the superseded layer**. The composer's kind picker offers two kinds today, screen.request-page.say-reply and screen.request-page.say-note, because `Legal Intake \| Add Note` writes those two only | no action: it picked what the composer would post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:82 "const SAY_KINDS = [" |
| screen.request-page.say-note | Internal note | the composer's kind picker | no action: picks what the composer will post | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:91 "label: 'Internal note'," |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | the composer, under the Activity tab. The kind picked beside it is what `Legal Intake \| Add Note` is sent as `kind`, and it writes a `legal_activity` line, never a field of the request | legal-activity.legal-intake-add-note | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:596 "placeholder={SAY_KINDS.find((k) => k.k === sayKind)!.placeholder}" |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | the composer's send button. Enter without Shift in screen.request-page.say-box does the same (fe:clavia/intake/RequestPage.tsx:600 "if (e.key === 'Enter' && !e.shiftKey) {") | legal-activity.legal-intake-add-note | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:610 "aria-label={sayKind === 'reply' ? 'Send the reply' : 'Post it'}" |
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page. Enter is what starts the conversation, and the request's key and title are put in front of what was typed (chat-thread.start.r.a-request-page-ask-carries-the-request-in-front-of-it). The action belongs to part-1-chat | chat-thread.start | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:799 "placeholder={`Ask about ${r.request_key}`}" |
| screen.request-page.doc-switcher | the open document's short title | the toolbar of the document pane | no action: opens the document list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:812 "setMenu({ anchor: e.currentTarget, kind: 'doc' })" |
| screen.request-page.doc-menu-item | <title> · v<n> | the document list menu | no action: shows that document in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:880 "label: `${shortTitle(d, cpName)}" |
| screen.request-page.version-switcher | v<n> | the toolbar of the document pane | no action: opens the version list menu | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:819 "v{at + 1}" |
| screen.request-page.version-menu-item | v<n> · <name> · <who>, <when> | the version list menu | no action: shows that version in the pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:887 "label: `v${i + 1}" |
| screen.request-page.download | Download (aria-label) | the toolbar of the document pane | no action: browser only, and no longer the plain stub this page once called it. It opens the version's stored file in a new tab when the version has one, and only when it has none does it join the stored paragraphs into a text/plain blob, click a made-up link and toast that the file is downloading. So a `.txt` arrives on a text-only version and not on every one | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:826 "Download" |
| screen.request-page.email-outlook | Email with Outlook (aria-label) | the toolbar of the document pane | no action: a stub. It only toasts `Sending from Outlook comes with the connector, in a later phase.` and sends nothing | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:832 "Email with Outlook" |
| screen.request-page.open-in-word | Open in Word | the toolbar of the document pane | no action: a stub. It calls the same text-blob download as screen.request-page.download, so Word is never opened and nothing comes back | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:838 "Open in Word</span>" |
| screen.request-page.hide-document | Hide the document (aria-label) | the toolbar of the document pane | no action: hides the right-hand document pane | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:840 "Hide the document" |
| screen.request-page.back-to-latest | Back to v<n> | the document pane, while an older version is shown | no action: returns the pane to the newest version | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx:853 "Back to v{latestI + 1}" |
| screen.request-page.more-mark-completed | Mark as Completed | target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds two items today and this is not one of them, so the only way to this move from the request page is the status menu. It is a shortcut to a move the app already makes, not a new one, and the move it would make sets one field, `status` | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:91 "menu: Mark as Completed, Open Requester View" · proto:src/modules-work.js:4127 "label: 'Mark as Completed', icon: 'use', run: () => { const was = r.status;" |
| screen.request-page.more-delete | Delete Request | target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds two items today and neither deletes. The soft-delete field the new automation takes does not make this a soft delete: the PM kept the permanent delete on 2026-10-29 and called the code the gap | obj-lb-request.delete | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:91 "Copy Link, and Delete Request." |
| screen.request-page.assignee-option | one legal member's full name, or their member key when the row carries no name | the same assignee menu, reached from screen.request-page.assignee-button. **This has code now and is no longer a target**, on the same LB-72 change as screen.intake-list.assignee-option, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. Picking a person calls `Legal Intake \| Update Field` on the `assignee` field, and the same shared `AssigneeButton` serves both screens, so the field and the call are those of screen.intake-list.assignee-option. The cell names the book's Assign action, which the open change note keeps live rather than retiring: the automation behind it moved, the action did not | obj-lb-request.assign | actor.lawyer, actor.legal-admin | fe:clavia/intake/common.tsx:304 "onSelect={() => void assign(r, null)}>Unassign" |
| screen.request-page.status-option-cancelled | Cancelled | target, no code yet, and a decided one: the PM answered on 2026-10-28 that the value is to be added. A fifth option inside screen.intake-list.status-option, the shared status menu, under dec.2026-10-28.prototype-is-the-target. **The store has the value now**: `legal_request.status` includes `cancelled`, so what is missing is only the control, not the value — which is a change from what this row said against the old record, where four values were declared and `cancelled` was none of them. Setting it is one field, `status`. **The option is offered from New, In progress and Waiting only, and never on a request that is Done**, so the menu shows four options on a Done request and five on every other | legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | pm:answers.md:14 "add it, and allow it from New, In progress and Waiting but not from Done" · pm:request-2026-10-28.md:89 "New, In progress, Waiting, Completed, Cancelled" |
| screen.request-page.add-stakeholder | Add a stakeholder | target, no code yet: on the Deal Team tab, screen.request-page.tab-deal-team, under dec.2026-10-28.prototype-is-the-target. **The write exists and the control does not**: `Legal Intake \| Change Deal Team` writes the request's `dealTeam` list, and the tab now reads that list back beside the assignee and the submitter (fe:clavia/intake/RequestPage.tsx:568 "...(r.deal_team ?? [])"), but the tab still holds no control of any kind, so there is nothing on a screen that adds a person. The PM settled on 2026-10-29 that a deal-team member is a list on the request, not a person row. **No screen calls that write either, and it is not the only one of its set in that position**: the frontend reaches four of the Legal Intake automations and leaves the others alone, Change Deal Team among them (fe:data/intakeActions.ts:51 "LEGAL_ADD_NOTE," is one of the four it names). So the write has no action of its own in this book: nothing starts it, and it is accounted for by a not-written row on part-0-front/features.md instead of by a page. The cell names the book's Add a stakeholder action, which the open change note keeps live | obj-lb-request.add-stakeholder | actor.lawyer, actor.legal-admin | pm:request-2026-10-28.md:96 "Deal Team: The people involved, plus" |

### Requester view

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.requester-portal.exit | Exit requester view | the banner at the top, for the lawyer previewing it | no action: navigates to /intake/:requestKey | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequesterPortal.tsx:116 "Exit requester view" |
| screen.requester-portal.answer-box | Your answer (the placeholder and the aria-label) | the messages area | no action: a text area. Enter does not send | actor.requester | fe:clavia/intake/RequesterPortal.tsx:159 "Your answer" |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | under the answer box. It always sends `kind: 'reply'`, the requester's only kind (fe:clavia/intake/RequesterPortal.tsx:98 "await addNote({ id: r.id, kind: 'reply', text: body })") | legal-activity.legal-intake-add-note | actor.requester | fe:clavia/intake/RequesterPortal.tsx:163 "{isPending ? 'Sending…' : 'Send Answer'}" |
| screen.requester-portal.tracker-step | one step of the tracker, for example Drafting | target, no code yet: the step list above the documents, which today draws one item, the stage the request is on, and only while a stage is stored, under dec.2026-10-28.prototype-is-the-target. The target draws the whole path with the current step marked | no action: a step marks where the request is; nothing is clickable | actor.requester | pm:request-2026-10-28.md:109 "a progress tracker: Intake → Drafting → Negotiation → Signing → Signed" |

### Request preview in chat

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | the bottom of the preview panel. It sends the literal words Submit the request into the conversation, and the chat turn that follows is what reaches the automation. The action belongs to part-1-chat | chat-thread.ask | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx:37 "{st.done ? `Open ${st.done}` : 'Submit Request'}" |
| screen.request-artifact.open-request | Open <request key> | the same button, once the draft has been sent | no action: navigates to /intake/:requestKey | actor.requester, actor.lawyer | fe:clavia/intake/RequestArtifact.tsx:30 "st.done ? navigate(`/intake/${st.done}`)" |

### The two stubs, with their exact words

Two controls look like product and are not. Neither is a working control, so each row above says
`no action:`.

* screen.request-page.email-outlook toasts `Sending from Outlook comes with the connector, in a later phase.` and nothing else
  (fe:clavia/intake/RequestPage.tsx:832 "Sending from Outlook comes with the connector, in a later phase.").
* screen.request-page.open-in-word calls the download handler (fe:clavia/intake/RequestPage.tsx:836 "onClick={() => download(doc, ver)}"),
  which is declared at fe:clavia/intake/RequestPage.tsx:424 "const download = (d: IntakeDocument, v: LiveVersion) => {". Word is never
  opened and nothing comes back.

This page called four controls stubs before LB-72, and two of those four have stopped being stubs.
screen.request-page.upload-document now really uploads and really writes, through
`Legal Document \| Add`, and its row above says so. screen.request-page.download now opens the
version's stored file when it has one (fe:clavia/intake/RequestPage.tsx:427 "window.open(v.url, '_blank', 'noopener')"),
and only falls back to joining the stored paragraphs into a plain-text blob
(fe:clavia/intake/RequestPage.tsx:432 "new Blob([text], { type: 'text/plain' })") when the version
holds no file, so a `.txt` is what arrives on a text-only version and not on every one.

screen.request-page.download and screen.request-page.open-in-word are the only Intake rows the
reader's inventory already held, both marked browser only. Their ids here are the inventory's own.

### Dead code: no control row exists for it

`app/src/clavia/intake/compare.ts` and `app/src/clavia/intake/CompareDialog.tsx` are imported nowhere
in `app/src`: the only hit on the dialog's name is its own declaration, and the dialog does not import
the comparison file either. Neither file reaches a screen, so this page defines **no compare control**,
and nobody should write a page for one. Should an import appear later, its controls are read fresh from
the code.
