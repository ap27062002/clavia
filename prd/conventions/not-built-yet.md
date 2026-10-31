---
id: conv.not-built-yet
kind: conventions
title: A control that is not built yet, and how to tell the three shapes apart
status: draft
old_ids: []
---

# A control that is not built yet, and how to tell the three shapes apart

## 1. What it covers

Every screen that draws a control a person can press which does not do the thing its words name.
The master chat is full of them: of the 81 rows on
[screens/part-1-chat.md](../screens/part-1-chat.md), **twelve do nothing at all** and three more
change only what is on their own screen. This page is the one home for what the book owes a reader
about such a control, so that fifteen rows can cite a rule instead of fifteen rows each arguing the
point.

It covers the shape of the admission, not the behaviour that is missing. What a particular control
ought to do once it is built is a question on the page of the row it blocks, never a rule here.

**Four shapes, and the difference between the first three is what the person finds out.** The book
must not flatten them into one phrase like "not implemented", because they fail a person in
different ways:

1. **A stub that admits it.** The control is pressed, a message appears naming what it is waiting
   for, and nothing changes. The person learns, at the moment they tried, that the thing is not
   built. This is the kindest of the three and the one the chat uses most.
2. **A control that changes only what is on screen.** The control is pressed, something visibly
   moves — a tick goes on, a name on a button changes — and nothing downstream reads it. The person
   is given positive feedback that their choice landed. It did not. This is worse than a stub,
   because the feedback is a false confirmation rather than an admission.
3. **A control with no handler at all.** The control is pressed and nothing happens: no message, no
   change, no page. The person cannot tell a broken build from a thing that was never wired, and
   will press it again. This is the worst of the three, and there is exactly one of it in the chat.

4. **An element reserved for something unbuilt**, which is **not** a control at all: it draws
   nothing and takes no press. It gets no control row, because a row on a screens index is a promise
   that a person can find the thing, and nobody can find an element that draws nothing. It is named
   in prose with its line and asked about as a question. The chat has one: the empty slot in the
   conversation's header (fe:clavia/chat/ThreadScreen.tsx:513 "<div className=").

One rule each, below, and the fourth is the one to read if you are about to add a row for something
you cannot see on screen.

## 2. Rules

#### conv.not-built-yet.r.a-stub-says-what-it-waits-for · A stub says what it is waiting for, and changes nothing
**When** a person presses a control whose work is not built, **the system shall** show a message naming the thing it is waiting for, and **shall not** change any record, any list or anything else on the screen — so a person is told at the moment they tried, rather than left to work it out.

```rule
id: conv.not-built-yet.r.a-stub-says-what-it-waits-for
ears: event
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [conv.not-built-yet.x.a-stub-says-what-it-waits-for]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx:139 "Retry comes with a live model."
  - fe:clavia/chat/ThreadScreen.tsx:243 "Editing a sent message comes with a live model."
  - fe:clavia/chat/Composer.tsx:464 "File upload comes with the Vault, in a later phase."
```

**Eight controls of the master chat are stubs of this shape, and they show seven different
sentences.** The exact words, because a reader checking the screen against the book needs them
verbatim and because the repetitions are themselves a finding:

| the words shown | the control that shows them | source |
|---|---|---|
| Retry comes with a live model. | screen.bot-turn.retry | fe:clavia/chat/ThreadScreen.tsx:139 "Retry comes with a live model." |
| Editing a sent message comes with a live model. | screen.user-turn.edit | fe:clavia/chat/ThreadScreen.tsx:243 "Editing a sent message comes with a live model." |
| File upload comes with the Vault, in a later phase. | screen.composer.upload-file | fe:clavia/chat/Composer.tsx:464 "File upload comes with the Vault, in a later phase." |
| No files in this conversation yet. | screen.thread-screen.more-view-files, and only while the conversation has carded nothing | fe:clavia/chat/ThreadScreen.tsx:543 "No files in this conversation yet." |
| Marked unread. | screen.title.mark-unread | fe:clavia/chat/ThreadScreen.tsx:318 "run: () => toast('Marked unread.')" |
| Moving chats into projects comes with the project page. | screen.thread-screen.more-move-to-project, and again from screen.bot-turn.more-move-to-project | fe:clavia/chat/ThreadScreen.tsx:560 "Moving chats into projects comes with the project page." · fe:clavia/chat/ThreadScreen.tsx:148 "Moving chats into projects comes with the project page." |
| Adding chats to projects comes with the project page. | screen.title.add-to-project | fe:clavia/chat/ThreadScreen.tsx:329 "Adding chats to projects comes with the project page." |

