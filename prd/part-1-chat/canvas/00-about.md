---
id: canvas
kind: thing
title: Canvas
part: part-1-chat
features: [feat.chat-canvas]
stored_as: "n/a: nothing stores it; it is `useArtifactStore`, in the browser's own memory"
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Canvas

## 1. What it is
The second column of the master chat: the thing the running flow is working on, shown beside the
conversation that is changing it, or full screen over it. It is one object at a time — a playbook or
a request taking shape — and it belongs to the page it was opened for, so moving anywhere else
closes it.

It is a frame and nothing else. What is drawn inside it belongs to the flow: a request's own fields
are part-4-requests, and a playbook's clauses, versions and publishing are part-2-playbooks'.
What part-1 says about the canvas is which thing is open, whether it sits
beside the conversation or over it, how wide it is, which version is being read, and what closes it.

Nothing stores any of that. `useArtifactStore` is a plain store in the browser's memory with no
persistence, so a reload leaves no canvas open and no width behind
(canvas.r.nothing-stores-it).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| canvas.f.kind | what kind of thing is open | `open.artifact.type` | choice | yes | no | n/a: not an id; it decides which of the two links below the id belongs to | one of two values, `Playbook` or `RequestDraft`, and the whole of what the frame knows about what it is showing. One switch reads it and nothing else does: a playbook draws the live playbook editor, a request draft draws the request panel, and any other value draws nothing. The closed list is kind.canvas. A turn's own artifact card has **five** kinds, and the three the canvas has no value for leave the conversation instead of opening in it — see canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card | fe:clavia/artifact/types.ts "export const CanvasType = {" · fe:clavia/artifact/ArtifactViewer.tsx "switch (artifact.type) {" |
| canvas.f.id | what it points at | `open.artifact.props.entityId` for a playbook, `open.artifact.props.draftId` for a request draft | id | yes | no | canvas.l.playbook, canvas.l.request-draft | the handle of the thing being shown. Which record it names depends on canvas.f.kind: for a playbook it is a `playbook_key`, the handle the whole app and all four playbook automations use rather than a stored row id; for a request it is the id of a draft that lives only in the browser. The frame never checks that a record with this handle exists (canvas.r.the-frame-never-checks-what-it-points-at) | fe:clavia/artifact/types.ts "`entityId` is its playbook_key" · fe:clavia/artifact/types.ts "props: { draftId: string }" |
| canvas.f.vi | version being read | `open.vi` | number | no | no | n/a: not an id; it is a position in the thing's own version list | which version of the open thing is on screen, as a position in the list, with empty meaning the latest. Only a playbook has versions, so only a playbook canvas can carry a value here; the request panel is drawn with its read-only flag hardcoded off and has no version list to point into | fe:clavia/artifact/artifactStore.ts "The version being read; null is the latest." · fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "its name, Submit, full screen and close" |
| canvas.f.route | the page it belongs to | `open.route` | text | yes | no | n/a: not an id; it is the address of a page, not a record | the address the canvas was opened for. It is the whole of what ties a canvas to a conversation, and it is what closes it: the panel compares it with the page the router is on and closes the canvas when the two differ | fe:clavia/artifact/artifactStore.ts "The pathname it belongs to; navigating elsewhere closes it." · fe:clavia/artifact/ArtifactPanel.tsx "pathname !== o.route" |
| canvas.f.from-list | opened full screen from a list | `open.fromList` | bool | yes | no | n/a: not an id | true when the canvas was opened over a list rather than beside a conversation — from `/playbooks/<id>`, from a playbook's link `/playbooks/<name>/details`, or from a project page's own item. It changes three things and none of them is what is drawn: the header shows a back arrow instead of the kind mark, closing navigates back to the list, and the full-screen control is not drawn, with Edit with Chat in its place for the owner | fe:clavia/artifact/artifactStore.ts "Opened full screen from a list" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "open.fromList && expanded" |
| canvas.f.expanded | full screen | `expanded` | bool | yes | no | n/a: not an id | true when the canvas covers the view instead of sitting beside it. It is kept outside the open object, and every open sets it from that call's own flag, which is off unless the call asks: so opening a playbook from a list turns it on, and opening a request always puts it back to false | fe:clavia/artifact/artifactStore.ts "expanded: false" · fe:clavia/artifact/artifactStore.ts "expanded: full" |
| canvas.f.width | width once dragged | `width` | number | no | no | n/a: not an id | the canvas's width in pixels once somebody has dragged the separator, with empty meaning the layout's own 70% of the main area, never leaving the conversation under 360 pixels (Atlas LB-525: the PM asked for a wider canvas and a narrower chat). It is kept outside the open object and is never put back, so it outlives the canvas it was set on and applies to the next one (canvas.r.the-width-and-the-hidden-clause-list-outlive-it) | fe:clavia/artifact/artifactStore.ts "The panel's width in px once dragged" · fe:clavia/clavia.css "--artifact-w: min(70%, calc(100% - 360px));" |

**Two more fields of the same store are not written here, and the reason is that they are a
playbook's and not the frame's.** `flash` is a clause id that was just changed from the chat, which
the playbook view scrolls to and marks (`fe:clavia/artifact/artifactStore.ts "A clause just
changed from chat"`), and `idxHidden` hides the clause list (`fe:clavia/artifact/artifactStore.ts:26
"Hides the clause list on every playbook"`). Both are facts about a playbook's clause list, so both
sit with part-2-playbooks, and so do the two writes that set them — see the Actions table below.

**One more field of the open object is not written here either, and it is a playbook's too.**
`published` is set when a playbook is opened from its link, `/playbooks/<name>/details`
(`fe:clavia/artifact/artifactStore.ts "Opened from its link"`), and the playbook viewer then shows
the published version read-only to everybody, the owner included
(`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const owner = !!row && canEdit(row, { userId: me.userId, admin, chat: chat.rights }) && !open.published"`).
Who may change a playbook is part-2-playbooks', so the frame only carries the flag.

