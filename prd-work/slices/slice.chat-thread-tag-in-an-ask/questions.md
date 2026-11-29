---
slice: slice.chat-thread-tag-in-an-ask
kind: questions
made_by: make-decisions
date: 2026-11-29
skill_version: git:37cdd11a5 files:882d9a07
---

# Questions for the person: slice.chat-thread-tag-in-an-ask

Four one-way questions, all in batch 1. They block who gets Tag, what a sent tag becomes, who the @ menu lists as the thread's people, and how far back the @ menu's playbook read reaches. While nobody answers, those four rows stay unknown and nothing is built on them; the two-way rows of this slice (which boxes, which resource kinds, a busy box) are decided in their own pages.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.chat-composer-who-may-use-the-bar-controls | chat-thread.attach-context.k.who-may-the-bar, chat-thread.improve-an-ask.k.who-may-the-bar, chat-thread.tag-in-an-ask.k.who-may-the-bar | anybody who may write in the box gets every control of the bar, requesters included | wait |
| 1 | q.chat-thread-tag-in-an-ask-what-a-tag-becomes | chat-thread.tag-in-an-ask.k.what-a-tag-becomes | words only, as built: nobody told, nothing granted | wait |
| 1 | q.chat-thread-tag-in-an-ask-who-the-people-are | chat-thread.tag-in-an-ask.k.who-the-people-are | owner and everyone shared by name, not the typer, names only, one list for all | wait |
| 1 | q.chat-composer-load-in-numbers | feat.chat-composer, chat-thread.tag-in-an-ask.k.playbook-read-cap | engineering gives the numbers | wait |

## q.chat-composer-who-may-use-the-bar-controls