**Three of the eight are going.** Putting a chat in a project is dropped from every menu, in every
wording, until the Projects part is written
(pm:answers.md:62 "drop it everywhere until the Projects part is written, so no menu offers it in any wording"),
which takes screen.thread-screen.more-move-to-project, screen.bot-turn.more-move-to-project and
screen.title.add-to-project with it, and with them two of the seven sentences above. The rows and the
sentences stay in the book until the code catches up, because a person can still press all three
today; each row on the screens index is marked as a control the PM has decided to take away.

**Four controls left this table on 2026-10-31.** Share now opens a share dialog, which is the second
shape and not this one (conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen). And the
two `Pinned.` items and the one `Archived.` item, which had confirmed in the past tense something that
was never done, are now drawn off in a conversation of the chat store: each is shown, cannot be
picked, and gives its reason as its tooltip
(fe:clavia/chat/ThreadScreen.tsx:555 "disabled: true, why: 'Send a message first. A chat is saved, and can be pinned or archived, once it has one.'").
In a conversation the agent answers, the same three items act on the platform case behind it
(fe:clavia/chat/caseControls.tsx:84 "pinned ? 'Chat unpinned.' : 'Chat pinned.'"). **The reason is not
true where it is shown.** A conversation of the chat store already has a message in it, and sending
another does not save it or make the three items pickable, because nothing in this surface is kept
(chat-thread.r.nothing-is-stored); the tooltip is written for a new agent conversation before its
first reply. That leaves one behaviour still offered from three menus under two different wordings,
Moving and Adding (q.chat-move-to-project-says-two-things), recorded as what it is and not written as
if the control worked.

#### conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen · A control whose choice reaches nothing still looks as if it landed
**While** a control records a choice that nothing outside its own screen ever reads, **the system shall** be understood to have changed nothing a person can act on, however plainly the screen confirms the choice — and the book shall say on that control's own row that the choice reaches nothing, because the screen itself says the opposite.

```rule
id: conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen
ears: state
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [conv.not-built-yet.x.a-control-that-changes-only-what-is-on-screen]
proofs: []
sources:
  - fe:clavia/chat/Composer.tsx:524 "setModel(m.id)"
  - fe:clavia/chat/Composer.tsx:242 "const submit = () => {"
  - fe:clavia/chat/Composer.tsx:338 "onClick={() => setApps((xs) => xs.map"
  - fe:clavia/chat/ShareChat.tsx:524 "Sharing is not live yet: these choices stay in this browser and give nobody access."
```

Three controls of the master chat are this shape. The first two confirm a choice in words that make a
claim about the workspace rather than about the box. **Both went to the developers on 2026-10-29**, so this
rule is the record of what they do and not of what they should do: whether the model picker stays,
carries the choice onto the record, or comes out is theirs
(pm:answers.md:58 "whether the picker stays, carries the choice onto the record, or comes out is theirs to settle"),
and so is what the Apps menu shows and whether it claims anything about being connected
(pm:answers.md:57 "what the Apps menu shows and whether it claims anything about being connected is theirs to settle").
Both were put as product choices about what a person reads, and both were left with the developers
knowingly.

- **screen.composer.model-pick.** Six models are offered, the chosen one is ticked, and the button
  keeps its name on screen (fe:clavia/chat/Composer.tsx:510 "{MODELS.find((m) => m.id === model)!.n}").
  The function that sends the message never reads the choice, so every message is answered the same
  way whichever model is showing (chat-thread.ask.r.the-model-choice-never-reaches-the-turn). What
  should happen instead is q.chat-model-picker-does-nothing.
