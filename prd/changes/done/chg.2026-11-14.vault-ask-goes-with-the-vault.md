---
id: chg.2026-11-14.vault-ask-goes-with-the-vault
kind: change
title: Ask Clavia goes with the Vault, and chat-thread.start with it (part 1)
status: done
---

# Ask Clavia goes with the Vault, and chat-thread.start with it (part 1)

## 1. Why
The Repository replaces the Vault (dec.2026-11-12.repository-replaces-vault), and the Vault's code is
taken out: an old vault address opens the Repository list (`fe:App.tsx "an old /vault or /vault/:id link opens its list"`).
The PM answered that the Vault's Ask Clavia goes with it: pm:request-2026-11-12-repository.md "It goes with the Vault"
(q.legal-repository-no-ask-clavia). The part-1 pages still described the two Ask Clavia controls and
the two rules only they ran, citing a file that is gone. This is part 1's own note, asked for by
`prd-work/plan-repository.md` §10 request 2 and named by `chg.2026-11-12.repository-part` ("They go in
part 1's own change note once the Vault code is removed"). The book **found** this: the plan wrote the
request before the code went. No backend change.

The two controls keep their rows and ids, marked `no action: gone`, because a control's id is never
used again (templates/screens.md). The two feature steps keep their ids as `n/a` rows, as
feat.chat-flows.step.start-a-request does.

With both controls gone nothing starts chat-thread.start, so the page is kept at `status: removed`,
as chat-thread.request-thread is; its maker is left in the code uncalled (finding
`f.chat-store-start-is-uncalled`). Sujal Aggarwal chose this on 2026-11-14. The one rule on it that
was not about starting a conversation, the LB-623 rule on what an address in a hidden section opens,
moves with `rename_ids.py` to chat-thread/00-about.md, with its example and its answered question.
It says what any address in the app opens, so it belongs to the app's frame beside
chat-thread.r.the-screens-follow-the-persons-own-access (the LB-622 rail rule on the same page), not
to one action: no live chat-thread action is what opens New Chat.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed | removed | part-1-chat/chat-thread/start.md | the control it described went with the Vault; why: decision |
| chat-thread.start.x.a-vault-ask-sends-a-sentence-nobody-typed | removed | part-1-chat/chat-thread/start.md | its example; why: decision |
| chat-thread.start.r.the-same-vault-question-reopens-its-conversation | removed | part-1-chat/chat-thread/start.md | the control it described went with the Vault; why: decision |
| chat-thread.start.x.the-same-vault-question-reopens-its-conversation | removed | part-1-chat/chat-thread/start.md | its example; why: decision |
| chat-thread.start.t.vault-ask-clavia | removed | part-1-chat/chat-thread/start.md | the words are no longer on any screen; why: decision |
| chat-thread.start | changed | part-1-chat/chat-thread/start.md | `status: removed`, as chat-thread.request-thread is; started_from is empty, both vault controls move to not_started_from with the reason, and a note says its maker is uncalled; why: decision |
| chat-thread.r.a-hidden-section-address-opens-new-chat | changed | part-1-chat/chat-thread/00-about.md | moved from chat-thread.start (old id chat-thread.start.r.a-hidden-section-address-opens-new-chat, in old_ids), text unchanged; why: decision |
| chat-thread.x.nishtha-signs-in-on-a-contracts-address | changed | part-1-chat/chat-thread/00-about.md | moved with its rule (old id chat-thread.start.x.nishtha-signs-in-on-a-contracts-address); why: decision |
| q.chat-thread-start-hidden-section-address | changed | part-1-chat/chat-thread/00-about.md | moved to section 14 with its rule; the id stays, because pm/answers.md names it; why: decision |
| chat-thread.start.r.puts-the-message-first-and-then-runs | changed | part-1-chat/chat-thread/start.md | says "a conversation is started from a first message", and drops its VaultPage.tsx source; its two chatStore.ts sources stay; why: decision |
| chat-thread.start.x.puts-the-message-first-and-then-runs | changed | part-1-chat/chat-thread/start.md | no vault in its given and when; its read back no longer re-asks the vault; why: decision |
| chat-thread.start.x.title-is-cut-at-38 | changed | part-1-chat/chat-thread/start.md | the same two messages, with no vault control; why: decision |
| chat-thread.start.x.a-request-page-ask-leaves-this-surface | changed | part-1-chat/chat-thread/start.md | Roger's two earlier conversations are no longer vault asks; why: decision |
| chat-thread.r.history-lists-only-the-agents-conversations | changed | part-1-chat/chat-thread/00-about.md | the prose after it names two ways back, not three; why: decision |
| chat-thread | changed | part-1-chat/chat-thread/00-about.md | the actions table's create row cites `fe:clavia/chat/chatStore.ts "start: (text) => {"` in place of VaultPage.tsx; why: decision |
| screen.vault-page.ask-clavia | changed | screens/part-1-chat.md | `no action: gone`, with the App.tsx redirect as its source; why: decision |
| screen.vault-file.ask-clavia | changed | screens/part-1-chat.md | `no action: gone`, with the App.tsx redirect as its source; why: decision |
| feat.chat-flows.step.ask-about-a-vault | changed | part-1-chat/feature-chat-flows.md | there is no step any more; n/a with the reason; why: decision |
| feat.chat-flows.step.ask-about-a-file | changed | part-1-chat/feature-chat-flows.md | there is no step any more; n/a with the reason; why: decision |
| journey.ben-asks-a-vault-and-tidies-his-chats | changed | journeys.md | the three chat-thread.start steps (ask the vault, ask it again, ask about a file) are dropped and the rest renumbered; Rename is now the lead-in; the id stays; why: decision |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.vault-ask-goes-with-the-vault
why: the Vault's code is taken out and its Ask Clavia goes with it, so part 1 drops the rules only that control ran and removes chat-thread.start, which nothing starts now
decisions: [dec.2026-11-12.repository-replaces-vault]
added: []
changed: [chat-thread.start, chat-thread.r.a-hidden-section-address-opens-new-chat, chat-thread.x.nishtha-signs-in-on-a-contracts-address, q.chat-thread-start-hidden-section-address, chat-thread.start.r.puts-the-message-first-and-then-runs, chat-thread.start.x.puts-the-message-first-and-then-runs, chat-thread.start.x.title-is-cut-at-38, chat-thread.start.x.a-request-page-ask-leaves-this-surface, chat-thread.r.history-lists-only-the-agents-conversations, chat-thread, screen.vault-page.ask-clavia, screen.vault-file.ask-clavia, feat.chat-flows.step.ask-about-a-vault, feat.chat-flows.step.ask-about-a-file]
removed: [chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed, chat-thread.start.x.a-vault-ask-sends-a-sentence-nobody-typed, chat-thread.start.r.the-same-vault-question-reopens-its-conversation, chat-thread.start.x.the-same-vault-question-reopens-its-conversation, chat-thread.start.t.vault-ask-clavia]
```

The rows are written in full on the pages named in section 2.

The LB-623 slice's today.md and chg.md now name the rule's new id and page, and its touched table drops the three removed ids. The journey has no row id of its own, so it is in the table and not in the change block.
`chg.2026-10-31.chat-history-parity` added chat-thread.start.r.the-same-vault-question-reopens-its-conversation;
it is removed here, so it leaves that note's `added` list.
