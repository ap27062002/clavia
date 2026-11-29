---
finder: scale
slice: slice.chat-thread-improve-an-ask
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | an ask longer than 240 characters loses its kind's instructions for one generic line: a 241-character review ask is no longer told to check the playbook, rate each risk or give fallback wording, while a 239-character one is | the five parts change at a hidden length, so two near-identical asks come back with different instructions | fe:clavia/chat/improvePrompt.ts "core.length > 240 ? LONG" |
| scale.2 | nothing caps the length of what is rewritten: a pasted clause or whole contract becomes the "legal task" sentence, folded to one line | free while the rewrite is rule-based, but q.chat-composer-cost-in-numbers says the real rewrite calls a model on text the person can make as long as they like, with no ceiling named | fe:clavia/chat/improvePrompt.ts "let core = src.trim().replace(/\s+/g, ' ')" · q.chat-composer-cost-in-numbers |
| scale.3 | the rewrite turns a one-line ask into about 515 characters in a box that starts one row high in a conversation, so the result passes the box's height cap and scrolls at once | the landing puts the caret and scroll at the start, so most of the rewrite is below the fold when it lands | fe:clavia/chat/Composer.tsx "rows={rows ?? (mini ? 1 : 2)}" |

limits.md lists 25 read limits, none run by a touched action (yes 0, same file 0); none of them is reached from Improve Prompt, which reads no rows. The rows above are the numbers in the touched code itself.
