---
id: cases.playbook-details-page-loading
kind: cases
slice: slice.playbook-details-page-loading
change: chg.2026-11-11.lb-571-page-loading
status: draft
---

# Cases: slice.playbook-details-page-loading

## 1. What changes
Only what the screen shows while a read runs. No call, stored field, history row or message changes, so every link keeps what the book says.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook | archive | its page points at obj-lb-playbook.r.a-link-opens-one-playbook | yes |
| obj-lb-playbook.lb-playbook-archive-unarchive | obj-lb-playbook | restore | its page points at obj-lb-playbook.r.a-link-opens-one-playbook | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | keep | keep | archiving or restoring is unchanged; this slice only changes what shows while a playbook is read | none | two-way | fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row" |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | ripple | obj-lb-playbook-version.l.playbook | keep | keep | archiving or restoring is unchanged; this slice only changes what shows while a playbook is read | none | two-way | fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row" |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | ripple | legal-request.l.playbook | keep | keep | archiving or restoring is unchanged; this slice only changes what shows while a playbook is read | none | two-way | fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row" |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | ripple | canvas.l.playbook | keep | keep | archiving or restoring is unchanged; this slice only changes what shows while a playbook is read | none | two-way | fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row" |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | ripple | chat-thread.l.playbook | keep | keep | archiving or restoring is unchanged; this slice only changes what shows while a playbook is read | none | two-way | fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row" |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | archiving or restoring is unchanged; this slice only changes what shows while a playbook is read | none | two-way | fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
