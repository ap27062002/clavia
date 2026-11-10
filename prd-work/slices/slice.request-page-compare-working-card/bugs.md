---
id: bugs.request-page-compare-working-card
slice: slice.request-page-compare-working-card
---

# Bugs found during slice.request-page-compare-working-card

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.compare-card-is-not-the-working-card | S1 | while a compare ran, the document pane drew LB-481's own compare card, not the working card the book row took from the prototype's PR #394: Comparing v<a> with v<b> for two documents too, the version names shown before any step ran, and a step every 1.6 s | fe:clavia/intake/CompareWork.tsx "<WorkingCard title={work.head} sub={work.sub} steps={work.steps} at={at} />" | code | book is right: screen.request-page.compare-pending | n/a | n/a |