```question
id: q.chat-composer-who-may-use-the-bar-controls
slice: slice.chat-thread-tag-in-an-ask
cases: [chat-thread.tag-in-an-ask.k.who-may-the-bar, hp.who-may-the-bar]
blocks: [chat-thread.tag-in-an-ask.k.who-may-the-bar]
ask: Who gets Add, Improve Prompt and Tag in the box? Their action pages let only a lawyer and a legal admin use them, but the same pages' case rows and the screens page say anybody who may write in the box, and a Non-Legal requester writes in Submit with AI's box, where the whole Add menu is drawn today.
options: [anybody who may write in the box gets every control of the bar, requesters included, and the action pages' who_may is widened to say so; the Repository row alone follows its own question | only lawyers and legal admins get Add, Improve Prompt and Tag, and a requester's box draws none of them]
recommended: anybody who may write in the box gets every control of the bar, requesters included, and the action pages' who_may is widened to say so; the Repository row alone follows its own question
default_if_no_answer: wait
reference: pm:answers.md "a Non-legal person attaches from the computer"
reference_option: anybody who may write in the box gets every control of the bar, requesters included, and the action pages' who_may is widened to say so; the Repository row alone follows its own question
level: main
door: one-way
door_tests:
- stored data: no, neither option adds a field or changes what a message stores
- people part way: no, a control drawn or not drawn touches no reply already running and no waiting record
- deletes data: no, nothing is removed under either option
- sends to real people: no, a bar control sends nothing by itself; Send is unchanged
- money: no, nothing is charged
- law or privacy: no, the controls act on the person's own unsent words
- permissions: yes, the action pages' who_may names a lawyer and a legal admin, and the recommended option widens it to every person who may write in the box, requesters included; that is a right a role gains
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: Rina, a Non-Legal requester, opens Submit with AI and types. Actor: Rina. Result under one option: she sees Add, Tag and Improve Prompt as Grace the lawyer does; under the other, her bar draws none of them. Row: chat-thread.tag-in-an-ask.k.who-may-the-bar, and the same row in the attach and improve slices. Hard part: hp.who-may-the-bar.

### 2. Who is hurt, and how many
Every Non-Legal requester who writes in a composer box: unknown, count on the tenant (the Non-Legal role's members). Lawyers and legal admins lose nothing under either option.

### 3. What the reference product does
This card is owned by slice.chat-thread-attach-context; this block repeats its ask, options, recommendation and reference word for word so one card reaches the PM, and only names this slice's row. The PM is the reference: pm:answers.md "a Non-legal person attaches from the computer" says a Non-legal person does use the box's Add, only not from the Repository. The PRD's "Lawyers and legal operations staff working on contracts and matters" names who the feature is for, not who is barred from the box. Neither says a word about Tag for a requester, so the PM confirms it.

### 4. What our code does today
The bar draws Tag in every box with no role check: fe:clavia/chat/Composer.tsx "const startTag = () => {". The action page front matter says who_may [actor.lawyer, actor.legal-admin], and chat-thread.tag-in-an-ask.k.who-may says "anybody who may write in the box may tag".

### 5. Options
1. Anybody who may write in the box gets every control, and who_may is widened; the Repository row follows its own question. 2. Only lawyers and legal admins get Add, Improve Prompt and Tag, and a requester's box draws none.

### 6. Cost to people part way through
Nobody is part way: a control is drawn or not drawn when the box draws. A requester with words already in the box keeps them under both options.

### 7. Data shape and undo
Nothing is stored either way. Both are undone by a redeploy. It is one-way only because it decides a role's rights.

### 8. Law and privacy
n/a: the controls act on the person's own unsent words; the Repository row, the one that could expose a document, has its own question (q.chat-thread-attach-context-repository-row-for-non-legal).

### 9. Pick and why
Recommend option 1: the box is one composer, the case rows and screens already say anybody who may write, and a requester is the one who most needs help phrasing an ask. Pre-mortem: three months on, a requester tags a playbook legal never meant them to see. Guard: the @ menu lists only what the person may see (the visiblePlaybooks rule), and the people list is its own question.

### 10. Proof that it works
Given Rina holds only the Non-Legal role and opens Submit with AI
When she looks at the bar under the box
Then under the recommended option she sees Add, Tag and Improve Prompt in that order, and under the other she sees none of the three

## q.chat-thread-tag-in-an-ask-what-a-tag-becomes

```question
id: q.chat-thread-tag-in-an-ask-what-a-tag-becomes
slice: slice.chat-thread-tag-in-an-ask
cases: [chat-thread.tag-in-an-ask.k.what-a-tag-becomes, hp.what-a-tag-becomes]
blocks: [chat-thread.tag-in-an-ask.k.what-a-tag-becomes]
ask: When a message with a tag is sent, what does the tag become? The build takes the @pri out of the words and makes a chip above the box; on Send every chip's name is joined in front of the message's text ("Priya Shah — check the indemnity"), while the book's example says the tag replaces the @pri where it was typed, leaving the rest of the line alone. Either way Clavia reads "Priya Shah" as words; no id goes with it, the tagged person is not told, and they are not given the conversation. Elsewhere in the app a tag reaches the person. Should a chat tag stay words only, or reach the person?
options: [the tag is a pill flattened into the message's words, as chat-thread.ask.r.pills-are-flattened-into-the-text does for every pill; nobody is told and nobody is given access, as built | the tag stays where the @ word was typed, its name in place in the sentence, as chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed reads; nobody is told and nobody is given access | the tag carries the person's or the item's id with the message so Clavia can read the right one, and still tells nobody and grants nothing | the tagged person is told and given read access to the conversation, as intake mentions do]
recommended: the tag is a pill flattened into the message's words, as chat-thread.ask.r.pills-are-flattened-into-the-text does for every pill; nobody is told and nobody is given access, as built
default_if_no_answer: wait
reference: silent: what a chat tag does once the message is sent
searched: [tag, mention, notify, told, access, flattened, pill]
read:
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:answers.md
reference_option: none
level: main
door: one-way
door_tests:
- stored data: yes, option 3 keeps an id with each sent message, a new stored shape on the chat turn; the recommended option stores only the words as today
- people part way: no, a reply already running is untouched under every option; no wait or queue holds a tag
- deletes data: no, nothing is removed under any option
- sends to real people: yes, option 4 tells the tagged person, a notice that leaves the sender's box and reaches a real person and cannot be taken back
- money: no, nothing is charged
- law or privacy: yes, a person's name written into a stored message is personal data about them, and option 4 lets a person read a conversation they could not read before
- permissions: yes, option 4 gives the tagged person read access to the conversation
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: Grace types @pri, picks Priya Shah, writes "check the indemnity" and sends. Actor: Grace. Result as built: the turn's text reads "Priya Shah — check the indemnity", Priya is not told and cannot open the chat. Row: chat-thread.tag-in-an-ask.k.what-a-tag-becomes. Hard part: hp.what-a-tag-becomes.

### 2. Who is hurt, and how many
Every person tagged in a chat: unknown, count on the tenant (the PM named "share of sent messages that include at least one attachment or tag" as a metric, so it is expected to be common). Under the recommended option the hurt is a person who expected Priya to hear and she never does.

### 3. What the reference product does
Silent. The PRD says only that "Choosing an item replaces the @ text with a tag" and that selected sources "appear in the box as tags"; it never says what a tag does on Send. pm:answers.md settles tags elsewhere: for a request's comments "a mention is not only a notice: it is what grants a person sight of one comment" (q.legal-comment-internal-mark), and a Word tag tells the person "In the app and email". None of those rows is about chat.

### 4. What our code does today
fe:clavia/chat/Composer.tsx "line.map((p) => p.label).join(' · ')" joins every pill's label, tags included, in front of the words; chat-thread.ask.r.pills-are-flattened-into-the-text (decided) keeps no record of any pill but a skill.

### 5. Options
1. Words only, as built: the chip's name goes in front of the text, nobody is told or let in. 2. Words only, the example's way: the name stays in place where the @ word was typed, nobody is told or let in. 3. The id rides with the message so Clavia reads the right person or playbook; still nobody is told. 4. The tagged person is told and given read access, as intake mentions do.

### 6. Cost to people part way through
None under any option: a tag lives in an unsent box, and a running reply is untouched (chat-thread.tag-in-an-ask~chat-turn.s.running).

### 7. Data shape and undo
Option 1 stores the words as today; undo is free. Option 2 stores the same words in another order; undo is free, but turns already sent keep their order. Option 3 adds an id list to the sent turn: a new stored shape, and turns sent with it keep it. Option 4 writes access grants and sends notices: a notice cannot be taken back, and a grant once used has shown the chat.

### 8. Law and privacy
GDPR Art. 17: a person's name in a stored message is personal data that a later erase must reach; under option 1 it is plain words in the turn, under option 3 it is also an id. Option 4 sends an in-app or email notice: if by email, CAN-SPAM does not apply (a transactional notice inside the workspace), but it is still a message to a real person.

### 9. Pick and why
Recommend option 1: it is what the decided pill rule already says for every pill and what is built, and it sends and grants nothing no person chose. Option 2 is the book example's reading; choosing it rewrites the build's chip line and the pill rule for tags. Pre-mortem: in three months people tag a colleague in chat, believe they asked them, and nothing reaches them. Guard: the tag's tooltip or the menu never says the person will be told; if the PM wants reach, option 4 is its own build. If the PM picks option 2, the example stands and the pill rule gains a tag exception.

### 10. Proof that it works
Given Grace is in her own chat that Priya Shah is shared on, and Priya has no other way into it
When Grace tags Priya, types "check the indemnity" and sends
Then the sent message reads "Priya Shah — check the indemnity", Priya gets no notice in the app or by email, and Priya's chat list is unchanged

## q.chat-thread-tag-in-an-ask-who-the-people-are

```question
id: q.chat-thread-tag-in-an-ask-who-the-people-are
slice: slice.chat-thread-tag-in-an-ask
cases: [chat-thread.tag-in-an-ask.k.who-the-people-are, hp.who-the-people-are]
blocks: [chat-thread.tag-in-an-ask.k.who-the-people-are]
ask: The @ menu lists the people in the current thread first. Who are they? The build lists the conversation's owner and everyone it is shared with by name, the person typing included, shows an email when a person has no name, and a person who may not share the chat sees only the owner.
options: [the owner and everyone the conversation is shared with by name, leaving out the person typing, shown by name only, and the same list for everyone who may write in the box | the owner and everyone shared by name, the person typing included, as built | the owner, everyone shared by name, and the members of any team it is shared with]
recommended: the owner and everyone the conversation is shared with by name, leaving out the person typing, shown by name only, and the same list for everyone who may write in the box
default_if_no_answer: wait
reference: silent: who counts as the people in the current thread
searched: [people in the current thread, shared with, owner, team, email]
read:
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:answers.md
reference_option: none
level: main
door: one-way
door_tests:
- stored data: no, every option reads the share list the chat already keeps; nothing new is stored
- people part way: no, the list is read when the menu opens; nobody waits on it
- deletes data: no, nothing is removed
- sends to real people: no, listing a person tells them nothing
- money: no, nothing is charged
- law or privacy: yes, the menu shows one reader the names, and as built the emails, of the others on a conversation, which is personal data shown to a new reader
- permissions: yes, as built a person who may share sees everyone and a Contributor sees only the owner; the recommended option gives every writer the same list, so a Contributor sees names they cannot see today
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: Tom, a Contributor on Grace's chat, types @. Actor: Tom. Result as built: he sees only Grace, while Grace, who may share, sees Grace, Priya and Tom. Row: chat-thread.tag-in-an-ask.k.who-the-people-are. Hard part: hp.who-the-people-are.

### 2. Who is hurt, and how many
Every person on a shared chat: unknown, count on the tenant (one owner plus the by-name grants per chat). A Contributor gets a thinner list as built; a person whose email shows gets it shown to every sharer.

### 3. What the reference product does
Silent. The PRD says "People in the current thread come first" and its own example in the book leaves the typer out ("Grace is typing in a thread that Priya and Tom are on"), but it never says whether a team grant counts, whether the typer is listed, or what a Contributor sees. pm:answers.md has no row on it.

### 4. What our code does today
fe:clavia/chat/tagSources.ts "return [access.ownerId, ...peopleGrants(grants.mappings).map((g) => g.principalId)].filter(" lists the owner and the by-name grants; personItem shows the email when there is no name, and the grant lookup lists grants only for a person who may share (LB-912).

### 5. Options
1. Owner plus by-name grants, not the typer, names only, the same list for every writer. 2. As built: the typer included, emails shown, a Contributor sees the owner alone. 3. Owner, by-name grants and the members of any team grant.

### 6. Cost to people part way through
None: the list is read each time the menu opens, and a tag already in the box keeps its label.

### 7. Data shape and undo
Nothing stored under any option; each is undone by a redeploy. Option 1 needs a read of the grants that a non-sharer may make, which is a read the server must allow.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation: showing an email to a reader who needs only a name to tag is more than the purpose needs, so option 1 drops it. Option 3 shows team members who may never have opened the chat.

### 9. Pick and why
Recommend option 1: it matches the book's own example, drops the email nobody needs to tag, and gives every writer the same list. Pre-mortem: a Contributor now sees the names of everyone the owner shared with, which the owner did not expect. Guard: the PM confirms that every writer may see who else is on the chat; if not, option 2's narrower list for a Contributor stands.

### 10. Proof that it works
Given Grace owns a chat shared by name with Priya Shah and Tom Reed, and Tom is a Contributor
When Tom types @ in that chat's box
Then the People heading lists Grace and Priya Shah by name, not Tom, and no email shows

## q.chat-composer-load-in-numbers

```question
id: q.chat-composer-load-in-numbers
slice: slice.chat-thread-tag-in-an-ask
cases: [chat-thread.tag-in-an-ask.k.playbook-read-cap, hp.playbook-read-cap]
blocks: [feat.chat-composer, chat-thread.tag-in-an-ask.k.playbook-read-cap]
ask: How many people compose an ask at once, how many prompts does one person's library hold, how many does the firm's shared set hold, and how big may one attachment set be? Nothing can be read off the prototype, whose lists are all mock. The PM named prompts saved per active user as a metric she wants, which needs a number to size against.
options: [engineering gives the numbers | the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
reference: pm:answers.md "she named no figure for the ceiling, so the number goes to engineering with the load question"
searched: [load, how many, playbooks, 200, ceiling, limit]
read:
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:request-2026-11-10-doc-playbook-ask.md
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md
- pm:answers.md
reference_option: engineering gives the numbers
level: main
door: one-way
door_tests:
- stored data: no, the figure sets how much is read, not what is stored
- people part way: no, the read happens each time the menu opens; nobody waits on it
- deletes data: no, nothing is removed
- sends to real people: no, a read tells nobody anything
- money: no, nothing is charged; the read cost is engineering's to size
- law or privacy: no, the read is of playbooks the person may already see
- permissions: yes, a read capped at 200 stops a person from ever finding an older live playbook they may see, so the figure is a limit on people; the build already sets it with no person's say
who: engineering
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: Grace types @Mutual in a workspace with 260 live playbooks. Actor: Grace. Result as built: the menu reads the 200 most lately changed, keeps those she may see, and the Mutual NDA playbook, last changed a year ago, never shows. Row: chat-thread.tag-in-an-ask.k.playbook-read-cap. Hard part: hp.playbook-read-cap. This slice adds only that row to the existing composer load question; its ask and options are kept word for word.

### 2. Who is hurt, and how many
Anyone in a workspace with more than 200 live playbooks: unknown, count on the tenant. Below 200 nobody is hurt.

### 3. What the reference product does
pm:answers.md "she named no figure for the ceiling, so the number goes to engineering with the load question", the same reference the attach slice's card quotes. The composer PRD gives no figures ("all data is mock"), and the playbook requests list_open named (doc-playbook-ask, lb-498, lb-341) are about one playbook's ask and comments, not about how many a menu reads. pm:answers.md has no load row for the composer.

### 4. What our code does today
fe:clavia/chat/tagSources.ts "limit: PLAYBOOKS_LIMIT," with PLAYBOOKS_LIMIT 200 in data/playbooks.ts, newest first, filtered in the browser by visiblePlaybooks.

### 5. Options
1. Engineering gives the numbers. 2. The PM names a ceiling first and engineering builds to it.

### 6. Cost to people part way through
None: the list is read when the menu opens.

### 7. Data shape and undo
Nothing stored; a different figure, or a server-side search, is a redeploy.

### 8. Law and privacy
n/a: the read covers only playbooks the person may already see.

### 9. Pick and why
Recommend engineering gives the numbers, as the question already says. For this row the likely fix is to send the typed words to the server as a search rather than raise the figure. Pre-mortem: the figure is raised to 1000 and the menu takes seconds to open. Guard: the number comes with a load test.

### 10. Proof that it works
Given a workspace with 260 live playbooks Grace may see, and the Mutual NDA playbook is the oldest by last change
When Grace types @Mutual in the box
Then the Playbooks heading lists Mutual NDA
