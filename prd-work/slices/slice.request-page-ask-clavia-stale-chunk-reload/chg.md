---
id: chg.2026-11-10.request-page-ask-clavia-stale-chunk-reload
kind: change
title: Ask about a request opens its ask screen after a publish, with no error screen
slice: slice.request-page-ask-clavia-stale-chunk-reload
status: open
---

# Ask about a request opens its ask screen after a publish, with no error screen

## 1. Why
LB-462: a request page left open across a publish showed the error screen on Enter in "Ask about RQ-…", because
the ask screen's old chunk file was gone; Reload fixed it. The book row is right and keeps its text; the code must
follow it. The fix touches app/src only: `fe:lib/lazyWithReload.ts` (new: one reload per failing chunk), every
lazy screen of the app through it (h.02), and the `vite:preloadError` listener installed from `fe:App.tsx` (h.01).
No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.ask-clavia | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: rule-differs:screen.request-page.ask-clavia.stale-chunk-after-publish, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.request-page-ask-clavia-stale-chunk-reload
why: after a publish the Ask box on a request page showed the error screen instead of the ask screen
decisions: []
added: []
changed: [screen.request-page.ask-clavia]
removed: []
```

The row keeps its text.

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: since LB-81 it navigates to this request's own ask screen on Enter, carrying the typed words in the address, and starts no conversation on the master chat (chat-thread.start.r.a-request-page-ask-leaves-this-surface) | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" · fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}" |
