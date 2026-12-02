---
slice: slice.chat-thread-improve-an-ask
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
judged: db42d29d58327d760a73d06e6eb0cca7d9523faee21edcd36c2d9420d69a5c18
---

# Decision review, round 1: slice.chat-thread-improve-an-ask

| measure | count |
|---|---|
| outcomes checked | 5 |
| reference quotes opened | 19 |
| two-way doors re-tested | 4 |
| pre-mortems written | 5 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask | no, the rewrite changes only the unsent words in the box; nothing is saved | no, a box holds one person's unsent words; a running reply is untouched | no, the rewrite keeps more of the person's words than today, and Cmd+Z restores the rest | no, the rewrite reads the picked pills and sends nothing | no, the rewrite is rule-based and calls nothing paid | no, it reads only what is already in the person's box | no, a picked source or skill is only read, not turned on or off |
| dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws | no, a control in a box is layout | no, a box holds unsent words only | no, nothing is removed | no, Improve Prompt sends nothing out of the box | no, nothing is charged | no, the rewrite reads only the box's words | yes, "every box the composer draws" includes Submit with AI's box and a request's Ask Clavia chat, where a Non-Legal requester writes (questions.md q.chat-composer-who-may-use-the-bar-controls step 1 "the bar draws Add, Tag and Improve Prompt for her"), while chat-thread.improve-an-ask's who_may is [actor.lawyer, actor.legal-admin]; the pick keeps for requesters a control the book does not give them |
| dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it | no, the judgement is made on the box's unsent text | no, a box holds unsent words only | no, a refused press leaves the box as it was | no, nothing leaves the box | no, nothing is charged | no, only the person's own words are read | no, the same people press the same control |
| dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish | no, nothing is saved | no, the person mid-dictation keeps listening; the press only shakes and says why | no, the heard words stay | no, the toast is shown only in the person's own box | no, nothing is charged | no, the microphone keeps the state the person set | no, the same people get the control |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws | wrong-door | permissions is yes: the chosen "every box the composer draws" covers Submit with AI and a request's Ask Clavia chat (the step 1 box list leaves them out, but the pick's own words and keeps_today "the build already draws Improve Prompt in every box the shared composer draws" do not); prd/part-1-chat/chat-thread/improve-an-ask.md `who_may: [actor.lawyer, actor.legal-admin]`; this slice's own question q.chat-composer-who-may-use-the-bar-controls has permissions "yes, ... widening it to a requester gives a role a control the book does not give it today". The maker's "this names boxes, not people" does not hold when a box belongs to one role. The pick must name its boxes and leave a requester's boxes to the open question, or become a question | yes | open |
| rv1.02 | dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws | unclear | the box list differs between slices: this page names "New Chat, a conversation, the Copilot dock, a project's ask box and Build with AI"; dec.2026-11-29.the-decided-bar-reaches-every-box (slice.chat-thread-attach-context) names "New Chat, a conversation, the Projects ask box, Build with AI and Submit with AI". The proof checks five boxes that are not the five the bar rule names | no | open |
| rv1.03 | dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it | pick-lands-nowhere | step 9 guard "the proof checks a hand-written long ask is still rewritten" and "in the five-part shape means the rewrite's own parts are already there (its kind's context and output sentences), not that the prose is long": step 10 has only the edited-rewrite case, and the rule_text of chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why does not say what counts as the shape; no row, proof or task holds the guard against refusing a person's own careful prompt | yes | open |
| rv1.04 | dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask | weak-proof | step 10 "Grace's rewrite never says \"not the open web\"": a build that only drops those four words and still says fe:clavia/chat/improvePrompt.ts "Search our own repository, contracts and past decisions" passes, though step 9's own pre-mortem names exactly that failure ("still says ... \"our repository\" and the agent searches only inside"). The Then must say the rewrite never limits the search to our own repository while Web is picked | yes | open |
| rv1.05 | dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask | missing-option | the pick keeps "the person's own words, line breaks and lists" but says nothing of an inline @ tag typed in the words; prd-work/findings/part-1-chat.md F-2026-11-29-407283 "Improve Prompt replaces the box's words, which may hold inline @ tags; no row says whether a tag survives a rewrite" (found by make-decisions on this slice). A rewrite that turns a tag into plain words or drops it changes what Clavia reads; no case row or question holds it | yes | open |
| rv1.06 | dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish | part-way-missed | the case is chat-thread.improve-an-ask.k.while-the-box-is-busy, but the pick covers only dictation; the same finding F-2026-11-29-407283 says no row covers "what Improve Prompt does while a file upload or a Repository fetch is still running". A box with an upload or Repository fetch in flight is a busy box the decision leaves open | yes | open |
| rv1.07 | q.chat-composer-who-may-use-the-bar-controls | unclear | the same question id is written twice with different framing: here reference pm:request-2026-11-28-chat-composer-and-prompts.md "Lawyers and legal operations staff working on contracts and matters" with reference_option "only lawyers and legal admins ..."; in slice.chat-thread-attach-context/questions.md reference pm:answers.md "a Non-legal person attaches from the computer" with reference_option "anybody who may write in the box ...". The PM sees whichever card is shown first; the two cards must agree | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask failed. The likely reason: with Web picked the rewrite still told the agent to search only our repository, or an inline @ tag came back as plain text. Guard: neither the proof nor a row; rv1.04 and rv1.05. Not guarded.
- It is 3 months later and dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws failed. The likely reason: requesters in Submit with AI kept Improve Prompt though the PM then ruled the bar is Legal-only, or the PM never saw that this pick reached them. Guard: may_change_if names the question, but the pick already decides it for today; rv1.01. Not guarded.
- It is 3 months later and dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it failed. The likely reason: a lawyer's own long structured prompt was refused as "already as clear as Clavia can make it". Guard: promised in step 9 but held nowhere; rv1.03. Not guarded.
- It is 3 months later and dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish failed. The likely reason: Improve Prompt pressed while a Repository fetch was still running rewrote the box and the fetched chip landed against the old text. Guard: none, the pick covers dictation only; rv1.06. Not guarded.
- It is 3 months later and q.chat-composer-who-may-use-the-bar-controls failed. The likely reason: the PM answered one of its two cards and the other slice read a different recommendation. Guard: default wait holds the build; rv1.07. Partly guarded.