**`idxHidden` does have a consumer, and it is not in the canvas frame at all.** The reader of it is
the playbook view (`fe:clavia/playbooks/PlaybookView.tsx "const idxHidden = useArtifactStore"`),
which hides its clause list on it and offers two controls that write it: Hide Clause List
(`fe:clavia/playbooks/PlaybookView.tsx "onClick={() => setIdxHidden(true)}>"`) and Show Clause
List (`fe:clavia/playbooks/PlaybookView.tsx "onClick={() => setIdxHidden(false)}>"`). It is one
value for the whole app rather than one per playbook, which is what the field's own comment says —
"on every playbook" — and it is never put back when a canvas closes, which is the second half of
canvas.r.the-width-and-the-hidden-clause-list-outlive-it.

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| canvas.s.closed | Closed | no canvas at all: the conversation has the whole of the main area, and the resize separator is there but takes no pointer | `open` is empty | canvas.close | canvas.open-playbook, canvas.open-request | no | fe:clavia/artifact/artifactStore.ts "open: null" · fe:clavia/Shell.tsx "data-artifact={artifact ? 'open' : 'closed'}" |
| canvas.s.beside | Beside the conversation | the main area is split in two: the conversation on the left, the canvas on the right at its own width | `open` is set and `expanded` is false | canvas.open-request, canvas.open-playbook, canvas.set-expanded | canvas.set-expanded, canvas.close | no | fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 7px var(--artifact-w)" · fe:clavia/Shell.tsx "data-artifact={artifact ? 'open' : 'closed'}" |
| canvas.s.full-screen | Full screen over the conversation | the canvas takes the whole main area and the conversation's column is given no width at all, so the conversation is not on screen | `open` is set and `expanded` is true | canvas.set-expanded, canvas.open-playbook | canvas.set-expanded, canvas.close | no | fe:clavia/clavia.css "grid-template-columns: 0 0 minmax(0, 1fr)" · fe:clavia/Shell.tsx "data-expanded={String(!!artifact && expanded)}" |
| canvas.s.older-version | Reading an older version | the canvas is showing a version that is not the owner's latest, which makes what it draws read-only and says nothing more: no banner, no way back but the version list, no restore. Anyone but the owner is always in this state: they open on the published version and may pick any other, all read-only | `open.vi` is set, or the person is not the owner | canvas.set-version | canvas.set-version, canvas.close | no | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "data-readonly={String(!latest)}" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last" |

## 4. Part-way states
None: the canvas holds nobody part way through anything. It moves only when somebody acts on it or
leaves the page, nothing about it runs on its own, and it has no clock
(`fe:clavia/artifact/artifactStore.ts "create<ArtifactStore>((set) => ({"`). The waiting a flow
puts a person in belongs to the flow's own thing: a request's waits are on part-4-requests.