- **screen.composer.app-toggle.** Five apps are toggled and the menu above them counts them:
  `<n> connected` (fe:clavia/chat/Composer.tsx:476 "connected"). Four of the five arrive ticked, with
  only Google Drive off (fe:clavia/chat/Composer.tsx:82 "id: 'drive', name: 'Google Drive', on: false"),
  so a box that has never been touched already claims four connections. Nothing outside that menu
  reads the toggles and the whole set is forgotten when the box is next drawn
  (chat-thread.ask.r.the-apps-menu-connects-nothing). **Connected is a claim about the workspace**,
  and it is being made by five pieces of state that live for as long as one box is on screen. What a
  tick should mean is q.chat-apps-toggles-connect-nothing.
- **screen.thread-screen.share.** Since 2026-10-31 Share opens a share dialog: people with access and
  their roles, general access, a note to the people added, and the link. The button then wears the
  answer, a lock, a building or a globe, with `Shared · <who>` as its tooltip
  (fe:clavia/chat/ShareChat.tsx:548 "title={saved?.published ? `Shared · ${scopeSummary(saved)}` : 'Only the people here can view this chat'}").
  Nothing outside the dialog reads any of it: the choices are kept in this browser for as long as the
  page is open and grant nobody access. Unlike the other two, **the dialog says so in its own words**,
  under its choices (fe:clavia/chat/ShareChat.tsx:524 "Sharing is not live yet: these choices stay in this browser and give nobody access."),
  and adding a person says nobody was sent anything
  (fe:clavia/chat/ShareChat.tsx:395 "Added here. Sharing is not live yet, so nobody was sent anything."). So it
  is this shape with the admission of the first shape attached. What it must become is
  chat-thread.r.only-the-starter-may-read-it: sharing is the grant the starter makes, and it is still
  not built.

#### conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three · A control with nothing bound to it tells a person nothing at all
**When** a person presses a control that has no handler bound to it, **the system shall** be understood to have left them unable to tell a control that is not built from one that is broken — so the book shall never write such a control as working, shall say on its row that nothing is bound to it, and shall carry a question naming what it should do.

```rule
id: conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three
ears: event
uses: []
cases: []
states: []
status: today
decision: none
questions: [q.chat-see-all-has-no-screen]
examples: [conv.not-built-yet.x.a-control-with-no-handler-is-the-worst-of-the-three]
proofs: []
sources:
  - fe:clavia/Shell.tsx:164 "<button className="
  - fe:clavia/Shell.tsx:165 "See All"
```

One control in the master chat is this shape: screen.rail.history-see-all. Its two lines carry a
class, a type and its words, and no handler of any kind — not a navigation, not a message. It is
drawn beside a fold that since 2026-10-31 holds the person's recent conversations with the agent as
well as the written ones, so there is now a tail it could open on, and still nothing it opens.

Unlike the reserved slot, **this one has a settled answer**: q.chat-see-all-has-no-screen is answered
below, and a History screen is to be built
(pm:answers.md:63 "a History screen is built, and its design is the developers' call"). So the
control stops being an open product question and becomes an owed screen, and the rule above stops
applying to it the moment that screen exists. It is the only one of the four shapes in this chapter
whose instance has somewhere definite to go.

#### conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row · An element held back for something unbuilt draws nothing, and is not a control
**While** a screen reserves an element for something that is not built, **the system shall** draw nothing in it whatever — no words, no placeholder, no outline — and **shall not** make it answer a press; and because there is then nothing a person can find or act on, such an element is named in the book's prose with its line and is given **no control row**, since a row on a screens index is a promise that a person can find the thing it names.

```rule
id: conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row
ears: state
uses: []
cases: []
states: []
status: today
decision: none
questions: [q.chat-presence-is-empty]
examples: [conv.not-built-yet.x.a-reserved-element-draws-nothing-and-gets-no-row]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx:513 "<div className="
```

