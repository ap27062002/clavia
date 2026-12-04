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
old_ids: [canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card -> canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card, canvas.x.it-takes-two-of-the-five-kinds-a-turn-can-card -> canvas.x.it-takes-four-of-the-six-kinds-a-turn-can-card, canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card -> canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card, canvas.x.it-takes-three-of-the-five-kinds-a-turn-can-card -> canvas.x.it-takes-four-of-the-six-kinds-a-turn-can-card]
---

# Canvas

## 1. What it is
The second column of the master chat: the thing the running flow is working on, shown beside the
conversation that is changing it, or full screen over it. It is one object at a time — a playbook,
a request taking shape, or a template — and it belongs to the page it was opened for, so moving
anywhere else closes it.

It is a frame and nothing else. What is drawn inside it belongs to the flow: a request's own fields
are part-4-requests, a playbook's clauses, versions and publishing are part-2-playbooks', and a
template's wording, fields, versions, Publish, Share and comments are part-3-templates'.
**A template is the third kind since the Templates request of 2026-11-26** (canvas.open-template,
canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card). Nothing of it is built: today's frame
still takes two kinds, and every template row on this page is the target.
**A review table is the fourth kind, from 30 November 2026** (legal-review-chat.open-a-table,
part-10). Its grid, cards and document view are part-10-review-tables'; a chat can hold
several tables, and the canvas still shows one of them at a time (canvas.r.one-at-a-time). Nothing of
it is built.
What part-1 says about the canvas is which thing is open, whether it sits
beside the conversation or over it, how wide it is, which version is being read, and what closes it.

Nothing stores any of that. `useArtifactStore` is a plain store in the browser's memory with no
persistence, so a reload leaves no canvas open and no width behind
(canvas.r.nothing-stores-it).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| canvas.f.kind | what kind of thing is open | `open.artifact.type` | choice | yes | no | n/a: not an id; it decides which of the four links below the id belongs to | one of four values, `Playbook`, `RequestDraft`, `Template` or `ReviewTable`, and the whole of what the frame knows about what it is showing. One switch reads it and nothing else does: a playbook draws the live playbook editor, a request draft draws the request panel, a template draws the template page, a review table draws part-10's table beside its chat (ours: `Template` and `ReviewTable` are not built; today the switch has the first two and any other value draws nothing). The closed list is kind.canvas. A turn's own artifact card has **five** kinds, and the two the canvas has no value for, contract and doc, leave the conversation instead of opening in it — see canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card | fe:clavia/artifact/types.ts "export const CanvasType = {" · fe:clavia/artifact/ArtifactViewer.tsx "switch (artifact.type) {" |
| canvas.f.id | what it points at | `open.artifact.props.entityId` for a playbook, `open.artifact.props.draftId` for a request draft | id | yes | no | canvas.l.playbook, canvas.l.request-draft, canvas.l.template, canvas.l.review-table | the handle of the thing being shown. Which record it names depends on canvas.f.kind: for a playbook it is a `playbook_key`, the handle the whole app and all four playbook automations use rather than a stored row id; for a request it is the id of a draft that lives only in the browser; for a template it is the template's own key, legal-template.f.key (ours: not built); for a review table it is the table's id, which is the chat's open table, legal-review-chat.f.open-table (ours: not built). The frame never checks that a record with this handle exists (canvas.r.the-frame-never-checks-what-it-points-at) | fe:clavia/artifact/types.ts "`entityId` is its playbook_key" · fe:clavia/artifact/types.ts "props: { draftId: string }" |
| canvas.f.vi | version being read | `open.vi` | number | no | no | n/a: not an id; it is a position in the thing's own version list | which version of the open thing is on screen, as a position in the list, with empty meaning the latest. Only a playbook canvas carries a value here. A template has versions too, but the template page inside the frame shows an older one by itself, read only, under part-3's rules (legal-template-version.r.every-published-version-is-kept-and-opens-read-only), and canvas.open-template leaves this field empty (ours); the request panel is drawn with its read-only flag hardcoded off and has no version list to point into | fe:clavia/artifact/artifactStore.ts "The version being read; null is the latest." · fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "its name, Submit, full screen and close" |
| canvas.f.route | the page it belongs to | `open.route` | text | yes | no | n/a: not an id; it is the address of a page, not a record | the address the canvas was opened for. It is set by the app from the page it opens on, and no person types it. It is the whole of what ties a canvas to a conversation, and it is what closes it: the panel compares it with the page the router is on and closes the canvas when the two differ | fe:clavia/artifact/artifactStore.ts "The pathname it belongs to; navigating elsewhere closes it." · fe:clavia/artifact/ArtifactPanel.tsx "pathname !== o.route" |
| canvas.f.from-list | opened full screen from a list | `open.fromList` | bool | yes | no | n/a: not an id | true when the canvas was opened over a list rather than beside a conversation — from `/playbooks/<id>`, from a project page's own item, or from a list row of a playbook another person owns, whose own click opens the link page with the mark already set. It changes three things and none of them is what is drawn: the header shows a back arrow instead of the kind mark, closing navigates back to the list, and the full-screen control is not drawn, with Edit with Chat in its place for the owner. A playbook's link page reached by its own address sets no mark: it is a page of its own, led by Home rather than a back arrow (dec.2026-11-29.b-the-playbook-link-page-is-its-own-page) | fe:clavia/artifact/artifactStore.ts "Opened full screen from a list" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "open.fromList && expanded" |
| canvas.f.expanded | full screen | `expanded` | bool | yes | no | n/a: not an id | true when the canvas covers the view instead of sitting beside it. It is kept outside the open object, and every open sets it from that call's own flag, which is off unless the call asks: so opening a playbook from a list turns it on, and opening a request always puts it back to false | fe:clavia/artifact/artifactStore.ts "expanded: false" · fe:clavia/artifact/artifactStore.ts "expanded: full" |
| canvas.f.width | width once dragged | `width` | number | no | no | n/a: not an id | the canvas's width in pixels once somebody has dragged the separator, with empty meaning the layout's own 70% of the space the canvas and the conversation share beside the rail (Atlas LB-525: the PM asked for a wider canvas and a narrower chat), which is also its widest; a dragged width is held between 50% and 70% of that space, also when the window is resized, so the conversation keeps 50% to 30% (canvas.set-width.r.neither-side-may-be-squeezed-away, dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50). It is kept outside the open object and is never put back, so it outlives the canvas it was set on and applies to the next one (canvas.r.the-width-and-the-hidden-clause-list-outlive-it) | fe:clavia/artifact/artifactStore.ts "The panel's width in px once dragged" · fe:clavia/clavia.css "--artifact-max: calc((100% - 7px) * 0.7);" · fe:clavia/clavia.css "--artifact-w: var(--artifact-max);" |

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
| canvas.s.closed | Closed | no canvas at all: the conversation has the whole of the main area, and the resize separator is there but takes no pointer | `open` is empty | canvas.close | canvas.open-playbook, canvas.open-request, canvas.open-template, legal-review-chat.open-a-table | no | fe:clavia/artifact/artifactStore.ts "open: null" · fe:clavia/Shell.tsx "data-artifact={artifact ? 'open' : 'closed'}" |
| canvas.s.beside | Beside the conversation | the main area is split in two: the conversation on the left, the canvas on the right at its own width | `open` is set and `expanded` is false | canvas.open-request, canvas.open-playbook, canvas.open-template, legal-review-chat.open-a-table, canvas.set-expanded | canvas.set-expanded, canvas.close | no | fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 7px var(--artifact-w)" · fe:clavia/Shell.tsx "data-artifact={artifact ? 'open' : 'closed'}" |
| canvas.s.full-screen | Full screen over the conversation | the canvas takes the whole main area and the conversation's column is given no width at all, so the conversation is not on screen; beside a review table, Full screen folds the chat into its narrow rail instead (legal-review-table.r.full-screen-folds-chat-narrow-rail) | `open` is set and `expanded` is true | canvas.set-expanded, canvas.open-playbook | canvas.set-expanded, canvas.close | no | fe:clavia/clavia.css "grid-template-columns: 0 0 minmax(0, 1fr)" · fe:clavia/Shell.tsx "data-expanded={String(!!artifact && expanded)}" |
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
| canvas.l.template | legal-template | `open.artifact.props.entityId`, while `open.artifact.type` is `Template` (ours: not built) | one | nothing | id only | keep legal-template.r.a-deleted-templates-link-says-so | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | n/a: templates are never merged; no template action folds two into one | n/a: a canvas is never copied; there is only ever one, and opening another replaces it | pm:request-2026-11-26-templates.md "the canvas beside a conversation holds a playbook, a request **or a template**" |
| canvas.l.review-table | legal-review-table | `open.artifact.props.entityId`, while `open.artifact.type` is `ReviewTable`; it is the chat's open table, legal-review-chat.f.open-table (ours: not built) | one | nothing | id only | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place | n/a: review tables are never merged; no review-table action folds two into one | n/a: a canvas is never copied; a duplicated table opens beside a new chat (legal-review-table.duplicate.r.what-is-copied-and-what-is-not) | pm:request-2026-11-30-review-tables.md "The table opens **beside the chat**; the navigation stays as it is." · pm:request-2026-11-30-review-tables.md "picking one shows it in place of the current one." |

