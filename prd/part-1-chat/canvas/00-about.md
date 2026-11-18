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

#### canvas.r.a-card-never-names-a-thing-that-was-not-made · A card names only a thing that exists, and the agent makes none up
**The system shall** draw an artifact card only for a thing it has really made or really found, with an id that resolves, and **shall not** draw one for a kind it cannot open, for a thing it did not make, or for a name it invented, so a card the chat shows is always something the person can go to.

```rule
id: canvas.r.a-card-never-names-a-thing-that-was-not-made
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-three-card-kinds-leave-the-chat, q.canvas-which-card-kinds-open-beside-the-conversation]
examples: [canvas.x.no-card-for-a-doc-that-was-never-made]
proofs: []
sources:
  - pm:answers.md "make the agent hallucination proof"
```

**Where this came from, and what it leaves.** Asked which of the five card kinds should open in the
canvas, the PM did not choose among them: she said "make the agent hallucination proof". The part
of the question that is about a card for a **doc**, declared in the kinds and never produced, is
what she answered — a card must point at something real, and the agent may not name one it did not
make. **Which kinds open beside the conversation and which navigate away she did not settle**, so
the template and the contract still leave the conversation and the canvas with it, and that half is
asked again as q.canvas-which-card-kinds-open-beside-the-conversation.

```example
id: canvas.x.no-card-for-a-doc-that-was-never-made
rules: [canvas.r.a-card-never-names-a-thing-that-was-not-made]
case: who-may
states: []
given:
  - a person asks Clavia in a chat to summarise a contract it has not been given
when: the turn comes back
then:
  - no artifact card is drawn: there is no doc, so there is nothing to name
  - the turn says what it needs instead, and the person gives it
  - read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist
proof: none
```



#### canvas.r.every-claim-names-the-clause-it-rests-on · Every claim, wherever it is made, names the clause it rests on and opens it
**The system shall** make no claim about a contract — in the conversation, in a memo, in a table, on a slide or in an email — without naming the clause it rests on, and **shall** make that name a way into the clause itself, so a reader can go from any sentence to the words behind it.

```rule
id: canvas.r.every-claim-names-the-clause-it-rests-on
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-claim-is-followed-to-its-clause]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "1. Traceability: every claim in chat, memo, table, deck or email cites a clause; clicking the chip opens that spot in the panel."
```

**It holds everywhere, which is why it is here and not on one job.** The deck a business owner
reads and the email the other side reads are as bound by it as the reply a lawyer reads: a product
that will say what a contract means must always be able to show where it got that.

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
questions: []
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
(canvas.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves) — and her own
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
questions: []
examples: [canvas.x.a-stale-deck-still-says-when-it-was-built]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "5. Export parity: what the panel shows is what exports, including the user's tracked edits as a separate author."
```

**The sixth of her cross-cutting requirements is already written**, as
canvas.r.below-960-pixels-the-panel-takes-the-screen in the wave that carried the surfaces, so it
is not repeated here.

```example
id: canvas.x.a-claim-is-followed-to-its-clause
rules: [canvas.r.every-claim-names-the-clause-it-rests-on, canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone]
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


#### canvas.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see · A renewal calendar is read out of the clauses, over the contracts the person may already open
**When** a renewal calendar is asked for, **the system shall** read the term, renewal, notice and option clauses of the contracts it is given — the Repository's, or a bundle the person brought — and **shall** cover only the contracts that person may already open, so a calendar is never a way to see a contract they could not have read.

```rule
id: canvas.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
examples: [canvas.x.a-calendar-is-built-over-the-repository]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.1 Read term, renewal, notice and option clauses across Vault (12 contracts) or an uploaded bundle (5)."
  - pm:request-2026-11-18-chat-prd.md "the signed-in person's own, everywhere"
```

**So the numbers in her PRD are one person's, not the product's.** It describes a calendar of
twenty-two dates across twelve contracts; that is what somebody who may open all twelve sees. A
Junior who may open four gets four contracts' dates and no sign that the others exist. She settled
this on 2026-11-18, choosing the signed-in person's own permissions everywhere over a team-wide
read.

#### canvas.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date · The calendar shows what is urgent, a month at a time, and the clause behind any date
**The system shall** show, in the calendar, four tiles counting what falls due in thirty days, what falls in ninety, how many contracts renew themselves and how many notice windows have already been missed; a month grid whose marks are explained by a legend; an upcoming list; and, for any date, the contract's owner, its value, the words of the clause the date was read out of, and the ways on from there — opening the contract, drafting the notice, putting it in a calendar of one's own.

```rule
id: canvas.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-calendar-is-built-over-the-repository]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.3 Panel: four KPI tiles (deadlines in 30 days, dates in 90 days, auto-renewing contracts, notice windows missed), a month grid with a legend (notice deadline, option deadline, auto-renews, expires, notice missed), an event detail with owner, value, the quoted clause and actions (Open contract, Draft notice, Add to calendar), and an upcoming list."
```

