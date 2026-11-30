---
slice: slice.lb-1178-document-delete-and-run-races
kind: hard-parts
status: draft
---

# Hard parts

| id | hard part | how it is handled | proof |
|---|---|---|---|
| hp.order | the delete must take clause rows, then contracts, then copies, then threads and the row, so running it again finishes the rest | the steps run in that order and each stops the run on failure | proof.a-delete-takes-the-runs, proof.a-delete-erases-every-versions-doc |
| hp.erase-fails | a doc record that cannot be erased (another creator's doc, a platform error) | the run stops before the row, which differs from the PM's rule; handed to a person | F-2026-11-30-927783 |
| hp.two-runs | both runs read "no contract" before either writes | a fixed key from reader, document and playbook and an upsert; the loser writes again onto the winner's row | proof.two-runs-at-once-keep-one-contract |
| hp.two-opens | both opens read "no file" before either uploads | the loser waits 3 s and reads again; it joins a file the other open kept | proof.two-opens-at-once-share-one-file; F-2026-11-30-142222 |
| hp.config-sync | the three automations are standard on QA; a config sync may undo them | named for a person | F-2026-11-30-473840 |
