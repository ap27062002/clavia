---
slice: slice.lb-1168-link-page-is-its-own-page
bug: bug.the-link-page-was-called-a-canvas-a-list-opened
finder: finder-code-lb1168
angle: by code
kind_of_miss: "a rule about a frame that takes the window over names, among the ways in that make it a frame, a page that is a page of its own"
---

| place | why it may be the same miss |
|---|---|
| canvas.f.from-list | fe:clavia/playbooks/PlaybookDetailsPage.tsx "published: true, page: true, fromList" sets the page flag the frame's own field row never mentions, so the field's list of ways in reads a page as a frame |
| canvas.close.r.escape-closes-only-a-playbook | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (publishing \|\| open.page) return" gives a page of its own an early return the rule's words do not mention |
| canvas.open-template.r.never-from-the-list | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const full = (open.fromList && expanded) \|\| !!open.page" is the same shape the template rule describes for its own kind, so the playbook rules and the template rule can be read against each other |