**The quoted clause is the point of the whole surface.** A date on a grid is a claim; the clause
beside it is why anybody should act on it. It is the first cross-cutting requirement of her PRD
read onto the calendar: every claim cites the clause behind it.

#### canvas.r.a-filter-asked-for-in-the-chat-drives-the-calendar · Asking in the chat narrows the calendar, and the way back is on the panel
**When** a person narrows the calendar by asking in the chat, **the system shall** apply that to the grid itself rather than answering in words alone, and **shall** show on the panel the way back to everything.

```rule
id: canvas.r.a-filter-asked-for-in-the-chat-drives-the-calendar
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.the-calendar-is-narrowed-from-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.4 Chat filters drive the panel"
```

#### canvas.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners · A calendar leaves as a feed or a sheet, and its deadlines can be sent to the people who own the contracts
**The system shall** let a calendar leave as a calendar feed, as a spreadsheet or as plain columns, and **shall** let its deadlines be emailed to the people who own the contracts they belong to.

```rule
id: canvas.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.the-calendar-is-narrowed-from-the-chat]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-9.5 Export as .ics, Excel or CSV; email deadlines to contract owners."
```

#### canvas.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from · The inbox groups asks by when they are due, and every one says where it came from and what it says
**The system shall** show, in the actionables inbox, tiles counting what is there, a chip per source with its count, and the asks grouped by when they fall due — overdue, today, this week, later, and the ones that are only for information; and **shall** give every ask its source, who sent it, where they sent it, what matter it is about, the words they used, one action that starts the work, a way to reply and a way to mark it done.

```rule
id: canvas.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.an-ask-is-answered-from-the-inbox]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-10.3 Panel: KPI tiles, source filter chips with counts, groups by due (Overdue, Due today, This week, Later, FYI), each item with source badge, sender, channel, matter, quote, a quick action (Start review, Summarise, Check dates, Draft NDA), Reply and a done tick."
```

#### canvas.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask · A reply drafted from the inbox is grounded in the contract, and posting it marks the ask done
**When** a person replies to an ask from the inbox, **the system shall** draft the answer out of the contract it is about, naming the dates and the clause it rests on, **shall** let them copy it or post it where the ask came from, and **shall** mark the ask done once it is posted.

```rule
id: canvas.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.an-ask-is-answered-from-the-inbox]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "drafts an answer grounded in the contract (dates and clause), with Copy and Post reply. Posting marks the item done."
```

**Posting is not built for v1 and the rule says what that costs.** Her own non-goal keeps Slack and
email outside: the reply is copied and the person pastes it. So the ask is marked done by the
posting that the product cannot yet do, and until it can, marking done and actually answering are
two separate acts by the same person.

```example
id: canvas.x.a-calendar-is-built-over-the-repository
rules: [canvas.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see, canvas.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date]
case: who-may
states: []
given:
  - the Repository holds twelve contracts, of which a Junior on the Legal team may open four
when: she asks for a renewal calendar over the Repository
then:
  - the dates are read out of the term, renewal, notice and option clauses of her four, and of no others
  - the four tiles count what falls due in thirty days and ninety, how many renew themselves and how many notice windows have gone by - over her four
  - opening a date shows the contract's owner, its value, the words of the clause the date came from, and the ways on from there
  - read back: nothing in the calendar names a contract she may not open, and an Admin asking the same question gets a fuller calendar from the same Repository
proof: none
```

```example
id: canvas.x.the-calendar-is-narrowed-from-the-chat
rules: [canvas.r.a-filter-asked-for-in-the-chat-drives-the-calendar, canvas.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners]
case: outside
states: []
given:
  - a renewal calendar open, covering the contracts the person may read
when: they ask which of them renew themselves, and then export what is left
then:
  - the grid itself narrows to those contracts, and the panel offers the way back to all of them
  - the export carries what the grid is showing, as a calendar feed or as columns
  - the deadlines can be emailed to the people who own those contracts
  - read back: going back to all of them restores the rest, and the export of the narrowed view holds only what was shown
proof: none
```

```example
id: canvas.x.an-ask-is-answered-from-the-inbox
rules: [canvas.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, canvas.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask]
case: outside
states: []
given:
  - the inbox holds asks gathered from the places the person is reachable, one of them a question about a contract
when: they open that ask and reply to it
then:
  - the ask sits in the group for when it is due, saying where it came from, who sent it, where, what matter, and the words they used
  - the draft answers out of that contract, naming the dates and the clause it rests on
  - copying it or posting it are both offered, and posting marks the ask done
  - read back: the ask reads as done afterwards, and the quote on it still matches the message it was gathered from
proof: none
```


