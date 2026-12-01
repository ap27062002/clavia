---
id: feat.chat-composer
kind: feature
title: Bring context into an ask, improve it, and reuse it as a prompt
part: part-1-chat
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
load: q.chat-composer-load-in-numbers
cost: q.chat-composer-cost-in-numbers
---

# Bring context into an ask, improve it, and reuse it as a prompt

## 1. Job
When I am about to ask Clavia something that needs our own papers behind it, I want to pull those papers in from wherever they live, tag the people and resources I mean as I type, have my half-written question tidied into something clear, and keep the question itself so I never write it twice — so the ask carries its context and a prompt that worked is reusable by me and by the firm.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-composer.scope.one-bar | in | the composer bar: Add, Tag, Improve Prompt, a gap, Dictate, Send, in that order, with no labels and a tooltip each; Send fixed at the right and nothing moving as the person types. Since 2026-11-30 (Atlas LB-1562) the bar where Clavia's agent answers reads Add files, Add context, Improve Prompt, Save as prompt, the gap and Send; Dictate stayed off it (pm:answers.md "off for now") until 2026-12-01, when it came back just before Send, in the docked box too (feat.chat-composer.scope.dictation); the box grows to the PM's 168 pixels and then scrolls (pm:answers.md "let it be kept similar to as PM."). Since 2026-12-01 New Chat's empty greeting box is 113 pixels tall with a two-line floor (pm:answers.md "so please make it same as the prototype"), and a model button sits under the box (feat.chat-composer.scope.model-picker) | the bar is the surface the whole feature hangs off, and a control that moves while you type is a control you mis-press | pm:request-2026-11-28-chat-composer-and-prompts.md "Send stays at the far right, and controls don't move while the user types." |
| feat.chat-composer.scope.one-chip | in | that a file or source lands in the box as the same chip whatever it came from — a disk, the Repository, SharePoint, Google Drive, OneDrive or Dropbox | the whole point of the Add menu is that the origin stops mattering once the thing is attached; a per-origin chip would put the plumbing back on the person | pm:request-2026-11-28-chat-composer-and-prompts.md "Every selection lands in the box as the same chip, whatever its source." |
| feat.chat-composer.scope.repository-picker | in | the Repository picker, as the chat input prototype draws it: a search that matches name, counterparty and type and also takes a pasted link; the Counterparty, Type, Format, Owner and Modified filters, each a menu of its values with a count; Clear filters; one flat list, most recently changed first, each row reading counterparty · type · owner · day; a confirm that stays dead until something is ticked and counts what is. No tabs and no group headings since 2026-12-01 (dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window); until then the PRD's All, Counterparty and Type tabs and its group headings | it is the one picker that reads our own papers, and filters by counterparty, type, format, owner and date find a matter's papers in one list without walking groups | pm:answers.md "one flat list most recently changed first whose rows read counterparty" |
| feat.chat-composer.scope.source-picker | in | the Add context window, opened by View all in the @ menu and by Add context on the bar: All, Playbooks, Templates, Review tables and Artifacts, with documents, presentations, sheets and apps gathered under Artifacts. No Web tab and no Projects tab (pm:answers.md "Please update the PRD that web will not be part of that context menu."; pm:answers.md "Don't have projects tab for now."); until 2026-11-30 the book had a Web tab, from the PRD | four kinds of output under one tab is a decision about how a person thinks about their own work, not a layout detail | pm:request-2026-11-28-chat-composer-and-prompts.md "Documents, presentations, sheets and apps are combined under Artifacts." |
| feat.chat-composer.scope.inline-tagging | in | typing @ to tag resources at the cursor, two per kind under headings, the typed text mirrored as a search line, and a sticky View all; the tag is a pill in the words. Since 2026-11-30 the chat box's @ menu lists no people and no Web (pm:answers.md "at the rate menu should never have people. It is mistake in the prototype") | tagging as you write is the difference between an ask that names what it means and one that describes it | pm:request-2026-11-28-chat-composer-and-prompts.md "Typing @ opens a menu at the cursor, opening downward and kept on screen." |
| feat.chat-composer.scope.agents-and-skills-are-not-listed | in | that Agents, Skills and Projects are left out of the @ menu and the source window on purpose, because each has its own way in | this is a deliberate exclusion, not an omission, and a reader who adds them back would be undoing a decision; note it collides with the skill chip the ask already carries, which is q.chat-composer-skills-left-out-against-the-skill-chip | pm:request-2026-11-28-chat-composer-and-prompts.md "Agents and Skills are left out." |
| feat.chat-composer.scope.improve-prompt | in | Improve Prompt: never disabled, a shake and a line when there is nothing or nothing to gain, a working state with the box read-only while it runs, the result landing as a crossfade with the cursor back at the start, and Cmd+J to run with Cmd+Z straight after to undo | it is the one action that rewrites what the person wrote, so what it does when it can do nothing matters as much as what it does when it can | pm:request-2026-11-28-chat-composer-and-prompts.md "Never disabled." |
| feat.chat-composer.scope.five-part-rewrite | in | that the rewrite is five parts as prose with no headers — context, legal task, audience, instructions, output format — and that writing from empty builds the same five parts out of a description | the shape is the product, and a reader who takes it for a free rewrite will not be able to tell a good result from a bad one | pm:request-2026-11-28-chat-composer-and-prompts.md "The rewrite follows a five-part structure, written as prose with no visible headers: context, legal task, audience, instructions, output format." |
| feat.chat-composer.scope.prompt-library | in | the library under the box: a focused search, pinned above a divider and the rest below, a pinned row's pin always shown filled with room held for it, edit, delete and pin on the row the pointer is on, the row the keyboard is inside and the row the keyboard has moved to (dec.2026-12-01.the-prompt-row-buttons-match-the-prototype, dec.2026-12-01.a-pinned-prompt-always-shows-its-pin), the row itself using the prompt, and a plain New prompt link in the footer | a library people do not reach for is a library that was not worth building, so where the actions sit and what a plain click does is the feature | pm:request-2026-11-28-chat-composer-and-prompts.md "Pinned prompts sit above a divider and the rest below it." |
| feat.chat-composer.scope.model-picker | in | the model button under the box, opposite Prompts, in New Chat and its docked box, for every signed-in person: Auto first, then the models the workspace has turned on, and the choice sent with each message from the next one on; kept per person in that browser. Added on 2026-12-01 (Atlas LB-1562) as a new control, which dec.2026-11-28.the-new-composer-replaces-the-old-one allowed | Harshal Kotti, for the PM team, asked for a working picker, not one that changes only its own label as the old one did (dec.2026-12-01.a-model-choice-comes-back-under-the-box) | pm:answers.md "Build it working: picker under the box like the prototype (Auto + tenant's enabled models), and the choice is sent with each message" |
| feat.chat-composer.scope.placeholders | in | that using a prompt fills the box, closes the library and selects the first placeholder | the selected placeholder is what turns a saved prompt into a question about this matter rather than a paragraph to re-read | pm:request-2026-11-28-chat-composer-and-prompts.md "Using a prompt fills the box, closes the library and selects the first [placeholder]." |
| feat.chat-composer.scope.house-prompts | in | that the firm's own prompts ship as house prompts, that editing one saves the person's own copy in its place, and that deleting one removes it for that person only | the firm's prompts and a person's own are two different things wearing one row, and what an edit or a delete means differs between them | pm:request-2026-11-28-chat-composer-and-prompts.md "Editing a built-in (house) prompt saves the user's own copy in its place." |
| feat.chat-composer.scope.sharing | in | the three scopes — Only me as the default, Restricted to named people, Everyone at the workspace — set from a row inside the same window, with a Who has access list naming the Owner and each person by name and email (no Can use label since 2026-11-30, pm:answers.md "OK" on q.chat-composer-who-has-access-rows), and the Restricted list kept when the scope goes back to Only me | sharing is the one part of this feature that lets one person's work reach another's screen, so the scope and what Can use means are product decisions, not UI | pm:request-2026-11-28-chat-composer-and-prompts.md "Options: Only me (the default), Restricted (named people), Everyone at the workspace." |
| feat.chat-composer.scope.shared-means-shared-to-use | in | that nobody a prompt is shared with may edit it, and that there is no link to anybody outside the firm | both are named as non-goals and both are the kind of thing that gets added back by accident; chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit carries it | pm:request-2026-11-28-chat-composer-and-prompts.md "No link sharing, and no edit rights for others." |
| feat.chat-composer.scope.delete-takes-no-key | in | that the delete card names the prompt, puts focus on Cancel, and has no key that confirms — Escape cancels, Return does nothing, the backdrop cancels | a permanent delete that a stray Return can take is the one keyboard decision in the feature that cannot be undone | pm:request-2026-11-28-chat-composer-and-prompts.md "Cancel has focus by default. No key confirms the delete: Escape cancels and Return does nothing." |
| feat.chat-composer.scope.save-offer | in | that, besides the Save as prompt button on the first-turn bar (pm:answers.md "12 ok , also add in prd"), nothing offers to save a prompt until a message is sent, and then a dismissable grey offer appears under it once per session, on the first message of at least 22 characters and 4 words that is not already in the library | the offer is the whole of how a person finds out the library exists, and the thresholds are the PM's numbers rather than a guess | pm:request-2026-11-28-chat-composer-and-prompts.md "It appears once per session, on the first message of at least 22 characters and 4 words that isn't already in the library." |
| feat.chat-composer.scope.the-offer-is-retired-for-good | in | that accepting or dismissing the offer retires it permanently, and that the PM has already named this as something to revisit | an offer that fires once ever is a one-shot chance to teach the feature, and the PM wrote down her own doubt about it; q.chat-composer-save-offer-comes-back carries it | pm:request-2026-11-28-chat-composer-and-prompts.md "Accepting or dismissing it retires the offer permanently." |
| feat.chat-composer.scope.menus-and-keys | in | that every menu opens downward and pins and scrolls when space is short, that tabs narrow the Add context window's list rather than filters, with All first showing a sample (the three most recent of each kind, pm:answers.md "So only the recent three items of each kind."), while the Repository picker narrows by filters instead (pm:answers.md "no tabs and no group headings"), that Escape steps back before it closes, and that arrow keys, Enter and Escape work in every list with no on-screen hints | these are written as cross-cutting requirements, which means a page that breaks one of them is wrong rather than different | pm:request-2026-11-28-chat-composer-and-prompts.md "Menus always open downward, pinning and scrolling when space is short." |
| feat.chat-composer.scope.reduced-motion | in | that prefers-reduced-motion turns off every animation in the feature, the crossfade and the gold flash included | it is the one accessibility requirement stated as an absolute, and the feature leans on motion to say that something worked | pm:request-2026-11-28-chat-composer-and-prompts.md "prefers-reduced-motion turns off all animations." |
| feat.chat-composer.scope.a-prompt-is-a-stored-thing | in | that a saved prompt is its own stored thing — one record with an owner, a scope, a people list for Restricted, a pinned mark per person and a mark telling a house prompt from a person's own — so an owner's later edits reach the people it is shared with, and a removal really takes access away | the PM settled this on 2026-11-28 and it is what makes the library buildable at all; it also decides what a reader gets after a share, which a copy-per-person shape would have frozen | pm:answers.md "a prompt is its own stored thing, one record with an audience: an owner, a scope and a people list for restricted, so the owner's later edits reach everyone it is shared with" |
| feat.chat-composer.scope.a-shared-copy-replaces-the-house-prompt | in | that a person's edited copy of a house prompt, once shared, replaces the firm's prompt in the library of everybody it reaches, and that nothing gates who may do it | the PM chose both halves on 2026-11-28 knowing what they mean together: any legal person can overwrite the firm's standard prompt for the whole workspace, and the firm cannot take it back except by sharing over it. A reader of this book must not take it for an oversight. Since 2026-12-01 the library is every signed-in person's (dec.2026-12-01.prompts-are-for-every-signed-in-person), so a requester's shared copy replaces it too | pm:answers.md "a shared copy replaces the house prompt in the library of anyone it reaches, so there are never two rows with one name" |
| feat.chat-composer.scope.a-reader-is-told-what-was-skipped | in | that a reply to a shared prompt names what the reader could not reach and why, rather than running thin in silence | a reader who cannot tell a thin answer from a blocked one will act on half a prompt; the permissions do not change, only whether they are told | pm:answers.md "say it when they run it: the reply names what was skipped and why, so a reader of a shared prompt can tell a thin answer from a blocked one" |
| feat.chat-composer.scope.nothing-is-stored-yet | in | that the prototype this came from has no store and no model: its rewrites are rule-based, every list is mock, and no prompt, pin or share outlives the tab. The PM settled on 2026-11-28 that a real prompt is a stored record (feat.chat-composer.scope.a-prompt-is-a-stored-thing), so the gap is now between what is written and what is built, not a hole in the book | it is still the first thing a reader needs, because every page here describes behaviour no store backs yet; the thing page a prompt now needs is owed, f.2026-11-28-the-prompt-thing-page-is-owed | pm:request-2026-11-28-chat-composer-and-prompts.md "Calling a model in the prototype. Rewrites are rule-based and all data is mock." |
| feat.chat-composer.scope.the-decisions-are-not-made | in | that the PM handed this over on 2026-11-28 saying the product decisions were still the PM team's, and answered nine of this page's questions the same day, so what is left open is the load and the cost, which are engineering's | a reader needs to know which parts she has since settled and which she has not; the questions below say so one by one | pm:request-2026-11-28-chat-composer-and-prompts.md "The final product decisions are still the PM team's to make." |
| feat.chat-composer.scope.dictation | in | the mic just before Send, in every box Clavia's agent answers in, first turn and docked, where the browser has a speech service: what is said lands in the box at the caret through the browser's own speech service, Done keeps it and Cancel drops it, and nothing is sent until Send (chat-thread.dictate-an-ask). Privacy: the audio goes to the browser's speech provider, and Clavia keeps no audio; Harshal Kotti, for the PM team, took that call on 2026-12-01 (dec.2026-12-01.dictate-comes-back-and-works). Until then it was out: the PRD gave the toggle, its green state, its two tooltips and its two toasts, and said nothing about what dictation does with speech | dictating is the quickest way to put a long question into the box, and where the audio goes is the part that needed a person's decision | pm:answers.md "Dictate comes back on the bar, the mic just before Send, and works" |
| feat.chat-composer.scope.cloud-pickers-in-detail | out | what each cloud picker reads, which account it reads it through, and what it does when that account is not connected; except, since 2026-12-01, a connected drive's Recent and Browse submenu in the Add menu (chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse), which is in | out of scope: the PRD styles four pickers and names a brand, an account line, a left rail and a count for each, and settles none of the connection behaviour behind them. Harshal Kotti brought the submenu in on 2026-12-01 (q.chat-composer-a-connected-drive-opens-recent-and-browse); the picker itself stays out | pm:request-2026-11-28-chat-composer-and-prompts.md "Each cloud service opens a picker styled as that service, with its brand, account line, left rail and file count." |
| feat.chat-composer.scope.create-targets | in | the Create section's Document, Presentation, Sheet and App at the foot of the Add menu, each putting the box in its one Create mode, shown as the kind's mark and the words Create document, Create presentation, Create sheet or Create app (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section) | Harshal Kotti brought it in on 2026-12-01 (q.chat-composer-the-create-section-comes-in), and the same day made it a mode in the box instead of a chip (q.chat-composer-create-shows-as-a-mode-in-the-box). Until then it was out, because these are four surfaces this book does not contain; what Clavia makes from a Create mode once it is sent is still open (prd-work/findings/part-1-chat.md) | pm:request-2026-11-28-chat-composer-and-prompts.md "then a Create section with Document" |
| feat.chat-composer.scope.upload-filter | out | which file types an upload accepts | out of scope: the PRD names it as a known gap in its own words, so there is nothing to carry yet; q.chat-composer-which-file-types-upload-accepts holds it | pm:request-2026-11-28-chat-composer-and-prompts.md "Uploads accept any file type, with no filter." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-composer.step.attach | press Add and pick an origin | n/a: no screen id yet; the prototype's composer bar is not in the screens inventory | chat-thread.attach-context |
| feat.chat-composer.step.pick-from-repository | search, narrow with the filters, tick rows, and confirm | n/a: no screen id yet; the Repository picker is not in the screens inventory | chat-thread.attach-context |
| feat.chat-composer.step.tag | type @ and choose a person or a resource | n/a: no screen id yet; the @ menu is not in the screens inventory | chat-thread.tag-in-an-ask |
| feat.chat-composer.step.improve | press Improve Prompt, or Cmd+J | n/a: no screen id yet; the composer bar is not in the screens inventory | chat-thread.improve-an-ask |
| feat.chat-composer.step.use-a-prompt | open Prompts and click a row | n/a: no screen id yet; the prompt library is not in the screens inventory | chat-thread.use-the-prompt-library |
| feat.chat-composer.step.keep-a-prompt | accept the offer under a sent message | n/a: no screen id yet; the save-prompt offer is not in the screens inventory | chat-thread.use-the-prompt-library |
| feat.chat-composer.step.pick-a-model | press the model button under the box and pick Auto or a model | n/a: no screen id yet; the model button is not in the screens inventory | chat-thread.pick-a-model |
| feat.chat-composer.step.dictate | press Dictate, speak, then press Done | screen.composer.dictate | chat-thread.dictate-an-ask |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-composer.work.none | n/a: nothing in this feature runs without a person pressing something; the rewrite, the pickers and the library are all driven from the box | n/a: no actor | n/a: no action |

