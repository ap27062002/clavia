---
slice: slice.chat-thread-tag-in-an-ask
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
judged: 985b5da0cab767dee795a5f1736e8866d2382bcae595298b7c43c7794351e6e9
---

# Decision review, round 1: slice.chat-thread-tag-in-an-ask

| measure | count |
|---|---|
| outcomes checked | 7 |
| reference quotes opened | 15 |
| two-way doors re-tested | 3 |
| pre-mortems written | 7 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy | no, only when an @ may enter the unsent box changes; nothing is saved | no, the person's own rewrite or dictation finishes as today; no reply or record is touched | no, the person's words are kept whole | no, nothing is sent | no, nothing is charged | no, only the person's own unsent words | no, Tag works again the moment the box is free; nobody gains or loses it |
| dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources | no, a tag becomes words as if typed (chat-thread.ask.r.pills-are-flattened-into-the-text) | no, a running reply is untouched | no, nothing is removed | no, a tag tells nobody | no, nothing is charged | no, a box with no conversation lists no person; a conversation's box lists people as the book's rule already says, and who they are is the open q.chat-thread-tag-in-an-ask-who-the-people-are | yes, "every box the composer draws" includes the Assistant screen, which is Submit with AI (fe:clavia/assistant/AssistantScreen.tsx "Submit with AI — the Clavia agent"), where a Non-Legal requester writes, while chat-thread.tag-in-an-ask's who_may is [actor.lawyer, actor.legal-admin]; the pick keeps Tag for a role the book does not give it |
| dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today | no, the menu orders by the last-change time each playbook already has; nothing new is kept | no, the menu is read when it opens | no, nothing is removed | no, a menu row tells nobody | no, nothing is charged | no, the rows are playbooks the person may already see | no, "that the person may see" is the visiblePlaybooks rule the review picker already applies; two per kind is a display count with View all behind it |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources | wrong-door | permissions is yes: step 2 names "the Assistant screen" among the boxes, and fe:clavia/assistant/AssistantScreen.tsx is "Submit with AI", a requester's box; prd/part-1-chat/chat-thread/tag-in-an-ask.md `who_may: [actor.lawyer, actor.legal-admin]`; this slice's own q.chat-composer-who-may-use-the-bar-controls has permissions "yes, ... widens it to every person who may write in the box, requesters included; that is a right a role gains". The maker's "the pick names boxes, not people" does not hold when a box is one role's. The pick must leave a requester's box to the open question, or become a question | yes | open |
| rv1.02 | dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today | pick-lands-nowhere | step 9 guard "a kind fills only from a real read, never from sample data (the code's own comment says so)": the rule_text says only "a heading left out while its kind has nothing to show", and a sample seed (fe:clavia/chat/tagSources.ts "the sample seed in `@/clavia/data/templateStore`") does have something to show; the guard lives only in a code comment, in no rule, row or task, and the proof ("no Templates heading today") passes today and cannot catch the seed being wired in later | yes | open |
| rv1.03 | dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy | weak-proof | step 2 "Improve Prompt's work lasts under a second", yet step 10 asks the tester to "press Tag while the progress line runs"; with a rule-based rewrite a person cannot hit that window reliably, so the row may pass or fail by timing alone. The Given must hold the rewrite open (a slowed or held rewrite) so the press lands inside it | yes | open |
| rv1.04 | dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy | unclear | during dictation the box is not read-only, so a typed @ still enters the words; the pick says "no @ menu opens" but not whether that @ opens the menu once dictation stops or stays plain text, and the proof does not say | no | open |
| rv1.05 | dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources | unclear | prd-work/findings/part-1-chat.md F-2026-11-29-185904 "No row says what the @ menu's People heading shows when sharing is switched off for the workspace"; the pick makes a conversation's own box list its people (fe:clavia/chat/tagSources.ts reads `visiblePlaybooks(rows, me.userId, sharing)` with a sharing switch) and says nothing of that state | no | open |
| rv1.06 | q.chat-composer-who-may-use-the-bar-controls | unclear | a third framing of the same question id: here reference "silent: whether a Non-Legal requester gets the composer's bar controls", reference_option none; slice.chat-thread-attach-context quotes pm:answers.md "a Non-legal person attaches from the computer" with reference_option "anybody ..."; slice.chat-thread-improve-an-ask quotes the PRD's target-user line with reference_option "only lawyers and legal admins ...". One question, three cards that disagree on what the reference says | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy failed. The likely reason: the proof row flickered pass and fail because the tester could not press Tag inside a sub-second rewrite, and the guard was never really tested. Guard: rv1.03. Not guarded.
- It is 3 months later and dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources failed. The likely reason: the PM ruled the bar Legal-only and requesters in Submit with AI still had Tag because this page had already put it there. Guard: may_change_if names the question, but the pick decides it for today; rv1.01. Not guarded.
- It is 3 months later and dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today failed. The likely reason: someone wired templateStore into the menu and sample templates appeared under a Templates heading. Guard: only a code comment; rv1.02. Not guarded.
- It is 3 months later and q.chat-composer-who-may-use-the-bar-controls failed. The likely reason: the PM answered one of three cards that disagree on the reference. Guard: default wait; rv1.06. Partly guarded.
- It is 3 months later and q.chat-thread-tag-in-an-ask-what-a-tag-becomes failed. The likely reason: people expected a chat tag to tell the person, as a request's Activity mention does (pm:answers.md q.obj-lb-request-activity-mentions "the person named is told"), and felt the chat tag was broken. Guard: the question says "Elsewhere in the app a tag reaches the person" and waits for the PM. Guarded.
- It is 3 months later and q.chat-thread-tag-in-an-ask-who-the-people-are failed. The likely reason: a Contributor saw names and emails of readers they were never meant to see. Guard: law or privacy and permissions are yes, the recommended option shows names only, and the default is wait. Guarded.
- It is 3 months later and q.chat-composer-load-in-numbers failed. The likely reason: the 200-row read cut off an older live playbook and nobody knew why it never showed. Guard: permissions is yes and the default is wait. Guarded.