#### canvas.r.a-contract-summary-has-one-shape · A contract summary has one shape, ending with where the contract differs from the playbook
**When** a contract is summarised, **the system shall** write it to one shape: a header saying which agreement it is, who the parties are, what state it is in and who prepared it; then an overview, the key terms, the dates, the obligations; and last, the points where it differs from the playbook as it stands today.

```rule
id: canvas.r.a-contract-summary-has-one-shape
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-contract-is-summarised]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-7.1 Produce a summary document: header block (agreement, parties, status, prepared by), overview, key terms, dates, obligations, points that differ from the current playbook."
```

**The last section is the one that earns the job.** A summary that only restates the contract is a
shorter contract; what makes it worth reading is the part that says where this one departs from
what we would sign today. That is also why a summary is not a review: it names the differences and
proposes nothing, which is canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes.

#### canvas.r.a-memo-follows-the-format-it-was-given · A memo follows the format file it was given, and falls back to the house layout when it was given none
**When** a memo is written, **the system shall** follow the headings and the banner of the format file attached to the ask, and **shall** use the default memo layout when no format was given, so a memo that has to look like the firm's memos does.

```rule
id: canvas.r.a-memo-follows-the-format-it-was-given
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-memo-takes-the-house-format]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.1 A memo follows an attached format file's headings and banner where one is given; otherwise a default memo layout."
```

#### canvas.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent · An issues list opens as a table that can take more columns, be narrowed to the high risks, and be sent or exported
**When** the issues in a document are pulled into a list, **the system shall** open them as a table carrying the clause, the issue, how serious it is, the playbook's position, the wording proposed and where it stands; and **shall** let the person add columns such as an owner and a date, narrow it to the high risks alone, and send or export it.

```rule
id: canvas.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.an-issues-list-is-widened-and-narrowed]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.2 The issues list opens as a table with 7 columns; follow-ups add columns (owner, due), filter (high risk only), email or export it."
```

#### canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes · A document nobody reviewed says nothing about changes, and never that it matches the playbook
**While** a document has never been reviewed against a playbook, **the system shall not** say anything in its change column about whether it matches one, and in particular **shall not** report that there are no changes because the document matches the playbook, since nothing has been compared with anything.

```rule
id: canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes
ears: state
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-summary-does-not-claim-a-review]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "in the change column, though they were never reviewed."
```

**Her fourth prototype issue, and the worst kind of wrong answer: a true-sounding one.** A summary
and a memo both show an empty change column reading that the document has no changes and matches
the playbook — when neither was ever reviewed. A lawyer reading it has been told their contract is
on-playbook by a product that never looked. The rule is the plain reading of her complaint: say
nothing rather than say that.

```example
id: canvas.x.a-contract-is-summarised
rules: [canvas.r.a-contract-summary-has-one-shape]
case: outside
states: []
given:
  - an executed NDA from the Repository, and a playbook whose confidentiality position is three years
  - the NDA was signed with a five-year term
when: it is summarised
then:
  - the summary opens with which agreement it is, the parties, that it is executed, and who prepared it
  - then the overview, the key terms, the dates and the obligations
  - and last, the points where it differs from today's playbook, the five-year term among them
  - read back: the difference section names the term, and nothing anywhere in the summary proposes changing it
proof: none
```

```example
id: canvas.x.a-memo-takes-the-house-format
rules: [canvas.r.a-memo-follows-the-format-it-was-given]
case: outside
states: []
given:
  - a lawyer asks for a memo on an NDA and attaches the firm's memo format, which has its own headings and a banner
when: the memo is written
then:
  - it carries the firm's banner and its headings, in the firm's order
  - asking for the same memo without the format file gives the default layout instead
  - read back: the memo exports with the format's headings intact, so it reads as the firm's memo and not as the product's
proof: none
```

```example
id: canvas.x.an-issues-list-is-widened-and-narrowed
rules: [canvas.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent]
case: outside
states: []
given:
  - a reviewed NDA whose issues have been pulled into a list
when: the lawyer asks for owner and due date columns, then to see only the high risks, then to export it
then:
  - the table takes the two new columns beside the ones it opened with
  - narrowing to the high risks hides the rest without losing them
  - the export carries what the table shows
  - read back: clearing the filter brings the others back, with the owners and dates still on them
proof: none
```

```example
id: canvas.x.a-summary-does-not-claim-a-review
rules: [canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes]
case: bad-input
states: []
given:
  - a contract summary, written from a contract that was never run against a playbook
when: the lawyer opens it and looks at the change column
then:
  - the column says nothing about matching a playbook, and does not report that there are no changes
  - it is empty because nothing has been reviewed, and that is what it looks like
  - read back: running the redline job on the same contract afterwards fills the column with real changes, and only then does it say anything about positions
proof: none
```


#### canvas.r.a-comparison-puts-their-edits-on-our-version · A comparison shows the other side's edits as tracked changes on our version, in their name
**When** two versions are compared, **the system shall** show what the other side changed as tracked changes on the version we sent, authored in their name, so the document a lawyer reads is still ours with their marks on it rather than theirs with ours lost inside it.