The review-table link and legal-review-chat.l.open-table name the same handle from two sides: the canvas
holds it, and the chat's open table is what it holds. A deleted or archived table keeps its place in
the canvas, which then reads the table's own line; what that line says is part-10's.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Close the canvas](../../answers/canvas-close.md), [Copy the clean draft or the issues summary, or show the clean copy, from the editor's More menu](../../answers/canvas-copy-or-show-a-clean-copy.md), [Export a document from the editor, as Word with or without its tracked changes, or as PDF](../../answers/canvas-export-a-document.md), [Lay out the chat and the panel: the chat narrows, the panel expands to the full width or closes](../../answers/canvas-lay-out-the-chat-and-the-panel.md), [Press an output card under a reply to open its output beside the chat](../../answers/canvas-open-an-output-from-its-card.md), [Open a playbook in the canvas](../../answers/canvas-open-playbook.md), [Open a request draft in the canvas](../../answers/canvas-open-request.md), [Open a template beside the conversation](../../answers/canvas-open-template.md), [Press a citation chip, or View playbook clause, to see the words a claim rests on](../../answers/canvas-open-the-clause-a-chip-cites.md), [Put the canvas full screen, or beside the conversation again](../../answers/canvas-set-expanded.md), [Read an older version in the canvas](../../answers/canvas-set-version.md), [Resize the canvas](../../answers/canvas-set-width.md), [Accept, reject or undo one change on its card, or take its fallback](../../answers/canvas-settle-a-change.md), [Accept every change, reject every change, or reset the review, from the editor's More menu](../../answers/canvas-settle-every-change.md), [Turn Show changes or Track changes on or off in the editor](../../answers/canvas-switch-show-or-track-changes.md), [Tag a document to an Intake request from the editor](../../answers/canvas-tag-a-document-to-a-request.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | canvas.l.playbook | keep | The server shows a playbook only to those who may see it, and an Admin sees every one | obj-lb-playbook.r.who-may-see-a-playbook | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | canvas.l.playbook | keep | The frame keeps a handle, not a record | canvas.r.the-frame-never-checks-what-it-points-at | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| legal-review-table.archive (Archive a review table) | canvas.l.review-table | keep | Their link and their place in the chat say it is archived | legal-review-table.archive.r.leaves-everyone-else-list-link-place | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | canvas.l.review-table | keep | After a delete: the message, every list, its chats and its link | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | [open](../../answers/legal-review-table-delete.md) |
| legal-template.archive (Archive a template, with Undo) | canvas.l.template | keep | An archived template is read only and offered nowhere | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | canvas.l.template | keep | A deleted template's link says so | legal-template.r.a-deleted-templates-link-says-so | [open](../../answers/legal-template-delete.md) |
| legal-review-chat.open-a-table (Open a review table beside its chat, from the list, a link, History or its card) | canvas.l.review-table | keep | the canvas shows the new table in the place of the old one; neither table is changed | legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made | [open](../../answers/legal-review-chat-open-a-table.md) |
| legal-review-table.archive (Archive a review table) | canvas.l.review-table | keep | a canvas that holds the table beside a chat keeps it; for everyone but the owner and Legal Admins its place reads "This review table is archived." | legal-review-table.archive.r.leaves-everyone-else-list-link-place | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | canvas.l.review-table | keep | a canvas that holds the table beside a chat keeps its place, now reading "This review table was deleted." | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | [open](../../answers/legal-review-table-delete.md) |
| legal-template.archive (Archive a template, with Undo) | canvas.l.template | keep | a template open beside a chat stays open there, Archived and read only | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | canvas.l.template | keep | a template open beside a chat reads "This template has been deleted." | legal-template.r.a-deleted-templates-link-says-so | [open](../../answers/legal-template-delete.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | canvas.l.playbook | keep | a canvas open on it keeps its key; the owner, its editors and an Admin still see it, and anyone else gets the no-access page on the next read | obj-lb-playbook.r.who-may-see-a-playbook | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | canvas.l.playbook | keep | a canvas open on the playbook keeps its key; the panel reads it again and says "This playbook no longer exists." | canvas.r.the-frame-never-checks-what-it-points-at | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Playbook kind on Canvas kinds (`kind.canvas.playbook`) | canvas.open-playbook | [open](../../answers/canvas-open-playbook.md) |
| the a playbook, opened beside the conversation kind on What a card under a reply leads to (`kind.chat-artifact.playbook`) | canvas.open-playbook | [open](../../answers/canvas-open-playbook.md) |
| the Request kind on Canvas kinds (`kind.canvas.request`) | canvas.open-request | [open](../../answers/canvas-open-request.md) |
| the a request being put together, opened beside the conversation kind on What a card under a reply leads to (`kind.chat-artifact.request`) | canvas.open-request | [open](../../answers/canvas-open-request.md) |
| the Template kind on Canvas kinds (`kind.canvas.template`) | canvas.open-template | [open](../../answers/canvas-open-template.md) |
| the a template, opened beside the conversation kind on What a card under a reply leads to (`kind.chat-artifact.template`) | canvas.open-template | [open](../../answers/canvas-open-template.md) |
| Clavia (agent) (`actor.clavia`) | canvas.open-template | [open](../../answers/canvas-open-template.md) |
| the action Open the conversation a template is changed in (`chat-thread.template-thread`) | canvas.open-template | [open](../../answers/canvas-open-template.md) |
| the action Start describing a template, and get one Draft back (`legal-template.start-describing`) | canvas.open-template | [open](../../answers/canvas-open-template.md) |
| the action Build the uploaded templates, and reply (`legal-template.upload-build-and-reply`) | canvas.open-template | [open](../../answers/canvas-open-template.md) |
| the action Build the extracted templates, and reply (`legal-template.extract-build-and-reply`) | canvas.open-template | [open](../../answers/canvas-open-template.md) |
| the action Send a message in a conversation, and get the turn it runs (`chat-thread.ask`) | canvas.set-version | [open](../../answers/canvas-set-version.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| canvas.c.kind-opens-beside | the thing on a card is one the canvas takes | the card's kind is `playbook` and its address matches `/playbooks/<id>`, or its kind is `request` and its address matches `/chat/rq-ses-<id>`, or its kind is `template` and its address is a template page's own address (legal-template.r.the-template-page-has-its-own-address; ours: the template half is not built, and today a template card fails the test), or its kind is `review-table` and it names a table of this chat (legal-review-chat.f.tables; ours: not built). Both halves must hold: a kind the canvas takes whose address does not match the shape fails the test as surely as a kind it does not take, and the card then navigates away instead | fe:clavia/artifact/getArtifactState.ts "case 'playbook': {" · fe:clavia/artifact/getArtifactState.ts "case 'request': {" · fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)" · pm:request-2026-11-26-templates.md "and its card in a chat reply opens it beside that chat." · pm:request-2026-11-30-review-tables.md "clicking it opens the table beside the chat." |
| canvas.c.on-its-own-page | the canvas is on the page it was opened for | the address the router is on is the same text as `open.route`. It is a comparison of two strings and nothing more: the test knows nothing of threads, playbooks or drafts, so a canvas opened for one conversation does not survive a move to another even when the same thing would be shown | fe:clavia/artifact/ArtifactPanel.tsx "pathname !== o.route" |

## 9. Always-true rules





#### canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone · Nothing changes a document unless a person presses something or asks in words, and anything that changed can be undone
**The system shall** change nothing in a document except where a person has accepted a change, applied a proposal, or asked for it in the conversation in so many words, and **shall** leave every change it did make undoable, so no wording ever arrives in a document without somebody having chosen it.

```rule
id: canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-words-that-already-have-a-change-take-no-other]
examples: [canvas.x.a-claim-is-followed-to-its-clause]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "2. Control: nothing changes the document without an Accept, Apply or explicit chat instruction; every change is undoable."
```

#### canvas.r.a-derived-thing-says-when-it-was-built · Anything built out of a review says when it was built
**The system shall** show, on every table, deck, memo and email built out of a review, when it was built, so a reader can tell how old what they are holding is.

```rule
id: canvas.r.a-derived-thing-says-when-it-was-built
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-stale-deck-still-says-when-it-was-built]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "3. One source of truth: derived artifacts read from the current review state, and say when they were built."
```

**This is the only thing standing between a snapshot and a silent lie.** She chose on 2026-11-18
that a built pack stays as it was and says nothing when the redline moves under it
(chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves) — and her own
cross-cutting requirement says every derived thing carries the moment it was made. So the product
never claims to be current, and a reader who notices the date can ask. It is a weaker signal than a
banner and it is the one she chose; the book keeps both rules side by side rather than letting the
second quietly drop.

#### canvas.r.what-the-panel-shows-is-what-leaves · What the panel shows is what leaves it, with each author's marks kept apart
**The system shall** export exactly what the panel is showing, with the person's own tracked edits carried as their revisions and kept apart from Clavia's, so nothing appears in the file that was not on the screen and nothing on the screen is lost on the way out.

```rule
id: canvas.r.what-the-panel-shows-is-what-leaves
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-each-kind-of-document-is-named-for-what-it-is, q.canvas-the-export-dialog-keys-and-states, q.canvas-asking-in-the-chat-to-export]
examples: [canvas.x.a-stale-deck-still-says-when-it-was-built]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "5. Export parity: what the panel shows is what exports, including the user's tracked edits as a separate author."
```

**The sixth of her cross-cutting requirements is already written**, as
canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen in the wave that carried the surfaces, so it
is not repeated here.

```example
id: canvas.x.a-claim-is-followed-to-its-clause
rules: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone]
case: outside
states: []
given:
  - a deal review pack built from a redline, with its memo, table, deck and email
when: a lawyer reads a sentence on the deck saying the confidentiality term is off-position, and then reads the same point in the email
then:
  - both name the clause the claim rests on, and both open it in the panel
  - nothing in the document itself has changed from either of them being read
  - a change she accepts in the redline can be undone afterwards, and a change she never accepted was never made
  - read back: the clause the deck and the email both name is the same clause, and the document still reads as she left it
proof: none
```

```example
id: canvas.x.a-stale-deck-still-says-when-it-was-built
rules: [canvas.r.a-derived-thing-says-when-it-was-built, canvas.r.what-the-panel-shows-is-what-leaves]
case: outside
states: []
given:
  - a deck built from a review on a Monday, and a redline that moved on the Tuesday
when: the lawyer opens the deck on the Wednesday and downloads it
then:
  - the deck still says what it said on Monday, and carries the moment it was built
  - nothing warns that the redline has moved, because a built pack stays as it was
  - what downloads is what the panel shows, the build date included, so the file says its own age
  - read back: a reader of the file can tell it is Monday's, and cannot tell from it what Tuesday changed
proof: none
```




#### canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took · A template built from precedents used to start from the newest one (replaced)
**When** a template is built from precedents, **the system shall** start from the most recent of them, **shall** replace every value that belongs to that deal with a placeholder, and **shall** bring over the wording the other precedents settled on as tracked changes, each one naming the precedent it came from. (This is the replaced rule; see below.)

```rule
id: canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.three-precedents-become-a-template]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-6.1 Start from the most recent precedent; replace deal-specific values with placeholders; adopt wording the other precedents agreed on, each as a tracked change citing its source."
```

**Replaced on 2026-11-27, at the Templates plan check.** Asked whether this rule or the Templates
request wins, Hitansh Chandra answered for the PM team that the request wins
(pm:request-2026-11-26-templates.md "part-1's canvas rule that a template from precedents follows the newest one"):
the chat job "template from precedents" runs Extract, and a skipped wording question keeps what most
of the precedents agreed, with a tie going to the most recently signed. That rule has one home,
legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest, and the job's row,
kind.chat-job.template-from-precedents, now calls legal-template.start-extracting. Blanking the deal's own
values and saying where each section came from are the Templates rules too
(conv.template-drafting), so nothing of this rule is kept here.

#### canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording · A template built from a redline keeps the wording that was just reviewed and blanks only the party detail
**When** a template is built from a redline in the conversation, **the system shall** keep the wording as the review left it and **shall** turn every detail belonging to the parties into a placeholder, so the work of reviewing is what the template inherits.

```rule
id: canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-becomes-a-template]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-6.2 From a redline in the conversation, keep the reviewed wording and turn every party detail into a placeholder."
```

**She found this one thin in the prototype.** Turning the sample NDA's redline into a template
produced a single tracked change, the title, and a reply naming one placeholder, where the same job
from three precedents produced nine. Whether the job is right and the run was poor, or the job
needs more than a redline to work from, is her second prototype issue and a finding of a later
wave; the rule here says what it is for.


```example
id: canvas.x.three-precedents-become-a-template
rules: [canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took]
case: outside
states: []
given:
  - three signed NDAs with the same counterparties' details in them, of which one is the most recent
  - two of the three settled on the same confidentiality term, which differs from the newest one's
when: a template is built from all three
then:
  - the newest is what the template starts from, with its parties, dates and amounts replaced by placeholders
  - the term the other two settled on comes over as a tracked change, naming which precedent it came from
  - read back: the template holds no party's name anywhere, and each adopted wording can be traced to the agreement it was taken from
proof: none
```

```example
id: canvas.x.a-redline-becomes-a-template
rules: [canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording]
case: outside
states: []
given:
  - a redline in the conversation, with its changes read and most of them accepted
when: the lawyer asks for it to be turned into a template
then:
  - the wording the review left stands, accepted changes and all
  - every detail belonging to the two parties becomes a placeholder
  - read back: the template reads as the reviewed document with the names taken out, and nothing of the review's work is lost
proof: none
```


#### canvas.r.a-template-opens-as-a-draft-with-its-fields-shown · A template opens as a draft with its blanks marked and listed
**When** a template is opened to be drafted, **the system shall** show it in the editor as a draft with every bracketed field marked in the page, and **shall** list the fields still to fill, so the person can see what is missing without reading the whole document for brackets.

```rule
id: canvas.r.a-template-opens-as-a-draft-with-its-fields-shown
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-template-is-drafted-from-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-3.1 Open the template as a draft with bracketed fields highlighted, and list the fields still to fill."
```

#### canvas.r.a-deal-described-in-the-chat-fills-the-fields-as-tracked-changes · A deal described in one sentence fills the fields, as tracked changes saying where they came from
**When** a person describes the deal in the chat, **the system shall** read the field values out of that sentence and put them into the draft as tracked changes marked as filled from the chat, so every value a person did not type into the document itself can be seen, checked and taken back out.

```rule
id: canvas.r.a-deal-described-in-the-chat-fills-the-fields-as-tracked-changes
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-template-is-drafted-from-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "into field values and insert them as tracked changes labelled"
```

#### canvas.r.a-precedent-fills-the-fields-and-offers-what-was-negotiated · A precedent fills the fields and offers what was negotiated last time, flagged where it is off playbook
**When** a precedent is attached to a draft, **the system shall** fill the template's fields from it, **shall** offer every term that was negotiated away from the template as a tracked change for the person to accept or reject rather than taking it silently, and **shall** say which of those terms are off the playbook's position.

```rule
id: canvas.r.a-precedent-fills-the-fields-and-offers-what-was-negotiated
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-precedent-is-used-and-its-date-refused]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-3.3 With a precedent attached, fill fields from it, carry over negotiated terms that differ from the template as tracked changes for the user to decide, and flag where those terms are off playbook."
```

#### canvas.r.a-precedents-effective-date-is-never-copied · A precedent's effective date is never copied; it is asked for
**The system shall not** take the effective date from a precedent, however much else it takes from it, and **shall** ask the person for the date instead, because the one field that is certainly wrong in an old agreement is the day it started.

```rule
id: canvas.r.a-precedents-effective-date-is-never-copied
ears: ubiquitous
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-precedent-is-used-and-its-date-refused]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-3.4 Do not copy a precedent's effective date; ask for it."
```

**The only requirement in the job that tells Clavia to refuse.** Everywhere else a precedent is
copied from and the person decides afterwards; here the copying does not happen at all, because a
date carried over from a signed agreement looks exactly like a date that was meant, and nobody
reviewing the draft would catch it.

#### canvas.r.a-draft-is-renamed-after-the-counterparty · A draft takes the counterparty's name as soon as it is known
**When** the counterparty becomes known, **the system shall** rename the draft after it, so a drafting document does not stay named after the template it came from once it is about somebody.

```rule
id: canvas.r.a-draft-is-renamed-after-the-counterparty
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-template-is-drafted-from-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-3.5 Rename the document after the counterparty once known"
```

#### canvas.r.turning-a-draft-one-way-is-a-set-of-tracked-changes · Making a mutual agreement one-way is a set of tracked changes, not a different document
**When** a person asks for a draft to be made one-way, **the system shall** do it as a set of tracked changes across the title, the preamble and every clause it touches, so the change can be read, argued with and taken back like any other, rather than arriving as a new document.

```rule
id: canvas.r.turning-a-draft-one-way-is-a-set-of-tracked-changes
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-mutual-draft-is-made-one-way]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "as a set of tracked changes across title, preamble and affected clauses."
```

```example
id: canvas.x.a-template-is-drafted-from-the-chat
rules: [canvas.r.a-template-opens-as-a-draft-with-its-fields-shown, canvas.r.a-deal-described-in-the-chat-fills-the-fields-as-tracked-changes, canvas.r.a-draft-is-renamed-after-the-counterparty]
case: outside
states: []
given:
  - a lawyer opens the mutual NDA template to draft it, and it has four bracketed fields
when: she describes the deal in one sentence in the chat, naming the other side, its state of incorporation, the date it starts and what it is for
then:
  - the template opens as a draft with the four fields marked in the page, and the reply lists them as still to fill
  - the values from her sentence go in as tracked changes, marked as filled from the chat, so she can see what was read out of her words
  - the draft is renamed after the counterparty as soon as it is known
  - read back: the change list holds one entry per field filled, each one acceptable and rejectable, and the title carries the counterparty's name
proof: none
```

```example
id: canvas.x.a-precedent-is-used-and-its-date-refused
rules: [canvas.r.a-precedent-fills-the-fields-and-offers-what-was-negotiated, canvas.r.a-precedents-effective-date-is-never-copied]
case: bad-input
states: []
given:
  - the same template, with a signed NDA from the same counterparty attached as a precedent
  - that signed NDA had its confidentiality term negotiated out to five years, where the playbook says three
when: the draft is built from the precedent
then:
  - the fields are filled from the precedent, except the effective date
  - the effective date is not copied: the reply asks for it
  - the five-year term comes over as a tracked change for her to accept or reject, not as settled text, and is marked as off the playbook's position
  - read back: the draft's date field is still empty until she gives one, and the five-year term sits in the change list beside the fields
proof: none
```

```example
id: canvas.x.a-mutual-draft-is-made-one-way
rules: [canvas.r.turning-a-draft-one-way-is-a-set-of-tracked-changes]
case: outside
states: []
given:
  - a mutual NDA drafted from the template, with its fields filled
when: the lawyer types that it should be one-way
then:
  - the title, the preamble and every clause that names both sides change, each as a tracked change in the one change list
  - no second document is made: it is the same draft with changes proposed on it
  - read back: rejecting them all puts the draft back to mutual, and accepting them all leaves a one-way agreement with the same filled fields
proof: none
```


```example
id: canvas.x.a-redline-is-read-and-worked-through
rules: [chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card, chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did, canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole]
case: outside
states: []
given:
  - a lawyer has sent northwind-nda.docx with the NDA playbook, and the redline has come back
when: they open the editor, read the changes, accept one, then open the list of playbook positions
then:
  - the editor is titled "northwind-nda (Clavia redline).docx", with a note under it naming the source file and the playbook version it was reviewed against
  - each change is struck through and underlined in the page, with a card beside it carrying the edit, the playbook position behind it and its fallback, a Reject and an Accept
  - the accepted one collapses to a line naming its clause, with Undo
  - the positions list shows every position that was checked, including the ones that already matched and the one that was not found in this document
  - the whole review can be accepted, rejected or put back as drafted from one menu
  - read back: reopening the editor shows the accepted change settled and the rest still proposed, and the positions list says the same
proof: none
```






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

**A chat with several review tables still shows one.** There is no table switcher (dec.2026-12-02.no-table-switcher): each of the chat's
tables (legal-review-chat.f.tables) opens from its card in the chat, and opening one puts it in the canvas in place of the one shown,
which is this rule for a review table; the table Clavia acts on is the one in the canvas
(legal-review-chat.f.open-table).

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
shows the playbook's grey opening frame with the words "Opening the playbook…" on it (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<PlaybookOpening closable>Opening the playbook…</PlaybookOpening>"`), a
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

Two addresses are the exception that proves the shape. `/playbooks/<id>` puts a playbook back in the
canvas on mount, because the handle is in the address and not in a record
(`fe:clavia/screens/PlaybooksScreen.tsx "A playbook opened from the list takes the window"`). A
playbook's chat, `/chat/pb-ses-<id>`, does the same beside the chat
(`fe:clavia/chat/ThreadScreen.tsx "if (pbId && pbId !== NEW_PLAYBOOK) openArtifact(playbookArtifact(pbId), { route: pathname })"`).
A canvas opened beside a New Chat conversation has no address of its own. Whether a reload of such a
conversation puts its document back is the finding F-2026-11-20-764655 in prd-work/findings/part-1-chat.md:
the proposed-edit panel seems to reopen it. q.chat-is-not-stored is where that is decided for the whole of the master chat, and this rule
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
questions: [q.chat-three-card-kinds-leave-the-chat, q.canvas-which-card-kinds-open-beside-the-conversation]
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

#### canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card · A turn can card six kinds of thing; the canvas takes four of them
**The system shall** take four kinds of thing in the canvas — a playbook, a request, a template and a review table — of the six a bot turn's artifact card may name, so a template card opens its template, and a review table card its table, beside the conversation as a playbook card does; what a contract card and a doc card do is chat-turn.r.two-card-kinds-leave-the-chat.

```rule
id: canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card
ears: ubiquitous
uses: [canvas.f.kind, canvas.open-template]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.it-takes-four-of-the-six-kinds-a-turn-can-card, canvas.x.a-review-table-card-opens-beside]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "the canvas beside a conversation holds a playbook, a request **or a template**"
  - pm:request-2026-11-26-templates.md "A template is its own **artifact type**, handled exactly as a playbook is"
  - pm:request-2026-11-30-review-tables.md "The chat shows the table card:"
  - pm:request-2026-11-30-review-tables.md "clicking it opens the table beside the chat."
```

**Four kinds now.** The review table's card is
kind.chat-artifact.review-table, and pressing it runs part-10's legal-review-chat.open-a-table. The
id was renamed for the four of six (old_ids keeps canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card).

**What changed, and what did not.** Until the Templates request of 2026-11-26 this rule said the
canvas takes two kinds, a playbook and a request, because the code's viewer switch has those two and
nothing else (`fe:clavia/artifact/types.ts "export const CanvasType = {"`); a template card navigated
to the template's own page, which closed the canvas and the conversation with it. The request moves
the template into the canvas, following this page's own recommended answer that every card kind opens
beside the conversation (q.chat-three-card-kinds-leave-the-chat). The code still has two kinds, so
this rule is the target, and canvas.conflict.five-card-kinds-two-canvas-kinds keeps the gap in view.
The contract card is untouched by the request: it still navigates away, and whether it should is
q.canvas-which-card-kinds-open-beside-the-conversation, asked on the chat-turn side as
chat-turn.r.two-card-kinds-leave-the-chat.

What the frame draws for a template is part-3's template page, the same page its own address shows
(canvas.open-template.r.the-frame-draws-the-template-page). This page says only that the frame takes
it.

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
requirements and neither of which has been removed from the code. Both are marked removed in the
book since 2026-11-20 (chg.2026-11-20.chat-rules-no-proof-can-test).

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

#### canvas.r.on-a-narrow-window-it-covers-the-conversation · Below 1000 pixels the canvas takes the whole view, and a page drawn in the conversation's place keeps it
**While** the window is 1000 pixels wide or less, **the system shall** give the canvas the whole main area and the conversation no width at all, whether or not anybody asked for full screen, so on a narrow window opening a canvas hides the conversation that is driving it; **and while** the window is that wide and the conversation's own column holds a page of the chat instead of the chat — the playbook chat gate, the no-access page, the loader that says it is opening the chat, or the page that says the chat could not be checked — **the system shall** give that page the whole main area and the docked side view no width at all, so the page a person is reading is never the thing pushed off screen, and the gate **shall** carry its own control that closes the docked side view, so the conversation can have the main area back without widening the window (dec.2026-11-30.the-narrow-gate-keeps-the-main-area).

```rule
id: canvas.r.on-a-narrow-window-it-covers-the-conversation
ears: state
uses: [canvas.f.width, canvas.f.expanded]
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-11-30.the-narrow-gate-keeps-the-main-area
questions: []
examples: [canvas.x.on-a-narrow-window-it-covers-the-conversation, canvas.x.the-narrow-gate-keeps-the-main-area]
proofs: [proof.canvas-a-narrow-window-keeps-a-page-of-the-chat-on-screen]
sources:
  - fe:clavia/clavia.css "@media (max-width: 1000px) {"
  - fe:clavia/clavia.css "grid-template-columns: 0 minmax(0, 1fr)"
  - fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 7px var(--artifact-w)"
  - fe:clavia/clavia.css "minmax(0, 1fr) 0 0"
  - fe:clavia/playbooks/gateMainArea.ts "main.dataset.gate = 'on'"
  - fe:clavia/playbooks/PlaybookChatGate.tsx "onClick={closeDock}"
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
**A page drawn in the conversation's place is the exception, and it is the point of the second half.**
The gate, the no-access page, the loader and the page that says the chat could not be checked are drawn
in the conversation's own column — there is no other room for them — so the rule above would have given
them no width at all while the side view held the main area, and the gate's own Clone ended up under the
side view with no way to press it. Each of them marks `.main` while it is showing
(`fe:clavia/playbooks/gateMainArea.ts "main.dataset.gate = 'on'"`), and the same media rule gives that
mark the conversation the whole main area and the docked side view no width
(`fe:clavia/clavia.css "grid-template-columns: minmax(0, 1fr) 0 0"`, the rule
`.main[data-artifact="open"][data-gate="on"]`). The gate also carries Close
(`fe:clavia/playbooks/PlaybookChatGate.tsx "onClick={closeDock}"`), which closes the docked side view,
so the conversation can have the main area back on the same narrow
window (dec.2026-11-30.the-narrow-gate-keeps-the-main-area, engineering's decision on Atlas LB-1418).
The mark lands with a layout effect, before the browser paints, so the gate is never drawn squeezed for
a frame and then moved.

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
id: canvas.x.it-takes-four-of-the-six-kinds-a-turn-can-card
rules: [canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card]
case: n/a: an always-true rule, not a case
states: [canvas.s.beside]
given:
  - Roger's conversation has a request canvas open beside it
  - a later reply carries a card of kind template, for the Mutual NDA template Clavia just made
when: Roger presses Open on that card
then:
  - the Mutual NDA template opens in the canvas beside the conversation, in place of the request
  - the conversation stays on screen, and the address does not change
  - read back: Roger reads the reply and the template side by side, and pressing the request's card again puts the request back beside the conversation
proof: none
```

```example
id: canvas.x.a-review-table-card-opens-beside
rules: [canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card]
case: n/a: an always-true rule, not a case
states: [canvas.s.beside]
given:
  - Grace's chat holds two review tables, NDA review and Supplier renewals, and NDA review is open beside it
  - an earlier reply carries the card Supplier renewals · Review table · 40 documents · 3 columns
when: Grace presses that card
then:
  - Supplier renewals opens in the canvas on the right, in place of NDA review, with the chat still on the left
  - the address and the navigation do not change
  - read back: the table's header names Supplier renewals as the one shown, and her next question in the chat is answered from Supplier renewals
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

```example
id: canvas.x.the-narrow-gate-keeps-the-main-area
rules: [canvas.r.on-a-narrow-window-it-covers-the-conversation]
case: n/a: an always-true rule, not a case
states: [canvas.s.beside]
given:
  - the window is 768 pixels wide
  - Ana may see playbook PB-1 but may not edit it, so its chat address shows her the page that says This chat is the owner's
  - the playbook is docked beside that chat, as opening the chat docks it
when: Ana opens /chat/pb-ses-<PB-1's key>
then:
  - the gate takes the whole main area, with its heading, its sentence and Clone on screen, and Clone can be pressed
  - the docked side view is given no width at all, so the gate is not the thing pushed off screen
  - the gate draws Close, and pressing it leaves nothing docked beside the chat: the conversation has the whole main area again
  - the address does not change, and nothing anywhere records that the side view was closed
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
| open a template | canvas.open-template | pm:request-2026-11-26-templates.md "A template is its own **artifact type**, handled exactly as a playbook is" |
| open a review table | n/a: part-10's legal-review-chat.open-a-table, which writes the chat's open table (legal-review-chat.f.open-table) and puts it in this frame through canvas.l.review-table | pm:request-2026-11-30-review-tables.md "The table opens **beside the chat**; the navigation stays as it is." |
| close | canvas.close | fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })" |
| full screen | canvas.set-expanded | fe:clavia/artifact/artifactStore.ts "setExpanded: (on) => set({ expanded: on })" |
| read a version | canvas.set-version | fe:clavia/artifact/artifactStore.ts "setVersion: (vi) => set((s) => (s.open" |
| resize | canvas.set-width | fe:clavia/artifact/artifactStore.ts "setWidth: (w) => set({ width: w })" |
| accept or reject every change, or reset the review | canvas.settle-every-change | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| copy or show a clean copy | canvas.copy-or-show-a-clean-copy | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| settle one change | canvas.settle-a-change | pm:request-2026-11-18-chat-prd.md "R-1.4 Each change is a tracked change (red strike, green underline)." |
| export a document | canvas.export-a-document | pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request" |
| tag a document to a request | canvas.tag-a-document-to-a-request | pm:request-2026-11-18-chat-prd.md "searchable list with suggested matches first" |
| switch Show changes or Track changes | canvas.switch-show-or-track-changes | pm:request-2026-11-18-chat-prd.md "With Show changes on, a card per change shows the edit" |
| open the clause a chip cites | canvas.open-the-clause-a-chip-cites | pm:request-2026-11-18-chat-prd.md "clicking the chip opens that spot in the panel." |
| open an output from its card | canvas.open-an-output-from-its-card | pm:request-2026-11-18-chat-prd.md "One output card per artifact (icon, title, type and formats, Open/Close toggle)." |
| lay out the chat and the panel | canvas.lay-out-the-chat-and-the-panel | pm:request-2026-11-18-chat-prd.md "The panel can expand to full width (chat hidden) or close." |
| mark a changed clause | n/a: part-2-playbooks', which writes no action for it because it saves nothing. The value is a playbook clause id, written by the chat and read by the playbook view, so what it means belongs with the clause list | fe:clavia/artifact/artifactStore.ts "setFlash: (id) => set({ flash: id })" |
| hide the clause list | n/a: part-2-playbooks', where it is the view-only control screen.playbook-view.index-toggle. It hides one playbook's clause list on every playbook, which is a fact about the clause list and not about the frame | fe:clavia/artifact/artifactStore.ts "setIdxHidden: (on) => set({ idxHidden: on })" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| canvas.history.none | canvas.open-playbook, canvas.open-request, canvas.open-template, canvas.close, canvas.set-expanded, canvas.set-version, canvas.set-width, canvas.open-the-clause-a-chip-cites, canvas.open-an-output-from-its-card, canvas.lay-out-the-chat-and-the-panel, canvas.settle-a-change, canvas.settle-every-change, canvas.copy-or-show-a-clean-copy, canvas.export-a-document, canvas.tag-a-document-to-a-request, canvas.switch-show-or-track-changes | none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | fe:clavia/artifact/artifactStore.ts "create<ArtifactStore>((set) => ({" · fe:clavia/artifact/artifactStore.ts "close: () => set({ open: null, expanded: false })" |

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
| canvas.conflict.five-card-kinds-two-canvas-kinds | the target since the Templates request of 2026-11-26: the canvas takes four kinds of thing, a playbook, a request draft, a template and, since the Review tables request of 2026-11-30, a review table (canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card), and a template card opens beside the conversation | the code's viewer switches on two kinds only, a playbook and a request draft; a bot turn's artifact card declares five kinds — playbook, template, contract, doc and request; the review table, the target's sixth, has no card in the code — and the handler that opens cards sends the other three to the router instead, which then closes the canvas. So today a template card still leaves the conversation, and a contract card leaves it under the target too, which is the one thing the PM's sentence rules out. `doc` is declared and produced nowhere | q.canvas-which-card-kinds-open-beside-the-conversation | fe:clavia/artifact/types.ts "export const CanvasType = {" · fe:clavia/chat/types.ts "kind: 'playbook' \| 'template' \| 'contract' \| 'doc' \| 'request'" · fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)" · pm:request-2026-10-29-chat.md "the canvas evrything remains according to the flow" · pm:request-2026-11-26-templates.md "the canvas beside a conversation holds a playbook, a request **or a template**" |
| canvas.conflict.playbook-panel-and-chat-read-two-stores | the playbook in the canvas is read and written live: clause edits go to the stored clause table and publish, archive and restore call real runs | the turn in the conversation beside it writes the prototype's seeded playbook store, and then puts the canvas back to the latest version as if it had changed what the panel reads. One screen, two databases, and the half that claims a new version is not the half that could have made one. **Settled on 2026-10-29**: the PM answered that the two must work on one set of records (canvas.r.the-chat-and-the-panel-must-work-on-the-same-records) and left which store to the data layer, so the two sources disagreed in the code while agreeing about what ought to be. **Closed on 2026-10-30 by LB-169**: the turn now writes through the live playbook editor itself (canvas.r.the-chat-and-the-panel-must-work-on-the-same-records is `today`), and this row is kept as the record of the gap and of its closing | q.canvas-playbook-panel-and-the-chat-read-two-stores | fe:clavia/playbooks/usePlaybookEditor.ts "with every edit written back through" · fe:clavia/chat/chatStore.ts "editor.change(spec.change)" · fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setVersion(null)" |
| canvas.conflict.escape-closes-only-one-of-the-two-kinds | the code's own comment says Escape leaves full screen and then closes, as a property of the canvas | the handler that does it is inside the playbook viewer, so it is mounted only while a playbook is open. A request canvas has no Escape handler at all, and the only other Escape in the playbook viewer cancels a rename. So the same key does two different things depending on which kind is open, and nothing on screen says which. **Settled on 2026-10-29**, and not the way this book recommended: the key is to answer nothing at all rather than to answer the same thing on both (canvas.r.escape-answers-nothing). This row is kept as the record of what the answer removes | q.canvas-escape-is-playbook-only | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Escape leaves full screen, then closes" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "document.addEventListener('keydown', key)" · fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "export default function RequestDraftArtifact({ draftId }" |
| canvas.conflict.a-claim-can-lose-its-chip | the target rule canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says every claim names the clause it rests on, and the name opens it | what the chat does today, chat-turn.r.a-citation-is-counted-off-the-list, draws nothing at all — not the brackets, not a gap, not a warning — when a bracketed number has no citation behind it, so a claim silently loses its chip and reads as if it stood on nothing | q.canvas-citation-a-claim-with-no-clause, answered on 2026-12-04: the claim is made with no chip, as the chat does today and as the shared Chat prototype does, so the PRD's every-claim-cites-a-clause line is not met for a claim Clavia cannot tie to a clause and this conflict stands as decided against the PRD rather than closed by it | pm:request-2026-11-18-chat-prd.md "1. Traceability: every claim in chat, memo, table, deck or email cites a clause" · fe:clavia/chat/Markdown.tsx "if (c)" |
| canvas.conflict.a-clean-copy-holds-wording-nobody-accepted | canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone: no wording arrives in a document without somebody having chosen it | the shared Chat prototype's clean Word or PDF export puts every change still open in as Clavia proposed it | q.canvas-a-clean-export-takes-open-changes-as-proposed | pm:request-2026-11-18-chat-prd.md "nothing changes the document without an Accept, Apply or explicit chat instruction" |
| canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake | canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request, from R-1.8: a redline can leave by being tagged to an Intake request | the PRD's non-goals for v1 leave out "writing to Intake directly", and say its prototype keeps tags on the page only; its ninth prototype issue says v1 needs a real tag or a clear label. The shared Chat prototype keeps the tag on the page and says so in the tag pane | q.canvas-a-redline-tag-writes-to-intake, answered on 2026-12-04: the tag is written to the Intake request, so the request shows the redline and the tag pane says so, against the PRD's own v1 non-goal and on the ground of its line that v1 needs real send, post and tag or clear labels, carried by dec.2026-12-04.a-redline-tag-really-reaches-the-intake-request | pm:request-2026-11-18-chat-prd.md "Export: Word (tracked or clean), PDF, or Tag to an Intake request" · pm:request-2026-11-18-chat-prd.md "and keeps tags on the page only" · pm:request-2026-11-18-chat-prd.md "v1 needs real send, post and tag, or clear labels" |
| canvas.conflict.a-reshaped-output-cannot-be-undone | canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone: every change can be undone | the shared Chat prototype (not in this repo, so not quoted) has no Undo for a memo reshaped in the chat or for table columns added or taken away, only a reshape back in words, and a memo reshape drops the person's tracked edits for good | q.canvas-a-reshaped-output-can-be-undone | pm:request-2026-11-18-chat-prd.md "every change is undoable" |
| canvas.conflict.the-calendar-feed-ignores-the-filter | canvas.r.what-the-panel-shows-is-what-leaves: what the panel shows is what exports | the shared Chat prototype's .ics feed holds every date of every contract read, except notice windows already missed, whatever filter the calendar shows, while its Excel and CSV follow the filter | q.canvas-the-calendar-feed-follows-the-filter | pm:request-2026-11-18-chat-prd.md "Export parity: what the panel shows is what exports" |
| canvas.conflict.the-email-says-nothing-of-when-it-was-built | canvas.r.a-derived-thing-says-when-it-was-built: every table, deck, memo and email built from a review says when it was built | the shared Chat prototype's pack email carries no build time, while its table, deck and memo do | q.canvas-a-job-email-says-when-it-was-built | pm:request-2026-11-18-chat-prd.md "derived artifacts read from the current review state, and say when they were built" |