## 5. Part-way things that reach it
None: this thing has no part-way state, so nothing reaches one through it.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| canvas.l.playbook | obj-lb-playbook | `open.artifact.props.entityId`, while `open.artifact.type` is `Playbook` | one | nothing | id only | keep canvas.r.the-frame-never-checks-what-it-points-at | keep obj-lb-playbook.r.who-may-see-a-playbook | n/a: playbooks are never merged; the inventory has nine playbook actions and not one of them merges | n/a: a canvas is never copied; there is only ever one, and opening another replaces it | fe:clavia/artifact/getArtifactState.ts "props: { entityId: playbookKey }" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "`entityId` is a `playbook_key`" |
| canvas.l.request-draft | n/a: a request draft, which is a row of `useDraftStore` in the browser's memory and not a stored record at all; the request it becomes is part-4-requests' | `open.artifact.props.draftId`, while `open.artifact.type` is `RequestDraft` | one | nothing | id only | keep canvas.r.the-frame-never-checks-what-it-points-at | n/a: a draft has no archive and no archived state; it is submitted, which makes a request, or it is lost on reload | n/a: drafts are never merged; nothing folds two drafts into one | n/a: a canvas is never copied; there is only ever one, and opening another replaces it | fe:clavia/artifact/getArtifactState.ts "props: { draftId }" · fe:clavia/artifact/ArtifactViewer.tsx "draftId={artifact.props.draftId}" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Close the canvas](../../answers/canvas-close.md), [Open a playbook in the canvas](../../answers/canvas-open-playbook.md), [Open a request draft in the canvas](../../answers/canvas-open-request.md), [Put the canvas full screen, or beside the conversation again](../../answers/canvas-set-expanded.md), [Read an older version in the canvas](../../answers/canvas-set-version.md), [Resize the canvas](../../answers/canvas-set-width.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | canvas.l.playbook | keep | The server shows a playbook only to those who may see it, and an Admin sees every one | obj-lb-playbook.r.who-may-see-a-playbook | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | canvas.l.playbook | keep | The frame keeps a handle, not a record | canvas.r.the-frame-never-checks-what-it-points-at | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | canvas.l.playbook | keep | a canvas open on it keeps its key; the owner, its editors and an Admin still see it, and anyone else gets the no-access page on the next read | obj-lb-playbook.r.who-may-see-a-playbook | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | canvas.l.playbook | keep | a canvas open on the playbook keeps its key; the panel reads it again and says "This playbook no longer exists." | canvas.r.the-frame-never-checks-what-it-points-at | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Playbook kind on Canvas kinds (`kind.canvas.playbook`) | canvas.open-playbook | [open](../../answers/canvas-open-playbook.md) |
| the a playbook, opened beside the conversation kind on What a card under a reply leads to (`kind.chat-artifact.playbook`) | canvas.open-playbook | [open](../../answers/canvas-open-playbook.md) |
| the Request kind on Canvas kinds (`kind.canvas.request`) | canvas.open-request | [open](../../answers/canvas-open-request.md) |
| the a request being put together, opened beside the conversation kind on What a card under a reply leads to (`kind.chat-artifact.request`) | canvas.open-request | [open](../../answers/canvas-open-request.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | canvas.set-version | [open](../../answers/canvas-set-version.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| canvas.c.kind-opens-beside | the thing on a card is one the canvas takes | the card's kind is `playbook` and its address matches `/playbooks/<id>`, or its kind is `request` and its address matches `/chat/rq-ses-<id>`. Both halves must hold: a kind the canvas takes whose address does not match the shape fails the test as surely as a kind it does not take, and the card then navigates away instead | fe:clavia/artifact/getArtifactState.ts "case 'playbook': {" · fe:clavia/artifact/getArtifactState.ts "case 'request': {" · fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)" |
| canvas.c.on-its-own-page | the canvas is on the page it was opened for | the address the router is on is the same text as `open.route`. It is a comparison of two strings and nothing more: the test knows nothing of threads, playbooks or drafts, so a canvas opened for one conversation does not survive a move to another even when the same thing would be shown | fe:clavia/artifact/ArtifactPanel.tsx "pathname !== o.route" |

## 9. Always-true rules

#### canvas.r.one-at-a-time · One thing in the canvas, and opening another replaces it
**The system shall** keep at most one thing in the canvas, so opening a second one replaces the first without asking and without a way back to it, and shall start each one's editor fresh rather than carrying the last one's unsaved draft across.

```rule
id: canvas.r.one-at-a-time
ears: ubiquitous
uses: [canvas.f.kind, canvas.f.id]
cases: []
states: []
status: today
decision: none
questions: []
examples: [canvas.x.one-at-a-time]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "open: null"
  - fe:clavia/artifact/artifactStore.ts "set({ open: { artifact, vi: null, route, fromList, published"
  - fe:clavia/artifact/ArtifactViewer.tsx "const key = getArtifactRemountKey(artifact)"
```

#### canvas.r.the-frame-never-checks-what-it-points-at · The frame keeps a handle, not a record
**When** the canvas is opened for something, **the system shall** keep what it needs to draw a frame — its kind, its handle, the version being read, the page it was opened for, whether it came from a list and whether it came from a playbook's link — and **shall not** check that a record with that handle exists or that the person may read it; the panel asks for the record when it draws, and says on screen which of a failed read, a read still running, a record that is not there, or a record this person may not see it got.

```rule
id: canvas.r.the-frame-never-checks-what-it-points-at
ears: event
uses: [canvas.f.kind, canvas.f.id, canvas.f.route]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [canvas.x.the-frame-never-checks-what-it-points-at]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "set({ open: { artifact, vi: null, route, fromList, published"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook no longer exists."
  - fe:clavia/intake/RequestArtifact.tsx "This request draft is gone."
```

This is the one home of every end-of-life answer on both links in section 6. Whatever happens to the
thing the canvas points at, the canvas itself does the same: it keeps the handle, and the panel finds
out when it next draws. Nothing clears the handle, nothing closes the canvas, and nothing tells the
person.

**The playbook panel has five outcomes, not two**, and the difference matters to anybody reading a
message off the screen: a failed read says the playbook could not be loaded and to check the
connection (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook could not be loaded."`),
a playbook this person may not see draws the blocked page instead
(`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "return <ArtifactBlocked kind="`), a read still running
says it is opening (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Opening the playbook"`), a
record that is not there says it no longer exists
(`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook no longer exists."`), and only the
fifth draws the playbook. **So "no longer exists" is what the person is shown for a handle with nothing
behind it, and it is not what they are shown for a read that failed** — the two are told apart, and
neither closes the canvas. The request panel has two outcomes and no loading state of its own
(`fe:clavia/intake/RequestArtifact.tsx "This request draft is gone."`).

The six values the rule names are the whole of what is kept; what is **not** kept is any claim about
the record. Which of the six the panel then reads is its own business: `canvas.f.vi`,
`canvas.f.from-list` and the link flag are read by the playbook viewer only.

#### canvas.r.who-may · The frame opens for anyone, and the playbook viewer checks who is looking
**The system shall** open the canvas frame for whoever asks, without checking who they are, because no handler on any way in resolves a person and the store takes no actor at all; **and when** a playbook is drawn in it, **the system shall** show the blocked page "You need access to this artifact" to a person the playbook is not shared with, and, to anyone who may see it and may not edit it (obj-lb-playbook.c.may-edit), the published version first and any other version they pick, every one read-only. A request draft is drawn for whoever has its id.

```rule
id: canvas.r.who-may
ears: ubiquitous
uses: [canvas.f.id]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [canvas.x.who-may]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "openArtifact: (artifact: ArtifactState, opts: { route: string;"
  - fe:clavia/screens/PlaybooksScreen.tsx "if (playbookId && !gone) openArtifact(playbookArtifact(playbookId)"
  - fe:clavia/chat/ThreadScreen.tsx "if (state) openArtifact(state, { route: pathname })"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "!canSee(row, { userId: me.userId, admin: isLegalAdmin(me), chat: chat.rights })"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const owner = !!row && canEdit(row, { userId: me.userId, admin, chat: chat.rights }) && !open.published"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const current = viewedVersionIndex({ requested: open.vi, owner, published: pb.published ?? null, last })"
```

The address `/playbooks/<id>` opens a canvas on mount, so the frame is reachable by typing an
address, which is actor.link-guesser's whole method. **The frame still asks nothing; the playbook
viewer inside it now does.** It reads the playbook and, when the signed-in person may not see it,
draws the blocked page in place of the playbook
(`fe:clavia/playbooks/ArtifactBlocked.tsx "You need access to this artifact"`). Who may see and who
may change a playbook is part-2-playbooks' to write; what this page says is where the check sits —
inside the viewer, after the frame has opened, and never in the frame itself.

#### canvas.r.nothing-stores-it · A reload leaves no canvas open
**The system shall** keep the canvas only in the browser's own memory, so a reload, a new tab and a second person each start with nothing open, no width and no hidden clause list, and nothing anywhere records that a canvas was ever open.

```rule
id: canvas.r.nothing-stores-it
ears: ubiquitous
uses: [canvas.f.kind, canvas.f.id, canvas.f.width]
cases: []
states: []
status: today
decision: none
questions: [q.chat-is-not-stored]
examples: [canvas.x.nothing-stores-it]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "create<ArtifactStore>((set) => ({"
  - fe:clavia/artifact/artifactStore.ts "open: null"
  - fe:clavia/artifact/artifactStore.ts "width: null"
```

One address is the exception that proves the shape: `/playbooks/<id>` puts a playbook back in the
canvas on mount, because the handle is in the address and not in a record
(`fe:clavia/screens/PlaybooksScreen.tsx "A playbook opened from the list takes the window"`). A
canvas opened beside a conversation has no address of its own, so there is nothing to put it back
from. q.chat-is-not-stored is where that is decided for the whole of the master chat, and this rule
is the canvas's share of it.

#### canvas.r.the-canvas-follows-the-flow · The canvas shows whatever the running flow is working on
**While** an AI flow is running in the master chat, **the system shall** show the thing that flow is working on in the canvas beside the conversation, so the conversation and the thing it is changing are read together and nothing the flow produces is reached by leaving the conversation.

```rule
id: canvas.r.the-canvas-follows-the-flow
ears: state
uses: [canvas.f.kind, canvas.f.route]
cases: []
states: [canvas.s.beside]
status: unknown
decision: none
questions: [q.chat-three-card-kinds-leave-the-chat]
examples: [canvas.x.the-canvas-follows-the-flow]
proofs: []
sources:
  - pm:request-2026-10-29-chat.md "the canvas evrything remains according to the flow"
  - pm:request-2026-10-29-chat.md "all the ai flows start there"
```

This is the PM's own sentence about the canvas and it is the target the rest of this page is measured
against. It is `unknown` and not `decided` because no answer row settles it: `prd-work/pm/answers.md`
holds thirty-one rows and not one of them is about the chat, so the request is the only thing on the
record and q.chat-three-card-kinds-leave-the-chat is what has to be answered before this rule can
hold. The flows' own substance stays with the flows: a request's fields are part-4-requests' and a
playbook's clauses and versions are part-2-playbooks'.

#### canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card · A turn can card five kinds of thing; the canvas takes two of them
**The system shall** take two kinds of thing in the canvas, a playbook and a request, while a bot turn's artifact card may name five — playbook, template, contract, doc and request — so a card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and the navigation then closes whatever canvas was open, while a card for a doc cannot arise because nothing produces one.

```rule
id: canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card
ears: ubiquitous
uses: [canvas.f.kind]
cases: []
states: []
status: today
decision: none
questions: [q.chat-three-card-kinds-leave-the-chat]
examples: [canvas.x.it-takes-two-of-the-five-kinds-a-turn-can-card]
proofs: []
sources:
  - fe:clavia/artifact/types.ts "export const CanvasType = {"
  - fe:clavia/artifact/getArtifactState.ts "or `undefined` when no viewer shows it"
  - fe:clavia/chat/types.ts "kind: 'playbook' | 'template' | 'contract' | 'doc' | 'request'"
  - fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)"
  - fe:clavia/artifact/ArtifactPanel.tsx "pathname !== o.route"
```

**Said plainly, because it is the one place this part contradicts the PM.** The target above is that
the canvas follows the flow. For three of the five kinds a card can carry it does not follow it — it
leaves. The card calls the router, the router changes the page, and the page change trips the rule
that closes the canvas (canvas.close.r.any-route-change-closes-it), so reading a template the chat
just pointed at costs you both the canvas and the conversation. Of those three, `doc` is declared on
the card's type and produced nowhere in the app, so the kind that leaves in practice is `template`
and `contract`. The mismatch is two declarations, five values against two, and neither declaration
knows about the other.

The two things the mismatch is **not**: it is not the card being broken, because a card that
navigates does take you to the thing; and it is not a part-2 or part-3 matter, because what is in
question is the frame, which is part-1's. The conflict row canvas.conflict.five-card-kinds-two-canvas-kinds
names it and q.chat-three-card-kinds-leave-the-chat is where it is settled.

#### canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not · The chat used to write a seed beside a live panel
**While** a playbook is in the canvas beside its own conversation, **the system shall** read and write the stored clause table in the panel while the turn in the conversation beside it changes the prototype's seeded playbook store instead — two halves of one screen reading two different databases. (This is the superseded behaviour; see below.)

```rule
id: canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not
ears: state
uses: [canvas.f.kind, canvas.f.id, canvas.f.vi]
cases: [same-time]
states: [canvas.s.beside]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-playbook-panel-and-the-chat-read-two-stores]
examples: [canvas.x.the-playbook-panel-is-live-and-the-chat-beside-it-is-not]
proofs: []
sources:
  - fe:clavia/playbooks/usePlaybookEditor.ts "with every edit written back through"
  - fe:clavia/chat/chatStore.ts "editor.change(spec.change)"
  - fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setVersion(null)"
  - pm:answers.md "which store carries that is the data layer's part to play"
```

**This defect is fixed, and the rule stays as its record.** LB-169 rewired the playbook turn to
write through the live playbook editor's own save path — the second source is the turn calling the
panel's editor, and the code's own banner says "written through the open editor's own save path —
the stored clause rows, diffed, not an in-memory copy". So the two-stores split this rule described
is gone, and what the PM required in its place is now the behaviour:
canvas.r.the-chat-and-the-panel-must-work-on-the-same-records, promoted to `today` below. The defect needs no
findings row now; the fix is the second source above.

#### canvas.r.the-chat-and-the-panel-must-work-on-the-same-records · A conversation and the canvas beside it work on one set of records
**While** something is in the canvas beside the conversation that is changing it, **the system shall** have the conversation and the panel work on the same records, so a change asked for in the conversation is the change the panel shows and a version the conversation counts is a version the panel can open. Which store carries them is not settled here: the PM has put that to the data layer rather than deciding it as a product question.

```rule
id: canvas.r.the-chat-and-the-panel-must-work-on-the-same-records
ears: state
uses: [canvas.f.kind, canvas.f.id, canvas.f.vi]
cases: [same-time]
states: [canvas.s.beside]
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.the-chat-and-the-panel-must-work-on-the-same-records]
proofs: []
sources:
  - pm:answers.md "a conversation and the panel beside it work on the same records"
  - pm:answers.md "a change asked for in the chat is the change the panel shows"
  - fe:clavia/chat/chatStore.ts "editor.change(spec.change)"
  - fe:clavia/chat/chatStore.ts "const editor = livePlaybookEditor(pbKey)"
```

**What this rule deliberately does not say.** It names no store, no table and no automation. The PM's
answer settles the requirement and hands the mechanism to whoever builds the data layer
(`pm:answers.md "not a product decision"`), so the book must not read that silence as a choice of
either store. What it does settle is that one screen reading two sets of records is not an
arrangement the product may keep, whichever set survives — and that is the whole of why
canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not is a defect and not a design.

It also reaches further than the playbook flow it was asked about. The rule is written of the canvas
and not of playbooks, because every flow that puts something in the canvas beside its conversation is
in the same position: a request conversation and its request canvas already read one store
(`fe:clavia/intake/draftStore.ts "The draft's conversation is"`), and meet this rule by accident
rather than by anybody deciding it.

#### canvas.r.escape-answers-nothing · Escape does nothing to the canvas, and Close is the only way out
**The system shall** have the canvas answer the Escape key with nothing at all — neither leaving full screen nor closing — so the Close control is the only way out of a canvas and one key never does two different things depending on what is in it.

```rule
id: canvas.r.escape-answers-nothing
ears: ubiquitous
uses: [canvas.f.kind, canvas.f.expanded]
cases: [who-may]
states: [canvas.s.full-screen, canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.escape-answers-nothing]
proofs: []
sources:
  - pm:answers.md "Escape closes nothing: the Close control is the only way out"
  - pm:answers.md "so one key never does two different things"
```

**This is not the option this book recommended, and the reason it was not is worth keeping.** The
recommendation was to move the handler to the frame so the key worked the same on both kinds; the PM
chose instead to take the key away, which answers the same complaint — one key doing two things —
without adding a second way out of the canvas. What the code does today is
canvas.close.r.escape-closes-only-a-playbook and
canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook, both of which this supersedes as
requirements and neither of which has been removed from the code.

Nothing of the keyboard is lost by it: the separator gains the arrow keys, Home and End under
canvas.set-width.r.the-keyboard-moves-the-line, which the PM answered on the same day, so a person
working without a pointer ends with more of the canvas reachable than before and not less.

#### canvas.r.the-width-and-the-hidden-clause-list-outlive-it · Closing a canvas puts back what is open and nothing else
**When** the canvas closes, **the system shall** clear only what is open and whether it was full screen, and **shall** leave the width somebody dragged it to, the clause that was waiting to be marked and the hidden clause list exactly as they were, so the next canvas opens at the last one's width with the clause list still hidden.

```rule
id: canvas.r.the-width-and-the-hidden-clause-list-outlive-it
ears: event
uses: [canvas.f.width, canvas.f.expanded]
cases: []
states: [canvas.s.closed]
status: today
decision: none
questions: []
examples: [canvas.x.the-width-and-the-hidden-clause-list-outlive-it]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })"
  - fe:clavia/artifact/artifactStore.ts "width: null"
  - fe:clavia/artifact/artifactStore.ts "Hides the clause list on every playbook"
```

The width is the harmless half and the clause list is not. Hiding the clause list is written as one
value for the whole app rather than one per playbook — the field says "on every playbook" in its own
words — so a person who hides it on one playbook finds it hidden on the next, on a canvas they have
not opened yet, with no control in sight until the show control is found again. That behaviour is
part-2-playbooks' to decide, which is why there is no question here; what is part-1's, and what this
rule says, is that closing the canvas does not put it back.

#### canvas.r.on-a-narrow-window-it-covers-the-conversation · Below 1000 pixels the canvas takes the whole view
**While** the window is 1000 pixels wide or less, **the system shall** give the canvas the whole main area and the conversation no width at all, whether or not anybody asked for full screen, so on a narrow window opening a canvas hides the conversation that is driving it.

```rule
id: canvas.r.on-a-narrow-window-it-covers-the-conversation
ears: state
uses: [canvas.f.width, canvas.f.expanded]
cases: []
states: [canvas.s.beside]
status: today
decision: none
questions: []
examples: [canvas.x.on-a-narrow-window-it-covers-the-conversation]
proofs: []
sources:
  - fe:clavia/clavia.css "@media (max-width: 1000px) {"
  - fe:clavia/clavia.css "grid-template-columns: 0 minmax(0, 1fr)"
  - fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 7px var(--artifact-w)"
```

**What the narrow window changes and what it leaves alone.** The media rule replaces the three-column
layout above it with two, and the conversation's column is the one set to zero, so the conversation
is off the screen with the canvas merely open rather than full screen. It changes the columns and
nothing else: the separator still takes a pointer at this width, because the two rules that take the
pointer off it name the closed state and the full-screen state, and this is neither
(`fe:clavia/clavia.css ".main[data-artifact=" ` names the first selector and
`fe:clavia/clavia.css ".split { pointer-events: none; }"` the second, with the rule spread
across the two lines).
What a drag cannot do here is give the conversation its width back, because the layout at this width
does not read the dragged width at all.

```example
id: canvas.x.one-at-a-time
rules: [canvas.r.one-at-a-time]
case: n/a: an always-true rule, not a case
states: []
given:
  - a conversation has two bot turns, one carding playbook PB-1 and one carding playbook PB-2
  - the canvas is open on PB-1 and a clause of PB-1 has been typed into but not saved
when: the person clicks the card for PB-2
then:
  - the canvas shows PB-2
  - PB-1 is no longer in the canvas and nothing on screen offers it back
  - PB-2's editor starts fresh, with none of PB-1's unsaved text in it
proof: none
```

```example
id: canvas.x.the-frame-never-checks-what-it-points-at
rules: [canvas.r.the-frame-never-checks-what-it-points-at]
case: who-may
states: []
given:
  - a conversation has a bot turn carding playbook PB-9
  - PB-9 was deleted by somebody else a minute ago
when: the person clicks the card
then:
  - the canvas opens, with PB-9's handle in it
  - the panel reads nothing back and draws "This playbook no longer exists."
  - the canvas stays open with that handle, and nothing clears it or closes it
proof: none
```

```example
id: canvas.x.who-may
rules: [canvas.r.who-may]
case: who-may
states: []
given:
  - Priya is signed in and PB-7 is a playbook she has never been given
when: Priya types `/playbooks/PB-7` into the address bar
then:
  - the canvas opens full screen on PB-7's handle, because the mount effect opens it from the address
  - nothing on the way in asked who Priya is or whether PB-7 is hers to read
  - the playbook viewer reads PB-7, finds it is not shared with her, and draws "You need access to this artifact" with Back to playbooks instead of the playbook
proof: none
```

```example
id: canvas.x.nothing-stores-it
rules: [canvas.r.nothing-stores-it]
case: n/a: an always-true rule, not a case
states: []
given:
  - a conversation has a request canvas open beside it, dragged narrow
  - the clause list was hidden earlier in the same session
when: the person reloads the page
then:
  - no canvas is open
  - the canvas is back at 70% of the main area, and the clause list is showing again
  - nothing anywhere records that a canvas was open, so nobody can be told what was being read
proof: none
```

```example
id: canvas.x.the-canvas-follows-the-flow
rules: [canvas.r.the-canvas-follows-the-flow]
case: n/a: a target, not a case
states: [canvas.s.beside]
given:
  - Ana is in a conversation for a new request draft, which is the shape the target asks for and which nothing in the product opens today (feat.chat-flows.scope.the-intake-flow-has-no-door)
when: Ana answers the first two questions in the conversation
then:
  - the request is in the canvas beside the conversation from the first turn, and fills in as she talks
  - Ana never leaves the conversation to see what the flow has made of what she said
proof: none
```

```example
id: canvas.x.it-takes-two-of-the-five-kinds-a-turn-can-card
rules: [canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card]
case: n/a: an always-true rule, not a case
states: []
given:
  - a conversation has a request canvas open beside it
  - a later bot turn cards a template, which is one of the three kinds the canvas has no value for
when: the person clicks the template card
then:
  - the app navigates to the template's own page
  - the request canvas closes, because the page changed
  - the conversation is no longer on screen either, so the person has lost both halves of the screen to read one template
proof: none
```

```example
id: canvas.x.the-playbook-panel-is-live-and-the-chat-beside-it-is-not
rules: [canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not]
case: same-time
states: [canvas.s.beside]
given:
  - playbook PB-3 is in the canvas beside its own conversation
when: the person asks the conversation for a change to a clause of PB-3
then:
  - the turn says a new version was made, and the canvas is put back to the latest version
  - the version was written to the prototype's seeded store, and the clause table the panel reads was not touched
  - the panel shows the version it had before, so the change the turn claims is nowhere on the screen that claims it
proof: none
```

```example
id: canvas.x.the-chat-and-the-panel-must-work-on-the-same-records
rules: [canvas.r.the-chat-and-the-panel-must-work-on-the-same-records]
case: same-time
states: [canvas.s.beside]
given:
  - playbook PB-1 is in the canvas beside its own conversation, showing the latest version
when: Priya asks the conversation to tighten a clause, and the turn answers that a new version was made
then:
  - the clause the turn names reads back changed in the panel beside it
  - the version the panel's own tag shows is the version the turn counted, so the two halves of the screen agree
  - nothing about which store holds either of them is promised by this, and the book names none
proof: none
```

```example
id: canvas.x.escape-answers-nothing
rules: [canvas.r.escape-answers-nothing]
case: who-may
states: [canvas.s.full-screen, canvas.s.beside]
given:
  - Priya has playbook PB-1 full screen in the canvas, opened from a card in a conversation
  - Ana has request draft D1 beside its own conversation
when: each of them presses Escape, with no menu open and nothing focused
then:
  - neither canvas changes: Priya's stays full screen and Ana's stays beside her conversation
  - both of them leave by the Close control, which is the only way out of either
  - the key does the same nothing on both, so neither has to know which kind they have
proof: none
```

```example
id: canvas.x.the-width-and-the-hidden-clause-list-outlive-it
rules: [canvas.r.the-width-and-the-hidden-clause-list-outlive-it]
case: n/a: an always-true rule, not a case
states: [canvas.s.closed]
given:
  - playbook PB-4 is in the canvas, dragged to 400 pixels, with its clause list hidden
when: the person closes the canvas and then opens a request canvas in another conversation
then:
  - the request canvas opens 400 pixels wide, which nobody chose for it
  - a playbook opened later still has its clause list hidden, on a canvas nobody has hidden it on
proof: none
```

```example
id: canvas.x.on-a-narrow-window-it-covers-the-conversation
rules: [canvas.r.on-a-narrow-window-it-covers-the-conversation]
case: n/a: an always-true rule, not a case
states: [canvas.s.beside]
given:
  - the window is 900 pixels wide
  - a conversation is open and nobody has asked for full screen
when: a request canvas opens beside it, as it does on the first turn of a request conversation
then:
  - the canvas fills the main area and the conversation is given no width, so it is not on screen
  - the separator still takes a pointer and a drag can still be started, because neither rule that takes the pointer off it applies while the canvas is open and not full screen
  - the drag changes nothing that can be seen: the layout at this width does not read the dragged width, so the conversation stays at no width however far the separator is dragged
  - so the two cannot be shown together at this width, and nothing on screen says why
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: nothing creates a canvas record; there is one canvas and opening something puts it in it | fe:clavia/artifact/artifactStore.ts "open: null" |
| update | n/a: the canvas has no one update; the four things that can change about it each have their own action below — canvas.set-expanded, canvas.set-version, canvas.set-width, and opening something else | fe:clavia/artifact/artifactStore.ts "setExpanded: (on) => set({ expanded: on })" |
| delete | n/a: nothing is deleted; closing the canvas is canvas.close, and it destroys no record because there is none | fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })" |
| archive | n/a: a canvas has no archive and no archived state; it is open or it is not | fe:clavia/artifact/artifactStore.ts "open: null" |
| restore | n/a: nothing to restore. Nothing records that a canvas was open, so a closed one cannot be put back — see canvas.r.nothing-stores-it | fe:clavia/artifact/artifactStore.ts "create<ArtifactStore>((set) => ({" |
| move | n/a: a canvas cannot move to another page. It is tied to one address, and a move to another address closes it instead | fe:clavia/artifact/ArtifactPanel.tsx "pathname !== o.route" |
| copy | n/a: a canvas is never copied; there is only ever one, and opening a second thing replaces the first | fe:clavia/artifact/artifactStore.ts "set({ open: { artifact, vi: null, route, fromList, published" |
| merge | n/a: canvases are never merged; nothing anywhere folds two into one | fe:clavia/artifact/artifactStore.ts "open: null" |
| open a playbook | canvas.open-playbook | fe:clavia/artifact/getArtifactState.ts "export const playbookArtifact = (playbookKey: string)" |
| open a request | canvas.open-request | fe:clavia/artifact/getArtifactState.ts "export const requestDraftArtifact = (draftId: string)" |
| close | canvas.close | fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })" |
| full screen | canvas.set-expanded | fe:clavia/artifact/artifactStore.ts "setExpanded: (on) => set({ expanded: on })" |
| read a version | canvas.set-version | fe:clavia/artifact/artifactStore.ts "setVersion: (vi) => set((s) => (s.open" |
| resize | canvas.set-width | fe:clavia/artifact/artifactStore.ts "setWidth: (w) => set({ width: w })" |
| mark a changed clause | n/a: part-2-playbooks', which writes no action for it because it saves nothing. The value is a playbook clause id, written by the chat and read by the playbook view, so what it means belongs with the clause list | fe:clavia/artifact/artifactStore.ts "setFlash: (id) => set({ flash: id })" |
| hide the clause list | n/a: part-2-playbooks', where it is the view-only control screen.playbook-view.index-toggle. It hides one playbook's clause list on every playbook, which is a fact about the clause list and not about the frame | fe:clavia/artifact/artifactStore.ts "setIdxHidden: (on) => set({ idxHidden: on })" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| canvas.history.none | canvas.open-playbook, canvas.open-request, canvas.close, canvas.set-expanded, canvas.set-version, canvas.set-width | none: not one of the six writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | fe:clavia/artifact/artifactStore.ts "create<ArtifactStore>((set) => ({" · fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })" |

**Nothing in the canvas is personal**, so none of the four privacy traps this book checks for can
reach it: the seven fields are two choices, two handles, an address, a flag and a number, and the
two handles name a playbook and a draft rather than a person. What a person was reading in the canvas
is not recorded, which is the other half of canvas.r.nothing-stores-it: it cannot be disclosed,
and it cannot be audited either.

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| canvas.keep.lives-in-the-browser | A canvas is kept for as long as the page is open and no longer. Closing it, moving to another page, or reloading ends it, and there is nothing left behind: no row, no log, no history. It holds no personal value, so there is nothing to erase and no erase to build — and if q.chat-is-not-stored is answered any way but "it stays a prototype", a keep rule will have to be written for whatever then records a conversation, and this row says nothing about that | n/a: no duty names the canvas; the duties on part-0-front/goals-duties-cost.md are about a request's record, and the canvas writes none | fe:clavia/artifact/artifactStore.ts "create<ArtifactStore>((set) => ({" · fe:clavia/artifact/ArtifactPanel.tsx "pathname !== o.route" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| canvas.conflict.five-card-kinds-two-canvas-kinds | the canvas takes two kinds of thing, a playbook and a request draft, and the viewer switches on nothing else | a bot turn's artifact card declares five kinds — playbook, template, contract, doc and request — and the handler that opens cards sends the other three to the router instead, which then closes the canvas. So for three of the five the canvas does not follow the flow, it leaves it, which is the one thing the PM's sentence rules out. `doc` is declared and produced nowhere, so two of the three arise in practice | q.chat-three-card-kinds-leave-the-chat | fe:clavia/artifact/types.ts "export const CanvasType = {" · fe:clavia/chat/types.ts "kind: 'playbook' \| 'template' \| 'contract' \| 'doc' \| 'request'" · fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)" · pm:request-2026-10-29-chat.md "the canvas evrything remains according to the flow" |
| canvas.conflict.playbook-panel-and-chat-read-two-stores | the playbook in the canvas is read and written live: clause edits go to the stored clause table and publish, archive and restore call real runs | the turn in the conversation beside it writes the prototype's seeded playbook store, and then puts the canvas back to the latest version as if it had changed what the panel reads. One screen, two databases, and the half that claims a new version is not the half that could have made one. **Settled on 2026-10-29**: the PM answered that the two must work on one set of records (canvas.r.the-chat-and-the-panel-must-work-on-the-same-records) and left which store to the data layer, so the two sources disagreed in the code while agreeing about what ought to be. **Closed on 2026-10-30 by LB-169**: the turn now writes through the live playbook editor itself (canvas.r.the-chat-and-the-panel-must-work-on-the-same-records is `today`), and this row is kept as the record of the gap and of its closing | q.canvas-playbook-panel-and-the-chat-read-two-stores | fe:clavia/playbooks/usePlaybookEditor.ts "with every edit written back through" · fe:clavia/chat/chatStore.ts "editor.change(spec.change)" · fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setVersion(null)" |
| canvas.conflict.escape-closes-only-one-of-the-two-kinds | the code's own comment says Escape leaves full screen and then closes, as a property of the canvas | the handler that does it is inside the playbook viewer, so it is mounted only while a playbook is open. A request canvas has no Escape handler at all, and the only other Escape in the playbook viewer cancels a rename. So the same key does two different things depending on which kind is open, and nothing on screen says which. **Settled on 2026-10-29**, and not the way this book recommended: the key is to answer nothing at all rather than to answer the same thing on both (canvas.r.escape-answers-nothing). This row is kept as the record of what the answer removes | q.canvas-escape-is-playbook-only | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Escape leaves full screen, then closes" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "document.addEventListener('keydown', key)" · fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "export default function RequestDraftArtifact({ draftId }" |

## 14. Open questions

```question
id: q.canvas-playbook-beside-its-chat-width
blocks: [canvas.f.width]
ask: Atlas LB-576 says the ratio between the agent and the playbook in Edit with chat is "not correct", without saying which side is wrong, and its screenshot cannot be opened. The canvas opens at 70% of the main area because Apoorva Ankit asked for that on LB-525, with a screenshot of a playbook at about 70% beside its chat at about 30%; the prototype draws 54%. LB-576 was filed after that change merged. What should the split be for a playbook beside its chat?
options: [keep the playbook at 70% and the chat at 30%, as LB-525 asked, now that the rail folds and gives both more room (recommended); the playbook at 54% and the chat at 46%, as the prototype draws, for a playbook beside its chat only; another split, named as a percentage of each side]
recommended: keep the playbook at 70% and the chat at 30%, as LB-525 asked, now that the rail folds and gives both more room
default_if_no_answer: keep the playbook at 70% and the chat at 30%, as LB-525 asked, now that the rail folds and gives both more room
door: two-way
who: Aashima Chopra (LB-576), with Apoorva Ankit (LB-525)
level: main
status: open
answer: none
```

```question
id: q.chat-three-card-kinds-leave-the-chat
blocks: [canvas.r.the-canvas-follows-the-flow, canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card, canvas.conflict.five-card-kinds-two-canvas-kinds, canvas.f.kind, kind.canvas.playbook, kind.canvas.request]
ask: A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas?
options: [all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation (recommended); the two that open stay as they are, and the other three say where they are taking you before they go, so at least the loss is not a surprise; the three that leave keep the conversation open behind them, which means the route-change rule stops closing the canvas and some other test takes over; as today, and the book says plainly that the canvas follows the flow for two kinds out of five]
recommended: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
default_if_no_answer: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-playbook-panel-and-the-chat-read-two-stores
blocks: [canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not, canvas.conflict.playbook-panel-and-chat-read-two-stores, canvas.set-version.r.the-chat-puts-it-back-to-the-latest]
ask: On a playbook conversation the canvas is wired to the real records — every clause edit is saved to the stored clause table, and publish, archive and restore call real runs — while the turn in the conversation beside it changes the prototype's seeded playbook store and then puts the canvas back to the latest version. The two halves of one screen read two different databases, and the half that says it made a version is the half that cannot have. This is filed for the developers; what the book needs is which side the product is. Which store is the playbook conversation meant to change?
options: [the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show (recommended); the panel reads the seed too while the playbook flow is a prototype, so at least one screen is consistent with itself, and both move to the live records together later; the turn stops claiming a version and stops putting the canvas back to the latest, so nothing on screen says a change was made until a real one is; leave it, and the book says plainly that a playbook conversation's answers are not about the playbook the canvas is showing]
recommended: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show
default_if_no_answer: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the playbook flow
status: answered
answer: a conversation and the panel beside it work on the same records, so a change asked for in the chat is the change the panel shows (pm:answers.md "a conversation and the panel beside it work on the same records"), and which store carries them is the data layer's part rather than a product decision (pm:answers.md "not a product decision"). Carried by canvas.r.the-chat-and-the-panel-must-work-on-the-same-records under dec.2026-10-27.pm-is-the-reference; canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not is kept as the record of today
```

```question
id: q.canvas-escape-is-playbook-only
blocks: [canvas.conflict.escape-closes-only-one-of-the-two-kinds, canvas.close.r.escape-closes-only-a-playbook]
ask: Escape leaves full screen and then closes the canvas, but only while a playbook is open: the handler sits inside the playbook half of the panel, so a request canvas does not answer the key at all. Should Escape be a property of the canvas, whatever is in it?
options: [Escape is the canvas's, so it leaves full screen and then closes whichever kind is open, and the handler moves to the frame (recommended); Escape closes nothing, and the Close control is the only way out, so one key never does two things; each kind keeps its own answer to the key, and the book says which does what]
recommended: Escape is the canvas's, so it leaves full screen and then closes whichever kind is open, and the handler moves to the frame
default_if_no_answer: Escape is the canvas's, so it leaves full screen and then closes whichever kind is open, and the handler moves to the frame
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: Escape closes nothing, and the Close control is the only way out (pm:answers.md "Escape closes nothing: the Close control is the only way out"), so one key never does two different things (pm:answers.md "so one key never does two different things"). **Not the recommended option**, which would have moved the handler to the frame. Carried by canvas.r.escape-answers-nothing under dec.2026-10-27.pm-is-the-reference
```
