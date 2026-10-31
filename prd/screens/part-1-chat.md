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

The surface is four files and one panel: the greeting at `/` (fe:App.tsx:94 "element={<HomeScreen />}"),
one conversation at `/chat/:threadId` (fe:App.tsx:95 "element={<ThreadScreen />}"), the ask box both
of them render, the nav rail that wraps every screen, and the canvas beside the conversation.

**How a control is named here.** Two conventions, and a reader should know which is in force on each
row. **Where `prd-work/repoint/inventory.json` already names a control, this page keeps the
inventory's id, letter for letter**, so the row is never orphaned from the reader that found it. That
covers four: screen.user-turn.copy, screen.bot-turn.copy, screen.bot-turn.more and
screen.playbook-artifact.restore-this-version. Everything else takes the id the plan of 2026-10-29
minted. The two conventions meet on the canvas and do not clash: it draws three
screens, and they split by what a control does rather than by which file it sits in — the canvas
**frame** is screen.canvas, which is this part's, while the playbook editor inside it is
screen.playbook-artifact and the publish bubble is screen.publish-pop, both of which are
part-2-playbooks'. Since 2026-10-31 the frame is `ArtifactPanel.tsx` and each kind's header is drawn
by its own viewer, `viewers/PlaybookArtifact.tsx` and `viewers/RequestDraftArtifact.tsx`, so the
frame's controls sit in all three files. The one editor control this page carries is the inventory's own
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
| screen.composer.enter | Enter, without Shift | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.intake-list.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.row-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.intake-list.row-follow | Follow, or Unfollow on a request you follow | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, Drafting, Negotiation, Waiting, Out for signature, Signed or Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.playbook-artifact.restore-this-version | Restore this version, and Restoring… while it runs | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.project-page.chat | the chat's own title | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.project-page.open-playbook | the item's own name | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | [answers/legal-intake-settings-legal-intake-create-request.md](../answers/legal-intake-settings-legal-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder, over a searchable picker of people | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) |
| screen.request-page.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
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
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.upload-our-revision | Upload Our Revision | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.upload-their-markup | Upload Their Markup | [answers/legal-document-add.md](../answers/legal-document-add.md) |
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
| screen.home-screen | New Chat | route /. Since 2026-10-31 it is the Clavia agent through the platform's own copilot, which draws its own greeting and its own ask box (fe:clavia/home/HomeScreen.tsx:12 "<ClaviaCopilot placeholder=") | fe:App.tsx:94 "element={<HomeScreen />}" |
| screen.thread-screen | One conversation | route /chat/:threadId | fe:App.tsx:95 "element={<ThreadScreen />}" |
| screen.rail | The nav rail | down the left of every screen inside the shell | fe:clavia/Shell.tsx:107 "aria-label=" |
| screen.composer | The ask box | one row docked at the foot of screen.thread-screen. The greeting no longer draws it: screen.home-screen is the agent's copilot, with a box of its own | fe:clavia/chat/Composer.tsx:119 "export default function Composer(" |
| screen.title | The conversation's name and its menu | top left of the thread header | fe:clavia/chat/ThreadScreen.tsx:266 "function Title({ thread, openMenu, chatCase }" |
| screen.thread-rename | The name box | replaces screen.title while the name is being typed | fe:clavia/chat/ThreadScreen.tsx:277 "if (editing) {" |
| screen.user-turn | One message you sent | the conversation, right-hand bubbles | fe:clavia/chat/ThreadScreen.tsx:183 "function UserTurn({ m, agent }" |
| screen.bot-turn | One reply | the conversation, left-hand replies | fe:clavia/chat/ThreadScreen.tsx:262 "function Turn({ m, onAsk, openMenu, agent }" |
| screen.trace | How it got there | folded into the top of every reply | fe:clavia/chat/Trace.tsx:89 "<div className=" |
| screen.canvas | The canvas | the panel beside the conversation, and the split line before it | fe:clavia/artifact/ArtifactPanel.tsx:9 "export default function ArtifactPanel()" |

## Controls