## 14. Open questions
```question
id: q.canvas-a-chat-store-card-leaves-the-chat
blocks: [chat-turn.r.two-card-kinds-leave-the-chat]
ask: This rule is about the card under a reply of the chat store: a card for a contract navigates to that thing's page and closes the canvas (a template card opens beside the conversation since the Templates request of 2026-11-26, canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card). Only a chat-store conversation draws that card (fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)"), and no screen makes one this phase. The agent's chats draw their own cards. So no proof row can test this rule. Should it stay as a rule to build and test?
options: [no: mark it removed, keep it as the record of what the code does, and no proof row tests it | yes: keep it, and name the screen that draws a chat-store card for a template or a contract, so a proof row can run | keep it unknown until such a screen comes back]
recommended: no: mark it removed, keep it as the record of what the code does, and no proof row tests it
default_if_no_answer: no: mark it removed, keep it as the record of what the code does, and no proof row tests it
door: two-way
level: edge
who: [product]
status: open
answer: none
```


```question
id: q.canvas-citation-a-click-opens-the-playbook-clause
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.open-the-clause-a-chip-cites.r.view-playbook-clause-shows-the-position-and-its-fallback]
ask: A press on a redline chip brings that change's card into view. The card holds View playbook clause, which opens in the card the playbook position with its standard wording and, when there is one, the fallback with a Use fallback or Use preferred switch, above Accept and Reject. Should a chip press open View playbook clause already, or show only the card? The shared Chat prototype shows the card with it closed, and the person presses View playbook clause.
options: [show only the change card, with View playbook clause closed until the person presses it, as the shared Chat prototype does (recommended); open the card with View playbook clause already open]
recommended: show only the change card, with View playbook clause closed until the person presses it, as the shared Chat prototype does
default_if_no_answer: show only the change card, with View playbook clause closed until the person presses it, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-citation-what-a-chip-points-to
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
ask: The PRD says a reply carries "clause citations as small chips (§3, Preamble) that jump to that spot in the panel". Is a clause the only thing a chip may point to, or may it also point to a playbook position, a precedent, a Repository document, an Intake request, a Slack or Gmail message (the actionables inbox, R-10), or a web result (Web search and Deep research, which the + menu lists as stubs)? The shared Chat prototype points chips at more than clauses: a tracked change, a section, a calendar event (the chip is the contract's short name) and an inbox item (the chip reads "Slack · Grace").
options: [a chip may point at a clause, a tracked change, a section, a calendar event or an inbox item, as the shared Chat prototype does (recommended); a clause of a document and a playbook position, and nothing else for v1; anything the job read, web results included, each chip saying what kind of source it is]
recommended: a chip may point at a clause, a tracked change, a section, a calendar event or an inbox item, as the shared Chat prototype does
default_if_no_answer: a chip may point at a clause, a tracked change, a section, a calendar event or an inbox item, as the shared Chat prototype does
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option, the widest, Apoorva Ankit on 2026-12-04 - pm:answers.md "all the sources should be cited, and each chip says which kind it is: document text as text, a playbook provision as a provision, and an email, Slack or Outlook message as that message". Carried by dec.2026-12-04.a-chip-may-point-at-any-source-the-job-read
```

