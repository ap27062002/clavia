---
slice: slice.lb-1302-playbook-tab-runs-from-the-row
bug: bug.playbook-tab-pick-read-as-a-step
finder: finder-code-lb1302
angle: by code
kind_of_miss: a state rule or screen row promises a pick step before the action, where the screen's own row control starts it
---

| place | why it may be the same miss |
|---|---|
| screen.google-docs-sidebar.run | grepping the code roots for the playbook list's controls, the sidebar mounts the same screen as the request pane and its first state is the list with Run on each row: fe:gdocs/GoogleDocsPane.tsx "const PlaybookReviewScreen = lazyWithReload(() => import('@/review/PlaybookReviewScreen'))" and fe:review/parts/PlaybookRow.tsx "label: 'Run'"; the sidebar's screens row still says Run sits "under the picked playbook", a step the code does not draw |
| legal-document.run-playbook.r.switching-the-version-on-show | grepping for the empty tab: fe:review/PlaybookReviewScreen.tsx "isNotRunYet && !session.runFailure" shows the line and its Run only when a version's run shows nothing scored, which is the reading state, not a pick step; the rule says "the empty tab with Run when that version has none", which reads the same way and is left as it is |