Eighty-one rows: 74 this part's own, and 7 `other part:` rows. **Twenty-four reach an action**, and
all twenty-four reach an action of this part — the master chat calls no automation at all, so not one
row here names one. The other 57 say `no action:` and give the reason: they navigate, open a menu,
change only what is on screen, show a message and change nothing, or cannot be picked.

The plan of 2026-10-29 put the figure at 65. It was 79, and since 2026-10-31 it is 81, because the
rail now lists the person's pinned and recent conversations with the agent. The sixteen are not
padding: the plan's own §5.2 omits four real starts (§ Four starts the plan did not have), its
composer list of "24" names 25, and this page adds the ask box itself, the Escape that cancels a
rename and the rail's two new kinds of row. The number that matters is not 65 or 81 but that no row
here is a control the code does not have. **Twelve of the 81 do nothing**: eight are stubs that say
what they wait for (screen.thread-screen.more-view-files only while nothing is carded), three are
drawn off with a reason in a conversation of the chat store, and one, screen.rail.history-see-all,
has no handler of any kind. Those twelve are written as what they are, under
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

**Since 2026-10-31 the rail lists two kinds of conversation.** A Pinned section, drawn only when the
person has pinned something, and the head of the History fold hold their conversations with the
Clavia agent, read from the platform; under them the fold goes on with the conversations of this
part's chat store, as before. An agent conversation is listed only when its case belongs to a
playbook, so a conversation started from New Chat has no row in either list
(fe:data/chatCase.ts:263 "if (!playbookKey) return []").

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.new-chat | New Chat | first entry of the rail, drawn primary | no action: navigates to /, opening screen.home-screen. It starts no conversation — the greeting's ask box does that | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:27 "{ to: '/', label: 'New Chat', icon: 'plus', primary: true }" |
| screen.rail.collapse | Collapse sidebar, or Expand sidebar once it is narrow (the aria-label) | top right of the rail | no action: narrows the rail to its icons. Rail chrome, not this part's, and claimed here only because no other part has | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:121 "aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}" |
| screen.rail.history | History | the heading of the rail's conversation list | no action: folds the conversation list open or shut | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:160 "aria-expanded={historyOpen} onClick={() => setHistoryOpen((o) => !o)}" |
| screen.rail.history-chevron | Collapse history, or Expand history (the aria-label) | beside History, and it shows no words of its own | no action: the same fold as screen.rail.history, from a second control | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:171 "aria-label={historyOpen ? 'Collapse history' : 'Expand history'}" |
| screen.rail.history-see-all | See All | beside History | no action: **nothing at all is bound to it**, so pressing it does not even show a message — the one control in this part with no handler of any kind, which is conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three. **It is no longer an undecided control but an owed screen**: the PM settled on 2026-10-29 that a History screen is built, and left its design to the developers (pm:answers.md:63 "a History screen is built, and its design is the developers' call"), so what this row waits for is a screen to navigate to and not a product answer. The screen itself is nobody's page in this book yet | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:165 "See All" |
| screen.rail.pinned-item | the conversation's name, with the time it last moved today or its date before today | the Pinned section, one per pinned conversation with the agent | no action: navigates to the playbook's conversation, /chat/pb-ses-<playbook>?case=<case>, opening screen.thread-screen drawn by the agent | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:151 "{conversations.pinned.map((c) => (" |
| screen.rail.recent-item | the conversation's name, with the time it last moved today or its date before today | the head of the History fold, one per recent conversation with the agent that is not pinned | no action: the same navigation as screen.rail.pinned-item | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:178 "{conversations.recent.map((c) => (" |
| screen.rail.history-item | the conversation's name, with how long ago beside it | one per conversation of the chat store in the fold, under the agent's rows, newest first | no action: navigates to /chat/:threadId, opening screen.thread-screen. The time beside it is the word now on every conversation this app makes (chat-thread.r.meta-is-the-word-now-for-ever) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx:187 "onClick={() => navigate(`/chat/${t.id}`)}" |

### The greeting

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.home-screen.send | no words of its own: this is what the ask box's send does on the greeting | screen.home-screen | no action: since 2026-10-31 the greeting's box is the platform copilot's, and what is typed in it goes to the Clavia agent, which is not this part's chat store. It starts no conversation here, so chat-thread.start no longer names it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/home/HomeScreen.tsx:12 "<ClaviaCopilot placeholder=" |