```rule
id: canvas.r.a-comparison-puts-their-edits-on-our-version
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-counterpartys-version-is-compared]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-5.1 Diff v2 against v1 and present v2's edits as tracked changes on v1, authored by the counterparty"
```

#### canvas.r.accepting-a-comparison-change-takes-their-wording · On a comparison, Accept takes their wording and Reject keeps ours, and the reply says so
**While** a comparison is open, **the system shall** treat Accept as taking the other side's wording and Reject as keeping ours, and **shall** say which is which in the reply, because the two words mean the opposite of what they mean on a redline of our own drafting.

```rule
id: canvas.r.accepting-a-comparison-change-takes-their-wording
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-counterpartys-version-is-compared]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-5.2 Accept takes the counterparty wording; Reject keeps ours. Say this in the reply."
```

**Why it is worth a rule of its own.** On a redline Accept takes Clavia's suggestion and Reject
keeps the document as it came; on a comparison Accept gives ground to the other side. The buttons
are the same and the stakes are not, which is why the reply has to say it in words rather than
leave a lawyer to work it out from the colours.

#### canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took · A template built from precedents starts from the newest, blanks the deal detail, and cites where each adopted wording came from
**When** a template is built from precedents, **the system shall** start from the most recent of them, **shall** replace every value that belongs to that deal with a placeholder, and **shall** bring over the wording the other precedents settled on as tracked changes, each one naming the precedent it came from.

```rule
id: canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.three-precedents-become-a-template]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-6.1 Start from the most recent precedent; replace deal-specific values with placeholders; adopt wording the other precedents agreed on, each as a tracked change citing its source."
```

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
id: canvas.x.a-counterpartys-version-is-compared
rules: [canvas.r.a-comparison-puts-their-edits-on-our-version, canvas.r.accepting-a-comparison-change-takes-their-wording]
case: outside
states: []
given:
  - the version we sent, and the one that came back from the other side with their markup in it
when: the two are compared
then:
  - the editor shows our version with their edits on it as tracked changes, authored in their name
  - the reply says plainly that accepting takes their wording and rejecting keeps ours
  - accepting one of their changes leaves their words in the document; rejecting it leaves ours
  - read back: the change list holds one entry per clause they touched, each attributed to them, and what is accepted reads as they wrote it
proof: none
```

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


#### canvas.r.a-document-opened-to-edit-is-untouched · A document opened to be edited opens exactly as it was uploaded
**When** a document is opened so that a person can edit it, **the system shall** show it exactly as it arrived, with nothing changed, nothing proposed and nothing marked, so the first thing they read is their own document and not a review of it.

```rule
id: canvas.r.a-document-opened-to-edit-is-untouched
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.an-instruction-becomes-three-proposals]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.1 Open the document as uploaded, with no changes."
```

#### canvas.r.an-instruction-becomes-proposals-of-three-kinds · An instruction with several parts becomes separate proposals, each saying what kind it is
**When** a person asks for several things at once, **the system shall** split the instruction into one proposal per thing and give each the kind it is — a revision of words that are there, a new section, or a comment on a paragraph — each marked so the three can be told apart at a glance.

```rule
id: canvas.r.an-instruction-becomes-proposals-of-three-kinds
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.an-instruction-becomes-three-proposals]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.2 Split a multi-part instruction into typed proposals: Revision (green), New section (blue), Comment (gold)."
```

#### canvas.r.a-proposal-changes-nothing-until-it-is-applied · A proposal changes nothing until it is applied, one by one or all at once
**While** proposals are waiting on a document, **the system shall** leave the document as it was, **shall** show how many are waiting with a way to apply or skip them all, and **shall** let each one be applied or skipped on its own, so a person who agrees with two of five takes two.

```rule
id: canvas.r.a-proposal-changes-nothing-until-it-is-applied
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.an-instruction-becomes-three-proposals]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.3 Proposals change nothing until applied."
```

**A proposal and a change are not the same thing, and the difference is the whole job.** A redline
arrives as tracked changes to accept or reject (canvas.r.every-redline-change-is-tracked-and-has-a-card);
an edit arrives as proposals that have not touched the document at all. The first is a review of
somebody else's paper, the second is help with your own.

#### canvas.r.an-applied-proposal-becomes-a-change-or-a-margin-note · An applied revision becomes a tracked change; an applied comment becomes a note in the margin
**When** a proposal is applied, **the system shall** put a revision or a new section into the document as a tracked change like any other, and **shall** put a comment in the margin against the paragraph it is about, so what was applied can still be read, argued with and taken back.

```rule
id: canvas.r.an-applied-proposal-becomes-a-change-or-a-margin-note
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.two-proposals-are-applied-and-one-skipped]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.4 Applied revisions become tracked changes; applied comments show as a margin marker on the paragraph."
```

#### canvas.r.the-change-column-opens-itself-when-proposals-are-waiting · The change column opens itself when there are proposals to read
**When** proposals are made on a document, **the system shall** open the change column without being asked, so nothing is waiting behind a switch the person has to know about.

```rule
id: canvas.r.the-change-column-opens-itself-when-proposals-are-waiting
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.an-instruction-becomes-three-proposals]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "Open it automatically when proposals exist."
```

**This one comes from her own list of what the prototype gets wrong**, and it is the fix she wrote
there: today the column is off until the person turns Show changes on, and the reply has to tell
them to. A reply that has to explain where its own work went is the symptom; this is the cure.

```example
id: canvas.x.an-instruction-becomes-three-proposals
rules: [canvas.r.a-document-opened-to-edit-is-untouched, canvas.r.an-instruction-becomes-proposals-of-three-kinds, canvas.r.a-proposal-changes-nothing-until-it-is-applied, canvas.r.the-change-column-opens-itself-when-proposals-are-waiting]
case: outside
states: []
given:
  - a lawyer uploads an NDA and asks to edit it
