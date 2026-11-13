---
id: cases.lb-637-playbook-chat-editors
kind: cases
slice: slice.lb-637-playbook-chat-editors
change: chg.2026-11-13.lb-637-playbook-chat-editors
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.lb-637-playbook-chat-editors

## 1. What changes
QA found a shared playbook chat gave no edit rights; the PM narrowed who edits to the chat's Admins and Contributors

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook | archive | its page points at obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | yes |
| obj-lb-playbook.edit-description | obj-lb-playbook | domain | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook.rename | obj-lb-playbook | domain | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook.save-chat-id | obj-lb-playbook | domain | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook-clause.add | obj-lb-playbook-clause | create | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook-clause.edit | obj-lb-playbook-clause | update | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook-clause.remove | obj-lb-playbook-clause | delete | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook-clause.rename-section | obj-lb-playbook-clause | domain | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook-clause.reorder | obj-lb-playbook-clause | domain | its page points at obj-lb-playbook.r.every-write-checks-the-editor | yes |
| obj-lb-playbook-version.lb-playbook-publish | obj-lb-playbook-version | domain | its page points at obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | yes |
| canvas.close | canvas | domain | its page points at canvas.r.who-may | yes |
| canvas.open-playbook | canvas | domain | its page points at canvas.r.who-may | yes |
| canvas.open-request | canvas | domain | its page points at canvas.r.who-may | yes |
| canvas.set-expanded | canvas | domain | its page points at canvas.r.who-may | yes |
| canvas.set-version | canvas | domain | its page points at canvas.r.who-may | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | keep | keep | LB-637 changes only who edits a playbook, not what an archive does to its clauses | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | ripple | obj-lb-playbook-version.l.playbook | keep | keep | LB-637 changes only who edits a playbook, not what an archive does to its versions | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | ripple | legal-request.l.playbook | keep | keep | LB-637 does not touch this link; a request keeps the playbook id it holds | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | ripple | canvas.l.playbook | keep | keep | LB-637 does not touch this link; a canvas open on an archived playbook keeps its key and the viewer still decides who sees it | none | two-way | see obj-lb-playbook.r.who-may-see-a-playbook |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | ripple | chat-thread.l.playbook | keep | keep | the playbook's chat keeps its address after an archive and still opens for everyone it opened for: the owner, an Admin or a Contributor on it, and a Commenter or anyone else it is shared with, read only; LB-637 changes who edits from the chat, not the chat's address; see obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | none | two-way | see obj-lb-playbook.r.editors-are-the-owner-and-chat-openers |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | LB-637 does not touch this link; a review clause keeps the clause it cites | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version |
| obj-lb-playbook.save-chat-id~obj-lb-playbook.l.chat | ripple | obj-lb-playbook.l.chat | keep | keep | the chat id is still set once and kept; LB-637 only reads it to find who edits | none | two-way | see obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | keep | keep | an add by a chat Contributor names its playbook the same way an add by the owner does | none | two-way | see obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked |
| obj-lb-playbook-clause.remove~obj-lb-playbook-version.l.snapshot-clauses | ripple | obj-lb-playbook-version.l.snapshot-clauses | keep | keep | LB-637 does not touch this link; every version keeps a removed clause in its snapshot | none | two-way | see obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause |
| obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | LB-637 does not touch this link; the review clause keeps the removed clause's key | none | two-way | see obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | ripple | obj-lb-playbook-version.l.playbook | keep | keep | Publish stays the owner's after LB-637, so the new version names its playbook as before | none | two-way | see obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.snapshot-clauses | ripple | obj-lb-playbook-version.l.snapshot-clauses | copy | copy | Publish stays the owner's after LB-637; the snapshot still copies each clause's id and wording, including clauses a chat Contributor wrote | none | two-way | see obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.author | ripple | obj-lb-playbook-version.l.author | keep | keep | Publish stays the owner's after LB-637, so the author stamp is still the person whose run wrote the version | none | two-way | see obj-lb-playbook-version.r.the-author-is-the-platform-stamp |
| canvas.close~canvas.l.playbook | ripple | canvas.l.playbook | clear | clear | LB-637 does not touch closing the canvas; the handle is dropped as before | none | two-way | see canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.close~canvas.l.request-draft | ripple | canvas.l.request-draft | clear | clear | LB-637 does not touch request drafts; the handle is dropped as before | none | two-way | see canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.open-playbook~canvas.l.playbook | ripple | canvas.l.playbook | keep | keep | opening a playbook in the canvas still touches no record; LB-637 only changes what the viewer lets a Commenter do | none | two-way | see canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.open-request~canvas.l.request-draft | ripple | canvas.l.request-draft | keep | keep | LB-637 does not touch request drafts in the canvas | none | two-way | see canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.set-version~canvas.l.playbook | ripple | canvas.l.playbook | keep | keep | picking a version still reads it only; Versions stay the owner's after LB-637 | none | two-way | see canvas.set-version.r.an-older-version-is-read-only |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.history.none | history | obj-lb-playbook-clause.history.none | copies nothing; personal none | keep | a clause write by a chat Admin or Contributor leaves no history row, the same as one by the owner | none | two-way | see obj-lb-playbook-clause.history.none |
| obj-lb-playbook-clause.edit~obj-lb-playbook-clause.history.none | history | obj-lb-playbook-clause.history.none | copies nothing; personal none | keep | a clause write by a chat Admin or Contributor leaves no history row, the same as one by the owner | none | two-way | see obj-lb-playbook-clause.history.none |
| obj-lb-playbook-clause.remove~obj-lb-playbook-clause.history.none | history | obj-lb-playbook-clause.history.none | copies nothing; personal none | keep | a clause write by a chat Admin or Contributor leaves no history row, the same as one by the owner | none | two-way | see obj-lb-playbook-clause.history.none |
| obj-lb-playbook-clause.rename-section~obj-lb-playbook-clause.history.none | history | obj-lb-playbook-clause.history.none | copies nothing; personal none | keep | a clause write by a chat Admin or Contributor leaves no history row, the same as one by the owner | none | two-way | see obj-lb-playbook-clause.history.none |
| obj-lb-playbook-clause.reorder~obj-lb-playbook-clause.history.none | history | obj-lb-playbook-clause.history.none | copies nothing; personal none | keep | a clause write by a chat Admin or Contributor leaves no history row, the same as one by the owner | none | two-way | see obj-lb-playbook-clause.history.none |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.history.published | history | obj-lb-playbook-version.history.published | copies obj-lb-playbook-version.f.author, obj-lb-playbook-version.f.number, obj-lb-playbook-version.f.created-at, obj-lb-playbook-version.f.playbook; personal none | copy | Publish stays the owner's after LB-637, so the published row copies the same fields as before | none | two-way | see obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row |
| canvas.close~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the canvas writes no history row, before or after LB-637 | none | two-way | see canvas.history.none |
| canvas.open-playbook~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the canvas writes no history row, before or after LB-637 | none | two-way | see canvas.history.none |
| canvas.open-request~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the canvas writes no history row, before or after LB-637 | none | two-way | see canvas.history.none |
| canvas.set-expanded~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the canvas writes no history row, before or after LB-637 | none | two-way | see canvas.history.none |
| canvas.set-version~canvas.history.none | history | canvas.history.none | copies nothing; personal none | keep | the canvas writes no history row, before or after LB-637 | none | two-way | see canvas.history.none |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.rename.k.chat-editor-renames | other | obj-lb-playbook.c.may-edit | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | keep | after LB-637 a chat Admin or Contributor renames the playbook by typing a new name in its own title, which is editable whenever canEdit passes with their chat rights, and QA's edit automation takes it, as the decided obj-lb-playbook.r.editors-are-the-owner-and-chat-openers names the name; only the title menu's Rename item stays the owner's (t.07); rename.md's owner-only text and the owner-only list-row Rename are out of this slice, for slice.obj-lb-playbook-rename; hp.rename-and-restore-differ-from-the-book | none | two-way | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last" |
| canvas.open-playbook.k.chat-rights-unknown | other | obj-lb-playbook.c.may-see | obj-lb-playbook.c.may-see | keep | usePlaybookChatRights gives a rights object only when the platform opened the playbook's chat for the person, so they are someone the chat is shared with, whom obj-lb-playbook.c.may-see takes in under dec.2026-11-13.a-chat-commenter-reads-the-playbook-only; a failed grants read gives no send and no comment, so they see it and change nothing; hp.any-rights-object-counts-as-shared | none | two-way | fe:data/chatShare.ts "the platform refused: no rights from it" |
| obj-lb-playbook-clause.edit.k.same-time | other | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved | keep | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved already names another editor; LB-637 adds more editors but each save still sends only the fields that changed, so two editors on different fields both land and on the same field the last save wins, as with the agent today; hp.two-editors-save-one-clause | none | two-way | fe:clavia/playbooks/usePlaybookEditor.ts "so only what actually changed is sent" |

## 8. Questions
None: no questions yet.