## 5. Targets
None: no target on [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) names the ask box
carrying its own context, and this feature opens none of its own until what it costs to run is
known, which waits on q.chat-composer-load-in-numbers and q.chat-composer-cost-in-numbers below.
Nothing can be read off the prototype either: its lists are mock and its rewrites are rule-based,
so they cost nothing.

## 6. Slices
None: the slices come from scan-gaps, one per action. Since chg.2026-11-29.split-compose-an-ask
the feature has four action pages, one per trigger: chat-thread.attach-context (Add),
chat-thread.tag-in-an-ask (Tag), chat-thread.improve-an-ask (Improve Prompt) and
chat-thread.use-the-prompt-library (the library). Since 2026-12-01 it has a fifth,
chat-thread.pick-a-model (the model button). The two rows about the bar as a whole,
feat.chat-composer.scope.one-bar and feat.chat-composer.scope.menus-and-keys, have no trigger of their
own: their rules live on chat-thread.attach-context, so its slice serves both rows.

## 7. Questions about scope

```question
id: q.chat-composer-depth
blocks: [feat.chat-composer]
ask: How deep should this feature be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). Worth knowing before answering: the PRD it comes from is detailed about what the prototype does and says in its own words that the product decisions are not made, so full depth would mean answering a dozen questions the PM team has not reached. It is written at medium today.
options: [medium, as written: the happy path, the refusals and the links; full: every case for every action, which needs the open questions below answered first; small: the happy path only]
recommended: medium, as written: the happy path, the refusals and the links
default_if_no_answer: medium, as written: the happy path, the refusals and the links
door: two-way
level: main
who: the PM team
status: answered
answer: full — pm:answers.md "full: every case answered for every action". Apoorva Ankit on 2026-11-28, after answering eight of this feature's ten questions, which made full depth reachable. **The page is written at medium and owes that depth**, the same debt Ask, Threads and Canvas carry: what each picker does when a read fails or returns nothing, two people sharing one prompt at the same moment, and a prompt that names a document which has since gone. prd-work/findings/part-1-chat.md carries it as f.2026-11-28-the-composer-owes-full-depth
```

