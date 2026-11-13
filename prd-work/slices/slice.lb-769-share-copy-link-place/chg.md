---
id: chg.2026-11-13.lb-769-share-copy-link-place
kind: change
title: The Share dialog's Copy Link sits in its foot, and Publish in a band above the people (LB-769)
slice: slice.lb-769-share-copy-link-place
status: open
skill_version: git:a264ba28 files:829bc25f
---

# The Share dialog's Copy Link sits in its foot, and Publish in a band above the people (LB-769)

## 1. Why
LB-769, made by the gaps step from the book: the row screen.share-playbook-dialog.copy-link said the dialog's header, and the code draws Copy Link in the foot (d.01 to d.03). The book was wrong. Sujal Aggarwal decided on 2026-11-13, in chat: fix the book, keep the code. Applied as `prd/changes/done/chg.2026-11-13.lb-769-share-copy-link-place.md`. No code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.share-playbook-dialog.copy-link | changed | screens/part-2-playbooks.md | its place is the dialog's foot on both steps, on the invite step at the left with Cancel and Invite at the right; why: d.01, d.02, d.03 |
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