when: it opens, and she then asks in one message to tighten the confidentiality clause, add a clause about returning materials, and note her doubt about the governing law
then:
  - the document opens exactly as uploaded, with nothing proposed and nothing marked
  - her one message becomes three proposals: a revision, a new section and a comment, each marked as its kind
  - the change column opens by itself, without her turning anything on
  - the document is still untouched: a bar says three are waiting, with a way to apply or skip all three, and each has its own Apply and Skip
  - read back: closing and reopening the document shows the same three waiting and the same untouched text
proof: none
```

```example
id: canvas.x.two-proposals-are-applied-and-one-skipped
rules: [canvas.r.an-applied-proposal-becomes-a-change-or-a-margin-note]
case: outside
states: []
given:
  - the three proposals above, waiting on the document
when: she applies the revision and the comment, and skips the new section
then:
  - the revision goes in as a tracked change, which she can still reject afterwards
  - the comment appears in the margin against the paragraph it is about
  - the new section is not added, and nothing is left behind to say it was offered
  - read back: the change list holds one entry, the margin holds one note, and the clause about returning materials is nowhere in the document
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


#### canvas.r.a-deal-review-pack-is-four-things-from-one-redline · A deal review pack is four things built from the redline as it stands, each in its own surface
**When** a deal review pack is asked for, **the system shall** build four things from the redline as it stands — an issues table, a deck, a summary memo and an email to the other side's contact — and **shall** open the memo in the document editor while the other three wait on their own cards, each opening in the surface it belongs to.

```rule
id: canvas.r.a-deal-review-pack-is-four-things-from-one-redline
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-pack-is-built-and-opened]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:request-2026-11-18-chat-prd.md "R-2.2 The memo opens in the editor; the other three open in their own surfaces from their cards."
```

**This is the one job that fills more than one surface**, which is why it is written here rather
than with the redline: one Send produces four outputs and four cards, and the panel shows whichever
was opened last. What each of the four may then do is the rules of its own surface, in the waves
that write them.

#### canvas.r.the-packs-deck-is-five-slides-in-a-fixed-order · The pack's deck is five slides, in the same order every time
**The system shall** build the pack's deck as five slides in one order: a title; where the review stands, with the issue count, how many are high risk, how many are on position and how many are still open with what has been accepted and rejected; the high-risk issues; the medium and low ones; and what happens next.

```rule
id: canvas.r.the-packs-deck-is-five-slides-in-a-fixed-order
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-pack-is-built-and-opened]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.3 Deck slides: title, where we stand (issues, high risk, on position, still open with accepted/rejected counts), high-risk issues, medium and low, next steps."
```

#### canvas.r.the-packs-email-says-the-high-risk-points-plainly · The pack's email says the high-risk points in plain language and asks for the redline to be attached
**The system shall** write the pack's email with the high-risk points in plain language, saying that the rest are explained in the margin of the redline, and **shall** remind the person to attach the redline from Export, because the email carries no attachment of its own.

```rule
id: canvas.r.the-packs-email-says-the-high-risk-points-plainly
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-pack-is-built-and-opened]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.4 Email body lists the high-risk points in plain language and says the rest are explained in the margin. It reminds the user to attach the redline from Export."
```

**The reminder is there because the send is not real.** For v1 the email surface opens the mail app
with the draft in it and attaches nothing, which is the PM's own non-goal, so the person carries
the redline across by hand. When a real send is built the reminder is what should go.

#### canvas.r.a-packs-four-things-are-built-from-one-review-state · All four read the same review state, so they agree with each other
**When** a pack is built, **the system shall** build all four of its things from the same review state at that moment — the same accepted, rejected and still-open changes — so the table's statuses, the deck's counts, the memo's account and the email's points cannot disagree with one another.