```question
id: q.chat-composer-what-a-saved-prompt-is-stored-as
blocks: [feat.chat-composer.scope.nothing-is-stored-yet, feat.chat-composer.scope.prompt-library, feat.chat-composer.scope.sharing]
ask: Is a saved prompt a stored thing of its own, and what does it hold? The prototype keeps nothing: the library, the pins, the sharing scopes and the Who has access list are all mock, so this book has no thing page for a prompt and no rule here names a stored field. A real library needs at least a name, a body, an owner, a scope, a people list for Restricted, a pinned mark per person, and a way to tell the firm's house prompts from a person's own. Until that is settled no slice can be built past the screens.
options: [a prompt is its own stored thing, with its own page in this book; a prompt is a row on the person, so a shared prompt is a copy rather than one record with an audience; something else]
recommended: a prompt is its own stored thing, with its own page in this book
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the recommended option, a prompt is its own stored thing — pm:answers.md "a prompt is its own stored thing, one record with an audience: an owner, a scope and a people list for restricted, so the owner's later edits reach everyone it is shared with". Apoorva Ankit on 2026-11-28, under dec.2026-11-28.a-prompt-is-one-record-with-an-audience. One record, not a copy per person, so an owner's later edits reach the people it is shared with and a removal really takes access away. **The thing page is owed and is not written here:** the shape she named is an owner, a scope, a people list for Restricted, a pinned mark per person and a mark telling the firm's house prompts from a person's own, and none of it has a store yet, so writing stored names for those fields would have been invention. prd-work/findings/part-1-chat.md carries it as f.2026-11-28-the-prompt-thing-page-is-owed
```

```question
id: q.chat-composer-skills-left-out-against-the-skill-chip
blocks: [feat.chat-composer.scope.agents-and-skills-are-not-listed]
ask: The PRD leaves Agents and Skills out of the @ menu and the source window, because each has its own way in. But the ask already carries a picked skill as its own chip whose id is sent with the message, and the agent really reads it (chat-thread.ask.r.a-picked-skill-is-loaded, feat.chat-ask.scope.pills-are-only-words). So one page says a skill is not offered here and another says a skill is the one chip that is not decoration. Which stands?
options: [the skill library keeps its own entry point and stays out of the @ menu, as this PRD has it, and the skill chip keeps working from where it is; skills come into the @ menu too, since the chip is the one that is really read; the skill chip comes out and skills are reached only from their own place]
recommended: the skill library keeps its own entry point and stays out of the @ menu, as this PRD has it, and the skill chip keeps working from where it is
default_if_no_answer: the skill library keeps its own entry point and stays out of the @ menu, as this PRD has it, and the skill chip keeps working from where it is
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option, keep them out — pm:answers.md "keep as it is: the skill library keeps its own entry point and stays out of the @ menu, and the skill chip keeps working from where it is". Apoorva Ankit on 2026-11-28. Nothing is built or unbuilt: the two doors are deliberate, so chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out and chat-thread.ask.r.a-picked-skill-is-loaded both stand, and the collision is settled as two entry points rather than one
```

