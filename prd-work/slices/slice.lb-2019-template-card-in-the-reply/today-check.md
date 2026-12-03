---
slice: slice.lb-2019-template-card-in-the-reply
kind: today-check
checker: today-checker-lb-2019-1994
made_at: 2026-12-02T18:24:53Z
status: done
skill_version: git:082da3a2b files:d57ff6c2
---

# Today check: a template chat's reply that made a template carries no template card

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05 (5 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | serverCards.ts l.113-121: serverCardsOf returns every card, but waitingOf keeps only `made[made.length - 1]` and TemplateServerThread reads only `waiting.made`; no other reader draws the template cards |
| t.02 | yes | yes | yes | TemplateServerThread.tsx l.261-295: the only cards are BlanksCard, GroupingCard and the folded details line; grep finds no "Template · Draft", "artifact-open" or "artifact" class in the file. CONTRACT.md says the server also posts an inline thumbnail, which only the copilot SDK could draw; the app code draws none |
| t.03 | yes | yes | yes | l.104-113: besideKey is a ref set on the first open and never cleared; the artifact store's close() (artifactStore.ts) does not touch it, and the madeKey effect (l.235-237) fires only when the key changes, so after × nothing reopens it |
| t.04 | yes | yes | yes | l.245-251: apply loops over the groups in order and calls onMade(made.key) for each; openArtifact replaces `open` outright (artifactStore.ts set({open: ...})), so the last made stays; the later read's newest template card is the last one too |
| t.05 | yes | yes | yes | round 2: the claim now names RequestChatCard; its quote is at RequestChatCard.tsx l.118, the card is portalled into useLatestReplySlots' slot (l.100-122), grep finds artifact-open only in ThreadScreen and RequestChatCard, and TemplateServerThread imports neither. Round 1: holds no, ThreadScreen.tsx l.53-77 is real code, and TemplateServerThread does not use it; but "drawn only by the app's own chat" is too strong: clavia/assistant/RequestChatCard.tsx l.109-120 draws the same card (artifact-ico RequestMark, artifact-name, artifact-sub "Request", artifact-open "Open") inside a copilot chat, portalled into the latest reply's slot. The claim must name it; it is also the nearer pattern for a card in a copilot reply |
