---
id: bugs.request-page-ask-clavia-stale-chunk-reload
slice: slice.request-page-ask-clavia-stale-chunk-reload
---

# Bugs found during slice.request-page-ask-clavia-stale-chunk-reload

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.ask-box-error-screen-after-publish | S1 | Enter in "Ask about RQ-…" on a request page left open across a publish showed the error screen, because the ask screen's old chunk file was gone; Reload fixed it | fe:App.tsx "const AskAboutRequest = lazyWithReload(() =>" | code | book is right: screen.request-page.ask-clavia | n/a | n/a |