```question
id: q.chat-composer-replaces-the-model-picker-and-apps
blocks: [feat.chat-composer.scope.one-bar]
ask: Does this composer replace the one the book already describes? feat.chat-ask.scope.composer covers today's box, whose pills are flattened into the text, and beside it sit a model picker that is never read when a message is sent (q.chat-model-picker-does-nothing) and an Apps menu whose ticks no record backs. This PRD names none of the three: its bar is Add, Tag, Improve Prompt, Dictate and Send. Either the new bar is what the old one becomes, and those two controls go, or both bars exist and the book must say which screen has which.
options: [it replaces the old one: the model picker and the Apps menu come out with it, and the two open questions on them close; it replaces the old one but keeps the model picker and the Apps menu, which this PRD then has to describe; both exist, on different screens, and the book says which is where]
recommended: it replaces the old one: the model picker and the Apps menu come out with it, and the two open questions on them close
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the recommended option, it replaces the old one — pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it, which closes q.chat-model-picker-does-nothing". Apoorva Ankit on 2026-11-28, under dec.2026-11-28.the-new-composer-replaces-the-old-one. So chat-thread.ask.r.the-model-choice-never-reaches-the-turn and chat-thread.ask.r.the-apps-menu-connects-nothing are both removed, kept for their history, and q.chat-model-picker-does-nothing is answered by the same ruling
```

```question
id: q.chat-composer-a-shared-name-clashes-with-the-house-prompt
blocks: [feat.chat-composer.scope.house-prompts, feat.chat-composer.scope.sharing]
ask: A person edits a house prompt, which saves their own copy in its place, and then shares that copy with everyone at the workspace. It can carry the same name as the house prompt it came from, so two rows in one library read alike and one of them is somebody else's edit. The PRD names this as a known gap in its own words. What should happen?
options: [the copy must be renamed before it can be shared beyond Only me; the library shows whose a shared prompt is on the row, and a clash is allowed; a shared copy replaces the house prompt in the library of anyone it reaches; the house prompt wins and the copy stays private]
recommended: the library shows whose a shared prompt is on the row, and a clash is allowed
default_if_no_answer: the library shows whose a shared prompt is on the row, and a clash is allowed
door: two-way
level: main
who: the PM team
status: answered
answer: the third option, the copy replaces it for readers — pm:answers.md "a shared copy replaces the house prompt in the library of anyone it reaches, so there are never two rows with one name". Apoorva Ankit on 2026-11-28, under dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches. Not the recommended option: the recommendation was to show whose a shared prompt is and allow the clash. She was shown that this option lets one person's edit of a firm prompt become what others see, and chose it; q.chat-composer-who-may-replace-a-house-prompt-for-everyone is where she then declined to gate it
```

```question
id: q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to
blocks: [feat.chat-composer.scope.sharing, feat.chat-composer.scope.shared-means-shared-to-use]
ask: Sharing a prompt does not share the playbooks, matters or documents it names. A reader who runs it gets their own permissions applied, so parts of it quietly do nothing for them, and the PRD says the UI does not tell them so. Should it?
options: [say it on the prompt when it is shared: name what the reader may not reach, before they run it; say it when they run it: the reply names what was skipped and why; say nothing, and let their own permissions apply silently, as today]
recommended: say it when they run it: the reply names what was skipped and why
default_if_no_answer: say it when they run it: the reply names what was skipped and why
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option, say it when they run it — pm:answers.md "say it when they run it: the reply names what was skipped and why, so a reader of a shared prompt can tell a thin answer from a blocked one". Apoorva Ankit on 2026-11-28. Carried by chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach. It sits with her ruling of 2026-11-18 that reads use the signed-in person's own permissions everywhere: the permissions do not change, only whether the reader is told they bit
```

```question
id: q.chat-composer-save-offer-comes-back
blocks: [feat.chat-composer.scope.the-offer-is-retired-for-good]
ask: The save-prompt offer fires once ever, and accepting or dismissing it retires it for good. The PRD raises the worry itself: a person who waves it away by reflex never sees the library exists. Should it come back?
options: [once ever, as built; it comes back after a few weeks, as the PRD suggests; it comes back once per session until it is accepted; it comes back only after the person has sent some number of messages that would have qualified]
recommended: it comes back after a few weeks, as the PRD suggests
default_if_no_answer: once ever, as built
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option, it comes back after a few weeks — pm:answers.md "it comes back after a few weeks, as the PRD suggests; she named no exact interval, so the book carries three weeks as a default and the figure stays hers to set". Apoorva Ankit on 2026-11-28, taking the worry she had written into the PRD herself. The book writes three weeks so the rule has a number to be built to, and says in the rule that the figure is a default and not her word
```

```question
id: q.chat-composer-which-file-types-upload-accepts
blocks: [feat.chat-composer.scope.upload-filter]
ask: Which file types may be attached? Uploads accept anything today, with no filter, which the PRD names as a known gap. A legal ask that carries a .exe or a 2 GB video is a cost and a safety question as much as a product one.
options: [the document types legal works in, named in a list the book carries; anything the Repository itself accepts, so the two agree; anything, as today, with a size ceiling only; anything, with no limit]
recommended: the document types legal works in, named in a list the book carries
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the third option, anything with a size ceiling — pm:answers.md "anything, as today, with a size ceiling only; she named no figure for the ceiling, so the number goes to engineering with the load question". Apoorva Ankit on 2026-11-28, under dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling. Not the recommended option: the recommendation was a named list, and she kept today's behaviour. No figure was given for the ceiling, so q.chat-composer-load-in-numbers now asks engineering for that too, and until there is one the book names no limit
```

```question
id: q.chat-composer-load-in-numbers
blocks: [feat.chat-composer]
ask: How many people compose an ask at once, how many prompts does one person's library hold, how many does the firm's shared set hold, and how big may one attachment set be? Nothing can be read off the prototype, whose lists are all mock. The PM named prompts saved per active user as a metric she wants, which needs a number to size against.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```

```question
id: q.chat-composer-cost-in-numbers
blocks: [feat.chat-composer]
ask: What may one Improve Prompt rewrite cost, what may one Write with AI cost, and is there a ceiling per person or per workspace a day? The prototype's rewrites are rule-based and cost nothing, so there is no figure to carry, and the real ones call a model on text the person can make arbitrarily long.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```

```question
id: q.chat-composer-who-may-replace-a-house-prompt-for-everyone
blocks: [feat.chat-composer.scope.house-prompts, feat.chat-composer.scope.sharing]
ask: Who may replace a house prompt for everybody? Taken with what is already settled — any Legal role may create and edit a prompt (obj-lb-playbook.c.may-create is the same ruling for playbooks), Everyone at the workspace is a scope, and a shared copy now replaces the house prompt in the library of anyone it reaches — a Legal Junior can tweak the firm's NDA prompt, share it to Everyone, and the firm's standard becomes theirs for everybody, with nobody's approval and no way for the firm to take it back except by sharing over it.
options: [only a Legal Admin's copy replaces the firm's prompt for readers, and anybody else's shows as their own alongside it; anyone on the legal side, so the last share wins; only whoever the firm records as owning the house prompt, which puts two rows back in the library]
recommended: only a Legal Admin's copy replaces the firm's prompt for readers, and anybody else's shows as their own alongside it
default_if_no_answer: only a Legal Admin's copy replaces the firm's prompt for readers, and anybody else's shows as their own alongside it
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option, anyone on the legal side — pm:answers.md "any role can create and edit prompts: no gate on replacing, so any legal person's shared copy replaces the house prompt for everyone it reaches and the last share wins". Apoorva Ankit on 2026-11-28. Not the recommended option, and she chose it after being shown in those words that it lets a Junior overwrite the firm's standard prompt for the whole workspace with nobody's approval, and that the firm cannot take it back. Carried by chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers under dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches
```