```rule
id: canvas.r.a-packs-four-things-are-built-from-one-review-state
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-pack-is-built-and-opened]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.5 Artifacts reflect accept/reject state at build time. Status columns and deck counts must read from the same review state."
```

#### canvas.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns
**While** a pack exists, **the system shall** leave its table, deck, memo and email exactly as they were built, **shall not** rebuild them when the redline changes afterwards, and **shall not** mark them as out of date, so what a person sent yesterday reads tomorrow as it read when they sent it.

```rule
id: canvas.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.the-redline-moves-under-a-built-pack]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "snapshots, silently"
  - pm:request-2026-11-18-chat-prd.md "A lawyer can send a deck that no longer matches the"
```

**This is the PM's own choice, and it cuts against her own goal.** Her PRD's fourth goal is that
outputs are derived from one source of truth so the memo, tracker, deck and email agree with the
redline as it stands — and after the redline moves they do not. She was offered the three ways
through this on 2026-11-18 (rebuild them, stale them with a banner, or leave them) and chose to
leave them, with nothing said. So **a person can send a deck that no longer matches the redline and
the product will not tell them**, and that is written here rather than discovered later. What
holds the four together at the moment of building is
canvas.r.a-packs-four-things-are-built-from-one-review-state; nothing holds them together after it.

```example
id: canvas.x.a-pack-is-built-and-opened
rules: [canvas.r.a-deal-review-pack-is-four-things-from-one-redline, canvas.r.the-packs-deck-is-five-slides-in-a-fixed-order, canvas.r.the-packs-email-says-the-high-risk-points-plainly, canvas.r.a-packs-four-things-are-built-from-one-review-state]
case: outside
states: []
given:
  - a redline with nine changes, of which the lawyer has accepted six and rejected one
when: she asks for the deal review pack
then:
  - four things are built from the review as it stands: an issues table, a deck, a summary memo and an email to the other side's contact
  - the memo opens in the editor; the table, the deck and the email wait on their own cards and open in their own surfaces
  - the deck reads title, where we stand, high risk, medium and low, next steps
  - the deck's counts and the table's statuses both say six accepted and one rejected, because both were built from the same state
  - the email gives the high-risk points in plain words, says the rest are in the margin, and reminds her to attach the redline from Export
  - read back: opening each card afterwards shows the same four, with the same counts
proof: none
```

```example
id: canvas.x.the-redline-moves-under-a-built-pack
rules: [canvas.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves]
case: outside
states: []
given:
  - the pack above, built when six changes were accepted and one rejected
when: the lawyer goes back to the redline and accepts two more, then reopens the deck and the table
then:
  - the deck still says six accepted and one rejected, and so does the table
  - neither says it is out of date, and nothing offers to rebuild them
  - the redline now stands at eight accepted, and nothing in the pack knows that
  - read back: the deck downloads as it was built, and a person reading it cannot tell from it that the redline has moved
proof: none
```


#### canvas.r.a-redline-opens-named-after-its-source · A redline opens in the editor named after the file it came from, and says underneath what it was reviewed against
**When** a redline is made, **the system shall** open it in the document editor under the name of the source file with "(Clavia redline)" after it, and **shall** show a note beneath the title naming the source file and the version of the playbook it was reviewed against, so a document that leaves the app says where it came from without anybody being asked.

```rule
id: canvas.r.a-redline-opens-named-after-its-source
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-is-read-and-worked-through]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.3 Open the redline in the editor, named `<file> (Clavia redline).docx`, with a note under the title naming the source file and playbook version."
```

#### canvas.r.every-redline-change-is-tracked-and-has-a-card · Every change is a tracked change, and each one has a card that shows the playbook position behind it
**The system shall** make every change of its own a tracked change, struck through where words go and underlined where they come, and **shall** give each one a card carrying the edit, a way to the playbook clause behind it with its position and its fallback, a Reject and an Accept; and **when** one is accepted, the card shall collapse to a line naming the clause and offering Undo.

```rule
id: canvas.r.every-redline-change-is-tracked-and-has-a-card
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-is-read-and-worked-through]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.4 Each change is a tracked change (red strike, green underline)."
```

**Nothing moves without a press.** This is the PRD's second cross-cutting requirement read onto the
redline: a change Clavia drafted is a proposal until somebody accepts it, and an accepted one can
be undone. The person's own edits are a different thing and are
canvas.r.the-persons-own-edits-are-a-second-author.

#### canvas.r.the-persons-own-edits-are-a-second-author · The person's own edits are tracked as a second author and export as their revisions
**While** Track changes is on, **the system shall** mark the person's own edits in a second author's colour, apart from Clavia's, and **shall** export them as revisions under that person's name, so a counterparty opening the file in Word sees who wrote what.

```rule
id: canvas.r.the-persons-own-edits-are-a-second-author
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-leaves-the-app]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.5 The user's own edits with Track changes on appear in a second author colour (blue)"
  - pm:request-2026-11-18-chat-prd.md "Export parity: what the panel shows is what exports, including the user's tracked edits as a separate author."
```

