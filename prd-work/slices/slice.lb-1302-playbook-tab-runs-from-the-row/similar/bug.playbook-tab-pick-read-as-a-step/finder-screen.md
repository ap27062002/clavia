---
slice: slice.lb-1302-playbook-tab-runs-from-the-row
bug: bug.playbook-tab-pick-read-as-a-step
finder: finder-screen-lb1302
angle: by screen
kind_of_miss: a state rule or screen row promises a pick step before the action, where the screen's own row control starts it
---

| place | why it may be the same miss |
|---|---|
| screen.google-docs-sidebar.playbook-pick | its where cell says "the top of the Playbook pane" and its action "it picks the playbook the next Run uses", a separate pick step before Run; the sidebar mounts the same review screen as the request pane (fe:gdocs/GoogleDocsPane.tsx "const PlaybookReviewScreen = lazyWithReload"), whose first state is the playbook list with Run on each row (fe:review/parts/LibraryList.tsx "every published playbook") |
| screen.google-docs-sidebar.run | its where cell says "under the picked playbook": Run sits under a pick step, not on the playbook's own row, the same miss the request pane's screen.request-doc-playbook.run had |