```question
id: q.chat-composer-bar-labels
blocks: [feat.chat-composer.scope.one-bar]
ask: The chat input prototype (prototype/chat-input-v1, Atlas LB-1562) draws the bar as Add files, Add context, Improve prompt, Save as prompt, Dictate, Send, with a Save as prompt control beside Send while the person writes. The book says Add, Tag, Improve Prompt, a flexible gap, Dictate, Send, and chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once shows no way to save while writing. Should the book change?
options: [no, drop the Save as prompt control and the new labels and keep the six decided controls; yes, change the book first, so the bar may carry a Save as prompt control and these labels]
recommended: no, drop the Save as prompt control and the new labels and keep the six decided controls
default_if_no_answer: no, drop the Save as prompt control and the new labels and keep the six decided controls
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option — pm:answers.md "the + reads Add files and the @ control reads Add context". Apoorva Ankit on 2026-11-30, on Atlas LB-1562. The labels are in screen.composer.add, screen.composer.plus and screen.composer.tag. Save as prompt was not in the book then; q.chat-composer-save-as-prompt-button put it in on 2026-11-30 as chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words
```

### Questions from the chat input prototype (Atlas LB-1562), 2026-11-30

The chat input prototype (proto:chat-input-v1/chat-input.html "Save as prompt") draws the box a little
differently from the PM's PRD of 2026-11-28. Each difference that says how something behaves was put to
Harshal Kotti, acting for the PM team, on 2026-11-30. The prototype's way was the recommended option
each time, as write-prd asks, because a prototype never decides behaviour on its own (K67).

```question
id: q.chat-composer-tags-inline-or-chips
blocks: [chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words, chat-thread.attach-context.r.every-attachment-is-the-same-chip]
ask: Where does a tagged item sit in the box? The PRD says only that choosing an item replaces the @ text with a tag, and today the book puts every chip, tag and file alike, in a row above the box. The prototype draws a tagged playbook, template, review table or artifact as a pill inside the words, at the cursor, and only an attached file as a chip above the box.
options: [a tagged item is a pill inside the words at the cursor, and only an attached file is a chip above the box, as the prototype draws it; every tag and every file is a chip above the box, as the book has it today]
recommended: a tagged item is a pill inside the words at the cursor, and only an attached file is a chip above the box, as the prototype draws it
default_if_no_answer: a tagged item is a pill inside the words at the cursor, and only an attached file is a chip above the box, as the prototype draws it
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "only the attachment will go like cheap over the box. Remaining pills that are tagged will remain in line". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). A tagged playbook, template, review table or artifact is a pill in the words at the cursor; only an attached file is a chip above the box. Carried by chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words and chat-thread.attach-context.r.every-attachment-is-the-same-chip
```

```question
id: q.chat-composer-improve-lands-as-returned
blocks: [chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned]
ask: Now that a tag is a pill inside the words, what does an Improve Prompt rewrite do to the pills and the attached files? dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask said every chip above the box stays as it was, which held while no tag sat inside the words.
options: [the attached files stay as they are, and the words the rewrite returns fill the box as they are: a pill the person had and the rewrite names again stays a pill, and nothing the rewrite left out is put back; every pill is put back after the rewrite, wherever it lands]
recommended: the attached files stay as they are, and the words the rewrite returns fill the box as they are: a pill the person had and the rewrite names again stays a pill, and nothing the rewrite left out is put back
default_if_no_answer: the attached files stay as they are, and the words the rewrite returns fill the box as they are: a pill the person had and the rewrite names again stays a pill, and nothing the rewrite left out is put back
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "whatever we receive from the backend, just fill in that prompt as it is". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Attached files stay as they are; the rewrite fills the box as it comes back. A pill the person had and the rewrite names again stays a pill, a token they never had is plain words, and a pill the rewrite left out is not put back. This ends the every-chip-stays clause of dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask, under dec.2026-11-30.a-rewrite-lands-as-it-is-returned, and is carried by chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned
```

```question
id: q.chat-composer-box-height
blocks: [feat.chat-composer.scope.one-bar]
ask: How tall may the box grow? The prototype's box grows taller than the 168 pixels the PM set under Atlas LB-920.
options: [keep the PM's 168 pixels, then scroll inside the box; grow as tall as the prototype's box]
recommended: keep the PM's 168 pixels, then scroll inside the box
default_if_no_answer: keep the PM's 168 pixels, then scroll inside the box
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "let it be kept similar to as PM.". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). The box keeps the 168-pixel cap of Atlas LB-920 (screen.composer.box)
```

```question
id: q.chat-composer-at-menu-lists-people
blocks: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out]
ask: Does the chat box's @ menu list people? The PRD puts the people in the thread first, and the prototype draws a People heading too.
options: [no: the @ menu lists no people, only playbooks, templates, review tables and artifacts; yes: the people in the thread come first, as the PRD and the prototype have it]
recommended: yes: the people in the thread come first, as the PRD and the prototype have it
default_if_no_answer: yes: the people in the thread come first, as the PRD and the prototype have it
door: two-way
level: main
who: the PM team
status: answered
answer: the first option, no people — pm:answers.md "at the rate menu should never have people. It is mistake in the prototype". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Not the recommended option: the prototype's People heading is a mistake. Later the same day q.chat-composer-at-menu-people-in-other-boxes narrowed it to the box where Clavia's agent answers, the New Chat box; every other chat box keeps the thread's people first. chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out carries both
```

```question
id: q.chat-composer-add-context-opens-the-source-window
blocks: [chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window]
ask: What does the Add context control on the bar open? The book's screen row says the @ control opens the same menu as typing @ at the cursor. The prototype's Add context opens the Add context window, the one View all opens.
options: [the Add context window, as the prototype does; the @ menu at the cursor, as the book says today]
recommended: the Add context window, as the prototype does
default_if_no_answer: the Add context window, as the prototype does
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "Sixth one is correct.". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Add context on the bar opens the Add context window, not the @ menu; typing @ still opens the @ menu at the cursor. Carried by chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window
```

```question
id: q.chat-composer-add-context-confirm-words
blocks: [chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked]
ask: The PRD's source window confirms with Use none, Use 1 source or Use n sources. The prototype's reads Add to chat, greyed while nothing is picked, Add n to chat once 2 or more are, and says n selected at the left. Which words?
options: [the prototype's: Add to chat, Add n to chat and n selected; the PRD's: Use none, Use 1 source, Use n sources]
recommended: the prototype's: Add to chat, Add n to chat and n selected
default_if_no_answer: the prototype's: Add to chat, Add n to chat and n selected
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "It should be same as the prototype.". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Add to chat (greyed while nothing is picked), Add n to chat for 2 or more, and n selected at the left, empty when none. It replaces the PRD's Use none, Use 1 source and Use n sources
```

```question
id: q.chat-composer-add-context-search-scope
blocks: [chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked]
ask: What does a search in the Add context window look through? The PRD says a flat list across all kinds. The prototype searches the tab that is open, and every kind on All.
options: [the open tab only, and every kind on All, as the prototype does; every kind, whatever tab is open]
recommended: the open tab only, and every kind on All, as the prototype does
default_if_no_answer: the open tab only, and every kind on All, as the prototype does
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "search should only look in the only for the open tab. The current behavior is correct.". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). A search looks in the open tab only, and in every kind on All
```