```question
id: q.canvas-citation-what-a-chip-shows
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
ask: The PRD names chips like "§3" and "Preamble". What does a chip say for a clause with no number, and does it show anything before it is pressed? The shared Chat prototype labels a chip "§<number>", "Title", the clause heading when there is no number, or "Preamble", and hovering shows only a browser tooltip with the change's action, such as the playbook action for that change.
options: ["§" and the clause number, or "Title", or the clause heading when there is no number, or "Preamble"; hovering shows a browser tooltip with the change's action, and there is no other preview, as the shared Chat prototype does (recommended); the clause number or heading, and a preview of the quoted words on hover or focus; the first words of the clause itself, with no number]
recommended: "§" and the clause number, or "Title", or the clause heading when there is no number, or "Preamble"; hovering shows a browser tooltip with the change's action, and there is no other preview, as the shared Chat prototype does
default_if_no_answer: "§" and the clause number, or "Title", or the clause heading when there is no number, or "Preamble"; hovering shows a browser tooltip with the change's action, and there is no other preview, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-citation-what-a-click-does
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
ask: The PRD says "clicking the chip opens that spot in the panel". What does a press do in each place a chip sits: in the chat, inside a memo, a table or a deck already open in the panel, and in an email, which leaves the app? The shared Chat prototype answers this place by place, as the first option says; it says nothing about an email.
options: [as the shared Chat prototype does: a redline chip, in the chat or in a memo, issues table or summary, opens that document in the editor, scrolls to the tracked change, marks it active and brings its change card into view; a summary chip opens the source contract and flashes that section; a comparison chip opens the other side's change on our version; a calendar chip selects that contract's event, whose detail has Open contract; an inbox chip selects that item; in an email a chip is not a link (recommended); in every place it opens the cited document in the panel at that clause and marks it, whatever kind of thing the chip points at; in every place it opens the cited document in a new tab at that clause; the chip quotes its source in a popover, wherever the chip sits and whatever it points at, and opens nothing]
recommended: as the shared Chat prototype does: a redline chip, in the chat or in a memo, issues table or summary, opens that document in the editor, scrolls to the tracked change, marks it active and brings its change card into view; a summary chip opens the source contract and flashes that section; a comparison chip opens the other side's change on our version; a calendar chip selects that contract's event, whose detail has Open contract; an inbox chip selects that item; in an email a chip is not a link
default_if_no_answer: as the shared Chat prototype does: a redline chip, in the chat or in a memo, issues table or summary, opens that document in the editor, scrolls to the tracked change, marks it active and brings its change card into view; a summary chip opens the source contract and flashes that section; a comparison chip opens the other side's change on our version; a calendar chip selects that contract's event, whose detail has Open contract; an inbox chip selects that item; in an email a chip is not a link
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: a fourth option, which she gave herself and which was added to this question, Apoorva Ankit on 2026-12-04 - pm:answers.md "the chip quotes the source in a popover and it does not open anything, wherever the chip sits and whatever it points at". Carried by dec.2026-12-04.a-chip-quotes-its-source-in-a-popover-and-opens-nothing
```

