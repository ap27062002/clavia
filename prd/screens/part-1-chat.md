---
id: book.screens-part-1-chat
kind: screens
title: "Screens index: the master chat"
status: draft
---

# Screens index: the master chat

Every control of the master chat surface, with the one action it calls. Find the words you see in the
app, then follow the action id. A control that calls nothing says why. Behaviour is never written
here; it is on the action page.

The surface is four files and one panel: the greeting at `/` (fe:App.tsx:72 "element={<HomeScreen />}"),
one conversation at `/chat/:threadId` (fe:App.tsx:73 "element={<ThreadScreen />}"), the ask box both
of them render, the nav rail that wraps every screen, and the canvas beside the conversation.

**How a control is named here.** Two conventions, and a reader should know which is in force on each
row. **Where `prd-work/repoint/inventory.json` already names a control, this page keeps the
inventory's id, letter for letter**, so the row is never orphaned from the reader that found it. That
covers four: screen.user-turn.copy, screen.bot-turn.copy, screen.bot-turn.more and
screen.playbook-artifact.restore-this-version. Everything else takes the id the plan of 2026-10-29
minted. The two conventions meet on one file and do not clash: `ArtifactPanel.tsx` draws three
screens, and they split by what a control does rather than by which file it sits in — the canvas
**frame** is screen.canvas, which is this part's, while the playbook editor inside it is
screen.playbook-artifact and the publish bubble is screen.publish-pop, both of which are
part-2-playbooks'. The one editor control this page carries is the inventory's own
screen.playbook-artifact.restore-this-version, and it is here only because it writes a canvas field.

**`other part:` rows.** Seven controls start an action of this part from a screen that belongs to a
part nobody has written. Their rows are here, each with its own quote, marked `other part: <folder>`
in the where cell. They are here rather than nowhere because an action's `started_from` has to name a
control that exists, and a part with no screens page can define none. The id does not migrate when
that part is written: re-owning one needs an `old_ids:` rename.

One control that starts an action of this part is **already defined on
[part-4-requests.md](part-4-requests.md)** and is deliberately not repeated here:
screen.request-artifact.submit. Two more were, until the frontend changes of 2026-10-29 pointed both
away from this surface: screen.intake-list.new-with-ai opens the agent at `/assistant` and starts
nothing here (feat.chat-flows.scope.the-intake-flow-has-no-door), and screen.request-page.ask-clavia
goes to its request's own ask screen (chat-thread.start.r.a-request-page-ask-leaves-this-surface).
Both rows stay on part-4-requests.md, which is the part that owns what they do now.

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
| screen.intake-list.assignee-option | one legal member's full name, or their member key when the row carries no name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.row-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.intake-list.row-follow | Follow, or Unfollow on a request you follow | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, In progress, Waiting, Done or Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.playbook-artifact.restore-this-version | Restore this version, and Restoring… while it runs | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.project-page.chat | the chat's own title | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.project-page.open-playbook | the item's own name | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | [answers/legal-intake-settings-legal-intake-create-request.md](../answers/legal-intake-settings-legal-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder, over a picker, a box asking what they do on this deal (its hint names an Account Executive), a Business-or-Legal choice, and Add | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) |
| screen.request-page.assignee-option | one legal member's full name, or their member key when the row carries no name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.check-again | Check again, and Checking… while it runs | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.follow | Follow, and Unfollow once it is on | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-check | Check what is missing | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.request-page.more-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-message | Message <the requester's first name> | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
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
| screen.home-screen | New Chat | the greeting and the ask box, route / | fe:App.tsx:72 "element={<HomeScreen />}" |
| screen.thread-screen | One conversation | route /chat/:threadId | fe:App.tsx:73 "element={<ThreadScreen />}" |
| screen.rail | The nav rail | down the left of every screen inside the shell | fe:clavia/Shell.tsx:55 "aria-label=" |
| screen.composer | The ask box | one component in two shapes: two rows on screen.home-screen, one row docked at the foot of screen.thread-screen | fe:clavia/chat/Composer.tsx:119 "export default function Composer(" |
| screen.title | The conversation's name and its menu | top left of the thread header | fe:clavia/chat/ThreadScreen.tsx:236 "function Title({ thread, openMenu }" |
| screen.thread-rename | The name box | replaces screen.title while the name is being typed | fe:clavia/chat/ThreadScreen.tsx:243 "if (editing) {" |
| screen.user-turn | One message you sent | the conversation, right-hand bubbles | fe:clavia/chat/ThreadScreen.tsx:218 "function UserTurn({ text }" |
| screen.bot-turn | One reply | the conversation, left-hand replies | fe:clavia/chat/ThreadScreen.tsx:232 "function Turn({ m, onAsk, openMenu }" |
| screen.trace | How it got there | folded into the top of every reply | fe:clavia/chat/Trace.tsx:89 "<div className=" |
| screen.canvas | The canvas | the panel beside the conversation, and the split line before it | fe:clavia/artifact/ArtifactPanel.tsx:694 "export default function ArtifactPanel()" |

