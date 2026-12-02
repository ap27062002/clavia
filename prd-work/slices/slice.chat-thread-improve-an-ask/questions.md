---
slice: slice.chat-thread-improve-an-ask
kind: questions
made_by: make-decisions
date: 2026-11-29
---

# Questions for the person: slice.chat-thread-improve-an-ask

1 question, a one-way door (permissions), for the PM. Its card is owned by slice.chat-thread-attach-context and is shown to the PM once; this copy carries the same ask, options, recommendation and reference so the two never disagree. It blocks the who-may row of Improve Prompt here, and the same row of Add and Tag in their own slices. Nothing runs on a default while it is open: it waits.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.chat-composer-who-may-use-the-bar-controls | chat-thread.improve-an-ask.k.who-may-the-bar (and the twin rows in slice.chat-thread-attach-context and slice.chat-thread-tag-in-an-ask) | the controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt, requesters included, and the three action pages' who_may is widened to say so; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal | wait |

## q.chat-composer-who-may-use-the-bar-controls

```question
id: q.chat-composer-who-may-use-the-bar-controls
blocks: [chat-thread.improve-an-ask.k.who-may-the-bar]
ask: Who gets the bar's controls (Add, Tag and Improve Prompt)? Their three action pages (chat-thread.attach-context, chat-thread.tag-in-an-ask, chat-thread.improve-an-ask) name only a lawyer and a legal admin in who_may, yet their own case rows and the screens page say anybody who may write in the box. The build draws all three in every box the composer draws, so a Non-Legal requester gets them in Submit with AI and in a request's Ask Clavia. This one answer settles the who-may row of all three pages; the tag and improve slices point here.
options: [the controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt, requesters included, and the three action pages' who_may is widened to say so; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal | only lawyers and legal admins get Add, Tag and Improve Prompt, and a requester's box (Submit with AI, a request's Ask Clavia) draws none of them]
recommended: the controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt, requesters included, and the three action pages' who_may is widened to say so; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal
default_if_no_answer: wait
level: main
door: one-way
who: product owner
status: open
slice: slice.chat-thread-improve-an-ask
cases: [chat-thread.improve-an-ask.k.who-may-the-bar, hp.who-may-the-bar]
reference: pm:answers.md "a Non-legal person attaches from the computer"
read:
- pm:request-2026-11-02-who-may-change-a-request.md
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:answers.md
reference_option: the controls show in every box the composer draws, as built: anybody who may write in the box gets Add, Tag and Improve Prompt, requesters included, and the three action pages' who_may is widened to say so; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal
door_tests:
- stored data: no, who_may is a book line and no stored record changes shape under either option
- people part way: no, an unsent box is not saved, so nobody is left part way when the controls appear or go
- deletes data: no, nothing is removed under either option
- sends to real people: no, neither option sends a message; a message is sent only by Send, as today
- money: no, Improve Prompt's cost is its own question (q.chat-composer-cost-in-numbers)
- law or privacy: no, each control only reads what the person may already read; the Repository row's privacy is its own question
- permissions: yes, the three action pages' who_may names only actor.lawyer and actor.legal-admin, and the recommended pick widens it to every person who may write in the box, requesters included
batch: 1
answer: none
```

### 1. Restate the case
Rita is a Non-Legal requester. She opens Submit with AI and types in its box. The box is the shared composer, so the bar draws Add, Tag and Improve Prompt for her. The book says two things at once: chat-thread.improve-an-ask's front matter has `who_may: [actor.lawyer, actor.legal-admin]`, while its own row chat-thread.improve-an-ask.k.who-may says "anybody who may write in the box may improve what they wrote", and screen.composer.improve's who column says "anyone who may chat". chat-thread.ask, the action of writing in the box, lets `actor.requester` in. Rows: chat-thread.improve-an-ask.k.who-may-the-bar, and the twin rows of Add (chat-thread.attach-context.k.who-may-the-bar) and Tag (chat-thread.tag-in-an-ask.k.who-may-the-bar). Hard part: hp.who-may-the-bar.