```question
id: q.canvas-citation-chips-on-export
blocks: [canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves]
ask: When a memo, table, deck or email that carries chips leaves the app — Word, PDF, .pptx, or the email — what does each chip become? The PRD says "what the panel shows is what exports". Whatever is kept leaves the building. The shared Chat prototype does not cover this, so no option is its way.
options: [a footnote that names the clause and its document, with no link into the app (recommended); a link back to the clause in the app; taken out, so the file holds only the prose]
recommended: a footnote that names the clause and its document, with no link into the app
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "a chip is taken out, so the file holds only the prose": Apoorva Ankit, 2026-12-03, the third option, not the recommended one. Carried by dec.2026-12-03.a-chip-is-taken-out-when-the-work-leaves
```

```question
id: q.canvas-citation-several-documents
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
ask: The PRD says "one conversation can hold several documents and artifacts; each card reopens its own". A chip names a clause of one of them. Which document does a press open, and what happens when the panel is showing a different one? The shared Chat prototype switches the editor to the chip's document.
options: [the chip carries its own document, and a press switches the editor to that document at the clause, whatever is open, as the shared Chat prototype does (recommended); a press opens the clause only when its document is the one open, and otherwise says which document it is in]
recommended: the chip carries its own document, and a press switches the editor to that document at the clause, whatever is open, as the shared Chat prototype does
default_if_no_answer: the chip carries its own document, and a press switches the editor to that document at the clause, whatever is open, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-citation-a-reader-who-may-not-open-the-source
blocks: [canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access]
ask: A chat is shared with somebody who may not open a document one of its claims cites. The PM answered on 2026-11-18 that reads use "the signed-in person's own" permissions everywhere. What does the chip show that reader? The shared Chat prototype does not cover this, so no option is its way.
options: ["no access", with none of the quoted words, and a press opens nothing (recommended); the document's name only, with no words; the quoted words, because they are already in the chat]
recommended: "no access", with none of the quoted words, and a press opens nothing
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "with none of the quoted words, and a press opens nothing": Apoorva Ankit, 2026-12-03, the recommended option, narrowing her 2026-12-02 citations answer. Carried by dec.2026-12-03.a-chip-the-reader-may-not-open-shows-no-access
```

