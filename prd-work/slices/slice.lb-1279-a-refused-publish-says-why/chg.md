---
id: chg.2026-11-28.lb-1279-a-refused-publish-says-why
kind: change
title: A refused publish keeps the dialog open and says why
slice: slice.lb-1279-a-refused-publish-says-why
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# A refused publish keeps the dialog open and says why

## 1. Why
LB-1279, LB-1297 and LB-1298 (automated QA run, 2026-11-28): a publish refused for no clauses, over
500 clauses, or a playbook deleted elsewhere showed no message in the Publish dialog, only a toast,
and the deleted case unmounted the dialog. The book is right
(obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes: keep the dialog open with a message in the failure's own
words). The dialog drew only clause-list refusals (t.05, t.06, t.07) and read the playbook again
after any refusal (t.08). This is a code error: the book text is kept, and the code follows it. The
waiting rule's source line of the old toast is replaced, because the fix splits that line.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | the book text is kept; the code follows it: a refusal that names no clause keeps its own words, Refused: tag off, in the dialog's notice line, and the playbook is read again only when the publish itself landed; the toast source line is kept as it is; why: d.01, t.07 |
| obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | the book text is kept; the code follows it: "No playbook found with key <key>." stays in the open dialog; why: t.01, t.08, d.04 |
| obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | the book text is kept; the code follows it: no re-read after the refusal, so the dialog stays open with the message; why: d.04 |
| obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | the book text is kept; the code follows it: the add-a-clause words stay in the dialog; why: d.02, t.05 |
| obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | the book text is kept; the code follows it: the over-500 words stay in the dialog; why: d.03, t.06 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1279-a-refused-publish-says-why
why: a publish refusal with no clause list showed only a toast, and a playbook deleted elsewhere unmounted the dialog; the book text is kept, the code keeps the refusal's words in the dialog and reads the playbook again only after a publish that landed
decisions: []
added: []
changed: [obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes, obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused, obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open, obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused, obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused]
removed: []
```

### part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md, 2. Rules

#### obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused · A playbook key that names no playbook is refused
**If** the publish names a playbook key that no playbook has, **then the system shall** refuse, write nothing, and say "No playbook found with key <key>."

#### obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused · A playbook with more than 500 clauses is refused
**If** the playbook has more than 500 clause rows, **then the system shall** refuse, write nothing, and say the playbook "has more than 500 clauses, which this automation does not publish."

#### obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused · A playbook with no clauses is not published
**If** the playbook has no clauses at all, **then the system shall** refuse the publish, write nothing, and say to add a clause first.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes · The dialog waits while a publish runs
**While** a publish runs, **the system shall** show "Publishing…" on the button, take no second press, keep the dialog open, and on the answer either show the Published banner with Done, or keep the dialog open with a message in the failure's own words. Since LB-765 the link name and who can view it are written only after the publish itself lands, so a failed publish never writes them in the first place, and there is nothing to put back.

Its sources: the line `fe:clavia/playbooks/PublishPlaybookDialog.tsx "toast.error(failureMessage(failure, 'Something went wrong. Please try again'))"` is kept as it is; the dialog's own notice is set just after it.

### part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md, 3. Examples

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open
rules: [obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused]
case: link
states: []
given:
  - Ana has the Publish dialog open on "NDA", and in another tab she deletes "NDA" for real
when: Ana presses Publish in the first tab
then:
  - the publish is refused with No playbook found with key nda.
  - the dialog stays open with that message, and no version row is written
proof: none