This is the fourth shape, and it is the only one of the four that is **not** a control. The master
chat has exactly one: the slot in the conversation's header between the name and the price. It holds
nothing, has no handler, and no rule in `clavia.css` names its class, so it occupies no space and
draws no mark — which is why it is right that it has no row on
[screens/part-1-chat.md](../screens/part-1-chat.md) and why giving it one would be the mistake. The
rule is worth writing all the same, because the alternative a screen could have taken — an outline,
or the word nobody — would have told every reader that something was missing from their own view of
a conversation that is in fact complete.

**This rule is the record of today and not a requirement, and the difference matters here.**
q.chat-presence-is-empty, asked below, was answered on 2026-10-29 by handing the choice to the
developers: removing the slot, showing who is reading, or showing the answering agent are theirs to
settle (pm:answers.md:60 "whether the reserved slot is removed, shows who is reading, or shows the answering agent is theirs to settle").
So nobody has said what should appear there. It was put to the PM that a reserved slot is a **thing a
person sees**, different in kind from a storage mechanism, and that leaving it with the developers
puts a product choice in an engineer's hands; the delegation was made with that in front of them, and
recording that is part of recording the answer. Read this rule as what the slot does now — which is
nothing, correctly — and not as the book agreeing that nothing is what it should do.

## 3. Examples

```example
id: conv.not-built-yet.x.a-reserved-element-draws-nothing-and-gets-no-row
rules: [conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row]
case: "n/a: a convention that holds on every screen, not a case"
states: []
given:
  - Priya opens a conversation she is the only reader of
when: she reads the header, and then looks for the slot in the book's screens index
then:
  - the header shows the conversation's name, its price and its Share button, with no gap, outline or placeholder between them
  - nothing in the header answers a press except the controls that have rows
  - the screens index lists no control for the slot, and names it in prose with its line instead
  - Priya is never given the impression that something is missing from her view of the conversation
proof: none
```

```example
id: conv.not-built-yet.x.a-stub-says-what-it-waits-for
rules: [conv.not-built-yet.r.a-stub-says-what-it-waits-for]
case: "n/a: a convention that holds on every screen, not a case"
states: []
given:
  - Priya is reading a conversation with one finished reply
when: she presses Retry under that reply
then:
  - a message reads "Retry comes with a live model."
  - the reply is unchanged and no second reply is added
  - the conversation's list of turns is the length it was
  - Priya knows, without asking anybody, that retrying is not built yet
proof: none
```

```example
id: conv.not-built-yet.x.a-control-that-changes-only-what-is-on-screen
rules: [conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen]
case: "n/a: a convention that holds on every screen, not a case"
states: []
given:
  - Priya is in a conversation, with the ask box docked under it
  - the model button reads Auto, and the Apps menu arrives with four of its five ticked and reads 4 connected, Google Drive being the one that is off
when: she picks Qwen 3 from the model menu, turns Google Drive on, and sends a message
then:
  - the model button reads Qwen 3 and the Apps menu reads 5 connected
  - the message is answered exactly as it would have been with Auto showing and Drive off
  - nothing the reply carries names Qwen 3 or Google Drive
  - no connector anywhere in the workspace changed, and the menu is back to its starting four the next time a box is drawn
proof: none
```

```example
id: conv.not-built-yet.x.a-control-with-no-handler-is-the-worst-of-the-three
rules: [conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three]
case: "n/a: a convention that holds on every screen, not a case"
states: []
given:
  - Priya has the rail's History fold open, with the five written conversations in it
when: she presses See All
then:
  - nothing happens: no page opens, no message appears, and the fold does not change
  - she presses it a second time, because nothing told her the first press was read
proof: none
```

## 4. Open questions

Two controls of the master chat have nothing behind them and no other page to be asked from: one has
no handler at all, and one is not a control but an empty slot reserved for something that never
arrived. Both are asked here, because what each should become is a question about a thing that is
not built rather than about any action that exists.