## Controls

Seventy-nine rows: 72 this part's own, and 7 `other part:` rows. **Twenty-five reach an action**, and
all twenty-five reach an action of this part — the master chat calls no automation at all, so not one
row here names one. The other 54 say `no action:` and give the reason: they navigate, open a menu,
change only what is on screen, or show a message and change nothing.

The plan of 2026-10-29 put the figure at 65. It is 79. The fourteen are not padding: the plan's own
§5.2 omits four real starts (§ Four starts the plan did not have), its composer list of "24" names
25, and this page adds the ask box itself and the Escape that cancels a rename. The number that
matters is not 65 or 79 but that no row here is a control the code does not have. **Thirteen of the
79 do nothing**: 12 are stubs that say what they wait for, and one, screen.rail.history-see-all, has
no handler of any kind. Those thirteen are written as what they are, under
[conv.not-built-yet](../conventions/not-built-yet.md), and never as working controls.

The hardest row to get right on this page was screen.title.rename, and it is worth saying why in the
open. A menu item called Rename, sitting in a menu beside Delete which really does delete, reads
like the control that renames a conversation. It is not: it opens the name box and fills it, and the
name is written by whatever closes the box. An index that credited it with chat-thread.rename would
be telling a reader that a control performs an action it never reaches, which is the one failure
this kind of page exists to prevent. **The control that opens a box is not the control that commits
what is typed into it**, and where the two are separate this page gives the action to the second.

### The nav rail

The rail draws eight nav entries from one list and this page takes one of them, New Chat, because
it is this part's own menu area; the other seven open the parts they name and their rows belong
there. The rail's wordmark, which is also a link to `/`, is the same navigation as New Chat and gets
no row of its own. Collapse is rail chrome rather than this part's, and is defined here because no
part has claimed it yet.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.new-chat | New Chat | first entry of the rail, drawn primary | no action: navigates to /, opening screen.home-screen. It starts no conversation — the greeting's ask box does that | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:25 "{ to: '/', label: 'New Chat', icon: 'plus', primary: true }" |
| screen.rail.collapse | Collapse sidebar, or Expand sidebar once it is narrow (the aria-label) | top right of the rail | no action: narrows the rail to its icons. Rail chrome, not this part's, and claimed here only because no other part has | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:69 "aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}" |
| screen.rail.history | History | the heading of the rail's conversation list | no action: folds the conversation list open or shut | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:95 "aria-expanded={historyOpen} onClick={() => setHistoryOpen((o) => !o)}" |
| screen.rail.history-chevron | Collapse history, or Expand history (the aria-label) | beside History, and it shows no words of its own | no action: the same fold as screen.rail.history, from a second control | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:106 "aria-label={historyOpen ? 'Collapse history' : 'Expand history'}" |
| screen.rail.history-see-all | See All | beside History | no action: **nothing at all is bound to it**, so pressing it does not even show a message — the one control in this part with no handler of any kind, which is conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three. **It is no longer an undecided control but an owed screen**: the PM settled on 2026-10-29 that a History screen is built, and left its design to the developers (pm:answers.md:63 "a History screen is built, and its design is the developers' call"), so what this row waits for is a screen to navigate to and not a product answer. The screen itself is nobody's page in this book yet | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:100 "See All" |
| screen.rail.history-item | the conversation's name, with how long ago beside it | one per conversation in the fold, newest first | no action: navigates to /chat/:threadId, opening screen.thread-screen. The time beside it is the word now on every conversation this app makes (chat-thread.r.meta-is-the-word-now-for-ever) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:119 "onClick={() => navigate(`/chat/${t.id}`)}" |

