---
id: chg.2026-11-03.playbooks-list-not-ok-answers
kind: change
title: The Playbooks list says what went wrong, and its row menu is Copy Link and Download (LB-308, LB-309)
status: done
---

# The Playbooks list says what went wrong, and its row menu is Copy Link and Download (LB-308, LB-309)

## 1. Why
LB-308 (slice.obj-lb-playbook-list-paging, bug.list-not-ok-answers-not-decided): the screen page's
Error state and its piece-fails case wrote today's behaviour as the answer, with no decided rule for
a refused, failed, cut or status-less answer. Sujal Aggarwal decided it in chat on 2026-11-03
(`prd-work/pm/request-2026-11-03-playbooks-list-honest-and-row-menu.md`):
dec.2026-11-03.playbooks-list-honest-and-row-menu.

LB-309 (slice.obj-lb-playbook-list-row-menu): the row menu is built as the PM decided it, Copy Link
and Download only. The same decision answers what Copy Link copies for a draft and which version
Download gives someone who is not the owner. The six old row items stay on the screens page as the
record of controls that were, and no action page is started from them any more.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-says-what-went-wrong | added | part-2-playbooks/obj-lb-playbook/00-about.md | the error line with a refusal's reason, a dash for a failed or cut count, a line under the table for a cut read |
| obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | added | part-2-playbooks/obj-lb-playbook/00-about.md | Copy Link: the link page once published, else the playbook's own page |
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | added | part-2-playbooks/obj-lb-playbook/00-about.md | Download: the owner the current draft, anyone else the published version |
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | changed | part-2-playbooks/obj-lb-playbook/00-about.md | built; its sources quote the new menu |
| obj-lb-playbook.r.the-list-figures | changed | part-2-playbooks/obj-lb-playbook/00-about.md | 0 for a playbook with no clause row; a dash when the count is not known for sure |
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | changed | part-2-playbooks/obj-lb-playbook/00-about.md | a cut read says so |
| screen.playbooks-list-screen | changed | screens/part-2-playbooks.md | its Error state, and its piece-fails and partly-loaded cases name obj-lb-playbook.r.the-list-says-what-went-wrong |
| screen.playbooks-list-screen.copy-link | changed | screens/part-2-playbooks.md | built |
| screen.playbooks-list-screen.download | changed | screens/part-2-playbooks.md | built |
| screen.playbooks-list-screen.view | changed | screens/part-2-playbooks.md | gone from the code on purpose; the row stays as the record |
| screen.playbooks-list-screen.edit-with-chat | changed | screens/part-2-playbooks.md | gone from the code on purpose; the row stays as the record |
| screen.playbooks-list-screen.rename | changed | screens/part-2-playbooks.md | gone from the code on purpose; the row stays as the record |
| screen.playbooks-list-screen.share | changed | screens/part-2-playbooks.md | gone from the code on purpose; the row stays as the record |
| screen.playbooks-list-screen.duplicate | changed | screens/part-2-playbooks.md | gone from the code on purpose; the row stays as the record |
| screen.playbooks-list-screen.delete | changed | screens/part-2-playbooks.md | gone from the code on purpose; the row stays as the record |
| screen.rename-playbook-dialog | changed | screens/part-2-playbooks.md | unreachable from the list; its code stays |
| screen.share-playbook-dialog | changed | screens/part-2-playbooks.md | unreachable from the list; its code stays |
| obj-lb-playbook.lb-playbook-duplicate | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not started from the list's Duplicate |
| obj-lb-playbook.lb-playbook-archive-delete | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not started from the list's Delete |
| chat-thread.playbook-thread | changed | part-1-chat/chat-thread/playbook-thread.md | not started from the list's Edit with Chat |
| feat.playbooks-archive-and-delete.step.duplicate | removed | part-2-playbooks/feature-playbooks-archive-and-delete.md | no Duplicate on the list any more; Clone stays |
| feat.playbooks-archive-and-delete.step.delete-from-list | removed | part-2-playbooks/feature-playbooks-archive-and-delete.md | no Delete on the list any more; Delete in the title menu stays |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbooks-list-not-ok-answers
why: the list hid a refusal's reason and showed failed or cut counts as true; the row menu held six items, not Copy Link and Download
bug: bug.list-not-ok-answers-not-decided
decisions: [dec.2026-11-03.playbooks-list-honest-and-row-menu]
added: [obj-lb-playbook.r.the-list-says-what-went-wrong, obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published, obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version]
changed: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download, obj-lb-playbook.r.the-list-figures, obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time, screen.playbooks-list-screen, screen.playbooks-list-screen.copy-link, screen.playbooks-list-screen.download, screen.playbooks-list-screen.view, screen.playbooks-list-screen.edit-with-chat, screen.playbooks-list-screen.rename, screen.playbooks-list-screen.share, screen.playbooks-list-screen.duplicate, screen.playbooks-list-screen.delete, screen.rename-playbook-dialog, screen.share-playbook-dialog, obj-lb-playbook.lb-playbook-duplicate, obj-lb-playbook.lb-playbook-archive-delete, chat-thread.playbook-thread]
removed: [feat.playbooks-archive-and-delete.step.duplicate, feat.playbooks-archive-and-delete.step.delete-from-list]
```

The rows are on their pages.