```question
id: q.canvas-citation-a-cited-clause-that-changed
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
ask: A claim cites a clause, and that clause is later edited or deleted. What does its chip open? The shared Chat prototype does not cover this, so no option is its way.
options: [it opens the clause as it is now, and says "changed since" when the words differ, or "deleted" when it is gone (recommended); it opens the words as they were when the claim was made; it opens nothing, and says the clause has changed]
recommended: it opens the clause as it is now, and says "changed since" when the words differ, or "deleted" when it is gone
default_if_no_answer: it opens the clause as it is now, and says "changed since" when the words differ, or "deleted" when it is gone
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-citation-a-claim-with-no-clause
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.conflict.a-claim-can-lose-its-chip]
ask: The PRD says "every claim in chat, memo, table, deck or email cites a clause". What happens to a claim Clavia cannot tie to a clause? Today the chat draws nothing at all when a bracketed number has no citation (chat-turn.r.a-citation-is-counted-off-the-list), so the claim silently loses its chip, and the shared Chat prototype draws nothing for a chip with a missing target either. That way breaks the PRD's rule, which is why canvas.conflict.a-claim-can-lose-its-chip is open.
options: [the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does (recommended); the claim is not made, and the reply says the point was not found in the document; the claim is made with a mark saying "no clause found"]
recommended: the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does
default_if_no_answer: the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, the recommended one and this two-way door’s own default, Apoorva Ankit on 2026-12-04 - pm:answers.md "the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does"
```