### The greeting

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.home-screen.send | no words of its own: this is what the ask box's send does on the greeting | screen.home-screen | chat-thread.start | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/home/HomeScreen.tsx:22 "void navigate(`/chat/${start(text)}`)" |

One button, three rows, and it is worth saying why rather than leaving it to look like double
counting. screen.composer.send is the button, and it is the same button on both screens. What it
starts depends on which screen is hosting it: the greeting hands what was typed to
chat-thread.start and opens the conversation it made, and the thread hands it to chat-thread.ask.
screen.home-screen.send is that first wiring, which is the line chat-thread.start is started from.
The thread's own wiring needs no row, because screen.composer.send already names both actions.

### The ask box

Twenty-six rows, every one of them on one component. The box is rendered twice — two rows on the
greeting, one row docked under the conversation — and gets **one set of ids**, because it is one
component with one set of controls and `mini` only changes its height. A third shape exists in the
code, `noModel`, which draws no model button; nothing in this part renders it.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Ask anything, or hand over a piece of work… on the greeting, Write a message… in a conversation, and a picked Create entry's own hint while one is set | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:392 "aria-label={ariaLabel}" |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send | bottom right of the box | chat-thread.start or chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:526 "disabled={!canSend} onClick={submit}" |
| screen.composer.enter | Enter, without Shift | the box | chat-thread.start or chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:425 "if (e.key === 'Enter' && !e.shiftKey)" |
| screen.composer.backspace-eats-pill | Backspace, with the caret at the very start | the box, while at least one chip is set | no action: drops the last chip of the row. Nothing is sent and nothing is stored | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:420 "if (e.key === 'Backspace' && sorted.length" |
| screen.composer.pill-remove | Remove <the chip's own label> (the title) | the chip row above the box | no action: drops that chip from the row | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:380 "onClick={() => removePill(p)}" |
| screen.composer.plus | Add (the aria-label) | bottom left of the box | no action: opens the add menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:442 "setPlusOpen((o) => !o)" |
| screen.composer.upload-file | Upload file | first item of the add menu | no action: a stub under conv.not-built-yet.r.a-stub-says-what-it-waits-for. It shows `File upload comes with the Vault, in a later phase.` and takes no file: there is no file chooser behind it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:453 "File upload comes with the Vault, in a later phase." |
| screen.composer.web-search | Web search | the add menu, with a tick while it is on | no action: puts a chip on the row, which is joined onto the front of the message as words (chat-thread.ask.r.pills-are-flattened-into-the-text). Nothing searches the web | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:115 "web: 'Web search'" |
| screen.composer.deep-research | Deep research | the add menu, with a tick while it is on | no action: the same chip behaviour as screen.composer.web-search, under the other of the two names | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:115 "deep: 'Deep research'" |
| screen.composer.apps | Apps, with <n> connected beside it | the add menu, opening a cascade on hover | no action: opens the Apps cascade. The count beside it is the number of toggles that happen to be on in this one box | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:463 "cascadeWrap('apps', 'artifact', 'Apps'" |
| screen.composer.app-toggle | one app's name — iManage, SharePoint, Box, Google Drive or Outlook — with a tick while it is on and Connect while it is off | the Apps cascade; one row covers all five | no action: turns that one toggle over, which changes the count on screen.composer.apps and nothing else. It connects nothing and disconnects nothing (chat-thread.ask.r.the-apps-menu-connects-nothing), which is conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:327 "onClick={() => setApps((xs) => xs.map" |
| screen.composer.skills | Skills | the Use group of the add menu | no action: opens the Skills cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:470 "cascadeWrap('skills', 'skills', 'Skills'" |
| screen.composer.agents | Agents | the Use group of the add menu | no action: opens the Agents cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:471 "cascadeWrap('agents', 'agents', 'Agents'" |
| screen.composer.projects | Projects | the Use group of the add menu | no action: opens the Projects cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:472 "cascadeWrap('projects', 'project', 'Projects'" |
| screen.composer.cascade-search | Search skills, Search agents or Search projects (the placeholder, which takes the cascade's own name) | the top of any of the three cascades; the Apps cascade has no search box | no action: narrows that cascade's list in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:343 "placeholder={`Search ${kind}…`}" |
| screen.composer.cascade-pick | the skill's, agent's or project's own name | any row of the three cascades; one row covers all three | no action: adds one chip and shuts the menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:357 "pick(kind, it.n)" |
| screen.composer.create-document | Document | the Create group of the add menu | no action: adds the chip Create document and puts that entry's own hint in the box as its placeholder. No document surface exists for it to reach | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:96 "c: 'Document'" |
| screen.composer.create-presentation | Presentation | the Create group of the add menu | no action: adds the chip Create presentation and its hint, as screen.composer.create-document does | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:97 "c: 'Presentation'" |
| screen.composer.create-sheet | Sheet | the Create group of the add menu | no action: adds the chip Create sheet and its hint | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:98 "c: 'Sheet'" |
| screen.composer.create-app | App | the Create group of the add menu | no action: adds the chip Create app and its hint | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:99 "c: 'App'" |
| screen.composer.create-routine | Routine | the Create group of the add menu | no action: adds the chip Create routine and its hint | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:100 "c: 'Routine'" |
| screen.composer.model | the chosen model's name, Auto to begin with | bottom of the box, left of send | no action: opens the model menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:499 "{MODELS.find((m) => m.id === model)!.n}" |
| screen.composer.model-pick | one of six: Auto, Claude Fable 5, Claude Sonnet 5, GPT-5, Qwen 3 or Luna, each with a line about it, and a tick on the chosen one | the model menu | no action: records the choice inside this one box, where it changes the button's own label and nothing else. The message that is sent does not carry it (chat-thread.ask.r.the-model-choice-never-reaches-the-turn), which is conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen; whether the choice should reach the turn is q.chat-model-picker-does-nothing | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:513 "setModel(m.id)" |
| screen.composer.token-menu | @ for an agent, / for a skill, each at the start of a word | typed into the box | no action: opens the picker under the box. It is not pressed: typing opens it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:258 "([@/])([^@/" |
| screen.composer.token-pick | the agent's or skill's own name, with Assistant first on the @ list | the picker under the box | no action: takes the trigger and what was typed after it back out of the words, and adds one chip — except Assistant, which only clears the trigger | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:540 "tokChoose(x.n)" |
| screen.composer.token-arrows | ArrowDown, ArrowUp, Enter, Tab and Escape | the box, while the picker is open | no action: moves the mark down or up and wraps at the ends; Enter and Tab take the marked one, as screen.composer.token-pick does; Escape shuts the picker and leaves the words alone | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:402 "if (e.key === 'ArrowDown'" |

### The conversation's header

The header has one more element than it has controls. Between the name and the price sits an empty
slot, `fe:clavia/chat/ThreadScreen.tsx:349 "<div className="`, which holds nothing, has no handler and
is given no rule in `clavia.css`, so it draws nothing on screen at all. It is **not** a control and
gets no row; who is meant to appear in it is q.chat-presence-is-empty.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.thread-screen.cost | a dial and the running total in dollars, with This chat has cost $<n> as the tooltip | the header, right of the name | no action: it shows a figure and takes no press that leads anywhere. How the figure is shown is conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals, and the figure itself is conv.money.r.nothing-meters-a-money-figure-in-the-chat | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:360 "This chat has cost ${usd(total)}" |
| screen.thread-screen.share | Share, with Only the people here can view this chat as the tooltip | the header | no action: a stub under conv.not-built-yet.r.a-stub-says-what-it-waits-for. It shows `Sharing a conversation comes in a later phase.` and nothing is shared | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:375 "Sharing a conversation comes in a later phase." |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | the header, and only while this conversation has carded something | canvas.open-playbook or canvas.open-request | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:436 "onClick={() => openArtifact(a)}>" |
| screen.thread-screen.more | More actions (the aria-label) | the kebab at the top right | no action: opens the conversation's second menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:383 "onClick={(e) => {" |
| screen.thread-screen.more-view-files | View files in chat | the More actions menu | no action: a stub. It shows `No files in this conversation yet.` whether or not a file was ever sent, because nothing on this surface takes a file in the first place | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:395 "label: 'View files in chat'" |
| screen.thread-screen.more-pin-chat | Pin chat | the More actions menu | no action: a stub. It shows `Pinned.`, the same word screen.title.pin shows from the other menu, and the conversation's record has no field either could be written to (q.chat-thread-has-no-pin-unread-or-archive) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:396 "label: 'Pin chat'" |
| screen.thread-screen.more-archive | Archive | the More actions menu | no action: a stub. It shows `Archived.` and the conversation stays exactly where it was | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:397 "label: 'Archive'" |
| screen.thread-screen.more-move-to-project | Move to project | the More actions menu. **A control the PM has decided to take away** (2026-10-29): putting a chat in a project is dropped from every menu, in every wording, until the Projects part is written (pm:answers.md:62 "drop it everywhere until the Projects part is written, so no menu offers it in any wording") | no action: a stub. It shows `Moving chats into projects comes with the project page.` — the same sentence screen.bot-turn.more-move-to-project shows, and a different one from screen.title.add-to-project | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:390 "label: 'Move to project'" |
| screen.thread-screen.request-canvas | no words: nobody presses it | `event: auto`. It runs when a conversation whose handle begins rq-ses- is opened | canvas.open-request | actor.requester, actor.lawyer | fe:clavia/chat/ThreadScreen.tsx:321 "if (draft) openRequest(draft, pathname)" |

### The conversation's name

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.title.menu | the conversation's own name | top left of the header | no action: opens the name menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:267 "thread-title" |
| screen.title.pin | Pin, with P as its key hint | the name menu | no action: a stub. It shows `Pinned.` and writes nothing; see q.chat-thread-has-no-pin-unread-or-archive | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:273 "run: () => toast('Pinned.')" |
| screen.title.mark-unread | Mark as unread, with U as its key hint | the name menu | no action: a stub. It shows `Marked unread.` and there is no read marker for it to turn over | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:275 "run: () => toast('Marked unread.')" |
| screen.title.rename | Rename, with R as its key hint | the name menu | no action: it opens screen.thread-rename and puts the current name in it, and that is all it does. **It does not rename anything** — the name is committed by screen.thread-rename.commit, which is the only control that reaches chat-thread.rename | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:277 "label: 'Rename'," |
| screen.title.add-to-project | Add to project | the name menu. **A control the PM has decided to take away** (2026-10-29), with the other two, under the same answer | no action: a stub. It shows `Adding chats to projects comes with the project page.`, which is the second of the two wordings this one behaviour was offered under | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:285 "label: 'Add to project'" |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | the name menu, under a rule | chat-thread.remove | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:288 "label: 'Delete'," |

### The name box

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.thread-rename.commit | Conversation name (the aria-label); the name is in it, selected, when it opens | in place of screen.title.menu, after Rename | chat-thread.rename | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:258 "if (e.key === 'Enter') commit(true)" |
| screen.thread-rename.escape | Escape | the name box | no action: shuts the box and leaves the name as it was (chat-thread.rename.r.escape-leaves-the-name-alone) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:259 "if (e.key === 'Escape') commit(false)" |

Clicking away saves, and so does Enter; only Escape abandons. Both saving ways are
screen.thread-rename.commit, which is why that row carries one action and not two — and why it is
**the only control in this part that reaches chat-thread.rename**. screen.title.rename opens this
box and writes nothing; the store's writer is called from one place, inside the commit this row
names (fe:clavia/chat/ThreadScreen.tsx:245 "if (save && draft.trim()) rename(thread.id, draft.trim())").

### One message you sent

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.user-turn.copy | Copy | under your own bubble | no action: browser only. It puts that message's words on the clipboard. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:223 "Copy" |
| screen.user-turn.edit | Edit | under your own bubble | no action: a stub. It shows `Editing a sent message comes with a live model.` A turn carries no id at all, so there is nothing to edit in place (chat-turn.r.a-turn-has-no-id) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:225 "Editing a sent message comes with a live model." |

### One reply

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.bot-turn.cost-chip | a small dial and that turn's price in dollars, with What this turn cost as the tooltip | under the reply | no action: it shows a figure and leads nowhere. See conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:172 "{usd(costOf(m))}" |
| screen.bot-turn.copy | Copy | under the reply | no action: browser only. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:173 "Copy" |
| screen.bot-turn.retry | Retry | under the reply | no action: a stub. It shows `Retry comes with a live model.` There is no model to ask again, and no turn id to ask again about | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:175 "Retry comes with a live model." |
| screen.bot-turn.more | More | under the reply | no action: opens that reply's own menu. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:178 "onClick={(e) => {" |
| screen.bot-turn.more-copy | Copy | that reply's menu | no action: browser only, and the same clipboard write as screen.bot-turn.copy from a second place | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:182 "label: 'Copy', icon: 'copy'" |
| screen.bot-turn.more-move-to-project | Move to project | that reply's menu. **A control the PM has decided to take away** (2026-10-29), with the other two, under the same answer | no action: a stub. It shows `Moving chats into projects comes with the project page.` This is the only one of the three that offers to move a single turn, and a turn cannot be pointed at (chat-turn.r.a-turn-has-no-id), which is the strongest reason this one in particular was never going to work | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:182 "label: 'Move to project'" |
| screen.bot-turn.cite | the citation's own label, or its title when it has none, with Source: <title> as the aria-label | inside the reply's words, where a bracketed number was written | no action: shows that citation's title as a message. It does not open the source it names | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:57 "aria-label={`Source: ${c.title}`}" |
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | at most one per reply, under the words | canvas.open-playbook or canvas.open-request | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:110 "onClick={() => openArtifact(a)}>" |
| screen.bot-turn.suggestion | the suggested question, in its own words, under the heading Suggestions | under the reply, until one of them is taken | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:191 "{m.suggest.map((t) => (" |

A card's five kinds and the canvas's two do not line up: a playbook card and a request card open
beside the conversation, and a template, contract or document card navigates away instead
(chat-turn.r.three-card-kinds-leave-the-chat). That is why one row carries `a or b` and not three
actions. screen.bot-turn.suggestion has one more way out: a suggestion whose words name a request
opens Intake rather than asking anything
(chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead).

### How it got there

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.trace.toggle | a line summing up what the reply says it did, for example the number of steps | the top of every reply that has a trace | no action: folds the steps open or shut | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Trace.tsx:90 "aria-expanded={open} onClick={() => onToggle(!open)}" |

### The canvas

Ten rows, and they are the frame only. `ArtifactPanel.tsx` is 690 lines and most of them are the
live playbook editor: publish, archive, delete, rename, the title menu and new clause are
part-2-playbooks' and have no row here. A control earns a row on this page when what it writes is a
field of the canvas itself.

Two of the ten are drawn from two places each and are one control, not two: Close is the request
panel's at `:711` and the playbook header's at fe:clavia/artifact/ArtifactPanel.tsx:534 "onClick={doClose}>",
and full screen is the request panel's at `:708` and the playbook header's at
fe:clavia/artifact/ArtifactPanel.tsx:618 "onClick={toggleFull}>".

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.canvas.close | Close (the aria-label and the title) | the canvas header, on both kinds | canvas.close | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx:758 "onClick={close}>" |
| screen.canvas.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | the canvas header, on both kinds, and not drawn at all on a playbook opened from a list | canvas.set-expanded | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx:755 "onClick={() => setExpanded(!expanded)}" |
| screen.canvas.back | Back to Playbooks (the aria-label and the title) | top left of a playbook canvas, and only one opened from a list | canvas.close | actor.lawyer, actor.legal-admin | fe:clavia/artifact/ArtifactPanel.tsx:534 "onClick={doClose}>" |
| screen.canvas.edit-with-chat | Edit with Chat | a playbook canvas's header, and only while it is full screen from a list | chat-thread.playbook-thread, canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/artifact/ArtifactPanel.tsx:565 "onClick={editWithChat}>" |
| screen.canvas.version-history | Version history (the aria-label), with v<n> on its face | a playbook canvas's header | no action: opens the version menu, whose items are screen.canvas.version-pick | actor.lawyer, actor.legal-admin | fe:clavia/artifact/ArtifactPanel.tsx:590 "setPop({ kind: 'ver', anchor: e.currentTarget })" |
| screen.canvas.version-pick | one version, by its number | the version menu | canvas.set-version | actor.lawyer, actor.legal-admin | fe:clavia/artifact/ArtifactPanel.tsx:663 "onPick={(i) => setVersion(i" |
| screen.canvas.back-to-latest | Back to latest | the banner across a playbook canvas while an older version is shown | canvas.set-version | actor.lawyer, actor.legal-admin | fe:clavia/artifact/ArtifactPanel.tsx:644 "Back to latest" |
| screen.canvas.resize | Resize artifact panel (the aria-label); it shows no words | the split line between the conversation and the canvas | canvas.set-width | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx:729 "tabIndex={0} onPointerDown={drag} />" |
| screen.canvas.escape | Escape | `event: auto`, keyboard. It answers only while a **playbook** canvas is drawn, and not while the caret is in a box or a menu is open. **A control the PM has decided to take away** (2026-10-29): Escape is to close nothing and to leave no full screen, and screen.canvas.close becomes the only way out, so that one key never does two different things (pm:answers.md:66 "Escape closes nothing: the Close control is the only way out"). The action cell is what it reaches today; the settled answer is that it stops reaching anything | canvas.close or canvas.set-expanded | actor.lawyer, actor.legal-admin | fe:clavia/artifact/ArtifactPanel.tsx:412 "if (expanded && !open.fromList) setExpanded(false)" |
| screen.canvas.route-change | no words: nobody presses it | `event: auto`. It runs when the page the canvas was opened for is left | canvas.close | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx:704 "if (o && pathname !== o.route) close()" |

screen.canvas.escape carries an `or` and not a `,`, and the difference is worth one sentence
because two other documents have it the other way. The plan of 2026-10-29 and
`prd-work/notes/canvas-writer.md` §3.2 both describe the key as writing close **and** set-expanded.
The code is an `if`/`else`, so exactly one of the two runs on any press. Which one, and under what
condition, is canvas.close.r.escape-closes-only-a-playbook and
canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook; this row only records that the cell
is a branch.

### Controls on other parts' screens

Seven rows. Each starts an action of this part from a screen whose part is not written, so there is
no other page that could carry it. The where cell names the folder the row moves to when that part
is written.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-artifact.restore-this-version | Restore this version, and Restoring… while it runs | other part: part-2-playbooks. The banner across a playbook canvas while an older version is shown, beside screen.canvas.back-to-latest. **The inventory's own id**, kept letter for letter. It does two things, and only one of them is this part's: it puts the older version back through the playbook automation the inventory names, which is part-2 and not written, and it clears the canvas's version so the panel reads the latest again. Only the second half is named in the action cell | canvas.set-version | actor.lawyer, actor.legal-admin | fe:clavia/artifact/ArtifactPanel.tsx:646 "disabled={working} onClick={() => void onRestore()}>" |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | other part: part-2-playbooks. `event: auto`. Opening /playbooks/:id — by a link, a reload or the list — puts that playbook in the canvas, full screen and marked as from a list | canvas.open-playbook | actor.lawyer, actor.legal-admin, actor.link-guesser | fe:clavia/screens/PlaybooksScreen.tsx:13 "if (playbookId) openPlaybook(playbookId" |
| screen.project-page.open-playbook | the item's own name | other part: part-8-projects. One item of a project's list, when that item is a playbook | canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/projects/ProjectPage.tsx:94 "openPlaybook(it.ref, { route:" |
| screen.project-page.chat | the chat's own title | other part: part-8-projects. The same item control as screen.project-page.open-playbook, taking a different branch when the item is a chat. Two ids for one button, because the two branches start two different actions | chat-thread.seed | actor.lawyer, actor.legal-admin | fe:clavia/projects/ProjectPage.tsx:90 "if (it.type === 'chat') return openChat(" |
| screen.template-page.create-draft | Create Draft | other part: part-3-templates. The foot of one template's page | chat-thread.seed | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/templates/TemplatePage.tsx:441 "onClick={createDraft}>" |
| screen.vault-page.ask-clavia | Ask Clavia | other part: part-6-vault. The header of one vault's page | chat-thread.start | actor.lawyer, actor.legal-admin | fe:clavia/vault/VaultPage.tsx:294 "Ask Clavia" |
| screen.vault-file.ask-clavia | Ask Clavia | other part: part-6-vault. One file's row menu, and the same control is drawn a second time in the quick-look footer at fe:clavia/vault/VaultPage.tsx:64 "Ask Clavia" | chat-thread.start | actor.lawyer, actor.legal-admin | fe:clavia/vault/VaultPage.tsx:327 "label: 'Ask Clavia', onSelect: (f) => ask(v, f)" |

Neither Ask Clavia sends what anybody typed: each builds a sentence in the code and starts a
conversation with it (chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed).

### Four starts the plan did not have

Recorded because the plan of 2026-10-29 is the one id list two other owners worked from, and its
§5.2 "Canvas frame | 6" is short. All four are verified, and all four have rows above:
screen.playbooks-list-screen.open-playbook, screen.project-page.open-playbook,
screen.canvas.escape and screen.canvas.back-to-latest. `prd-work/notes/canvas-writer.md` §3.2 found
the same four independently and its action pages name them, so no action page needed changing.

### Conventions this page leans on

Two rules hold on more rows here than any one action owns, so they live in `prd/conventions/` and are
cited by id rather than repeated:
[conv.money](../conventions/money.md), which three rows cite, and
[conv.not-built-yet](../conventions/not-built-yet.md), which the twelve stubs, the two
changes-only-the-screen controls and the one control with no handler all cite.

### What the PM has settled, and what was handed to the developers

Every question that touched a row on this page was answered on 2026-10-29. One answer takes controls
away, one owes a screen, one takes a key away, and four hand the choice to the developers. None of
them changes what the code does today, so no action cell here changed: this page keeps saying what
each control reaches now, and says beside it what has been settled about its future.

* **Drop it everywhere**, in every wording, until the Projects part is written. That takes
  screen.thread-screen.more-move-to-project, screen.bot-turn.more-move-to-project and
  screen.title.add-to-project. All three rows are **kept**, each marked as a control the PM has
  decided to take away, for two reasons: the index still has to account for three menu items a
  person can press today, and q.chat-move-to-project-says-two-things names all three of those ids in
  its `blocks:`, so deleting the rows would leave that question pointing at nothing.
* **A History screen is built**, its design the developers'. screen.rail.history-see-all stops being
  an undecided dead control and becomes one whose screen is owed.
* **Escape closes nothing**, and screen.canvas.close becomes the only way out.
  screen.canvas.escape keeps an action cell naming the two it reaches today, marked as a control the
  PM has decided to take away.
* **The developers' call** on four of them: the money figure, the reserved slot, the model picker, the Apps menu.
  Not one row changed — screen.thread-screen.cost, screen.bot-turn.cost-chip,
  screen.composer.model-pick, screen.composer.app-toggle and the header's empty slot all still say
  exactly what they said before the answers came in. An answer that names who will choose leaves a
  screens index with nothing to revise. Who holds each of the four is recorded on
  [conv.money](../conventions/money.md) and [conv.not-built-yet](../conventions/not-built-yet.md),
  where the rules those controls cite live, rather than here.

Two answers are not this page's to carry and are named so a reader does not go looking:
q.chat-thread-has-no-pin-unread-or-archive and q.chat-is-not-stored are answered on
[chat-thread/00-about.md](../part-1-chat/chat-thread/00-about.md).

**No rule on this page is `decided`,** because a screens index holds no rules at all. An answer that
settles behaviour lands on an action page or a conventions page; what lands here is a note on the
control's own row, so that a reader who finds the control in the app finds out in the same place
that it is going.
