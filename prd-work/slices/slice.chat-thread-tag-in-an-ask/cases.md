---
id: cases.chat-thread-tag-in-an-ask
kind: cases
slice: slice.chat-thread-tag-in-an-ask
change: chg.2026-11-29.tag-in-an-ask
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Cases: slice.chat-thread-tag-in-an-ask

## 1. What changes
the @ tag menu is in the book, decided, and none of it is built; this slice builds the code to match, and brings the two token screen rows' @ halves into line with the decided tag rule

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.tag-in-an-ask | chat-thread | domain | chg names chat-thread.tag-in-an-ask | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.tag-in-an-ask~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | after the change typing @ or pressing Tag opens the tag menu in the box below the conversation while a reply is still running, and a pick only changes the box's own words, so the running reply goes on drawing untouched; a send stays refused until it ends, as today | none | two-way | fe:clavia/chat/Composer.tsx "scan(e.target.value, e.target.selectionStart)" |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.tag-in-an-ask.k.what-a-tag-becomes | other | chat-thread.ask.r.pills-are-flattened-into-the-text | none | unknown | o.02, hp.what-a-tag-becomes: the build turns a tag into a pill whose label is joined into the message's own text on Send, with no id kept, no notice to the person tagged and no access given to them; elsewhere in the app a tag reaches the person, and a name or an email written into a stored message is data about a real person, so what a tag becomes, and whether the tagged person is told or let in, is the PM's call | q.chat-thread-tag-in-an-ask-what-a-tag-becomes | one-way | fe:clavia/chat/Composer.tsx "line.map((p) => p.label).join(' · ')" |
| chat-thread.tag-in-an-ask.k.who-may-the-bar | other | chat-thread.tag-in-an-ask.k.who-may | none | unknown | hp.who-may-the-bar: the action's front matter lets only a lawyer and a legal admin tag, while chat-thread.tag-in-an-ask.k.who-may and the screen rows say anybody who may write in the box, requesters among them; which people get Tag is a permission the PM confirms | q.chat-composer-who-may-use-the-bar-controls | one-way | see chat-thread.tag-in-an-ask.k.who-may |
| chat-thread.tag-in-an-ask.k.who-the-people-are | other | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | none | unknown | o.01, hp.who-the-people-are: the build lists the chat's owner and everyone it is shared with by name, the person typing included, and a person who may not share sees the owner alone; showing one reader the names and emails of the others on a conversation is a privacy and access call the PM makes | q.chat-thread-tag-in-an-ask-who-the-people-are | one-way | fe:clavia/chat/tagSources.ts "return [access.ownerId, ...peopleGrants(grants.mappings).map((g) => g.principalId)].filter(" |
| chat-thread.tag-in-an-ask.k.which-resource-kinds | other | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | none | keep | o.03, hp.which-resource-kinds: the rule names two items per resource kind and a View all that opens the source picker, and names neither the kinds nor which two; the build fills only Playbooks and names Web, Templates, Review tables and Artifacts with no rows. Decided: dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today. | q.chat-thread-tag-in-an-ask-which-resource-kinds | two-way | fe:clavia/chat/tagSources.ts "limit: PLAYBOOKS_LIMIT," |
| chat-thread.tag-in-an-ask.k.playbook-read-cap | other | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | none | unknown | hp.playbook-read-cap: the @ menu reads the newest 200 live playbooks of the workspace and only then keeps the ones the person may see, so an older playbook can never be found; the figure waits on the load numbers | q.chat-composer-load-in-numbers | one-way | fe:clavia/chat/tagSources.ts "limit: PLAYBOOKS_LIMIT," |
| chat-thread.tag-in-an-ask.k.a-read-fails | other | chat-thread.tag-in-an-ask.k.empty-input | none | keep | hp.a-read-fails: after the change a failed read of the thread's people, their names or the playbooks makes the @ menu say that list could not be loaded, never "Nothing matches.", and the box still sends | none | two-way | fe:clavia/chat/tagSources.ts "return { people, kinds, loading }" |
| chat-thread.tag-in-an-ask.k.which-boxes | other | screen.composer.tag | none | keep | o.05, hp.which-boxes: Tag and the @ menu sit in the one shared Composer, but only New Chat's box hands it the conversation, so a conversation's own box, the Assistant screen, a project page and a new playbook draw Tag with no people, and a tag lands in the text that starts a playbook. Decided: dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources. | q.chat-thread-tag-in-an-ask-which-boxes | two-way | fe:clavia/chat/tagSources.ts "`caseId` undefined is a new chat" |
| chat-thread.tag-in-an-ask.k.while-the-box-is-busy | other | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | none | block | hp.while-the-box-is-busy: the build's Tag button writes an @ while Improve Prompt runs, when the box is read-only, and while dictation records; a typed @ still opens the menu during dictation and a pick by Tab or a click sets the text from script, so the heard words land at stale places; no rule says what Tag, a typed @ or a pick do while the box is busy. Decided: dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy. | q.chat-thread-tag-in-an-ask-while-the-box-is-busy | two-way | fe:clavia/chat/Composer.tsx "const startTag = () => {" |
| chat-thread.tag-in-an-ask.k.enter-on-a-bare-at | other | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | none | keep | hp.enter-on-a-bare-at: after the change an @ with nothing typed after it opens the menu with its first row marked, and Enter takes the marked row, as every list takes Enter to select; Enter sends only once the menu is closed | none | two-way | see chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard |

## 8. Questions