```question
id: q.canvas-citation-a-claim-that-something-is-missing
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
ask: Some claims say a thing is missing, like a playbook position "not found" in a document. The PRD's eighth prototype issue is that reviewing v2 reported one position "wasn't found" with no way to see which. What does such a claim cite? The shared Chat prototype does not cover this, so no option is its way.
options: [the playbook position it looked for, which opens in the panel, with the document's nearest clause named when there is one (recommended); the playbook position only; nothing: a missing thing has no clause, and the claim says so]
recommended: the playbook position it looked for, which opens in the panel, with the document's nearest clause named when there is one
default_if_no_answer: the playbook position it looked for, which opens in the panel, with the document's nearest clause named when there is one
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-citation-the-quote-matches-word-for-word
blocks: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on]
ask: R-7.3 answers "with a short quote and clause chip". Must the quoted words match the document word for word? The shared Chat prototype does not cover this, so no option is its way.
options: [yes: a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote (recommended); close enough: a quote may be shortened with "..." but no word may be changed; no: a chip may carry Clavia's own summary of the clause]
recommended: yes: a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote
default_if_no_answer: yes: a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, the recommended one and this two-way door's own default, Apoorva Ankit on 2026-12-04 - pm:answers.md "a quote is the document's own words, word for word, and a claim whose quote is not found in the clause is not shown as a quote". Carried by dec.2026-12-04.a-chip-quote-is-the-documents-own-words
```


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
status: answered
answer: the recommended option, the playbook at 70% and the chat at 30%, as it opens and at its widest, and a drag stops at 50% each; the same for every canvas beside a chat. Vinay Khatri on 2026-12-03, Atlas LB-2135 - pm:request-2026-12-03-chat-and-panel-split.md "When the panel is expanded to its widest, the chat takes 30% and the template 70%. At its narrowest, the chat and the template take 50% each." The same split holds "wherever a chat sits left and what it opened sits right", a playbook chat among them. Carried by dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50
```

```question
id: q.chat-three-card-kinds-leave-the-chat
blocks: [canvas.r.the-canvas-follows-the-flow, canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card, canvas.conflict.five-card-kinds-two-canvas-kinds, canvas.f.kind, kind.canvas.playbook, kind.canvas.request]
ask: A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas?
options: [all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation (recommended); the two that open stay as they are, and the other three say where they are taking you before they go, so at least the loss is not a surprise; the three that leave keep the conversation open behind them, which means the route-change rule stops closing the canvas and some other test takes over; as today, and the book says plainly that the canvas follows the flow for two kinds out of five]
recommended: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
default_if_no_answer: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: answered in part, and the part she answered is not the part that was asked. Put the five card kinds to her, she said pm:answers.md "make the agent hallucination proof" - which settles the doc card, the kind declared in the book and never produced: a card names only a thing that really exists, carried as canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made. Which kinds open beside the conversation and which navigate away she did not say, so that half is open again as q.canvas-which-card-kinds-open-beside-the-conversation and today's behaviour stands meanwhile
```

```question
id: q.canvas-which-card-kinds-open-beside-the-conversation
blocks: [canvas.r.the-canvas-follows-the-flow]
ask: Of the card kinds a bot turn can name, the canvas opens the playbook, the request, since the Templates request of 2026-11-26 the template, and since the Review tables request of 2026-11-30 the review table beside the conversation; a contract card navigates to its own page instead, which closes the canvas and the conversation with it. Asked about this on 2026-11-18 you answered the doc card half - the agent may not name a thing it did not make - and not this half. Put to the PM on 2026-11-18 she declined it and handed it to the developers: pm:answers.md "leave it to devs". The template half is now settled by Hitansh Chandra's request for the PM team (canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card). What is left is the contract card. Should a contract card open beside the conversation too? Until the developers settle it, today stands for the contract card: it navigates away and takes the canvas with it.
options: [yes, a contract card opens in the canvas too, so nothing the chat points at costs the conversation; no, but a contract card that is about to navigate says so before it goes; no, and navigating stops closing the canvas, so the conversation is still there when you come back; as today, and the book says plainly that the canvas follows the flow for four kinds and not the contract]
recommended: yes, a contract card opens in the canvas too, so nothing the chat points at costs the conversation
default_if_no_answer: yes, a contract card opens in the canvas too, so nothing the chat points at costs the conversation
door: two-way
level: main
who: the developers, handed to them by the PM on 2026-11-18
status: open
```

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
answer: settled on 2026-10-29 and set out in full on [set-version.md](set-version.md), which this page does not repeat: pm:answers.md "a conversation and the panel beside it work on the same records". Which store carries them was ruled the data layer's part, pm:answers.md "not a product decision"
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

```question
id: q.canvas-the-chat-editor-is-the-request-pages-editor
blocks: [canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card, canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor]
ask: The redline, edit and comparison jobs each end in a document with tracked changes, settled one change at a time (chat-turn.show-tracked-changes-on-a-document). Three editors could show it. First, the request page's editor: the chat's side panel already opens it for a request's document (fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "the same editor (LiveDocEditor, with Show changes, Accept and Reject)"), and you asked for that (pm:answers.md "the artifact which opens in the right should be the same editing engine we have inside request"). It has four limits today. Its editing is switched off by default (fe:clavia/intake/documentEditing.ts "The document is view only for now"). The playbook is not on its change cards but in a side pane, which is also switched off (fe:clavia/intake/commentWriting.ts "export const SIDE_PANE: boolean"). Only the legal side may accept or reject. It works on a request's stored document, not on a file sent in the chat. For a request's own document you also decided, as one-way doors, that the chat's panel shows it read only and every change is settled in Word (pm:answers.md "a tracked change is accepted or rejected in Word only"). This question does not change that: it is only about a document sent in the chat. On the request page, View playbook clause opens a sheet with the three positions, each one's response redline and a one-click Apply (proto:README.md "the three positions with a capsule on the one their draft is on"). Its PM answers also settle its toolbar (q.legal-document-toolbar), people's marks in red and green (q.legal-document-people-marks-colour) where the Chat PRD says blue, Track changes on by default, and Accept all for Clavia's changes only. Second, the platform's own document editor has versions, shows the changes between versions, saves as you type and exports. Engineering found it has no Accept or Reject for one change and no playbook card, so those would be added to it. Third, Legal Brain builds a second editor for the chat, as the shared Chat prototype does, with View playbook clause inside the change card. The pack's memo asks the same of its own editor (q.chat-turn-write-a-document-opens-in-the-editor), and recommends the platform's editor, so with both recommended answers the chat has two editors: one for marked-up documents, one for written ones. Who may settle a change in the chat is q.chat-thread-who-may-run-a-job. The chat cannot show a marked-up document without this answer, which is why it is main. Which editor shows a marked-up document in the chat?
options: [one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only; View playbook clause opens the sheet with the three positions, and the toolbar and the colour of people's marks are the request page's answers | the platform's own document editor, with Accept and Reject for one change and the playbook card added to it | two editors: Legal Brain builds a chat editor that keeps View playbook clause inside the change card and marks the person's own edits in blue, as the shared Chat prototype does]
recommended: one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only; View playbook clause opens the sheet with the three positions, and the toolbar and the colour of people's marks are the request page's answers
default_if_no_answer: one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only; View playbook clause opens the sheet with the three positions, and the toolbar and the colour of people's marks are the request page's answers
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, the recommended one and this two-way door’s own default, Apoorva Ankit on 2026-12-04 - pm:answers.md "one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only"
```

```question
id: q.canvas-a-redline-tag-writes-to-intake
blocks: [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request, canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake]
ask: canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request says a document can be tagged to an Intake request (R-1.8). The Chat PRD's non-goals for v1 leave out "writing to Intake directly", and say the PM's prototype keeps tags on the page only. Its ninth prototype issue says v1 needs a real tag or a clear label. That rule is a conflict until you answer. The shared Chat prototype keeps the tag on the page and says so in the tag pane. A real tag writes to another part's record, so it waits for you. Which holds for v1?
options: [the tag is written to the Intake request, so the request shows the redline, and the tag pane says so | the tag stays on the page only, and the tag pane says plainly that it is not sent to Intake, as the shared Chat prototype does]
recommended: the tag stays on the page only, and the tag pane says plainly that it is not sent to Intake, as the shared Chat prototype does
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, against the recommendation and against her own v1 non-goal, on the ground of her own line that v1 needs real send, post and tag or clear labels, Apoorva Ankit on 2026-12-04 - pm:answers.md "the tag is written to the Intake request, so the request shows the redline, and the tag pane says so". Carried by dec.2026-12-04.a-redline-tag-really-reaches-the-intake-request
```

```question
id: q.canvas-show-changes-starts-off
blocks: [canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards]
ask: The shared Chat prototype opens every document with Show changes off, so the change cards are hidden, except a document opened to edit, which opens with it on. Each document remembers its own setting when the person moves between documents. While it is off, a reply about a new change says "Turn on Show changes to accept or reject it from the list." Should a redline, a comparison, a memo and a summary open with the change column off?
options: [off, except a document opened to edit and a document with proposals waiting; each document keeps its own setting; a reply says how to turn it on, as the shared Chat prototype does | on for a redline and a comparison, off for a memo and a summary]
recommended: off, except a document opened to edit and a document with proposals waiting; each document keeps its own setting; a reply says how to turn it on, as the shared Chat prototype does
default_if_no_answer: off, except a document opened to edit and a document with proposals waiting; each document keeps its own setting; a reply says how to turn it on, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-track-changes-starts-on-for-which-documents
blocks: [canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author]
ask: In the shared Chat prototype Track changes starts on for every document, and a press shows "Track changes is on. Your edits are marked in blue." or "Track changes is off. Edits go straight into the document." The request file records the PM's answer of 2026-11-18 for Chat as on for redlines and comparisons only, but no card saved it. The request page's editor has a saved answer of its own, "Track changes is ON by default" (q.legal-document-track-changes-who-sees), so if the two are one editor (q.canvas-the-chat-editor-is-the-request-pages-editor) one default must win. Where does Track changes start on in Chat?
options: [on in a redline and a comparison only, and off in a memo, a summary and a template draft | on in every document, as the shared Chat prototype does]
recommended: on in a redline and a comparison only, and off in a memo, a summary and a template draft
default_if_no_answer: on in a redline and a comparison only, and off in a memo, a summary and a template draft
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
seen: prd-work/pm/request-2026-11-18-chat-prd.md "Where Track changes defaults on — redlines and comparisons only."
```

```question
id: q.canvas-a-rejected-change-folds-too
blocks: [canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card]
ask: The Chat PRD folds only an accepted change card, to a short line with Undo (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card). In the shared Chat prototype a rejected card folds too, and the line says which: "Accepted", "Accepted with fallback" or "Rejected", then the clause and Undo. An open card also shows a few words either side of the change. Is that how a card reads?
options: [an accepted or rejected card folds to one line: Accepted, Accepted with fallback or Rejected, the clause, and Undo; an open card shows a few words either side of the change, as the shared Chat prototype does | only an accepted card folds; a rejected card stays open, marked rejected]
recommended: an accepted or rejected card folds to one line: Accepted, Accepted with fallback or Rejected, the clause, and Undo; an open card shows a few words either side of the change, as the shared Chat prototype does
default_if_no_answer: an accepted or rejected card folds to one line: Accepted, Accepted with fallback or Rejected, the clause, and Undo; an open card shows a few words either side of the change, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-after-a-decision-the-next-change-is-picked
blocks: [canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card]
ask: In the shared Chat prototype, after Accept or Reject the next open change is picked and brought into view. Pressing a tracked change in the page picks it too. When the last open change is decided, a message says "All changes resolved. Copy the clean draft from Export." Is that what happens?
options: [the next open change is picked after each decision, a press on a change in the page picks it, and a message says when every change is decided, as the shared Chat prototype does | the picked change stays where it was, and nothing is said when the last one is decided]
recommended: the next open change is picked after each decision, a press on a change in the page picks it, and a message says when every change is decided, as the shared Chat prototype does
default_if_no_answer: the next open change is picked after each decision, a press on a change in the page picks it, and a message says when every change is decided, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-what-typing-can-do-in-the-page
blocks: [canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author]
ask: In the shared Chat prototype the person can type in the page with Track changes on, but Enter does nothing, pasted text is joined into one line, typing inside one of Clavia's changes is ignored, and deleting their own inserted words removes them outright. Is that what typing may do?
options: [Enter adds nothing, a paste becomes one line, Clavia's changes cannot be typed into until decided, and deleting your own new words removes them, as the shared Chat prototype does | the page takes new paragraphs and pastes as they are, and typing inside one of Clavia's changes is allowed as the person's own edit]
recommended: Enter adds nothing, a paste becomes one line, Clavia's changes cannot be typed into until decided, and deleting your own new words removes them, as the shared Chat prototype does
default_if_no_answer: Enter adds nothing, a paste becomes one line, Clavia's changes cannot be typed into until decided, and deleting your own new words removes them, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-accept-all-also-takes-the-persons-own-edits
blocks: [canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole]
ask: In the shared Chat prototype Accept all and Reject all decide Clavia's open changes and also keep or drop the person's own tracked edits, so Reject all deletes what the person typed. Each says how many it decided, or "No open changes". Reject all is described as "Keep the counterparty's wording". On the request page's editor, Accept all and Reject all act on Clavia's changes only, and the person's own marks have their own menu items (q.legal-document-show-changes-lists-clavias-only, q.legal-document-manual-marks-settled-from-the-menu). Deleting the person's work waits for you. What do Accept all and Reject all touch?
options: [Clavia's open changes only; the person's own tracked edits are kept or dropped from their own menu items, as on the request page | Clavia's open changes and the person's own tracked edits, with a message counting what was decided, as the shared Chat prototype does]
recommended: Clavia's open changes only; the person's own tracked edits are kept or dropped from their own menu items, as on the request page
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "Accept all and Reject all touch Clavia's open changes and the person's own tracked edits": Apoorva Ankit, 2026-12-03, the second option, not the recommended one. Carried by dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too
```

```question
id: q.canvas-what-the-copy-items-hold
blocks: [canvas.copy-or-show-a-clean-copy.r.the-review-can-be-copied-clean-or-as-an-issues-summary, canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown]
ask: In the shared Chat prototype Copy clean draft copies the page with deleted words, tables, the note under the title and the section headings left out; the title and the clause headings stay. Copy issues summary copies a header, then one entry per change with its number, risk, clause, action and status, then its reason and the playbook position. Show clean copy changes its own label to "Show all markup". If the browser blocks copying, a message says "Copy was blocked by the browser. Select the text in the page and copy it." Is that what each holds?
options: [as the shared Chat prototype does | the clean draft keeps tables and headings, and the issues summary holds only each change and its clause]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-reset-review-wipes-the-persons-edits
blocks: [canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole]
ask: In the shared Chat prototype Reset review puts every change back to open and drops any fallback chosen. It also draws the page again from the first draft, so the person's own typed edits are gone. It then says "Review reset. All changes are open again." Taking away the person's own work waits for you. Should Reset review take away the person's own edits?
options: [no: Reset review reopens Clavia's changes and keeps the person's own edits | yes: Reset review puts the document back exactly as Clavia drafted it, the person's own edits included, as the shared Chat prototype does]
recommended: no: Reset review reopens Clavia's changes and keeps the person's own edits
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "no: Reset review reopens Clavia's changes and keeps the person's own edits": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.reset-review-keeps-the-persons-own-edits
```

```question
id: q.canvas-what-context-shows-for-each-kind
blocks: [canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces]
ask: In the shared Chat prototype Context shows something different for each kind of document. A redline: the playbook and its version, "N positions applied to" the file, and a row per position. An edited document: counts of tracked changes, open ones and comments. A summary or a memo: a line on where it came from. A comparison: a row per changed clause, Added, Deleted or Changed, with "N edits by" the other side. Is that what Context shows?
options: [as the shared Chat prototype does, a list of positions for a redline and a short account for every other kind | Context is offered on a redline and a comparison only]
recommended: as the shared Chat prototype does, a list of positions for a redline and a short account for every other kind
default_if_no_answer: as the shared Chat prototype does, a list of positions for a redline and a short account for every other kind
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-each-kind-of-document-is-named-for-what-it-is
blocks: [canvas.r.what-the-panel-shows-is-what-leaves]
ask: chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source names a redline. The shared Chat prototype names the others the same way: "(edited).docx", "(compared with v1).docx", "- contract summary.docx", "- summary memo.docx", each with a note under the title saying where it came from. A saved file is named after the short name of the document with "- Clavia redline", "- edited", "- compared with v1" or "- summary memo", and "(clean)" for a clean copy. A PDF has the name and "Page i of n" at the foot. Is that how each is named?
options: [as the shared Chat prototype does | every saved file keeps the name the document had in the editor, with nothing added]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-the-export-dialog-keys-and-states
blocks: [canvas.r.what-the-panel-shows-is-what-leaves]
ask: In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works?
options: [as the shared Chat prototype does | a plain menu of formats with no dialog, and a message only when a file fails]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-a-clean-export-takes-open-changes-as-proposed
blocks: [canvas.conflict.a-clean-copy-holds-wording-nobody-accepted]
ask: In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open?
options: [the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so | a clean export is offered only when no change is open | it takes them as proposed, and the dialog says so, as the shared Chat prototype does]
recommended: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so
default_if_no_answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-asking-in-the-chat-to-export
blocks: [canvas.r.what-the-panel-shows-is-what-leaves]
ask: In the shared Chat prototype asking in the chat to export or download a redline, a memo or a summary answers with one press per format, such as "Download the redline as Word (.docx)" and "Download the redline as PDF", and says the browser will ask before saving. For a summary it opens the Export options instead. What does asking in the chat do?
options: [it answers with a press per format, as the shared Chat prototype does | it opens the panel's own Export dialog]
recommended: it answers with a press per format, as the shared Chat prototype does
default_if_no_answer: it answers with a press per format, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-a-tag-row-tells-two-requests-apart
blocks: [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request]
ask: The PM's fifth prototype issue: the tag list offered two requests both titled "Northwind Ltd — NDA", with nothing to choose between them, and she asked for a date, an owner or a status. In the shared Chat prototype a row shows the request's key, its title and its status, likely matches come first marked "Suggested" and then show no status, and an empty search says "No requests match." What does a row show?
options: [the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks | the key, the title and the status, with the status left off a Suggested row, as the shared Chat prototype does]
recommended: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks
default_if_no_answer: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-a-tagged-redline-shows-its-request
blocks: [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request]
ask: In the shared Chat prototype the Tag button reads the request's key once the redline is tagged, and the chat says "Tagged the redline to" the request. Asking in the chat to tag it works too: before any review it says "Run a review first, then I can tag the redline to a request."; with two matches it shows up to four to pick from. A new chat clears the tag. Is that how tagging shows?
options: [as the shared Chat prototype does | tagging is done in the Export dialog only, and the Tag button keeps its own label]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-the-deck-pages-and-keys
blocks: [canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces]
ask: In the shared Chat prototype the deck shows thumbnails down the side, a main slide, back and next buttons and a counter "1 / n". The left and right arrow keys move between slides and wrap around from the last to the first, but not while typing in a field. Download .pptx says "PowerPoint saved", or "Couldn't build the deck. Check your connection and try again." Is that how the deck works?
options: [as the shared Chat prototype does | the deck stops at the first and the last slide, and has no arrow keys]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-the-email-panel-fields-and-copy
blocks: [canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces]
ask: In the shared Chat prototype the email panel has To filled in, Cc empty with "Add people", Subject filled in, and a body the person can edit. A file chip under it says to attach the file from Export before sending. Send email opens the mail app and also copies the text, saying so. Copy copies To, Cc, Subject and body and says "Email copied. Paste it into your mail app." Is that the panel? Who really sends is q.chat-thread-a-job-email-is-really-sent.
options: [as the shared Chat prototype does | the panel shows only the subject and body, with Copy and no Send]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-what-an-email-a-job-drafts-holds
blocks: [canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.draft-an-email.r.an-issues-list-can-be-emailed]
ask: In the shared Chat prototype each email a job drafts has its own subject and a short body: the high-risk points, or the first three when there are none (the pack); up to six issues and "…and N more" (an issues list); four points (a memo); dates in the next 120 days (the calendar). Each ends with the person's first name. When the job does not know the person it is for, To reads "Business owner" with no address, and it starts "Hi there,". Is that what a drafted email holds?
options: [as the shared Chat prototype does | every email has the same shape: a line on what is attached, the points, and no greeting by name]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-a-toast-says-what-a-press-did
blocks: [canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces]
ask: In the shared Chat prototype a short message shows at the bottom of the screen after many presses (saved, copied, marked done). It stays for about 2.6 seconds, a new one replaces the one showing, and a screen reader reads it without moving focus. Is that how these messages work?
options: [one at a time, at the bottom, for about 2.6 seconds, read out politely, as the shared Chat prototype does | they stay until the person closes them]
recommended: one at a time, at the bottom, for about 2.6 seconds, read out politely, as the shared Chat prototype does
default_if_no_answer: one at a time, at the bottom, for about 2.6 seconds, read out politely, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-the-rail-and-full-width-as-outputs-open
blocks: [canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest]
ask: In the shared Chat prototype the rail folds while a panel is open and opens again when it closes. Expand reads "Expand editor", and "Show chat beside editor" once the panel is full width. Opening another output while the panel is full width keeps it full width. Is that what happens?
options: [as the shared Chat prototype does | the rail stays as the person left it, and opening another output always comes back beside the chat]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-a-narrow-window-stacks-the-change-column
blocks: [canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen]
ask: canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen puts the cards below the page on a narrow window. In the shared Chat prototype the change column then takes 44 per cent of the height under the page, and Expand is hidden. Is that the layout?
options: [as the shared Chat prototype does | the change column opens over the page as its own sheet]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-words-that-already-have-a-change-take-no-other
blocks: [canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone]
ask: In the shared Chat prototype words that already carry a tracked change take no other until that one is decided. Applying a proposal there says "That text already has a change on it. Accept or reject it first." A chat edit there says it left that wording alone. The prototype tests two ways: a proposal is refused only where the words overlap a change, a chat edit on a clause wherever the clause has any change (q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes). Is that the rule, and which test?
options: [a change on words that already have one is refused with that reason, as the shared Chat prototype does | the new change replaces the old one, which is rejected]
recommended: a change on words that already have one is refused with that reason, as the shared Chat prototype does
default_if_no_answer: a change on words that already have one is refused with that reason, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-a-reshaped-output-can-be-undone
blocks: [canvas.conflict.a-reshaped-output-cannot-be-undone]
ask: canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone says every change can be undone. In the shared Chat prototype a memo reshaped in the chat (shorter, bullets, another layout) or a table with columns added or taken away has no Undo; it can only be reshaped back in words. Reshaping a memo also drops the person's tracked edits, saying "your tracked edits from the earlier layout aren't carried over". Which holds?
options: [the PRD: a reshape can be undone, and the person's tracked edits are kept or the reshape is refused | as the shared Chat prototype does: a reshape cannot be undone, and a memo's tracked edits are dropped with a note]
recommended: the PRD: a reshape can be undone, and the person's tracked edits are kept or the reshape is refused
default_if_no_answer: the PRD: a reshape can be undone, and the person's tracked edits are kept or the reshape is refused
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-the-calendar-feed-follows-the-filter
blocks: [canvas.conflict.the-calendar-feed-ignores-the-filter]
ask: canvas.r.what-the-panel-shows-is-what-leaves says an export holds what the panel shows. In the shared Chat prototype the calendar's Excel and CSV follow the filter, but its .ics feed holds every date of every contract read, whatever the filter, and leaves out notice windows already missed. Which holds?
options: [the PRD: the feed follows the filter, like the sheet | as the shared Chat prototype does: the feed always holds every date, except missed notice windows]
recommended: the PRD: the feed follows the filter, like the sheet
default_if_no_answer: the PRD: the feed follows the filter, like the sheet
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.canvas-a-job-email-says-when-it-was-built
blocks: [canvas.conflict.the-email-says-nothing-of-when-it-was-built]
ask: canvas.r.a-derived-thing-says-when-it-was-built says every table, deck, memo and email built from a review says when it was built. In the shared Chat prototype the table says "status as of", the deck and the memo carry a date, and the pack's email says nothing of when it was built. Which holds?
options: [the PRD: the email says when it was built too | as the shared Chat prototype does: the email carries no build time]
recommended: the PRD: the email says when it was built too
default_if_no_answer: the PRD: the email says when it was built too
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
