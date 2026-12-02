---
slice: slice.screen-artifact-blocked
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.artifact-blocked-says-another-products-words | S1 | the no-access page's line read "Sorry, you can't access this artifact…" and its button "Back to artifacts", where the book's control row now says "Back to Playbooks" (LB-1254) | fe:clavia/playbooks/ArtifactBlocked.tsx "Back to artifacts" | code | book is right: screen.artifact-blocked.back | n/a | n/a |
