---
id: chg.2026-11-20.pb828-playbook-polish
kind: change
title: The book catches up with PR #828 (playbook opening frame, status marks, comment tabs, Publish dialog, share rows)
slice: slice.pb828-playbook-polish
status: open
---

# The book catches up with PR #828

## 1. Why
PR #828 fixed four UI reports from Saumya's Slack thread (20 Nov) and, in a second round on the
same thread, four more polish items. The book was silent on the looks it changed (a loading
skeleton, status marks, tooltips): nothing it does was decided by a PM, so every changed row
below stays `today` or `ours`, never `decided`. (Send to Clavia, LB-267, the other bug from that
same round, moved to its own slice, `slice.send-to-clavia-open-chat`, and its own change note,
`chg.2026-11-20.send-to-clavia-open-chat.md`, so it can ship on its own PR.)

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.a-link-opens-one-playbook | changed | part-2-playbooks/obj-lb-playbook/00-about.md | "Opening the playbook…" now names the frame (bar, clause index, sheet) it shows in grey, with no fade-in; why: t.01 |
| obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | same: the sheet's own wait shows the frame, shimmering, not a bare line; why: t.02 |
| screen.canvas.k.before-first-answer | changed | screens/part-1-chat.md | the docked canvas's playbook wait also shows the frame; why: t.03 |
| screen.playbooks-list-screen.status-filter | changed | screens/part-2-playbooks.md | the filter's menu rows now carry the table's own status marks; why: t.04 |
| screen.thread-screen.comment | changed | screens/part-1-chat.md | the Comment control's icon is now the bubble-with-lines mark the playbook's and the request's Comment buttons draw, not the prototype's bubble-with-plus; why: t.05 |
| screen.url-field | changed | screens/part-2-playbooks.md | the field now shows the whole link, host first, not a bare path; why: t.06 |
| screen.url-field.copied-copy-link | changed | screens/part-2-playbooks.md | the control is now an icon, tipped Copy link then Copied, not a labelled button; why: t.07 |
| screen.publish-playbook-dialog.publish-changes-publish | changed | screens/part-2-playbooks.md | the held-back tooltip is left out when it would repeat the URL status line; why: t.08 |

The Playbook comments panel's Open/Resolved tabs are now tipped "<Status> threads" on hover; this
is not a chg.md row here, because the control is shared code (`StatusFilter` in
`CommentsPane.tsx`) with no book row of its own on either screen it draws on — see today.md's
hidden link h.01 and open point o.01. No row changed for the banner wording ("playbook" not "artifact"):
`obj-lb-playbook-version.lb-playbook-publish.t.banner` and `.t.nothing-new` already say "playbook".
No row changed for the chat header's divider beside a docked canvas, or for a Share dialog's person
row dropping a repeated email: neither had a book row to begin with, so there is nothing to update
(pure looks with no existing claim).

## 3. New and changed rows in full

```change
id: chg.2026-11-20.pb828-playbook-polish
why: PR #828 fixed Saumya's Slack reports (20 Nov) on the playbook opening skeleton, the status filter's icons, the chat divider beside a docked canvas, the jump-to-latest dots, and, in its second round, four more polish items (Send to Clavia, the other bug from that round, moved to its own change note and PR)
decisions: []
added: []
changed: [obj-lb-playbook.r.a-link-opens-one-playbook, obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses, screen.canvas.k.before-first-answer, screen.playbooks-list-screen.status-filter, screen.thread-screen.comment, screen.url-field, screen.url-field.copied-copy-link, screen.publish-playbook-dialog.publish-changes-publish]
removed: []
```

#### obj-lb-playbook.r.a-link-opens-one-playbook · A playbook's own address and its link page open it, or say why not
**The system shall** open a playbook full screen over the list at `/playbooks/<key>`, and the published version at `/playbooks/<link name>/details`; a key waiting out its Undo goes back to the list, a link name no published playbook holds shows the broken link page, a person who may not see it gets the no-access page, and a key that names no playbook says the playbook no longer exists when its reads have answered with no row; until the page knows which, it shows the playbook's own frame — the bar, the clause index and the sheet — in grey, with "Opening the playbook…" on the sheet, drawn the same at every one of those waits so the whole open reads as one, with no fade-in of the frame or of the playbook drawn over it once it answers.

