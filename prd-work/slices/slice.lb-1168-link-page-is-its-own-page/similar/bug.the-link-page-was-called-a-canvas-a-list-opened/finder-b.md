---
slice: slice.lb-1168-link-page-is-its-own-page
bug: bug.the-link-page-was-called-a-canvas-a-list-opened
finder: finder-control-lb1168
angle: by screen control
kind_of_miss: "a rule about a frame that takes the window over names, among the ways in that make it a frame, a page that is a page of its own"
---

| place | why it may be the same miss |
|---|---|
| screen.playbook-details-page.home | the link page's own lead control is listed with canvas.close as its action and is drawn from PlaybookArtifact.tsx, the frame's viewer, so the row reads Home as a frame control |
| canvas.close.t.back | the Back to Playbooks row says its control does exactly what Close does on the same canvas, which is true of a frame opened from a list but not of a page of its own |
| canvas.f.from-list | the field row lists the link page among the ways in that set the from-a-list mark, the words this slice removes from the three rules |