The row is kept because it was the line chat-thread.start was started from until 2026-10-31, and two
feature pages still name it as a step. The greeting now hands what is typed to the agent through the
platform's copilot, which tells the platform the conversation came from New Chat, and the
conversation that follows is the agent's and not a row of the chat store. screen.composer.send is now
drawn only under a conversation, where it hands what was typed to chat-thread.ask.

### The ask box

Twenty-six rows, every one of them on one component. In this part the box is rendered once, one row
docked under the conversation, and gets **one set of ids**, because it is one component with one set
of controls and `mini` only changes its height. Other screens draw the same component for their own
work, and their rows are theirs. A third shape exists in the
code, `noModel`, which draws no model button; nothing in this part renders it.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Write a message… in a conversation, and a picked Create entry's own hint while one is set | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:403 "aria-label={ariaLabel}" |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send | bottom right of the box | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:544 "disabled={!canSend} onClick={submit}" |
| screen.composer.enter | Enter, without Shift | the box | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:436 "if (e.key === 'Enter' && !e.shiftKey)" |
| screen.composer.backspace-eats-pill | Backspace, with the caret at the very start | the box, while at least one chip is set | no action: drops the last chip of the row. Nothing is sent and nothing is stored | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:431 "if (e.key === 'Backspace' && sorted.length" |
| screen.composer.pill-remove | Remove <the chip's own label> (the title) | the chip row above the box | no action: drops that chip from the row | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:391 "onClick={() => removePill(p)}" |
| screen.composer.plus | Add (the aria-label) | bottom left of the box | no action: opens the add menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:453 "setPlusOpen((o) => !o)" |
| screen.composer.upload-file | Upload file | first item of the add menu | no action: a stub under conv.not-built-yet.r.a-stub-says-what-it-waits-for. It shows `File upload comes with the Vault, in a later phase.` and takes no file: there is no file chooser behind it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:464 "File upload comes with the Vault, in a later phase." |
| screen.composer.web-search | Web search | the add menu, with a tick while it is on | no action: puts a chip on the row, which is joined onto the front of the message as words (chat-thread.ask.r.pills-are-flattened-into-the-text). Nothing searches the web | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:115 "web: 'Web search'" |
| screen.composer.deep-research | Deep research | the add menu, with a tick while it is on | no action: the same chip behaviour as screen.composer.web-search, under the other of the two names | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:115 "deep: 'Deep research'" |
| screen.composer.apps | Apps, with <n> connected beside it | the add menu, opening a cascade on hover | no action: opens the Apps cascade. The count beside it is the number of toggles that happen to be on in this one box | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:474 "cascadeWrap('apps', 'artifact', 'Apps'" |
| screen.composer.app-toggle | one app's name — iManage, SharePoint, Box, Google Drive or Outlook — with a tick while it is on and Connect while it is off | the Apps cascade; one row covers all five | no action: turns that one toggle over, which changes the count on screen.composer.apps and nothing else. It connects nothing and disconnects nothing (chat-thread.ask.r.the-apps-menu-connects-nothing), which is conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:338 "onClick={() => setApps((xs) => xs.map" |
| screen.composer.skills | Skills | the Use group of the add menu | no action: opens the Skills cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:481 "cascadeWrap('skills', 'skills', 'Skills'" |
| screen.composer.agents | Agents | the Use group of the add menu | no action: opens the Agents cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:482 "cascadeWrap('agents', 'agents', 'Agents'" |
| screen.composer.projects | Projects | the Use group of the add menu | no action: opens the Projects cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:483 "cascadeWrap('projects', 'project', 'Projects'" |
| screen.composer.cascade-search | Search skills, Search agents or Search projects (the placeholder, which takes the cascade's own name) | the top of any of the three cascades; the Apps cascade has no search box | no action: narrows that cascade's list in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:354 "placeholder={`Search ${kind}…`}" |
| screen.composer.cascade-pick | the skill's, agent's or project's own name | any row of the three cascades; one row covers all three | no action: adds one chip and shuts the menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:368 "pick(kind, it.n)" |
| screen.composer.create-document | Document | the Create group of the add menu | no action: adds the chip Create document and puts that entry's own hint in the box as its placeholder. No document surface exists for it to reach | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:96 "c: 'Document'" |
| screen.composer.create-presentation | Presentation | the Create group of the add menu | no action: adds the chip Create presentation and its hint, as screen.composer.create-document does | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:97 "c: 'Presentation'" |
| screen.composer.create-sheet | Sheet | the Create group of the add menu | no action: adds the chip Create sheet and its hint | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:98 "c: 'Sheet'" |
| screen.composer.create-app | App | the Create group of the add menu | no action: adds the chip Create app and its hint | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:99 "c: 'App'" |
| screen.composer.create-routine | Routine | the Create group of the add menu | no action: adds the chip Create routine and its hint | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:100 "c: 'Routine'" |
| screen.composer.model | the chosen model's name, Auto to begin with | bottom of the box, left of send | no action: opens the model menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:510 "{MODELS.find((m) => m.id === model)!.n}" |
| screen.composer.model-pick | one of six: Auto, Claude Fable 5, Claude Sonnet 5, GPT-5, Qwen 3 or Luna, each with a line about it, and a tick on the chosen one | the model menu | no action: records the choice inside this one box, where it changes the button's own label and nothing else. The message that is sent does not carry it (chat-thread.ask.r.the-model-choice-never-reaches-the-turn), which is conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen; whether the choice should reach the turn is q.chat-model-picker-does-nothing | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:524 "setModel(m.id)" |
| screen.composer.token-menu | @ for an agent, / for a skill, each at the start of a word | typed into the box | no action: opens the picker under the box. It is not pressed: typing opens it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:269 "([@/])([^@/" |
| screen.composer.token-pick | the agent's or skill's own name, with Assistant first on the @ list | the picker under the box | no action: takes the trigger and what was typed after it back out of the words, and adds one chip — except Assistant, which only clears the trigger | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:559 "tokChoose(x.n)" |
| screen.composer.token-arrows | ArrowDown, ArrowUp, Enter, Tab and Escape | the box, while the picker is open | no action: moves the mark down or up and wraps at the ends; Enter and Tab take the marked one, as screen.composer.token-pick does; Escape shuts the picker and leaves the words alone | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx:413 "if (e.key === 'ArrowDown'" |

### The conversation's header

The header has one more element than it has controls. Between the name and the price sits an empty
slot, `fe:clavia/chat/ThreadScreen.tsx:371 "<div className="`, which holds nothing, has no handler and
is given no rule in `clavia.css`, so it draws nothing on screen at all. It is **not** a control and
gets no row; who is meant to appear in it is q.chat-presence-is-empty.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.thread-screen.cost | a dial and the running total in dollars, with This chat has cost $<n> as the tooltip | the header, right of the name | no action: it shows a figure and takes no press that leads anywhere. How the figure is shown is conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals, and the figure itself is conv.money.r.nothing-meters-a-money-figure-in-the-chat | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:515 "This chat has cost ${usd(total)}" |
| screen.thread-screen.share | Share, with Only the people here can view this chat as the tooltip, and Shared · <who> once something is picked | the header | no action: opens the share dialog, whose choices are kept in this browser and give nobody access, and which says so under them. It changes the button's own icon and tooltip and nothing else, which is conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ShareChat.tsx:559 "{open && <ShareDialog threadId={threadId} name={name} onClose={() => setOpen(false)} />}" |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | the header, and only while this conversation has carded something | canvas.open-playbook or canvas.open-request | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:619 "onClick={() => openArtifact(a)}>" |
| screen.thread-screen.more | More actions (the aria-label) | the kebab at the top right | no action: opens the conversation's second menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:311 "onClick={(e) => {" |
| screen.thread-screen.more-view-files | View files in chat | the More actions menu | no action: opens a second menu listing each thing this conversation has carded, once each and newest first, and each item opens it as its card does. With nothing carded it is a stub and shows `No files in this conversation yet.` | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:540 "label: 'View files in chat'" |
| screen.thread-screen.more-pin-chat | Pin chat | the More actions menu | no action: in a conversation of the chat store it is shown, cannot be picked, and gives `Send a message first. A chat is saved, and can be pinned or archived, once it has one.` as its tooltip, which is not true there because nothing in this surface is kept (q.chat-thread-has-no-pin-unread-or-archive). In a conversation the agent answers it pins the platform case instead, which is not this part's record | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:555 "{ label: 'Pin chat', icon: 'pin', disabled: true" |
| screen.thread-screen.more-archive | Archive | the More actions menu | no action: drawn off in a conversation of the chat store with the same reason as screen.thread-screen.more-pin-chat, and the conversation stays exactly where it was. In a conversation the agent answers it archives the platform case | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:558 "{ label: 'Archive', icon: 'archive', disabled: true" |
| screen.thread-screen.more-move-to-project | Move to project | the More actions menu. **A control the PM has decided to take away** (2026-10-29): putting a chat in a project is dropped from every menu, in every wording, until the Projects part is written (pm:answers.md:62 "drop it everywhere until the Projects part is written, so no menu offers it in any wording") | no action: a stub. It shows `Moving chats into projects comes with the project page.` — the same sentence screen.bot-turn.more-move-to-project shows, and a different one from screen.title.add-to-project | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:560 "label: 'Move to project'" |
| screen.thread-screen.request-canvas | no words: nobody presses it | `event: auto`. It runs when a conversation whose handle begins rq-ses- is opened | canvas.open-request | actor.requester, actor.lawyer | fe:clavia/chat/ThreadScreen.tsx:359 "if (draft) openArtifact(requestDraftArtifact(draft), { route: pathname })" |

### The conversation's name

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.title.menu | the conversation's own name | top left of the header | no action: opens the name menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:308 "thread-title" |
| screen.title.pin | Pin, with P as its key hint | the name menu | no action: drawn off in a conversation of the chat store, with the same reason as screen.thread-screen.more-pin-chat; see q.chat-thread-has-no-pin-unread-or-archive. In a conversation the agent answers it reads Pin or Unpin and acts on the platform case | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:317 "{ label: 'Pin', icon: 'pin', keyHint: 'P', disabled: true" |
| screen.title.mark-unread | Mark as unread, with U as its key hint | the name menu | no action: a stub. It shows `Marked unread.` and there is no read marker for it to turn over | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:318 "run: () => toast('Marked unread.')" |
| screen.title.rename | Rename, with R as its key hint | the name menu | no action: it opens screen.thread-rename and puts the current name in it, and that is all it does. **It does not rename anything** — the name is committed by screen.thread-rename.commit, which is the only control that reaches chat-thread.rename | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:320 "label: 'Rename'," |
| screen.title.add-to-project | Add to project | the name menu. **A control the PM has decided to take away** (2026-10-29), with the other two, under the same answer | no action: a stub. It shows `Adding chats to projects comes with the project page.`, which is the second of the two wordings this one behaviour was offered under | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:329 "label: 'Add to project'" |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | the name menu, under a rule | chat-thread.remove | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:332 "label: 'Delete'," |

### The name box

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.thread-rename.commit | Conversation name (the aria-label); the name is in it, selected, when it opens | in place of screen.title.menu, after Rename | chat-thread.rename | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:298 "if (e.key === 'Enter') commit(true)" |
| screen.thread-rename.escape | Escape | the name box | no action: shuts the box and leaves the name as it was (chat-thread.rename.r.escape-leaves-the-name-alone) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:299 "if (e.key === 'Escape') commit(false)" |

Clicking away saves, and so does Enter; only Escape abandons. Both saving ways are
screen.thread-rename.commit, which is why that row carries one action and not two — and why it is
**the only control in this part that reaches chat-thread.rename**. screen.title.rename opens this
box and writes nothing; the store's writer is called from one place, inside the commit this row
names (fe:clavia/chat/ThreadScreen.tsx:284 "else rename(thread.id, name)").

### One message you sent

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.user-turn.copy | Copy | under your own bubble | no action: browser only. It puts that message's words on the clipboard. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:229 "Copy" |
| screen.user-turn.edit | Edit | under your own bubble | no action: a stub. It shows `Editing a sent message comes with a live model.` A turn carries no id at all, so there is nothing to edit in place (chat-turn.r.a-turn-has-no-id) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:243 "Editing a sent message comes with a live model." |

### One reply

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.bot-turn.cost-chip | a small dial and that turn's price in dollars, with What this turn cost as the tooltip | under the reply | no action: it shows a figure and leads nowhere. See conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:129 "{usd(costOf(m))}" |
| screen.bot-turn.copy | Copy | under the reply | no action: browser only. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:147 "Copy" |
| screen.bot-turn.retry | Retry | under the reply | no action: a stub. It shows `Retry comes with a live model.` There is no model to ask again, and no turn id to ask again about | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:139 "Retry comes with a live model." |
| screen.bot-turn.more | More | under the reply | no action: opens that reply's own menu. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:144 "onClick={(e) => {" |
| screen.bot-turn.more-copy | Copy | that reply's menu | no action: browser only, and the same clipboard write as screen.bot-turn.copy from a second place | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:147 "label: 'Copy', icon: 'copy'" |
| screen.bot-turn.more-move-to-project | Move to project | that reply's menu. **A control the PM has decided to take away** (2026-10-29), with the other two, under the same answer | no action: a stub. It shows `Moving chats into projects comes with the project page.` This is the only one of the three that offers to move a single turn, and a turn cannot be pointed at (chat-turn.r.a-turn-has-no-id), which is the strongest reason this one in particular was never going to work | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:148 "label: 'Move to project'" |
| screen.bot-turn.cite | the citation's own label, or its title when it has none, with Source: <title> as the aria-label | inside the reply's words, where a bracketed number was written | no action: shows that citation's title as a message. It does not open the source it names | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Markdown.tsx:37 "aria-label={`Source: ${c.title}`}" |
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | at most one per reply, under the words | canvas.open-playbook or canvas.open-request | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:67 "onClick={() => openArtifact(a)}>" |
| screen.bot-turn.suggestion | the suggested question, in its own words, under the heading Suggestions | under the reply, until one of them is taken | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx:156 "{m.suggest.map((t) => (" |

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

Ten rows, and they are the frame only. `ArtifactPanel.tsx` is now the frame alone, and most of
`viewers/PlaybookArtifact.tsx` is the live playbook editor: publish, archive, delete, rename, the
title menu and new clause are part-2-playbooks' and have no row here. A control earns a row on this page when what it writes is a
field of the canvas itself.

Two of the ten are drawn from two places each and are one control, not two: Close is the request
viewer's at fe:clavia/artifact/viewers/RequestDraftArtifact.tsx:25 "onClick={close}>" and the playbook header's at fe:clavia/artifact/viewers/PlaybookArtifact.tsx:464 "onClick={doClose}>",
and full screen is the request viewer's at fe:clavia/artifact/viewers/RequestDraftArtifact.tsx:22 "onClick={() => setExpanded(!expanded)}" and the
playbook header's at fe:clavia/artifact/viewers/PlaybookArtifact.tsx:460 "onClick={toggleFull}>".

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.canvas.close | Close (the aria-label and the title) | the canvas header, on both kinds | canvas.close | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/viewers/RequestDraftArtifact.tsx:25 "onClick={close}>" |
| screen.canvas.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | the canvas header, on both kinds, and not drawn at all on a playbook opened from a list | canvas.set-expanded | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/viewers/RequestDraftArtifact.tsx:22 "onClick={() => setExpanded(!expanded)}" |
| screen.canvas.back | Back to Playbooks (the aria-label and the title) | top left of a playbook canvas, and only one opened from a list | canvas.close | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:367 "onClick={doClose}>" |
| screen.canvas.edit-with-chat | Edit with Chat | a playbook canvas's header, and only while it is full screen from a list | chat-thread.playbook-thread, canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:400 "onClick={editWithChat}>" |
| screen.canvas.version-history | Version history (the aria-label), with v<n> on its face | a playbook canvas's header | no action: opens the version menu, whose items are screen.canvas.version-pick | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:425 "setPop({ kind: 'ver', anchor: e.currentTarget })" |
| screen.canvas.version-pick | one version, by its number | the version menu | canvas.set-version | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:514 "onPick={(i) => setVersion(i" |
| screen.canvas.back-to-latest | Back to latest | the banner across a playbook canvas while an older version is shown | canvas.set-version | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:495 "Back to latest" |
| screen.canvas.resize | Resize artifact panel (the aria-label); it shows no words | the split line between the conversation and the canvas | canvas.set-width | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx:44 "tabIndex={0} onPointerDown={drag} />" |
| screen.canvas.escape | Escape | `event: auto`, keyboard. It answers only while a **playbook** canvas is drawn, and not while the caret is in a box or a menu is open. **A control the PM has decided to take away** (2026-10-29): Escape is to close nothing and to leave no full screen, and screen.canvas.close becomes the only way out, so that one key never does two different things (pm:answers.md:66 "Escape closes nothing: the Close control is the only way out"). The action cell is what it reaches today; the settled answer is that it stops reaching anything | canvas.close or canvas.set-expanded | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:250 "if (expanded && !open.fromList) setExpanded(false)" |
| screen.canvas.route-change | no words: nobody presses it | `event: auto`. It runs when the page the canvas was opened for is left | canvas.close | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx:19 "if (o && pathname !== o.route) close()" |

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
| screen.playbook-artifact.restore-this-version | Restore this version, and Restoring… while it runs | other part: part-2-playbooks. The banner across a playbook canvas while an older version is shown, beside screen.canvas.back-to-latest. **The inventory's own id**, kept letter for letter. It does two things, and only one of them is this part's: it puts the older version back through the playbook automation the inventory names, which is part-2 and not written, and it clears the canvas's version so the panel reads the latest again. Only the second half is named in the action cell | canvas.set-version | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx:497 "disabled={working} onClick={() => void onRestore()}>" |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | other part: part-2-playbooks. `event: auto`. Opening /playbooks/:id — by a link, a reload or the list — puts that playbook in the canvas, full screen and marked as from a list | canvas.open-playbook | actor.lawyer, actor.legal-admin, actor.link-guesser | fe:clavia/screens/PlaybooksScreen.tsx:21 "if (playbookId && !gone) openArtifact(playbookArtifact(playbookId)" |
| screen.project-page.open-playbook | the item's own name | other part: part-8-projects. One item of a project's list, when that item is a playbook | canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/projects/ProjectPage.tsx:95 "openArtifact(playbookArtifact(it.ref), { route:" |
| screen.project-page.chat | the chat's own title | other part: part-8-projects. The same item control as screen.project-page.open-playbook, taking a different branch when the item is a chat. Two ids for one button, because the two branches start two different actions | chat-thread.seed | actor.lawyer, actor.legal-admin | fe:clavia/projects/ProjectPage.tsx:91 "if (it.type === 'chat') return openChat(" |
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
[conv.not-built-yet](../conventions/not-built-yet.md), which the stubs, the three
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

## Screen cases

What each screen works out for itself from what it reads. Almost everything on this surface is read
from a store in the page, so it is drawn whole and at once; the rail and the bot's reply are the two
that come in pieces.

| id | case | rule, example or reason |
|---|---|---|
| screen.home-screen.k.figures | figures | n/a: the greeting shows no number of this part's; what the agent's copilot draws on it is the platform's |
| screen.home-screen.k.before-first-answer | before-first-answer | n/a: until the agent's copilot has loaded, the screen is one empty block of full height (fe:clavia/home/HomeScreen.tsx:11 "<Suspense fallback={<div className="), and after that the copilot draws its own greeting |
| screen.home-screen.k.loads-in-pieces | loads-in-pieces | n/a: the copilot is the platform's and this part reads nothing for the greeting |
| screen.thread-screen.k.figures | figures | chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer |
| screen.thread-screen.k.before-first-answer | before-first-answer | n/a: a conversation of the chat store is in the page and is drawn at once, and a handle the store does not hold shows `No conversation here. It may have been deleted.` at once. A playbook's conversation is the agent's, and draws an empty block until its thread has loaded |
| screen.thread-screen.k.loads-in-pieces | loads-in-pieces | n/a: a conversation of the chat store is one list in the page and is drawn whole. A playbook's conversation is the agent's and reads its older turns as the top of the thread comes near, which this book does not describe yet (prd-work/findings.md) |
| screen.rail.k.figures | figures | n/a: the rail counts and totals nothing; the times beside its rows are chat-thread.r.meta-is-the-word-now-for-ever for this store's rows |
| screen.rail.k.before-first-answer | before-first-answer | chat-thread.x.history-puts-the-agents-conversations-first |
| screen.rail.k.loads-in-pieces | loads-in-pieces | chat-thread.r.history-puts-the-agents-conversations-first |
| screen.rail.k.direct-link | direct-link | n/a: the rail is not opened by a link. Whatever address is open, it reads the same lists, and the row whose conversation is open is marked once it is drawn |
| screen.rail.k.filter-cleared | filter-cleared | n/a: the rail has no filter |
| screen.composer.k.figures | figures | chat-thread.ask.r.the-apps-menu-connects-nothing |
| screen.composer.k.before-first-answer | before-first-answer | n/a: the box reads nothing before it is drawn; its menus are lists written into the code |
| screen.composer.k.loads-in-pieces | loads-in-pieces | n/a: the box reads nothing |
| screen.title.k.figures | figures | n/a: the name shows no number |
| screen.title.k.before-first-answer | before-first-answer | n/a: a conversation of the chat store carries its name in the page, so it is drawn at once |
| screen.title.k.loads-in-pieces | loads-in-pieces | n/a: one name, read with the conversation |
| screen.thread-rename.k.figures | figures | n/a: the box shows no number |
| screen.thread-rename.k.before-first-answer | before-first-answer | n/a: the box opens filled with the name already on screen and reads nothing |
| screen.thread-rename.k.loads-in-pieces | loads-in-pieces | n/a: the box reads nothing |
| screen.user-turn.k.figures | figures | n/a: a message you sent shows no number |
| screen.user-turn.k.before-first-answer | before-first-answer | n/a: the bubble is your own words, in the page before it is drawn |
| screen.user-turn.k.loads-in-pieces | loads-in-pieces | n/a: one bubble, drawn whole |
| screen.bot-turn.k.figures | figures | chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer |
| screen.bot-turn.k.before-first-answer | before-first-answer | chat-thread.ask.r.appends-and-runs |
| screen.bot-turn.k.loads-in-pieces | loads-in-pieces | chat-thread.ask.r.the-pace-is-a-display-decision |
| screen.bot-turn.k.direct-link | direct-link | n/a: a reply has no address of its own; opening its conversation by its address draws every finished reply whole |
| screen.bot-turn.k.filter-cleared | filter-cleared | n/a: a reply has no filter |
| screen.trace.k.figures | figures | chat-turn.r.a-step-counts-its-own-results |
| screen.trace.k.before-first-answer | before-first-answer | chat-thread.ask.r.appends-and-runs |
| screen.trace.k.loads-in-pieces | loads-in-pieces | chat-thread.ask.r.the-pace-is-a-display-decision |
| screen.trace.k.direct-link | direct-link | n/a: the trace has no address of its own; a finished reply's steps are drawn all at once and do not play in again |
| screen.trace.k.filter-cleared | filter-cleared | n/a: the trace has no filter |
| screen.canvas.k.figures | figures | n/a: the frame shows no number of its own; the version on a playbook's face is the playbook editor's, part-2-playbooks' |
| screen.canvas.k.before-first-answer | before-first-answer | n/a: while a kind's viewer is loading the panel reads Opening… (fe:clavia/artifact/ArtifactViewer.tsx:28 "Opening…"), and what the viewer then reads is its own kind's |
| screen.canvas.k.loads-in-pieces | loads-in-pieces | n/a: the frame reads nothing; each viewer's reads belong to the part that owns its kind |
