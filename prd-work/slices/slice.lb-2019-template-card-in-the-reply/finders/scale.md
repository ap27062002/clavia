---
finder: scale
slice: slice.lb-2019-template-card-in-the-reply
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The conversation is read as one page of the newest 50 messages (thoughts included), and each read replaces what was read before; a template card more than 50 messages back gets no card data, so its reply's row stays empty with no card, the LB-2019 symptom for older replies of a long Describe or Upload chat | the fix draws cards only from this read; the copilot itself loads older rows as the person scrolls, so the row is there and the card is not | fe:data/copilotCase.ts "const PAGE = 50" · fe:data/copilotCase.ts "limit: PAGE, until" · fe:clavia/templates/chat/TemplateServerThread.tsx "if (page.length) setMessages(page)" |
| scale.2 | The row-finding pattern scans the whole chat with a querySelector per card on every DOM change; while a reply streams that is a scan per token batch, times the number of template cards in the chat | an Upload or Extract chat can make many templates, and each one adds a card to every scan | fe:ask/clauseCard/AskClauseCards.tsx "watch.observe(el, { childList: true, subtree: true })" |
| scale.3 | A card waits 2.5 s for its row and then goes to the fallback above the box; in a reopened chat whose history the copilot loads slower than that, cards flash above the box and then jump into their rows | the fix copies this wait for template cards, and a reopened chat is how a person gets back to a template after × | fe:ask/clauseCard/AskClauseCards.tsx "const PLACE_GRACE_MS = 2500" |

limits.md holds 12 rows, all from clavia.css (CSS positions such as `top: 50%`), none a read; none decides anything for this change, so no row comes from them.