```question
id: q.chat-composer-add-context-projects-tab
blocks: [feat.chat-composer.scope.source-picker]
ask: The prototype's Add context window has a Projects tab. The PRD leaves Projects out of the @ menu and the source window. Is there a Projects tab?
options: [no Projects tab; a Projects tab, as the prototype draws it]
recommended: a Projects tab, as the prototype draws it
default_if_no_answer: no Projects tab
door: two-way
level: main
who: the PM team
status: answered
answer: the first option, no Projects tab — pm:answers.md "Don't have projects tab for now.". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Not the recommended option. The Add context window has no Projects tab
```

```question
id: q.chat-composer-add-context-all-tab
blocks: [chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked]
ask: The PRD says All shows a few items per kind, a sample and not a full list. The prototype's All lists every item of each kind under its heading. Which?
options: [every item of each kind on All, as the prototype does; the three most recent items of each kind on All, a sample as the PRD says]
recommended: every item of each kind on All, as the prototype does
default_if_no_answer: every item of each kind on All, as the prototype does
door: two-way
level: main
who: the PM team
status: answered
answer: neither option as written: the three most recent of each kind — pm:answers.md "So only the recent three items of each kind.". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Not the recommended option. All shows only the three most recent items of each kind under its heading; a kind's own tab lists them all. Earlier the same day the answer was every item of each kind; this later answer replaces it
```

```question
id: q.chat-composer-save-as-prompt-button
blocks: [chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words]
ask: The prototype draws a Save as prompt button on the bar, after Improve Prompt, once the box holds 20 characters or more; it hides when those words are already a saved prompt's body and never shows on the docked bar, and it opens the New prompt window with the box's words in it. The PRD says no save button and nothing while the person types. q.chat-composer-bar-labels let the bar carry it. Is this how it works?
options: [yes, as the prototype does; no button, only the offer after sending]
recommended: yes, as the prototype does
default_if_no_answer: yes, as the prototype does
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "12 ok , also add in prd". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Carried by chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words
```

```question
id: q.chat-composer-a-prompt-needs-a-name
blocks: [chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name]
ask: The PRD names a prompt saved with a blank name after its first sentence. What happens when the Name is left blank?
options: [Create and Save stay greyed until the Name holds some text, and no name is made up; Write with AI fills an empty Name from what was asked; the prompt is named after its first sentence, as the PRD says]
recommended: Create and Save stay greyed until the Name holds some text, and no name is made up; Write with AI fills an empty Name from what was asked
default_if_no_answer: Create and Save stay greyed until the Name holds some text, and no name is made up; Write with AI fills an empty Name from what was asked
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "save button disabled if name not given". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). No automatic name. Later the same day q.chat-composer-write-with-ai-fills-the-name took back the option's Write with AI half: Write with AI never fills the Name. Carried by chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name
```

```question
id: q.chat-composer-who-has-access-rows
blocks: [chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit]
ask: On the Restricted screen, the PRD's Who has access list names the Owner and each person as Can use. The prototype shows each person's name and email, with no Can use label. Which?
options: [name and email only, with no Can use label, as the prototype does; name with a Can use label, as the PRD says]
recommended: name and email only, with no Can use label, as the prototype does
default_if_no_answer: name and email only, with no Can use label, as the prototype does
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "OK". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Each person shows by name and email, with no Can use label. Sharing still grants use and never edit
```

```question
id: q.chat-composer-delete-card-words
blocks: [chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete]
ask: The PRD says only that the delete card's words differ for the person's own prompt and a house prompt. Are they the prototype's words?
options: [the prototype's words: the title Delete “<name>”?, the two bodies, Cancel and a red Delete prompt, and the toast “<name>” removed from your prompts.; other words the PM writes]
recommended: the prototype's words: the title Delete “<name>”?, the two bodies, Cancel and a red Delete prompt, and the toast “<name>” removed from your prompts.
default_if_no_answer: the prototype's words: the title Delete “<name>”?, the two bodies, Cancel and a red Delete prompt, and the toast “<name>” removed from your prompts.
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "same as protoytype". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). The words are in chat-thread.use-the-prompt-library section 7
```

```question
id: q.chat-composer-prompt-toasts
blocks: [chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast]
ask: The PRD says a pin and an unpin are confirmed with a toast, and names no words. Are the toasts after a create, a save, a pin, an unpin and Write or Edit with AI the prototype's?
options: [the prototype's: Prompt created., Prompt saved., Pinned to the top., Unpinned., Prompt written and Prompt updated; other words the PM writes]
recommended: the prototype's: Prompt created., Prompt saved., Pinned to the top., Unpinned., Prompt written and Prompt updated
default_if_no_answer: the prototype's: Prompt created., Prompt saved., Pinned to the top., Unpinned., Prompt written and Prompt updated
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "same as prototype". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Carried by chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast
```

```question
id: q.chat-composer-dictate-and-model-picker
blocks: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves]
ask: The prototype's bar carries Dictate (a mic) and an Auto model picker. The book keeps dictation out of scope and took the model picker out on 2026-11-28. Do they come back on the bar?
options: [both stay off the bar for now; both come back, as the prototype draws them]
recommended: both stay off the bar for now
default_if_no_answer: both stay off the bar for now
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "off for now". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Dictate and the Auto model picker stay off the bar. **Overtaken for the model picker on 2026-12-01:** q.chat-composer-model-picker-comes-back brought a model button back under the box (dec.2026-12-01.a-model-choice-comes-back-under-the-box). **Overtaken for Dictate on 2026-12-01:** q.chat-composer-dictate-comes-back brought the mic back just before Send, working (dec.2026-12-01.dictate-comes-back-and-works)
```

```question
id: q.chat-composer-web-in-add-context
blocks: [chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag]
ask: Is Web a kind in the Add context window and the @ menu? The PRD's source window has a Web tab (pm:request-2026-11-28-chat-composer-and-prompts.md "Tabs: All, Web, Playbooks, Templates, Review tables, Artifacts."). The prototype has no Web tab and offers Web search only as a tool in the + menu (proto:chat-input-v1/chat-input.html "['globe','Web search','web:Web search']"). The build leaves Web out of both today.
options: [leave Web out of the Add context window and the @ menu, and keep Web search as a + menu tool, as the prototype does; a Web tab in the Add context window, as the PRD has it]
recommended: leave Web out of the Add context window and the @ menu, and keep Web search as a + menu tool, as the prototype does
default_if_no_answer: leave Web out of the Add context window and the @ menu, and keep Web search as a + menu tool, as the prototype does
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "Please update the PRD that web will not be part of that context menu.". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). Web is not a kind in the @ menu or the Add context window: no Web tab and no Web heading. Web search stays a tool in the + menu. Carried by chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag
```

```question
id: q.chat-composer-at-menu-people-in-other-boxes
blocks: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out]
ask: q.chat-composer-at-menu-lists-people took people out of the @ menu of the box where Clavia's agent answers, the New Chat box. Should every other chat box lose people under @ too?
options: [no: only the New Chat box, where Clavia's agent answers, lists no people; every other chat box keeps the thread's people first under @; yes: no chat box lists people under @]
recommended: no: only the New Chat box, where Clavia's agent answers, lists no people; every other chat box keeps the thread's people first under @
default_if_no_answer: no: only the New Chat box, where Clavia's agent answers, lists no people; every other chat box keeps the thread's people first under @
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option, no — pm:answers.md "no". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562), asked "should other chat boxes lose people under @?". Only the box where Clavia's agent answers, the New Chat box, lists no people under @; every other chat box keeps the thread's people first. It narrows q.chat-composer-at-menu-lists-people to that box. Carried by chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out
```