### part-2-playbooks/obj-lb-playbook-clause/00-about.md, 9. Always-true rules

#### obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses · The sheet reads a playbook's clauses in one read of up to 300
**The system shall** read all of one playbook's clauses in a single read of up to 300 rows, in sheet order, and draw the whole sheet once it answers; while it waits it shows the playbook's own frame — the bar, the clause index and the sheet — in grey, shimmering, with "Opening the playbook…" on the sheet, and does not fade the frame or the drawn sheet in.

### screens/part-1-chat.md, Screen cases

| id | case | rule, example or reason |
|---|---|---|
| screen.canvas.k.before-first-answer | before-first-answer | n/a: while a kind's viewer is loading the panel reads Opening…, or, for a playbook, shows its own frame — the bar, the clause index and the sheet — in grey with "Opening the playbook…" on the sheet, drawn the same at every wait so hand-over to the next reads as one, with no fade-in of the frame or of the playbook drawn over it (obj-lb-playbook.r.a-link-opens-one-playbook; fe:clavia/artifact/ArtifactViewer.tsx "Opening…"), and what the viewer then reads is its own kind's |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.thread-screen.comment | Comment, the same comment-bubble-with-lines mark the playbook's and the request's Comment buttons draw (the prototype's round bubble with a plus read as nothing in particular, Slack 20 Nov) | the header, on a chat that has been saved, beside Share | no action: the book has no comment action page yet. It opens the Comments panel beside the conversation: the chat's members counted, every comment oldest first, and a box to add one that is shut for anyone the chat gives no COMMENT (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ChatComments.tsx "aria-pressed={open}" · fe:clavia/chat/ChatComments.tsx "the comment bubble with lines the playbook's and the request's Comment buttons draw; a" |

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbooks-list-screen.status-filter | Any status, or the status picked: Published, Draft, Archived; each menu row carries the same mark as the table's Status cell for that status (Published a green ring, Draft an amber half-ring, Archived a grey dash), Any status an empty ring | beside the tabs | no action: narrows the table by status, in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybooksListScreen.tsx "run: () => setStatus(x.key)," · fe:clavia/playbooks/PlaybooksListScreen.tsx "const STATUS_MARK: Record<PlaybookStatus \| 'any', StatusMark> = { any: 'ring', live: 'done', draft: 'half', archived: 'dash' }" |
| screen.url-field.copied-copy-link | the copy icon, held back until the first publish; tipped Copy link, then Copied once pressed | the end of the Playbook URL row | no action: puts the playbook's link on the clipboard and writes nothing | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "aria-label={copied ? 'Copied' : 'Copy link'} data-copied={copied \|\| undefined} disabled={!copyName} onClick={() => void copy()}>" |
| screen.publish-playbook-dialog.publish-changes-publish | Publish, Publish Changes, Publishing… while it runs; held back with a reason in its tooltip, left out when the line under the URL already gives the same reason | the foot of the dialog | obj-lb-playbook.set-link-name, obj-lb-playbook.set-audience, obj-lb-playbook-version.lb-playbook-publish | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "onClick={canPublish ? () => void run() : undefined" · fe:clavia/playbooks/PublishPlaybookDialog.tsx "why Publish is held back, in its tooltip — unless the line under the URL already says it" |

### screens/part-2-playbooks.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.url-field | Playbook URL, shown whole: the app's host and mount path (no scheme), then /playbooks/<name>/details, the name editable until the first publish | the link row at the top of the Publish dialog | fe:clavia/playbooks/PublishPlaybookDialog.tsx "function UrlField({" · fe:data/playbookAccess.ts "path with no scheme, so the field reads as the whole link Copy link copies, not a bare path." |
