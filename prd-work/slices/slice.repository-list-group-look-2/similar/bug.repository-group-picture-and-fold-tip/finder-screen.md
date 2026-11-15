---
slice: slice.repository-list-group-look-2
bug: bug.repository-group-picture-and-fold-tip
finder: finder-screen
angle: by screen
kind_of_miss: a look rule names a picture or an icon button without its shape or its hover text
---

| place | why it may be the same miss |
|---|---|
| screen.repository-list.row-more | Repository toolbar/row icon button written only as "⋯": no hover text and no word on whether it shows a tooltip, title or nothing, the same gap that let Collapse all keep a slow title |
| screen.repository-list.group-more | the group header's icon button is only "⋯", with no hover text named, beside the Group button and fold button this bug touched |
| screen.repository-details.close | "× (Close document)" does not say if the words are an aria-label, a browser title or the app's dark tooltip, so a build can keep the slow title QA rejected on LB-852 |
| screen.repository-upload-details.retry-file | "a muted retry icon (Retry <file name>)" names the picture loosely (no shape) and does not say how the words show on hover, like the PM's "a small stack picture" |
| screen.canvas.close | Close, Back and Full screen on the canvas are named "(the aria-label and the title)": the book itself sets the browser title as hover text, the exact slow grey label QA called wrong for the fold button |
| screen.request-document-artifact.download | Download (and Email with Outlook beside it) is "Download (aria-label)" only: an icon-only button with no picture shape and no hover text in the book |