```question
id: q.chat-composer-write-with-ai-fills-the-name
blocks: [chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name]
ask: Should Write with AI fill the prompt's Name field when it is empty?
options: [no: Write with AI never fills the Name; the person types it, and Create or Save stays greyed until they do; yes: Write with AI fills an empty Name from what was asked]
recommended: no: Write with AI never fills the Name; the person types it, and Create or Save stays greyed until they do
default_if_no_answer: no: Write with AI never fills the Name; the person types it, and Create or Save stays greyed until they do
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option, no — pm:answers.md "no". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562), asked "should Write with AI fill the Name field?". Write with AI never fills the Name; the person types it, and Create or Save stays greyed until they do. It takes back the Write with AI half of the option q.chat-composer-a-prompt-needs-a-name chose. Carried by chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name
```

```question
id: q.chat-composer-items-newest-first
blocks: [chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first]
ask: Should templates come newest first in the Add context window and the @ menu, as playbooks and artifacts do?
options: [yes: every kind's items are listed newest first, on every tab; no: templates keep their own order]
recommended: yes: every kind's items are listed newest first, on every tab
default_if_no_answer: yes: every kind's items are listed newest first, on every tab
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "yes all tabs items sorted by newest first". Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562). In the Add context window and the @ menu every kind's items are listed newest first, on every tab. Carried by chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first
```

### Questions from Harshal Kotti's chat of 2026-12-01 (Atlas LB-1562)

Four things Harshal Kotti, acting for the PM team, asked for in chat on 2026-12-01 while the chat input was
being built. Two are one-way doors he decided himself: a model choice comes back, and Prompts is for every
signed-in person. The PM who took the model picker out on 2026-11-28, Apoorva Ankit, is asked to confirm both
in prd-work/findings/part-1-chat.md.

```question
id: q.chat-composer-model-picker-comes-back
blocks: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves]
ask: Does a model choice come back under the box? dec.2026-11-28.the-new-composer-replaces-the-old-one took the old picker out, and q.chat-composer-dictate-and-model-picker kept the prototype's Auto picker off the bar on 2026-11-30. The chat input prototype draws an Auto button under the box at the right, opposite Prompts.
options: [a model button under the box like the prototype, listing Auto and the models the workspace has turned on, and the choice is sent with each message; the model picker stays out, as decided on 2026-11-28]
recommended: a model button under the box like the prototype, listing Auto and the models the workspace has turned on, and the choice is sent with each message
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "Build it working: picker under the box like the prototype (Auto + tenant's enabled models), and the choice is sent with each message". Harshal Kotti, acting for the PM team, on 2026-12-01 (Atlas LB-1562), after asking "I also want a model selector which was present earlier to be in the design". Decided as a one-way door in dec.2026-12-01.a-model-choice-comes-back-under-the-box. Carried by chat-thread.pick-a-model and chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves
```

```question
id: q.chat-composer-prompts-for-every-signed-in-person
blocks: [chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library]
ask: Who may use Prompts, Save as prompt and the save offer? The book gives the library to the legal side only (who_may lawyer and legal admin), but no PM answer says so. The PM's only words on who are "any role can create and edit prompts".
options: [every signed-in person, as the PM's words say, and the prompt calls on the server stop refusing a person who is not on the legal side; the legal side only, as the book has it]
recommended: every signed-in person, as the PM's words say, and the prompt calls on the server stop refusing a person who is not on the legal side
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user, and the server list stops refusing non-legal users". Harshal Kotti, acting for the PM team, on 2026-12-01 (Atlas LB-1562). Decided as a one-way door in dec.2026-12-01.prompts-are-for-every-signed-in-person. Carried by chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library
```

```question
id: q.chat-composer-home-box-two-lines-tall
blocks: [screen.composer.box]
ask: How tall is the empty New Chat box? The book made it one text line under Atlas LB-1409. The chat input prototype's empty New Chat box is 113 pixels tall at 1280 by 800, with a text area that keeps a 52 pixel floor, two 22 pixel lines and 4 pixels under them.
options: [113 pixels empty, with a two-line (52 pixel) floor for the text, growing with the text to the same 168 pixel cap; the docked conversation box is unchanged; one text line, as the book has it]
recommended: 113 pixels empty, with a two-line (52 pixel) floor for the text, growing with the text to the same 168 pixel cap; the docked conversation box is unchanged
default_if_no_answer: 113 pixels empty, with a two-line (52 pixel) floor for the text, growing with the text to the same 168 pixel cap; the docked conversation box is unchanged
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "the empty home box is 113px tall with a two-line (52px) floor, grows with text to the same max, and the docked conversation box is unchanged". Harshal Kotti on 2026-12-01 (Atlas LB-1562), in dec.2026-12-01.the-new-chat-box-opens-two-lines-tall. Carried by chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall and screen.composer.box
```

```question
id: q.chat-composer-add-context-window-has-no-title
blocks: [screen.composer.source-window]
ask: Does the Add context window show a title? The book's screen row says Add context is the window's title. The prototype's window has no title: its top row is the search field with the close at its right (proto:chat-input-v1/chat-input.html "Search your playbooks, templates and documents").
options: [no visible title: the top row is the search with the close at its right, and the window is named Add context for screen readers only; a visible Add context title, as the book has it]
recommended: no visible title: the top row is the search with the close at its right, and the window is named Add context for screen readers only
default_if_no_answer: no visible title: the top row is the search with the close at its right, and the window is named Add context for screen readers only
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "no visible title: the top row is the search with the close at its right, and the window is named Add context for screen readers only". Harshal Kotti on 2026-12-01 (Atlas LB-1562), asking "Why do we have an add context header here that is not even present in prototype?". Carried by screen.composer.source-window
```

```question
id: q.chat-composer-save-as-prompt-stays-while-typing
blocks: [chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words]
ask: While the person keeps typing, does Save as prompt stay as it was, or hide on every key until the library check answers? Hiding on every key makes the button blink while the person types.
options: [it stays as it was while the person types, and appears or hides only once the typing rests and the library check answers; it hides on every key until the check answers]
recommended: it stays as it was while the person types, and appears or hides only once the typing rests and the library check answers
default_if_no_answer: it stays as it was while the person types, and appears or hides only once the typing rests and the library check answers
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "once it becomes visible, it should remain visible. It should only hide, unhide when I stop typing". Harshal Kotti on 2026-12-01 (Atlas LB-1562). Carried by chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words
```

```question
id: q.chat-thread-pick-a-model-open-page-and-a-turned-off-model
blocks: [chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser]
ask: When the workspace turns a model off, what happens to a person who has New Chat open with that model picked? Today their page keeps the list it read at load, so their messages, legal text included, still go to that model until they reload.
options: [each send checks the pick against the workspace's list first, so a model turned off never gets another message | a page re-reads the list when the workspace changes it, and drops a turned-off pick to Auto at once | a page keeps the list it read at load, until it reloads]
recommended: each send checks the pick against the workspace's list first, so a model turned off never gets another message
default_if_no_answer: wait
door: one-way
level: edge
who: the PM team
status: answered
answer: a page keeps the list it read at load, until it reloads, with no check before each send — pm:answers.md "admin will set all of them at starting itself once and then will not change it". Harshal Kotti on 2026-12-01 (Atlas LB-1562). Carried by chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser (dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads)
```

