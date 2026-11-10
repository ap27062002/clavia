---
slice: slice.playbook-comments-pane-not-ok-answer
bug: bug.playbook-comments-pane-not-in-book
finder: finder-b
angle: by screen
kind_of_miss: a built screen or automation the app runs today has no book row, because its change note went to done with no rows
---

| place | why it may be the same miss |
|---|---|
| book.screens-part-7-contracts | inventory's `screen_controls` lists screen `ask-tab` with controls `screen.ask-tab.apply`, `screen.ask-tab.apply-all` (fe:clavia/review/AskTab.tsx); no `screen.ask-tab` row in any Screens table and its target action `obj-lb-contract-review-clause.lb-review-decide-clause` has no action page either |
| book.screens-part-7-contracts | screen `contract-pane`, control `screen.contract-pane.on-compose` (fe:clavia/review/ContractPane.tsx) is built and calls the same unwritten `lb-review-decide-clause`; no `screen.contract-pane` row anywhere |
| book.screens-part-7-contracts | screen `review` has 7 controls (`screen.review.apply-all`, `.apply-clause`, `.apply-clause-2`, `.complete-review`, `.compose`, `.grade-clause`, `.start-review`, fe:clavia/screens/ReviewScreen.tsx) calling `lb-review-decide-clause`, `lb-review-complete`, `lb-review-start`; none of these three actions has a page under `part-7-contracts/obj-lb-contract-review-clause/` or `obj-lb-contract/`, and no `screen.review` row exists |
| book.screens-part-1-chat | screen `media-viewer`, control `screen.media-viewer.download` (fe:clavia/chat/MediaViewer.tsx "Download") is built; no `screen.media-viewer` row in part-1-chat.md |
| book.screens-part-1-chat | screen `sent-files`, controls `screen.sent-files.more` and `screen.sent-files.x` (fe:clavia/chat/ThreadScreen.tsx) are built, viewing sent files; no `screen.sent-files` row |
| book.screens-part-1-chat | screen `share-dialog`, 5 controls (`back`, `copy-link`, `invite`, `pick`, `set-pop`, fe:clavia/chat/ShareChat.tsx) are built with live share/invite behaviour; no `screen.share-dialog` row anywhere |
| book.screens-part-1-chat | screen `submit-button`, control `screen.submit-button.navigate` (fe:clavia/artifact/viewers/ChatRequestArtifact.tsx) calls "Legal Intake | Get Request (gated)"; no `screen.submit-button` row |
| book.screens-part-4-requests | screen `playbook-picker`, control `screen.playbook-picker.run` (fe:clavia/requests/RequestDetailPage.tsx) calls `obj-lb-contract.lb-playbook-match-contract`, an action with no page found under `prd/part-7-contracts/`; no `screen.playbook-picker` row in part-4-requests.md |
