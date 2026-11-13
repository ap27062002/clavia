---
id: chg.2026-11-13.lb-769-share-copy-link-place
kind: change
title: The Share dialog's Copy Link sits in its foot, and Publish in a band above the people (LB-769)
status: done
---

# The Share dialog's Copy Link sits in its foot, and Publish in a band above the people (LB-769)

## 1. Why
LB-769, a ticket the gaps step made from the book: the book said the Share dialog's Copy Link sits in the dialog's header, and the code draws it in the foot. The book was wrong. The code, the prototype's Share dialog and the app's Share Chat dialog all put Copy Link in the foot. The row was written in #242, and its quote showed only the click handler, so no check could see the place was wrong. The hunt for the same miss found the same dialog's Publish row wrong too: it sits in a Not published yet band above Invite people and the people with access, so its row is fixed here as well. Sujal Aggarwal decided on 2026-11-13, in chat: fix the book, keep the code. The book **missed** this. The slice is slice.lb-769-share-copy-link-place. No code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.share-playbook-dialog.copy-link | changed | screens/part-2-playbooks.md | its place is the dialog's foot on both steps, on the invite step at the left with Cancel and Invite at the right, quoted from the code and the prototype; why: d.01, t.01 |
| screen.share-playbook-dialog.publish | changed | screens/part-2-playbooks.md | its place is the Not published yet band at the top of the first step's body, not among the people with access, found by the hunt for the same miss (sm.107); why: d.04, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-769-share-copy-link-place
why: LB-769, the Share dialog's Copy Link sits in its foot, not its header
bug: bug.share-copy-link-place-from-handler-quote
decisions: []
added: []
changed: [screen.share-playbook-dialog.copy-link, screen.share-playbook-dialog.publish]
removed: []
```

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.share-playbook-dialog.copy-link | Copy Link | the dialog's foot, on both steps: alone on the first step, and on the invite step at its left, with Cancel and Invite at its right | no action: puts the playbook's link on the clipboard and writes nothing | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "{copyBtn}</footer>" · fe:clavia/playbooks/playbookRowDialogs.tsx "onClick={copy} data-copied={copied}>" · proto:src/artifacts.js "class: 'btn sh-copy', type: 'button', onclick: copyLink," |
| screen.share-playbook-dialog.publish | Publish, beside Not published yet | a Not published yet band at the top of the first step's body, above Invite people and the people with access, on a draft only | no action: opens screen.publish-playbook-dialog | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "onClick={() => setPublishing(true)}>" · fe:clavia/playbooks/playbookRowDialogs.tsx "{row.status !== 'live' && (" · fe:clavia/playbooks/playbookRowDialogs.tsx "Not published yet</span>" |
