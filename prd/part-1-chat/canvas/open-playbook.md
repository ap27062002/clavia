---
id: canvas.open-playbook
kind: action
thing: canvas
verb: domain
title: Open a playbook in the canvas
feature: feat.chat-canvas.scope.two-kinds
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.bot-turn.artifact-card, screen.thread-screen.artifact-shortcut, screen.playbook-chat.open-playbook, screen.canvas.edit-with-chat, screen.playbooks-list-screen.open-playbook, screen.project-page.open-playbook, screen.playbook-chat.reply-card]
started_by: []
touches: [canvas.l.playbook]
writes_fields: [canvas.f.kind, canvas.f.id, canvas.f.vi, canvas.f.route, canvas.f.from-list, canvas.f.expanded]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Open a playbook in the canvas

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-open-playbook.md](../../answers/canvas-open-playbook.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Puts a playbook in the canvas: beside a conversation when it is opened from a turn's card or the
thread header's shortcut, or full screen over a list when it is opened from the Playbooks address,
from the playbook's link or from a project page's own item. It writes the kind, the handle, the page it belongs to and whether it came
from a list, and it always starts at the latest version. What the panel then draws is the live
playbook editor, which is part-2-playbooks and not written.

## 2. Rules

#### canvas.open-playbook.r.ties-the-canvas-to-the-page-it-opened-on · A playbook canvas belongs to the page it was opened on
**When** a playbook is opened in the canvas, **the system shall** record the address the router is on at that moment as the page the canvas belongs to, so the canvas lives beside that one conversation or that one list and is closed by a move to any other page.

```rule
id: canvas.open-playbook.r.ties-the-canvas-to-the-page-it-opened-on
ears: event
uses: [canvas.f.route, canvas.f.kind, canvas.f.id]
cases: []
states: [canvas.s.beside]
status: today
decision: none
questions: []
examples: [canvas.open-playbook.x.ties-the-canvas-to-the-page-it-opened-on]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "set({ open: { artifact, vi: null, route, fromList, published"
  - fe:clavia/chat/ThreadScreen.tsx "if (state) openArtifact(state, { route: pathname })"
```

#### canvas.open-playbook.r.always-starts-at-the-latest-version · Opening a playbook always starts at the latest version
**When** a playbook is opened in the canvas, **the system shall** put the version being read back to the latest, so a person who was reading an older version of one playbook and then opens another is not left on a version number that belongs to the one before. The owner then sees the latest; anyone else is shown the published version, until they pick another from the version list. **While** the canvas is read-only — while it reads anything other than the owner's latest (canvas.set-version.r.an-older-version-is-read-only) — **the system shall** mark the version being read in the canvas's header as v\<n\>, its number, the same number the Playbooks list's Version column shows for that playbook.

```rule
id: canvas.open-playbook.r.always-starts-at-the-latest-version
ears: event
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: decided
decision: dec.2026-11-29.a-read-only-playbook-shows-its-version
questions: []
examples: [canvas.open-playbook.x.always-starts-at-the-latest-version]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "set({ open: { artifact, vi: null, route, fromList, published"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const current = viewedVersionIndex({ requested: open.vi, owner, published: pb.published ?? null, last })"
  - fe:clavia/playbooks/playbookModel.ts "export function viewedVersionNumber(args: { fallback: number; index: number | null; versions: PlaybookVersion[] }): number {"
```

**A read-only canvas marks the version it is reading, so the canvas and the list agree.** Whoever is
not the owner is shown the published version (canvas.open-playbook.r.a-list-opens-it-full-screen and
`viewedVersionIndex`), and the Playbooks list's Version column names that same published number
(obj-lb-playbook.r.the-list-figures), so the header mark is that number and never a second one worked
out another way: `viewedVersionNumber` takes the number the list's own cell reads
(`listedVersionNumber`) as its fallback, so the two screens cannot drift
(dec.2026-11-29.a-read-only-playbook-shows-its-version). The mark is drawn only where the version
switcher is not: a canvas with two versions to switch between, and the owner on the full page, reach
the same number from the switcher's own face instead (screen.canvas.version-history), and an owner on
their own newest sees no mark at all, since the newest is what they edit. A playbook that has never
been published is read as the live draft by anyone let in, so its mark is the draft's own number.

#### canvas.open-playbook.r.a-list-opens-it-full-screen · Opened from a list, a playbook takes the whole view and remembers the list
**When** a playbook is opened from the Playbooks address, from its link `/playbooks/<name>/details`, or from a project page's own item, **the system shall** open it full screen over the list and mark it as having come from a list, so the header shows a way back instead of the kind mark, closing it returns to the Playbooks list, and the full-screen control is not drawn at all — for the owner, Edit with Chat is drawn in its place, as a separate control of its own. **If** the playbook was just deleted from this list, and the list still hides it, **then the system shall** not open it and shall go to the Playbooks list instead. A delete has had no Undo since 2026-11-14 (feat.playbooks-archive-and-delete.scope.undo).

```rule
id: canvas.open-playbook.r.a-list-opens-it-full-screen
ears: event
uses: [canvas.f.from-list, canvas.f.expanded]
cases: []
states: [canvas.s.full-screen]
status: today
decision: none
questions: []
examples: [canvas.open-playbook.x.a-list-opens-it-full-screen]
proofs: []
sources:
  - fe:clavia/screens/PlaybooksScreen.tsx "openArtifact(playbookArtifact(playbookId), { route: pathname, full: true, fromList: true })"
  - fe:clavia/screens/PlaybooksScreen.tsx "full: true, fromList: true"
  - fe:clavia/screens/PlaybooksScreen.tsx "if (gone) return <Navigate"
  - fe:clavia/projects/ProjectPage.tsx "openArtifact(playbookArtifact(it.ref), { route: `/playbooks/${it.ref}`, full: true, fromList: true })"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const full = (open.fromList && expanded)"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (open.page || open.fromList) navigate('/playbooks')"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{!full && !open.page && ("
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{full && canOpenChat && !renaming && ("
```

**The two controls swap, they do not change jobs.** The full-screen control is drawn only while the
canvas is not both from a list and full screen (`:459`), and Edit with Chat only while it is and the
person is the owner (`:399`), so on a canvas opened from a list the first is absent and, for the
owner, the second is present. Anyone else sees neither: the link page and a playbook shared with
them are read-only, and their way to a copy is Clone. Neither
one shrinks the canvas: such a canvas can never be put beside anything at all, which is
canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, and the branch of
the playbook's toggle that would have made the full-screen control open the conversation is
unreachable dead code.

A project page's item is the odd one of the two: it navigates to `/playbooks/<id>` **and** opens the
canvas for that same address in the same handler, so the open does not depend on the Playbooks
address's own mount effect running. Both land in the same place.

#### canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation · Edit with Chat moves the canvas from the list to the playbook's conversation
**When** the owner chooses Edit with Chat on a playbook that was opened full screen from a list, **the system shall** navigate to that playbook's own conversation, making it if there is none yet, and open the playbook again for that conversation's address, so the canvas survives the move that would otherwise close it; and **if** the person is not the owner, **then the system shall** offer them no Edit with Chat at all — neither the header nor the Playbooks list's row menu draws it — and a press that reaches the handler anyway shall do nothing; the playbook's chat address, reached by a link or a typed address, says instead that only the owner can start a chat on it, and to clone it first.

```rule
id: canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation
ears: complex
uses: [canvas.f.route, canvas.f.from-list]
cases: [outside]
states: [canvas.s.full-screen, canvas.s.beside]
status: today
decision: none
questions: []
examples: [canvas.open-playbook.x.edit-with-chat-moves-the-canvas-to-the-conversation]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!canOpenChat || archived) return"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const id = playbookThread(pb)"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const route = `/chat/${id}`"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "openArtifact(playbookArtifact(pb.id), { route })"
  - fe:data/playbookAccess.ts "if (canEdit(row, viewer)) return { path: playbookPath(row.playbook_key), edit: true }"
  - fe:clavia/playbooks/PlaybookChatGate.tsx "{OWNER_ONLY_CHAT}"
  - fe:data/playbookAccess.ts "Only the owner of this artifact can start a chat on it. Clone it first."
```

**This is the one way in that is two actions and not one.** The control makes or finds the
conversation (chat-thread.playbook-thread) and then opens the canvas for it, and the second depends
on the first having given it an address. The plan for this part had the first starting the second;
it does not — the handler calls both in turn, and the maker of the conversation never touches the
canvas, so the screens page's cell for this control names two actions rather than one. The maker
always gives an address now: it returns the conversation it finds, or makes one
(`fe:clavia/chat/chatStore.ts "if (get().threads.some((t) => t.id === id)) return id"`). Since
2026-10-31 no screen offers the control to anyone but the owner, so the refusal in words is the chat
address's own gate and not this control's.

#### canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet · A playbook in the copilot's own canvas wears the ruled-sheet mark
**When** the agent opens a playbook in the copilot's own canvas from a chat, **the system shall** head that canvas with the Playbooks list's ruled-sheet mark beside the playbook's name, not the platform's blue playbook image; **where** the copilot shows a playbook's image anywhere else, it **shall** wear the same ruled-sheet mark.

```rule
id: canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet
ears: event
uses: []
cases: []
states: [canvas.s.beside]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-open-playbook-copilot-canvas-mark]
examples: [canvas.open-playbook.x.the-copilot-canvas-wears-the-ruled-sheet]
proofs: []
sources:
  - pm:answers.md "wear the Playbooks list's ruled sheet, not the platform's blue playbook image"
```

## 3. Examples

```example
id: canvas.open-playbook.x.ties-the-canvas-to-the-page-it-opened-on
rules: [canvas.open-playbook.r.ties-the-canvas-to-the-page-it-opened-on]
case: outside
states: [canvas.s.beside]
given:
  - Priya is reading conversation C1, whose address is `/chat/ses-nda`
  - a bot turn in C1 cards playbook PB-1
when: Priya clicks the card, and then opens conversation C2 from the rail
then:
  - PB-1 opens beside C1, with `/chat/ses-nda` recorded as the page it belongs to
  - moving to C2 closes the canvas, because C2's address is not the one recorded
  - nothing is carried into C2, so C2 opens with no canvas even though it is the same playbook's chat
  - read back: pressing Back to `/chat/ses-nda` shows C1 with no canvas beside it, because nothing kept the one that was open
proof: none
```

```example
id: canvas.open-playbook.x.always-starts-at-the-latest-version
rules: [canvas.open-playbook.r.always-starts-at-the-latest-version]
case: outside
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas and Priya has picked version 3 of its five from the version menu
  - the same conversation has a later turn carding playbook PB-2
when: Priya clicks the card for PB-2
then:
  - PB-2 opens at its own latest version
  - the read-only mark that version 3 of PB-1 put on the canvas is gone
  - nothing remembers that PB-1 was being read at version 3
  - read back: the version tag on PB-2's header reads PB-2's newest version number
proof: none
```

```example
id: canvas.open-playbook.x.a-list-opens-it-full-screen
rules: [canvas.open-playbook.r.a-list-opens-it-full-screen]
case: outside
states: [canvas.s.full-screen]
given:
  - Priya is on the Playbooks list
when: Priya opens playbook PB-1, so the address becomes `/playbooks/PB-1`
then:
  - PB-1 fills the view, with the list behind it
  - the header shows a back arrow rather than the playbook mark, and Close goes back to the Playbooks list
  - the full-screen control is not on the header at all, because the canvas is already full screen and came from a list; Priya owns PB-1, so Edit with Chat is there instead
  - read back: reloading `/playbooks/PB-1` opens PB-1 full screen over the list again
proof: none
```

```example
id: canvas.open-playbook.x.edit-with-chat-moves-the-canvas-to-the-conversation
rules: [canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation]
case: outside
states: [canvas.s.full-screen, canvas.s.beside]
given:
  - playbook PB-1 is full screen, opened from the Playbooks list
when: Priya chooses Edit with Chat
then:
  - PB-1's own conversation opens, and PB-1 is in the canvas beside it rather than over it
  - the canvas is now tied to the conversation's address, so a move back to the list would close it
  - had Priya not owned PB-1, there would have been no Edit with Chat on its header or on its row in the list, only Copy link and Clone
  - read back: the address is PB-1's conversation, `/chat/pb-ses-PB-1`, and reloading it puts PB-1 in the canvas beside that address again
proof: none
```

```example
id: canvas.open-playbook.x.the-copilot-canvas-wears-the-ruled-sheet
rules: [canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet]
case: n/a: the main path, not a case
states: [canvas.s.beside]
given:
  - Priya, a lawyer, is in a chat with Clavia, and the Mutual NDA Negotiation Playbook exists
when: Priya asks Clavia to open the Mutual NDA Negotiation Playbook, and the copilot opens it in its own canvas
then:
  - the canvas header shows the ruled-sheet mark beside "Mutual NDA Negotiation Playbook", the same mark as on the Playbooks list
  - the platform's blue playbook image is not on screen
  - read back: Priya opens the Playbooks list, and the row for the Mutual NDA Negotiation Playbook wears the same ruled-sheet mark
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| canvas.open-playbook~canvas.l.playbook | canvas.l.playbook | keep | nothing happens to the playbook: opening it in the canvas writes a handle into the browser's memory and touches no record. The panel then reads the playbook live, which is a read and is part-2-playbooks', and if nothing reads back the canvas keeps the handle and the panel says the playbook is gone | canvas.r.the-frame-never-checks-what-it-points-at | today | see canvas.r.the-frame-never-checks-what-it-points-at |

## 5. People part way through
None: the canvas has no part-way state and reaches none (see part-1-chat/canvas/00-about.md sections
4 and 5), so opening a playbook in it leaves nobody's wait started or ended. What a playbook's own
versions and reviews put people part way through is part-2-playbooks', which is not written.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.open-playbook.k.same-time | same-time | canvas.r.one-at-a-time |
| canvas.open-playbook.k.copy | copy | n/a: a canvas is never copied; opening a second thing replaces the first, and there is no second canvas to copy into |
| canvas.open-playbook.k.outside | outside | canvas.open-playbook.x.edit-with-chat-moves-the-canvas-to-the-conversation |
| canvas.open-playbook.k.who-may | who-may | canvas.r.who-may |
| canvas.open-playbook.k.time | time | n/a: the canvas opens at once and nothing about it is timed; the display pace the chat's turns play out at is a chat rule and reaches no canvas field |
| canvas.open-playbook.k.changed-while-open | changed-while-open | n/a: the frame keeps a handle and never a record (canvas.r.the-frame-never-checks-what-it-points-at), so nothing another writer does to the playbook reaches the five values this action writes. **The playbook behind the panel is a different matter, and this is the one canvas page where another writer is real:** the panel hands the record to the live playbook editor, which writes every clause edit to the stored clause table. That editor is built for exactly this case — the draft is re-seeded from the records only while nothing is dirty and no write is in flight (`fe:clavia/playbooks/usePlaybookEditor.ts "A refetch must never clobber what someone is typing"`), so another writer's change appears when the person has no unsaved edits and is held off while they have. Opening a second thing starts its editor fresh rather than carrying the first one's draft across, which is canvas.r.one-at-a-time |
| canvas.open-playbook.k.input-while-busy | input-while-busy | n/a: the open writes one browser store and calls nothing, so there is no call of its own to be busy during. Pressing a second card while the panel's own read or save is in flight replaces the frame at once and is not refused: the panel is keyed on what is open (`fe:clavia/artifact/ArtifactViewer.tsx "const key = getArtifactRemountKey(artifact)"`), so it starts again on the new handle, the old editor's pending save is flushed as it unmounts, and no answer meant for the old handle lands in the new panel |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.open-playbook.t.shortcut | screen.thread-screen.artifact-shortcut | Open \<the thing's name\> | the shortcut is the header's way to the last thing the conversation produced or pointed at, and it opens the canvas only when that thing is a playbook, a request or, under the Templates request of 2026-11-26, a template (canvas.open-template; today's code still sends a template away); for a contract the same control leaves the conversation instead (chat-turn.r.two-card-kinds-leave-the-chat), which the label does not say | canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card | no |
| canvas.open-playbook.t.playbook-chat-shortcut | screen.playbook-chat.open-playbook | Open \<the playbook's name\> | true, and it is the same control and the same words the conversation's own header draws (canvas.open-playbook.t.shortcut): the playbook comes back beside that chat at its latest version, and the address does not change. It needs no card to have arrived, because this chat is about one playbook | canvas.open-playbook.r.always-starts-at-the-latest-version | yes |
| canvas.open-playbook.t.gone | screen.playbooks-list-screen.open-playbook | This playbook no longer exists. | true, and it is the only thing the person is told: the canvas stays open with the handle in it, and nothing closes it. This phase a person meets it through the address /playbooks/<key> of a playbook that is gone; the reply-card way in comes only from chat-store conversations no screen reaches | canvas.r.the-frame-never-checks-what-it-points-at | yes |
| canvas.open-playbook.t.back-to-playbooks | screen.canvas.edit-with-chat | Open the conversation and change this | true. The control is drawn for the owner only, on the header and on the list's row menu alike, so nobody else can reach it from a screen | canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation | yes |

## 8. Open questions
None of its own. The two that reach this page are asked on
part-1-chat/canvas/00-about.md: q.chat-three-card-kinds-leave-the-chat, which decides whether the
card that starts this action should start it for all five kinds, and
q.canvas-playbook-panel-and-the-chat-read-two-stores, which decides which records the playbook
beside a conversation is meant to be.

```question
id: q.canvas-open-playbook-copilot-canvas-mark
blocks: [canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet]
ask: When the agent opens a playbook in the copilot's own canvas, which mark heads it: the Playbooks list's ruled sheet, or the platform's blue playbook image?
options: [wear the Playbooks list's ruled sheet, as the playbook cards in a reply already do (recommended); keep the platform's blue playbook image]
recommended: wear the Playbooks list's ruled sheet, as the playbook cards in a reply already do
default_if_no_answer: wear the Playbooks list's ruled sheet, as the playbook cards in a reply already do
door: two-way
level: edge
who: [product]
status: answered
answer: the ruled sheet, the recommended option — pm:answers.md "wear the Playbooks list's ruled sheet, not the platform's blue playbook image". Atlas LB-627 "Icon for playbook wrong", filed by Nishtha Sharma (QA): current, the blue file icon in the canvas header; expected, the plain ruled sheet. Sujal Aggarwal took the ticket on 2026-11-13.
```