```question
id: q.chat-composer-who-may-use-the-bar-controls
blocks: [chat-thread.attach-context.k.who-may-the-bar, chat-thread.improve-an-ask.k.who-may-the-bar, chat-thread.tag-in-an-ask.k.who-may-the-bar]
ask: Who gets Add, Improve Prompt and Tag in the box? Their action pages let only a lawyer and a legal admin use them, but the same pages' case rows and the screens page say anybody who may write in the box, and a Non-Legal requester writes in Submit with AI's box, where the whole Add menu is drawn today.
options: [anybody who may write in the box gets every control of the bar, requesters included, and the action pages' who_may is widened to say so; the Repository row alone follows its own question (recommended) | only lawyers and legal admins get Add, Improve Prompt and Tag, and a requester's box draws none of them]
recommended: anybody who may write in the box gets every control of the bar, requesters included, and the action pages' who_may is widened to say so; the Repository row alone follows its own question
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-tag-in-an-ask-what-a-tag-becomes
blocks: [chat-thread.tag-in-an-ask.k.what-a-tag-becomes]
ask: When a message with a tag is sent, what does the tag become? The build makes it a pill whose name is joined into the message's text, so Clavia reads "Priya Shah" as words; no id goes with it, the tagged person is not told, and they are not given the conversation. Elsewhere in the app a tag reaches the person. Should a chat tag stay words only, or reach the person?
options: [the tag is a pill flattened into the message's words, as chat-thread.ask.r.pills-are-flattened-into-the-text does for every pill; nobody is told and nobody is given access, as built (recommended) | the tag stays where the @ word was typed, its name in place in the sentence, as chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed reads; nobody is told and nobody is given access | the tag carries the person's or the item's id with the message so Clavia can read the right one, and still tells nobody and grants nothing | the tagged person is told and given read access to the conversation, as intake mentions do]
recommended: the tag is a pill flattened into the message's words, as chat-thread.ask.r.pills-are-flattened-into-the-text does for every pill; nobody is told and nobody is given access, as built
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-tag-in-an-ask-who-the-people-are
blocks: [chat-thread.tag-in-an-ask.k.who-the-people-are]
ask: The @ menu lists the people in the current thread first. Who are they? The build lists the conversation's owner and everyone it is shared with by name, the person typing included, shows an email when a person has no name, and a person who may not share the chat sees only the owner.
options: [the owner and everyone the conversation is shared with by name, leaving out the person typing, shown by name only, and the same list for everyone who may write in the box (recommended) | the owner and everyone shared by name, the person typing included, as built | the owner, everyone shared by name, and the members of any team it is shared with]
recommended: the owner and everyone the conversation is shared with by name, leaving out the person typing, shown by name only, and the same list for everyone who may write in the box
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
```

```question
id: q.chat-thread-tag-in-an-ask-which-resource-kinds
blocks: [chat-thread.tag-in-an-ask.k.which-resource-kinds]
ask: Under the people, the @ menu shows two items per resource kind, then a View all that opens the source picker. Which kinds, and which two of each? The build fills only Playbooks.
options: [Playbooks now, the two the person opened most lately, and every other kind (Templates, Review tables, Artifacts, Web) left out of the menu until each has a read of its own, with View all opening the source picker on what exists (recommended) | every kind the source picker names, each with two items, with empty headings left out]
recommended: Playbooks now, the two the person opened most lately, and every other kind (Templates, Review tables, Artifacts, Web) left out of the menu until each has a read of its own, with View all opening the source picker on what exists
default_if_no_answer: Playbooks now, the two the person opened most lately, and every other kind (Templates, Review tables, Artifacts, Web) left out of the menu until each has a read of its own, with View all opening the source picker on what exists
level: main
door: two-way
who: make-decisions agent
status: answered
answer: every kind the source picker names, in its tab order, the two most lately changed of each that match what was typed and that the person may see, a heading left out while its kind has nothing to show, a heading filled only from a real read of that kind and never from sample data, so only Playbooks fill until each other kind has a read (dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today)
```

```question
id: q.chat-thread-tag-in-an-ask-which-boxes
blocks: [chat-thread.tag-in-an-ask.k.which-boxes]
ask: Tag and the @ menu sit in the one composer that five boxes draw, but only New Chat's box knows its conversation. Which boxes get Tag, and what does a box with no conversation list?
options: [every box the composer draws gets Tag, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources (recommended) | only New Chat and a conversation get Tag, and the other boxes draw none]
recommended: every box the composer draws gets Tag, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources
default_if_no_answer: every box the composer draws gets Tag, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources
level: main
door: two-way
who: make-decisions agent
status: answered
answer: wherever the composer draws its bar, Tag is drawn in it, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources; which people the bar is drawn for is left to q.chat-composer-who-may-use-the-bar-controls (dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources)
```

```question
id: q.chat-thread-tag-in-an-ask-while-the-box-is-busy
blocks: [chat-thread.tag-in-an-ask.k.while-the-box-is-busy]
ask: While Improve Prompt runs the box is read-only, and while dictation records the heard words are placed by position. The build's Tag button still writes an @ then, a typed @ still opens the menu during dictation, and a pick lands in the text. What do Tag, a typed @ and a pick do while the box is busy?
options: [all three wait: Tag shakes and puts no @, no @ menu opens, and nothing is picked until the rewrite has landed or the dictation has stopped (recommended) | Tag and @ work during dictation, and the dictation's place in the text moves with each pick]
recommended: all three wait: Tag shakes and puts no @, no @ menu opens, and nothing is picked until the rewrite has landed or the dictation has stopped
default_if_no_answer: all three wait: Tag shakes and puts no @, no @ menu opens, and nothing is picked until the rewrite has landed or the dictation has stopped
level: main
door: two-way
who: make-decisions agent
status: answered
answer: all three wait: Tag shakes and puts no @, no @ menu opens, and nothing is picked until the rewrite has landed or the dictation has stopped; an @ typed during dictation stays plain text, and the menu opens on the next @ typed or Tag pressed once the box is free (dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy)
```