### 2. Who is hurt, and how many
Every requester who writes in a composer box: Submit with AI's box, and a request's Ask Clavia chat. Count: unknown: count the Non-Legal side's people on the tenant. Boxes a requester writes in: 2 (Submit with AI, and a request's Ask Clavia chat). Controls at stake: 3. Lawyers and legal admins are not touched by either option: they keep all three controls.

### 3. What the reference product does
The PM team is the reference. This is the same card as slice.chat-thread-attach-context's q.chat-composer-who-may-use-the-bar-controls, which owns it; this slice reads it and does not redefine it, and one answer settles all three slices. pm:answers.md "a Non-legal person attaches from the computer" was given for Use template (q.legal-template-use-template-repository-for-non-legal, Hitansh Chandra, 2026-11-27), not for the chat composer: please confirm it reaches chat too. It says a Non-legal person does attach, only not from the Repository. It says nothing of Tag or Improve Prompt. The PRD names its audience as pm:request-2026-11-28-chat-composer-and-prompts.md "Lawyers and legal operations staff working on contracts and matters", which says who the feature is for, not who is barred from a control. pm:request-2026-11-02-who-may-change-a-request.md is about who may change a request's status, assignee and completion, and says nothing of the composer.

### 4. What our code does today
The bar has no gate on who is writing: fe:clavia/chat/Composer.tsx "className={`iconbtn ask-improve${improving" draws Improve Prompt in every box, and the same file draws Add and Tag beside it. The book: chat-thread.improve-an-ask's who_may names a lawyer and a legal admin only; chat-thread.ask's who_may names a lawyer and a requester.

### 5. Options
(a) Anybody who may write in the box gets every control, requesters included; the action pages' who_may is widened to add actor.requester; the Repository row alone follows q.chat-thread-attach-context-repository-row-for-non-legal. Rita keeps the bar as she sees it today.
(b) Only lawyers and legal admins get Add, Improve Prompt and Tag; a requester's box draws none of them. Rita's box shrinks to the text, the mic and Send. This is the reference's target-user line read as a gate.

### 6. Cost to people part way through
Nobody is part way: a box holds one person's unsent words and nothing is stored. Under (a) Rita sees no change. Under (b) a requester with words already in the box, and a file chip already picked, loses the controls on the next page load; the words stay, and a picked chip still goes with Send, but she cannot add another or improve what she wrote.

### 7. Data shape and undo
Nothing stored under either option. The who_may line of three action pages changes under (a). Either way can be undone by drawing the controls again or taking them away, with no loss of data. It is still one-way because it gives or takes a control from a role.

### 8. Law and privacy
GDPR: n/a for Improve Prompt and Tag, which read only the box's own words and things the person can already reach. The one privacy edge is the Repository row in Add, which can show legal paper to a Non-Legal person; it has its own question (q.chat-thread-attach-context-repository-row-for-non-legal) and is out of this pick.

### 9. Pick and why
Recommended (S2's, kept): (a). Submit with AI exists so a requester can write a good ask to legal; Improve Prompt helps exactly the person who writes the roughest asks, and the screens page and the action's own case row already say "anybody who may write in the box". The front matter's lawyer-and-legal-admin list came over unchanged from chat-thread.compose-an-ask in the split of 2026-11-29, and no PM answer chose it. Pre-mortem: three months later a requester attached a Repository contract she should not see. Guard: the Repository row is kept out of this pick and waits for its own question; (a) must not be read as opening it.

### 10. Proof that it works
Given Rita holds only the Non-Legal requester role and opens Submit with AI
When she types "check the acme nda" in the box
Then under (a) the bar shows Add, Tag and Improve Prompt, and pressing Improve Prompt rewrites her words; under (b) the bar shows none of the three, and a lawyer, Lena, opening New Chat still sees all three
