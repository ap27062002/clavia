---
id: cases.chat-thread-improve-an-ask
kind: cases
slice: slice.chat-thread-improve-an-ask
change: chg.2026-11-29.improve-an-ask
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Cases: slice.chat-thread-improve-an-ask

## 1. What changes
build the Improve Prompt action the book already holds, decided; the code has no control, no Cmd+J and no rewrite

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.improve-an-ask | chat-thread | domain | chg names chat-thread.improve-an-ask | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.improve-an-ask~chat-turn.s.running | part-way | chat-turn.s.running | keep | keep | after the change Improve Prompt and Cmd+J rewrite only the words in the box, from the box's own text, so a reply still running is untouched and goes on drawing; a send stays refused while the reply runs, as today | none | two-way | fe:clavia/chat/Composer.tsx "const outcome = improveOutcome(text, improvedText.current)" |

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| chat-thread.improve-an-ask.k.who-may-the-bar | other | chat-thread.improve-an-ask.k.who-may | none | unknown | hp.who-may-the-bar: the action's front matter lets only a lawyer and a legal admin improve, while chat-thread.improve-an-ask.k.who-may and the screen row say anybody who may write in the box, and a requester writes in Submit with AI's box; which people get the control is a permission the PM confirms | q.chat-composer-who-may-use-the-bar-controls | one-way | see chat-thread.improve-an-ask.k.who-may |
| chat-thread.improve-an-ask.k.already-improved | other | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | none | keep | hp.already-improved: the build calls a prompt already improved only when the box holds exactly its last rewrite, so a rewrite edited by one word or kept after a send is wrapped in five parts again and doubles; the book does not say what already improved means. Decided: dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it. | q.chat-thread-improve-an-ask-already-improved | two-way | fe:clavia/chat/Composer.tsx "const outcome = improveOutcome(text, improvedText.current)" |
| chat-thread.improve-an-ask.k.while-the-box-is-busy | other | chat-thread.improve-an-ask.k.input-while-busy | none | keep | hp.while-the-box-is-busy: while dictation is listening the build lets Improve Prompt and Cmd+J do nothing at all, with no shake and no words, against the rule that the control is never dead and says why; what it says then is not in the book. While a file upload or a Repository fetch runs, the build rewrites as usual and only Send waits. Decided: dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish. | q.chat-thread-improve-an-ask-while-the-box-is-busy | two-way | fe:clavia/chat/Composer.tsx "a rewrite under live dictation would leave" |
| chat-thread.improve-an-ask.k.which-boxes | other | screen.composer.improve | none | keep | o.01, hp.which-boxes: the control sits in the one shared Composer with no gate, so Build with AI's box and the Projects ask box get it too, and a playbook description comes back wrapped in a chat ask's five parts; screen.composer.improve names only the chat box. Decided: dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws. | q.chat-thread-improve-an-ask-which-boxes | two-way | fe:clavia/chat/Composer.tsx "className={`iconbtn ask-improve${improving" |
| chat-thread.improve-an-ask.k.shortcut-keys | other | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | none | keep | o.02, hp.shortcut-keys: after the change Cmd+J, or Ctrl+J, with no Shift held, runs Improve Prompt only while the box has the focus, and the browser's own action for that key is stopped there; with the focus anywhere else the browser keeps the key, so a person never loses the browser's Downloads shortcut outside the box | none | two-way | fe:clavia/chat/Composer.tsx "(e.key === 'j'" |
| chat-thread.improve-an-ask.k.undo-window | other | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | none | keep | hp.undo-window: after the change Cmd+Z puts back what the person wrote for as long as the box still holds the improved text unchanged; once they edit it the browser's own undo takes over, so "straight afterwards" means before any edit | none | two-way | fe:clavia/chat/Composer.tsx "const undoImprove = () => {" |
| chat-thread.improve-an-ask.k.what-the-rewrite-keeps | other | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | none | keep | hp.what-the-rewrite-keeps: the rewrite reads only the typed words, so a ticked Web source is contradicted ("not the open web"), a numbered list folds into one sentence, and an ask past 240 characters loses its kind's instructions; the five-part rule does not say what of the person's own ask a rewrite must keep. Decided: dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask. | q.chat-thread-improve-an-ask-what-the-rewrite-keeps | two-way | fe:clavia/chat/improvePrompt.ts "five-part shape" |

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
id: q.chat-thread-improve-an-ask-already-improved
blocks: [chat-thread.improve-an-ask.k.already-improved]
ask: Improve Prompt says "already as clear as Clavia can make it" when the prompt has already been improved. The build only knows that when the box holds exactly its last rewrite, so an edited or kept rewrite is wrapped in five parts a second time. When is a prompt already improved?
options: [when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice (recommended) | only when the box holds exactly the last rewrite this box made, as built]
recommended: when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice
default_if_no_answer: when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice
level: main
door: two-way
who: make-decisions agent
status: answered
answer: when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice (dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it)
```

```question
id: q.chat-thread-improve-an-ask-while-the-box-is-busy
blocks: [chat-thread.improve-an-ask.k.while-the-box-is-busy]
ask: While the box is busy (dictation listening, a file uploading, a Repository fetch running), what do Improve Prompt and Cmd+J do?
options: [it shakes and says to finish dictating first, and runs nothing; while a file upload or a Repository fetch is still running it rewrites as usual, because the file lands as a chip above the box and not in the words, and Send waits for it as today (recommended) | it does nothing while dictating, as built, and rewrites during an upload or fetch | it stops the dictation and rewrites what was heard, and waits for an upload or fetch to end]
recommended: it shakes and says to finish dictating first, and runs nothing; while a file upload or a Repository fetch is still running it rewrites as usual, because the file lands as a chip above the box and not in the words, and Send waits for it as today
default_if_no_answer: it shakes and says to finish dictating first, and runs nothing; while a file upload or a Repository fetch is still running it rewrites as usual, because the file lands as a chip above the box and not in the words, and Send waits for it as today
level: main
door: two-way
who: make-decisions agent
status: answered
answer: it shakes and says to finish dictating first, and runs nothing; while a file upload or a Repository fetch is still running it rewrites as usual, because the file lands as a chip above the box and not in the words, and Send waits for it as today (dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish)
```

```question
id: q.chat-thread-improve-an-ask-which-boxes
blocks: [chat-thread.improve-an-ask.k.which-boxes]
ask: Which boxes get Improve Prompt and Cmd+J?
options: [New Chat, a conversation and Build with AI get Improve Prompt and Cmd+J, the boxes a lawyer or legal admin writes in, with the rewrite left as it is in Build with AI; whether a requester's box (Submit with AI, a request's Ask Clavia) draws it waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box (recommended) | only New Chat and a conversation, and Build with AI draws no Improve Prompt]
recommended: New Chat, a conversation and Build with AI get Improve Prompt and Cmd+J, the boxes a lawyer or legal admin writes in, with the rewrite left as it is in Build with AI; whether a requester's box (Submit with AI, a request's Ask Clavia) draws it waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box
default_if_no_answer: New Chat, a conversation and Build with AI get Improve Prompt and Cmd+J, the boxes a lawyer or legal admin writes in, with the rewrite left as it is in Build with AI; whether a requester's box (Submit with AI, a request's Ask Clavia) draws it waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box
level: main
door: two-way
who: make-decisions agent
status: answered
answer: New Chat, a conversation and Build with AI get Improve Prompt and Cmd+J, the boxes a lawyer or legal admin writes in, with the rewrite left as it is in Build with AI; whether a requester's box (Submit with AI, a request's Ask Clavia) draws it waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box (dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws)
```

```question
id: q.chat-thread-improve-an-ask-what-the-rewrite-keeps
blocks: [chat-thread.improve-an-ask.k.what-the-rewrite-keeps]
ask: The rewrite reads only the typed words. It contradicts a ticked Web source, folds a numbered list into one sentence, and drops its kind's instructions past 240 characters. What of the person's own ask must a rewrite keep?
options: [it keeps the person's own words, line breaks and lists as the legal task, never says the opposite of a source or skill picked in the box, and keeps its kind's instructions whatever the length, and it changes only the words in the box, so every chip above the box (a tag, a source, a skill, a file) stays as it was (recommended) | it reads only the typed words and folds them to one line, as built]
recommended: it keeps the person's own words, line breaks and lists as the legal task, never says the opposite of a source or skill picked in the box, and keeps its kind's instructions whatever the length, and it changes only the words in the box, so every chip above the box (a tag, a source, a skill, a file) stays as it was
default_if_no_answer: it keeps the person's own words, line breaks and lists as the legal task, never says the opposite of a source or skill picked in the box, and keeps its kind's instructions whatever the length, and it changes only the words in the box, so every chip above the box (a tag, a source, a skill, a file) stays as it was
level: main
door: two-way
who: make-decisions agent
status: answered
answer: it keeps the person's own words, line breaks and lists as the legal task, never says the opposite of a source or skill picked in the box, and keeps its kind's instructions whatever the length, and it changes only the words in the box, so every chip above the box (a tag, a source, a skill, a file) stays as it was (dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask)
```