```question
id: q.chat-see-all-has-no-screen
blocks: [conv.not-built-yet.r.a-control-with-no-handler-is-the-worst-of-the-three, screen.rail.history-see-all]
ask: The rail's History fold has a See All button beside it with no handler of any kind, so pressing it does nothing and says nothing. What should it open? Note that the recommendation and the default differ here on purpose: a History screen is the right end state, and removing the button is what should happen if nobody decides, because a control that does nothing is worse for a person than no control.
options: [a History screen of its own, listing every conversation with a search box and the same name menu on each row; no screen: See All expands the rail's own fold in place and the button goes once the fold holds everything; nothing: the button is removed, and the rail's fold is the only way to a past conversation]
recommended: a History screen of its own, listing every conversation with a search box and the same name menu on each row
default_if_no_answer: nothing: the button is removed, and the rail's fold is the only way to a past conversation
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: a History screen of its own is built, and its design is the developers' call (pm:answers.md:63 "a History screen is built, and its design is the developers' call"). So the recommendation is taken on the substance — See All opens a screen rather than being removed — and what that screen holds is left open on purpose. The book owes no further answer here; what it owes is a part for the screen, which nobody has written.
```

Why that recommendation. The fold shows every conversation there is today only because there are
five written seeds and nothing is kept past a reload. The moment a conversation is stored at all
(q.chat-is-not-stored), the fold becomes a short list with a long tail behind it, and the tail needs
somewhere to go that has room for a search box — which the rail does not. The default is removal
rather than waiting, because a button that does nothing is worse for a person than no button, and
removing it costs nothing that cannot be put back.

```question
id: q.chat-presence-is-empty
blocks: [conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row]
ask: The conversation's header reserves a slot between the name and the price that holds nothing, has no handler and is given no styling rule, so it draws nothing on screen at all. Who or what is meant to appear in it?
options: [nobody: the slot is removed until a conversation can be shared with anyone; the people reading this conversation, once sharing exists and a conversation has more than one reader; the agent that is answering, which is a thing the platform already stores for its own chats]
recommended: nobody: the slot is removed until a conversation can be shared with anyone
default_if_no_answer: nobody: the slot is removed until a conversation can be shared with anyone
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the three options was chosen. The PM declined to choose and handed the choice to the developers: whether the reserved slot is removed, shows who is reading, or shows the answering agent is theirs to settle (pm:answers.md:60 "whether the reserved slot is removed, shows who is reading, or shows the answering agent is theirs to settle"). This answer therefore settles who decides and nothing about what a person sees. conv.not-built-yet.r.a-reserved-element-draws-nothing-and-gets-no-row stands unchanged as the record of today — the slot draws nothing and has no control row — and it is not a statement of what should happen, because that has not been settled by anybody. It was put to the PM that a reserved slot is a thing a person sees, different in kind from a storage mechanism, and that leaving it with the developers puts a product choice in an engineer's hands; the delegation was made with that in front of them.
```

Why that recommendation, and what the third option is already sitting on. The slot is named for
presence, and presence needs two things this product has neither of: more than one reader of a
conversation, and a conversation that outlives the browser tab. Sharing still grants nothing
(screen.thread-screen.share opens a dialog whose choices stay in the browser), so there is no path by which a second person could appear there, and a
slot kept for a feature two steps away is better removed than left to draw nothing. The third option
is the cheapest of the three if it is ever wanted: the platform already records which agent is in a
chat, so showing it would be a read and not a new record — which is the same observation that makes
option (c) of q.chat-is-not-stored worth pricing.

Five more questions touch rows that cite this page, and every one of them is asked on the page of
the row it blocks, not here: q.chat-model-picker-does-nothing and
q.chat-apps-toggles-connect-nothing on [chat-thread/ask.md](../part-1-chat/chat-thread/ask.md),
q.chat-thread-has-no-pin-unread-or-archive on
[chat-thread/00-about.md](../part-1-chat/chat-thread/00-about.md), and
q.chat-move-to-project-says-two-things and q.chat-cost-is-invented on
[chat-turn/00-about.md](../part-1-chat/chat-turn/00-about.md).