#### canvas.r.the-editor-says-what-every-playbook-position-did · The editor lists every playbook position and what became of it in this document
**The system shall** offer, from the editor, a list of every position in the playbook that was checked, each saying what became of it here — redlined, already matching, or not found in the document — so the positions that produced no change are as visible as the ones that did.

```rule
id: canvas.r.the-editor-says-what-every-playbook-position-did
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-is-read-and-worked-through]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.6 Context menu lists every playbook position with its status for this document (Redlined, Matches, Not found)."
```

**A position that was not found is the one that matters.** Running the prototype the PM saw a
review report that one position "wasn't found" with no way to see which, or to put our clause in —
her eighth prototype issue. This rule is why that list exists; what a person may then do about a
missing clause is not settled here.

#### canvas.r.the-review-can-be-taken-whole-or-undone-whole · The whole review can be accepted, rejected, copied or reset in one move
**The system shall** offer, from the editor, a way to accept every change at once, to reject every change at once, to copy the clean draft, to copy the issues as a summary, to look at the clean copy, and to put the review back as it was drafted, so a person who has read the whole thing is not made to press accept nine times.

```rule
id: canvas.r.the-review-can-be-taken-whole-or-undone-whole
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-is-read-and-worked-through]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review."
```

#### canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request · A redline leaves as Word with or without the marks, as PDF, or by being tagged to a request
**The system shall** let a redline leave the editor as a Word file either carrying its tracked changes or cleaned of them, as a PDF, or by being tagged to an Intake request chosen from a searchable list that offers the likely matches first.

```rule
id: canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-leaves-the-app]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request (searchable list with suggested matches first)."
```

**The picker needs something to tell two requests apart.** The PM's fifth prototype issue was that
tagging to "the Northwind request" offered two, both titled the same, with nothing between them;
she asked for a date, an owner or a status on the row. That is a finding of a later wave, and this
rule is what the tagging is for.

#### canvas.r.a-chat-edit-lands-as-the-next-numbered-change · An instruction typed in the chat lands as the next numbered change at the end of the list
**When** a person asks in the chat for a change to a redline, **the system shall** make it as a tracked change like any other, numbered next and placed at the end of the change list, so the review reads in the order it was built whoever asked for each part of it.

```rule
id: canvas.r.a-chat-edit-lands-as-the-next-numbered-change
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-chat-edit-joins-the-review]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "land as a new numbered tracked change at the end of the change list"
```

```example
id: canvas.x.a-redline-is-read-and-worked-through
rules: [canvas.r.a-redline-opens-named-after-its-source, canvas.r.every-redline-change-is-tracked-and-has-a-card, canvas.r.the-editor-says-what-every-playbook-position-did, canvas.r.the-review-can-be-taken-whole-or-undone-whole]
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

```example
id: canvas.x.a-redline-leaves-the-app
rules: [canvas.r.the-persons-own-edits-are-a-second-author, canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request]
case: outside
states: []
given:
  - the same redline, with Track changes on, and the lawyer has typed two sentences of her own into it
when: she exports it as Word with the marks kept, and then tags it to an Intake request
then:
  - her two sentences are in a second colour in the panel, apart from Clavia's changes
  - the exported file carries them as revisions under her name, beside Clavia's, so Word shows who wrote what
  - the tag offers a searchable list of requests with the likely matches first, and the one she picks takes the redline
  - read back: opening the exported file in Word shows two authors on the revisions, and the request she tagged holds the redline
proof: none
```

```example
id: canvas.x.a-chat-edit-joins-the-review
rules: [canvas.r.a-chat-edit-lands-as-the-next-numbered-change]
case: outside
states: []
given:
  - a redline with nine changes on it, three of them already accepted
when: the lawyer types "add a clause covering AI" in the chat
then:
  - the clause is drafted as a tracked change like the others, numbered tenth, at the end of the change list
  - the three accepted changes stay accepted and nothing is renumbered
  - read back: the change list reads one to ten in the order they were made, and the tenth is the AI clause, waiting to be accepted like any other
proof: none
```


#### canvas.r.the-panel-is-one-of-six-surfaces · The panel beside the chat is one of six surfaces, and every flow ends in one of them
**The system shall** open, beside a conversation, one of six panels and no other — a document editor, a table, a deck, an email, a calendar or an actionables inbox — so every flow ends the same way: a short answer in the chat, a card for each output, and the output itself open on the right, ready to edit, export, send or tag.

```rule
id: canvas.r.the-panel-is-one-of-six-surfaces
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-opens-in-the-document-editor]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "**Right-panel surfaces.** Six surfaces cover all 16 flows."
  - pm:request-2026-11-18-chat-prd.md "Every flow ends the same way: a short answer in chat, a card for each output, and the output open on the right, ready to edit, export, send or tag."