```question
id: q.chat-composer-docked-box-holds-only-the-words-and-send
blocks: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves]
ask: Once a conversation starts, what does the docked box hold, and what sits on the line under it? The book puts Add files, Add context, Improve Prompt and Prompts on that line. The prototype's docked line holds Add, Improve prompt and Prompts at the left and the model button at the right, with no Add context (proto:chat-input-v1/chat-input.html ".chdock #plus,.chdock #atb,.chdock #pen,.chdock #mdl{display:none!important}").
options: [the docked box holds only the words, with Send at its bottom-right; the line under it holds Add files (+), Improve Prompt and Prompts at the left and the model button at the right; no Add context button there, while typing @ still tags; no mic | Add context stays on the docked line, as the book has it]
recommended: the docked box holds only the words, with Send at its bottom-right; the line under it holds Add files (+), Improve Prompt and Prompts at the left and the model button at the right; no Add context button there, while typing @ still tags; no mic
default_if_no_answer: the docked box holds only the words, with Send at its bottom-right; the line under it holds Add files (+), Improve Prompt and Prompts at the left and the model button at the right; no Add context button there, while typing @ still tags; no mic
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "no Add context button there, while typing @ still tags". Harshal Kotti on 2026-12-01 (Atlas LB-1562). Carried by chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves (dec.2026-12-01.the-docked-line-drops-add-context)
```

```question
id: q.chat-composer-the-drive-rows-are-off-until-supported
blocks: [chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse]
ask: The Add menu's four drive rows read Connect and the drive's name, or open a Recent/Browse submenu, as the organization's connections for now (q.chat-composer-a-connected-drive-opens-recent-and-browse). We do not support these connectors yet. What do the rows do until we do?
options: [all four rows read only their own names, SharePoint, Google Drive, OneDrive and Dropbox, in the same order and place, and are all disabled for now: not choosable, no submenu, no picker and no Settings jump | keep them built as they are: Connect where a drive is not connected, and a Recent/Browse submenu where it is]
recommended: all four rows read only their own names, SharePoint, Google Drive, OneDrive and Dropbox, in the same order and place, and are all disabled for now: not choosable, no submenu, no picker and no Settings jump
default_if_no_answer: keep them built as they are
door: two-way
level: main
who: the PM team
status: answered
answer: Harshal Kotti on 2026-12-01 (Atlas LB-1735): we do not support these connectors yet, so the four drive rows read only their names and are disabled. Carried by chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse (dec.2026-12-01.the-drive-rows-are-plain-names-and-off)
```

```question
id: q.chat-composer-a-connected-drive-opens-recent-and-browse
blocks: [chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse]
ask: For a connected Google Drive, OneDrive, Dropbox or SharePoint, the prototype's Add menu row opens a submenu: Recent in <drive> with that drive's newest files, a divider, and Browse <drive> (proto:chat-input-v1/chat-input.html "Recent in ${nm}"). The build opens the drive's picker straight away. Which one?
options: [build the submenu: Recent in <drive> with that account's 3 most recently changed files, choosing one adds it to the chat as a picker pick does, then Browse <drive> opens the picker; a drive not connected keeps Connect <drive> | open the picker straight away, as the build does]
recommended: build the submenu: Recent in <drive> with that account's 3 most recently changed files, choosing one adds it to the chat as a picker pick does, then Browse <drive> opens the picker; a drive not connected keeps Connect <drive>
default_if_no_answer: open the picker straight away, as the build does
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "build the submenu: Recent in <drive>". Harshal Kotti on 2026-12-01 (Atlas LB-1562). Carried by chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse (dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse)
```

```question
id: q.chat-composer-the-create-section-comes-in
blocks: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section]
ask: The prototype's Add menu ends with a Create section, Document, Presentation, Sheet and App (proto:chat-input-v1/chat-input.html "'Create',['ft:edoc','Document','new:Document']"). feat.chat-composer.scope.create-targets puts it out of scope. Does it come in?
options: [add the Create section with Document, Presentation, Sheet and App, each adding its chip to the box as the prototype does | keep it out]
recommended: add the Create section with Document, Presentation, Sheet and App, each adding its chip to the box as the prototype does
default_if_no_answer: keep it out
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "need to add those 'Create' section (Document, Presentation, Sheet, App) too". Harshal Kotti on 2026-12-01 (Atlas LB-1562). Carried by chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section (dec.2026-12-01.the-create-section-comes-back)
```

```question
id: q.chat-composer-create-shows-as-a-mode-in-the-box
blocks: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, screen.composer.create-document, screen.composer.create-presentation, screen.composer.create-sheet, screen.composer.create-app]
ask: How does a Create pick show in the box? Today each Create row adds a New document, New presentation, New sheet or New app chip to the chip row above the box, and several can stack.
options: [as one mode in the box, not a chip: the kind's own mark then the words Create document, Create presentation, Create sheet or Create app, words only, the mark changing with the kind | as a chip in the chip row above the box, as the prototype draws it]
recommended: as one mode in the box, not a chip: the kind's own mark then the words Create document, Create presentation, Create sheet or Create app, words only, the mark changing with the kind
default_if_no_answer: as a chip in the chip row above the box, as the prototype draws it
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "only the text should shown and also the image in the front should change". Harshal Kotti on 2026-12-01 (Atlas LB-1562), giving a picture of another chat's "Create image" mode as the look. Carried by chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section (dec.2026-12-01.create-shows-as-a-mode-in-the-box)
```

```question
id: q.chat-composer-repository-picker-is-the-prototype-window
blocks: [chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list, chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard]
ask: The composer's Add from Repository picker in the chat input prototype (prototype/chat-input-v1, openRepo) is a search and five filters over one flat list, newest first. The PM's PRD of 2026-11-28 has All, Counterparty and Type tabs and group headings that take a whole group, and says to use tabs rather than filters. Which does the composer draw?
options: [the prototype's window: a search that also takes a pasted link, the Counterparty, Type, Format, Owner and Modified filters, each a menu of its values with a count, Clear filters, one flat list most recently changed first, and Cancel / Add to chat; no tabs and no group headings | the PRD's picker: All, Counterparty and Type tabs and group headings that take a whole group]
recommended: the prototype's window: a search that also takes a pasted link, the Counterparty, Type, Format, Owner and Modified filters, each a menu of its values with a count, Clear filters, one flat list most recently changed first, and Cancel / Add to chat; no tabs and no group headings
default_if_no_answer: the PRD's picker: All, Counterparty and Type tabs and group headings that take a whole group
door: two-way
level: main
who: the PM team
status: answered
answer: the recommended option — pm:answers.md "add from repository modal is completely different in the cloud artifact versus our versus our implementation please match them exactly", and asked whether the book should change to match, pm:answers.md "do this". Harshal Kotti, acting for the PM team, on 2026-12-01. Carried by chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list (dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window)
```

```question
id: q.chat-composer-dictate-comes-back
blocks: [chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear, chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept, chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves]
ask: Dictate was kept off on 2026-11-30 (q.chat-composer-dictate-and-model-picker). Does it come back on the bar and work? Working means the browser's own speech service hears the person, so the audio goes to the browser's speech provider, a privacy door for a legal app.
options: [Dictate comes back, the mic just before Send, and works through the browser's own speech service, so the audio goes to the browser's speech provider | Dictate stays off every bar for now]
recommended: Dictate stays off every bar for now
default_if_no_answer: wait
door: one-way
level: main
who: the PM team
status: answered
answer: the first option — pm:answers.md "Make mic working". Harshal Kotti, acting for the PM team, on 2026-12-01, taking the privacy call that kept it off: pm:answers.md "so the audio goes to the browser's speech provider". Carried by chat-thread.dictate-an-ask and chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves (dec.2026-12-01.dictate-comes-back-and-works)
```
