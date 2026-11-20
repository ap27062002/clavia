---
id: chg.2026-11-20.share-dialog-footer
kind: change
slice: slice.share-dialog-footer
title: The Share dialogs' footer takes Publish Playbook's look
status: open
---

# The Share dialogs' footer takes Publish Playbook's look

## 1. Why
PR #831 (fix/share-chat-footer) gives the Share dialogs' footer (Share Chat, playbook Share,
Repository Share) the same look as Publish Playbook's: a top rule, 18/22/20px padding, and a
lone button (Copy Link) at the right end; with Cancel and Invite, Copy Link keeps the left.

The book's screen rows for these footers were grepped (`prd/screens/*.md`, for
`share-dialog`/`share-chat`/`foot`/`Copy Link`):
- `screen.share-playbook-dialog.copy-link` (part-2-playbooks/00-screens): "the dialog's foot, on
  both steps: alone on the first step, and on the invite step at its left, with Cancel and Invite
  at its right".
- `screen.repository-share-dialog.copy-link` (part-6-vault): "the dialog's foot on both steps, as
  screen.share-playbook-dialog.copy-link".
- `screen.thread-screen.share` (part-1-chat): names only that the control opens the Share Chat
  dialog and what it grants; it has no row at all for that dialog's own footer layout ("the book
  has no share action page yet").
- `screen.publish-playbook-dialog.publish-changes-publish` (part-2-playbooks): "the foot of the
  dialog"; no row names its padding or its top rule either.

All of these rows say which controls sit in the foot and, where there is more than one, their
left/right order. None of them says a padding value, whether there is a rule above the foot, or
which edge a *lone* button sits against — that is exactly, and only, what this commit changes
(today.md section 6: no disagreement found; section 7: "part" — the book is already true about
everything it records, and silent about everything the commit touches).

**No book row needs to change.** This is a look-only CSS fix, at a level of detail (border,
padding, the alignment of a single footer button) the book's screen pages do not track for any
dialog in this app — not for these three, and not for Publish Playbook's own foot either (whose
padding and top-rule values are likewise unstated in `screen.publish-playbook-dialog`'s row). The
book's own convention pages (`prd/conventions/`) cover cross-cutting *behaviour* (deleted links,
money, messages, not-built-yet stubs); none of them, and no screen row anywhere in the book, pins
an exact spacing or alignment value, so adding one here for the first time would be inventing a
level of book detail the rest of the app does not carry, not fixing a gap.

## 2. Rows
None. No row is added, changed or removed.

## 3. New and changed rows in full

```change
id: chg.2026-11-20.share-dialog-footer
why: PR #831 changes only the Share dialogs' footer padding, top rule and the alignment of a lone button to match Publish Playbook's; the book's screen rows already describe which controls the foot holds and, where there is more than one, their order, and say nothing about padding, rules or a lone button's side, so nothing in the book disagrees and nothing needs to change
decisions: []
added: []
changed: []
removed: []
```

No rows follow: there is nothing to add or change under any page.