```

**This is the target and none of it is built**, which is the PM's own ruling of 2026-11-18: her
Chat PRD is what is wanted, and the pages already here stay as what is built. Today the column
holds a playbook or a request (canvas.f.kind), neither of which is one of the six; the six are on
[kinds-panel-surface.md](../kinds-panel-surface.md), all reading planned. Nothing on this page is
withdrawn on the strength of that, and a reader who wants today should read the rules around this
one rather than this one.

#### canvas.r.the-chat-narrows-and-the-panel-takes-the-rest · When a panel opens the chat narrows to about a third, and the panel can take the whole window or close
**When** a panel opens beside a conversation, **the system shall** narrow the chat to about 38 per cent of the space, never below 360 nor above 520 pixels, and give the panel the rest; and **shall** let the person expand the panel to the full width with the chat hidden, or close it and give the chat the space back.

```rule
id: canvas.r.the-chat-narrows-and-the-panel-takes-the-rest
ears: event
uses: [canvas.f.expanded]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-opens-in-the-document-editor]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "When an output opens, the chat narrows to about 38% (360 to 520 px) and the right panel takes the rest. The panel can expand to full width (chat hidden) or close."
```

#### canvas.r.below-960-pixels-the-panel-takes-the-screen · On a narrow window the rail hides and the panel becomes a full-screen sheet
**While** the window is narrower than 960 pixels, **the system shall** hide the rail and show the panel as a full-screen sheet, with the conversation's cards below the page rather than beside it, so a panel is never squeezed into a column too narrow to work in.

```rule
id: canvas.r.below-960-pixels-the-panel-takes-the-screen
ears: state
uses: [canvas.f.expanded]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-narrow-window-takes-the-whole-screen]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "Responsive: below 960 px the rail hides and the panel becomes a full-screen sheet with cards below the page."
```

```example
id: canvas.x.a-redline-opens-in-the-document-editor
rules: [canvas.r.the-panel-is-one-of-six-surfaces, canvas.r.the-chat-narrows-and-the-panel-takes-the-rest]
case: outside
states: []
given:
  - a lawyer sends an NDA and the NDA playbook from the composer, in a window 1440 pixels wide
when: the reply comes back and its redline card is pressed
then:
  - the document editor opens on the right, one of the six and the one seven of the eleven jobs end in
  - the chat narrows to about 550 pixels, which is 38 per cent of the window, and the editor takes the rest
  - pressing Expand hides the chat and gives the editor the whole window; pressing Close gives the chat its width back
  - read back: the conversation is unchanged either way, and the card still reopens the same editor
proof: none
```

```example
id: canvas.x.a-narrow-window-takes-the-whole-screen
rules: [canvas.r.below-960-pixels-the-panel-takes-the-screen]
case: outside
states: []
given:
  - the same conversation, in a window 820 pixels wide
when: the redline card is pressed
then:
  - the rail hides and the editor fills the screen as a sheet
  - the conversation's cards sit below the page rather than beside it, so the thread is still reachable by scrolling
  - read back: widening the window past 960 puts the rail back and the editor beside the chat again, with nothing lost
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
questions: [q.chat-three-card-kinds-leave-the-chat, q.canvas-which-card-kinds-open-beside-the-conversation]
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
status: answered
answer: answered in part, and the part she answered is not the part that was asked. Put the five card kinds to her, she said pm:answers.md "make the agent hallucination proof" - which settles the doc card, the kind declared in the book and never produced: a card names only a thing that really exists, carried as canvas.r.a-card-never-names-a-thing-that-was-not-made. Which kinds open beside the conversation and which navigate away she did not say, so that half is open again as q.canvas-which-card-kinds-open-beside-the-conversation and today's behaviour stands meanwhile
```

```question
id: q.canvas-which-card-kinds-open-beside-the-conversation
blocks: [canvas.r.the-canvas-follows-the-flow]
ask: Of the card kinds a bot turn can name, the canvas opens the playbook and the request beside the conversation; a template or a contract navigates to its own page instead, which closes the canvas and the conversation with it. Asked about this on 2026-11-18 you answered the doc card half - the agent may not name a thing it did not make - and not this half. Should a template and a contract open beside the conversation too? Put to the PM on 2026-11-18 she declined it and handed it to the developers: pm:answers.md "leave it to devs". So this is theirs to settle, and until they do, today stands - the playbook and the request open beside the conversation, a template and a contract navigate away and take the canvas with them.
options: [yes, both open in the canvas, so nothing the chat points at costs the conversation; no, but a card that is about to navigate says so before it goes; no, and navigating stops closing the canvas, so the conversation is still there when you come back; as today, and the book says plainly that the canvas follows the flow for two kinds and not the others]
recommended: yes, both open in the canvas, so nothing the chat points at costs the conversation
default_if_no_answer: yes, both open in the canvas, so nothing the chat points at costs the conversation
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
